import fs from "node:fs";
import path from "node:path";

const ROOT = path.join(process.cwd(), "content", "reference");

export type ReferenceDocId =
  | "trust-services"
  | "description"
  | "changes-tsc"
  | "changes-dc";

export type ReferenceDoc = {
  id: ReferenceDocId;
  title: string;
  summary: string;
  href: string;
  downloadHref: string;
  downloadLabel: string;
  sourcePath: string;
  meta: Record<string, string>;
  body: string;
};

const CATALOG: Array<{
  id: ReferenceDocId;
  file: string;
  href: string;
  downloadHref: string;
  downloadLabel: string;
  title: string;
  summary: string;
}> = [
  {
    id: "trust-services",
    file: "trust-services-2027.md",
    href: "/criteria/trust-services",
    downloadHref: "/downloads/proposed-2027-trust-services-criteria.md",
    downloadLabel: "Download TSC markdown",
    title: "Proposed 2027 Trust Services Criteria (Security CC)",
    summary:
      "Common criteria CC1–CC8 and points of focus from the October 27, 2026 exposure draft.",
  },
  {
    id: "description",
    file: "description-criteria-2027.md",
    href: "/criteria/description",
    downloadHref: "/downloads/proposed-2027-description-criteria.md",
    downloadLabel: "Download description criteria markdown",
    title: "Proposed 2027 Description Criteria",
    summary:
      "DC1–DC9 and condensed implementation guidance from the November 16, 2026 exposure draft.",
  },
  {
    id: "changes-tsc",
    file: "changes-tsc-2017-2027.md",
    href: "/criteria/changes/trust-services",
    downloadHref: "/downloads/2017-to-2027-tsc-changes.md",
    downloadLabel: "Download TSC changes markdown",
    title: "Big differences: 2017 TSC → proposed 2027",
    summary:
      "Restructuring, SOC 2–specific scope, emerging-tech/AI points of focus, and usability goals.",
  },
  {
    id: "changes-dc",
    file: "changes-dc-2017-2027.md",
    href: "/criteria/changes/description",
    downloadHref: "/downloads/2017-to-2027-description-criteria-changes.md",
    downloadLabel: "Download description-criteria changes markdown",
    title: "Big differences: Description Criteria → proposed 2027",
    summary:
      "Notable description-criteria shifts from the clean draft and redlined edition.",
  },
];

function parseFrontmatter(raw: string): {
  meta: Record<string, string>;
  body: string;
} {
  if (!raw.startsWith("---\n")) {
    return { meta: {}, body: raw.trim() };
  }
  const end = raw.indexOf("\n---\n", 4);
  if (end === -1) {
    return { meta: {}, body: raw.trim() };
  }
  const fm = raw.slice(4, end);
  const body = raw.slice(end + 5).trim();
  const meta: Record<string, string> = {};
  let key: string | null = null;
  let buf: string[] = [];
  const flush = () => {
    if (!key) return;
    meta[key] = buf.join(" ").replace(/\s+/g, " ").trim();
    key = null;
    buf = [];
  };
  for (const line of fm.split("\n")) {
    const m = line.match(/^([a-z_]+):\s*(.*)$/);
    if (m && !line.startsWith(" ")) {
      flush();
      key = m[1];
      const rest = m[2];
      if (rest === ">" || rest === "|") {
        buf = [];
      } else {
        buf = [rest.replace(/^["']|["']$/g, "")];
        flush();
      }
    } else if (key) {
      buf.push(line.trim());
    }
  }
  flush();
  return { meta, body };
}

export function listReferenceDocs(): Omit<ReferenceDoc, "meta" | "body" | "sourcePath">[] {
  return CATALOG.map(({ id, href, downloadHref, downloadLabel, title, summary }) => ({
    id,
    href,
    downloadHref,
    downloadLabel,
    title,
    summary,
  }));
}

export function getReferenceDoc(id: ReferenceDocId): ReferenceDoc {
  const entry = CATALOG.find((c) => c.id === id);
  if (!entry) {
    throw new Error(`Unknown reference doc: ${id}`);
  }
  const sourcePath = path.join(ROOT, entry.file);
  const raw = fs.readFileSync(sourcePath, "utf8");
  const { meta, body } = parseFrontmatter(raw);
  return {
    id,
    title: entry.title,
    summary: entry.summary,
    href: entry.href,
    downloadHref: entry.downloadHref,
    downloadLabel: entry.downloadLabel,
    sourcePath,
    meta,
    body,
  };
}
