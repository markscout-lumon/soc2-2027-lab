import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import {
  CompanySchema,
  ControlSchema,
  CriteriaFileSchema,
  ReportSectionSchema,
  type Company,
  type Control,
  type ControlArtifact,
  type CriteriaCategory,
  type CriteriaFile,
  type Criterion,
  type ReportSection,
} from "./schema";

const ROOT = path.join(process.cwd(), "content");

function readYamlFile<T>(filePath: string): T {
  const raw = fs.readFileSync(filePath, "utf8");
  return parse(raw) as T;
}

function listYaml(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".yaml") || f.endsWith(".yml"))
    .map((f) => path.join(dir, f));
}

function nistFamilyFromId(id: string): string {
  const match = /^([A-Z]{2})-/.exec(id);
  return match?.[1] ?? id.split("-")[0] ?? id;
}

function resolveArtifactBody(
  controlDir: string,
  artifact: ControlArtifact,
): ControlArtifact {
  if (artifact.body || !artifact.path) return artifact;
  const full = path.join(controlDir, artifact.path);
  if (!fs.existsSync(full)) return artifact;
  return { ...artifact, body: fs.readFileSync(full, "utf8") };
}

export function getCompany(): Company {
  return CompanySchema.parse(readYamlFile(path.join(ROOT, "company.yaml")));
}

export function getCriteriaFile(): CriteriaFile {
  return CriteriaFileSchema.parse(
    readYamlFile(path.join(ROOT, "criteria", "soc2-2027.yaml")),
  );
}

export function getCriteriaCategories(): CriteriaCategory[] {
  return getCriteriaFile().categories;
}

export function getCriteriaCategory(id: string): CriteriaCategory | undefined {
  return getCriteriaCategories().find((category) => category.id === id);
}

/** Flattened criteria for mappings and lab stats (Security CC by default). */
export function getCriteria(options?: {
  categoryId?: string;
}): { disclaimer: string; criteria: Criterion[] } {
  const data = getCriteriaFile();
  const categories = options?.categoryId
    ? data.categories.filter((category) => category.id === options.categoryId)
    : data.categories.filter((category) => category.id === "security");
  const criteria: Criterion[] = categories.flatMap((category) =>
    category.series.flatMap((series) =>
      series.criteria.map((criterion) => ({
        id: criterion.id,
        title: criterion.title,
        summary: criterion.summary,
        series: series.id,
        seriesTitle: series.title,
        categoryId: category.id,
        categoryLabel: category.label,
      })),
    ),
  );
  return { disclaimer: data.disclaimer, criteria };
}

export function getAllCriteria(): Criterion[] {
  const data = getCriteriaFile();
  return data.categories.flatMap((category) =>
    category.series.flatMap((series) =>
      series.criteria.map((criterion) => ({
        id: criterion.id,
        title: criterion.title,
        summary: criterion.summary,
        series: series.id,
        seriesTitle: series.title,
        categoryId: category.id,
        categoryLabel: category.label,
      })),
    ),
  );
}

function loadControlFromDir(dir: string): Control | null {
  const file = path.join(dir, "control.yaml");
  if (!fs.existsSync(file)) return null;
  const parsed = ControlSchema.parse(readYamlFile(file));
  const evidence = parsed.evidence.map((item) =>
    resolveArtifactBody(dir, item),
  );
  return {
    ...parsed,
    nistFamily: parsed.nistFamily ?? nistFamilyFromId(parsed.id),
    evidence,
  };
}

/** Controls live in content/controls/<ID>/control.yaml */
export function getControls(): Control[] {
  const root = path.join(ROOT, "controls");
  if (!fs.existsSync(root)) return [];

  const fromFolders = fs
    .readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => loadControlFromDir(path.join(root, entry.name)))
    .filter((control): control is Control => Boolean(control));

  // Legacy flat YAML files (if any remain during migration).
  const fromFlat = listYaml(root)
    .map((file) => {
      const parsed = ControlSchema.parse(readYamlFile(file));
      return {
        ...parsed,
        nistFamily: parsed.nistFamily ?? nistFamilyFromId(parsed.id),
      };
    });

  const byId = new Map<string, Control>();
  for (const control of [...fromFlat, ...fromFolders]) {
    byId.set(control.id, control);
  }

  return [...byId.values()].sort((a, b) => a.id.localeCompare(b.id));
}

export function getControl(id: string): Control | undefined {
  return getControls().find((c) => c.id === id);
}

export function getReportSection(id: string): ReportSection {
  return ReportSectionSchema.parse(
    readYamlFile(path.join(ROOT, "report", `${id}.yaml`)),
  );
}

export function getSeriesList(): string[] {
  const { criteria } = getCriteria();
  return [...new Set(criteria.map((c) => c.series))];
}

export function getSeriesMeta(): { id: string; title: string; count: number }[] {
  const { criteria } = getCriteria();
  const map = new Map<string, { title: string; count: number }>();
  for (const criterion of criteria) {
    const existing = map.get(criterion.series);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(criterion.series, {
        title: criterion.seriesTitle,
        count: 1,
      });
    }
  }
  return [...map.entries()].map(([id, value]) => ({
    id,
    title: value.title,
    count: value.count,
  }));
}

export function controlsForCriterion(criterionId: string): Control[] {
  return getControls().filter((c) => c.maps.soc2.includes(criterionId));
}

export { evidenceKindsForControl } from "./control-utils";

export function overviewStats() {
  const controls = getControls();
  const withTest = controls.filter((c) => Boolean(c.auditorTest));
  const withEvidence = controls.filter((c) => c.evidence.length > 0);
  const { criteria } = getCriteria();
  const covered = new Set(controls.flatMap((c) => c.maps.soc2));
  return {
    controlCount: controls.length,
    evidencedCount: withEvidence.length,
    testedCount: withTest.length,
    criterionCount: criteria.length,
    criteriaCovered: covered.size,
    operatingCount: controls.filter((c) => c.status === "operating").length,
  };
}
