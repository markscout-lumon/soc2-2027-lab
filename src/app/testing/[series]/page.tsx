import Link from "next/link";
import { notFound } from "next/navigation";
import { ControlMappedCard } from "@/components/ControlMappedCard";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import {
  controlsForCriterion,
  getCriteria,
  getSeriesList,
} from "@/lib/content";

export function generateStaticParams() {
  return getSeriesList().map((series) => ({ series }));
}

export default async function TestingSeriesPage({
  params,
}: {
  params: Promise<{ series: string }>;
}) {
  const { series } = await params;
  const { criteria } = getCriteria();
  const seriesCriteria = criteria.filter((c) => c.series === series);
  if (seriesCriteria.length === 0) notFound();

  const seriesTitle = seriesCriteria[0]?.seriesTitle ?? series;

  return (
    <div className="stack">
      <PageHeader
        title={`${series} · ${seriesTitle}`}
        description="Criterion statements with mapped lab controls. Empty criteria show a placeholder until we author mappings."
      />
      <p className="text-sm" style={{ margin: 0 }}>
        <Link href="/testing/">← Testing Criterion index</Link>
      </p>

      {seriesCriteria.map((criterion) => {
        const mapped = controlsForCriterion(criterion.id);
        return (
          <Reveal key={criterion.id}>
            <section className="testing-criterion" id={criterion.id}>
              <header className="testing-criterion-head">
                <p className="mono text-sm" style={{ margin: 0 }}>
                  {criterion.id}
                </p>
                <h2 className="testing-criterion-title">{criterion.title}</h2>
                <p className="muted testing-criterion-summary">{criterion.summary}</p>
              </header>

              {mapped.length === 0 ? (
                <p className="testing-placeholder">
                  No controls mapped yet. We will add NIST SP 800-53 Rev. 5
                  controls for this criterion next.
                </p>
              ) : (
                <div className="testing-control-stack">
                  {mapped.map((control) => (
                    <ControlMappedCard key={control.id} control={control} />
                  ))}
                </div>
              )}
            </section>
          </Reveal>
        );
      })}
    </div>
  );
}
