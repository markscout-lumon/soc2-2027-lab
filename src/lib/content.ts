import fs from "node:fs";
import path from "node:path";
import { parse } from "yaml";
import {
  AgentEventSchema,
  CompanySchema,
  ControlSchema,
  CriteriaFileSchema,
  EvidenceSchema,
  IntegrationSchema,
  PolicyMetaSchema,
  RegoMetaSchema,
  ReportSectionSchema,
  type AgentEvent,
  type Company,
  type Control,
  type CriteriaCategory,
  type CriteriaFile,
  type Criterion,
  type Evidence,
  type Integration,
  type PolicyMeta,
  type RegoMeta,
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
        series: series.id,
        seriesTitle: series.title,
        categoryId: category.id,
        categoryLabel: category.label,
      })),
    ),
  );
}

export function getControls(): Control[] {
  return listYaml(path.join(ROOT, "controls"))
    .map((file) => ControlSchema.parse(readYamlFile(file)))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function getControl(id: string): Control | undefined {
  return getControls().find((c) => c.id === id);
}

export function getEvidence(): Evidence[] {
  return listYaml(path.join(ROOT, "evidence"))
    .map((file) => EvidenceSchema.parse(readYamlFile(file)))
    .sort((a, b) => a.id.localeCompare(b.id));
}

export function getEvidenceById(id: string): Evidence | undefined {
  return getEvidence().find((e) => e.id === id);
}

export function getReportSection(id: string): ReportSection {
  return ReportSectionSchema.parse(
    readYamlFile(path.join(ROOT, "report", `${id}.yaml`)),
  );
}

export function getPolicies(): { policies: PolicyMeta[]; rego: RegoMeta[] } {
  const index = readYamlFile<{ policies: unknown[]; rego: unknown[] }>(
    path.join(ROOT, "policies", "index.yaml"),
  );
  return {
    policies: index.policies.map((p) => PolicyMetaSchema.parse(p)),
    rego: index.rego.map((r) => RegoMetaSchema.parse(r)),
  };
}

export function readPolicyMarkdown(fileName: string): string {
  return fs.readFileSync(path.join(ROOT, "policies", fileName), "utf8");
}

export function readRego(relativePath: string): string {
  return fs.readFileSync(path.join(ROOT, "policies", relativePath), "utf8");
}

export function getAgentEvents(): AgentEvent[] {
  const data = readYamlFile<{ events: unknown[] }>(
    path.join(ROOT, "agent-activity.yaml"),
  );
  return data.events.map((e) => AgentEventSchema.parse(e));
}

export function getIntegrations(): Integration[] {
  const data = readYamlFile<{ integrations: unknown[] }>(
    path.join(ROOT, "integrations.yaml"),
  );
  return data.integrations.map((i) => IntegrationSchema.parse(i));
}

export function getSeriesList(): string[] {
  const { criteria } = getCriteria();
  return [...new Set(criteria.map((c) => c.series))];
}

export function controlsForCriterion(criterionId: string): Control[] {
  return getControls().filter((c) => c.maps.soc2.includes(criterionId));
}

export function overviewStats() {
  const controls = getControls();
  const evidenced = controls.filter((c) => (c.tests?.length ?? 0) > 0);
  const deviations = evidenced.filter((c) =>
    c.tests?.some((t) => t.result === "deviation"),
  );
  const { criteria } = getCriteria();
  const covered = new Set(controls.flatMap((c) => c.maps.soc2));
  return {
    controlCount: controls.length,
    evidencedCount: evidenced.length,
    deviationCount: deviations.length,
    criterionCount: criteria.length,
    criteriaCovered: covered.size,
    operatingCount: controls.filter((c) => c.status === "operating").length,
  };
}
