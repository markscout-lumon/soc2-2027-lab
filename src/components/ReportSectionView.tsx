import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { getReportSection } from "@/lib/content";

const ORDER = [
  "cover",
  "section-1",
  "section-2",
  "section-3",
  "section-4",
  "section-5",
] as const;

export function ReportSectionView({ id }: { id: (typeof ORDER)[number] }) {
  const section = getReportSection(id);
  const idx = ORDER.indexOf(id);
  const prev = idx > 0 ? ORDER[idx - 1] : null;
  const next = idx < ORDER.length - 1 ? ORDER[idx + 1] : null;

  return (
    <div className="stack">
      <PageHeader title={section.title} />
      <article className="panel">
        <Prose source={section.body} />
      </article>
      <nav className="panel" style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
        {prev ? (
          <Link href={`/report/${prev}`}>← {getReportSection(prev).title}</Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/report/${next}`}>{getReportSection(next).title} →</Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  );
}
