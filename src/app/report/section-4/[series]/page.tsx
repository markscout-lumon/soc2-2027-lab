import Link from "next/link";
import { notFound } from "next/navigation";
import { ControlMappedCard } from "@/components/ControlMappedCard";
import { PageHeader } from "@/components/PageHeader";
import {
  controlsForCriterion,
  getCriteria,
  getSeriesList,
} from "@/lib/content";

export function generateStaticParams() {
  return getSeriesList().map((series) => ({ series }));
}

export default async function Section4SeriesPage({
  params,
}: {
  params: Promise<{ series: string }>;
}) {
  const { series } = await params;
  const { criteria } = getCriteria();
  const seriesCriteria = criteria.filter((c) => c.series === series);
  if (seriesCriteria.length === 0) notFound();

  return (
    <div className="stack">
      <PageHeader
        title={`Section 4 · ${series}`}
        description="Criteria with linked library controls. Unmapped criteria show a placeholder."
      />
      <p className="text-sm">
        <Link href="/report/section-4/">← All of Section 4</Link>
        {" · "}
        <Link href={`/testing/${series}/`}>Testing Criterion · {series}</Link>
      </p>

      {seriesCriteria.map((criterion) => {
        const mapped = controlsForCriterion(criterion.id);
        return (
          <section key={criterion.id} className="panel stack">
            <div>
              <div className="mono text-sm muted">{criterion.id}</div>
              <h2
                className="section-title"
                style={{ margin: "0.2rem 0 0.35rem", fontSize: "1.35rem" }}
              >
                {criterion.title}
              </h2>
              <p className="muted text-sm" style={{ margin: 0 }}>
                {criterion.summary}
              </p>
            </div>

            {mapped.length === 0 ? (
              <p className="muted text-sm" style={{ margin: 0 }}>
                No controls mapped to this criterion yet. Placeholder until the
                library links one or more NIST SP 800-53 Rev. 5 controls.
              </p>
            ) : (
              mapped.map((control) => (
                <ControlMappedCard key={control.id} control={control} />
              ))
            )}
          </section>
        );
      })}
    </div>
  );
}
