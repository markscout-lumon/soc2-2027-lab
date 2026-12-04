import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { controlsForCriterion, getCriteria, getSeriesMeta } from "@/lib/content";

export default function TestingCriterionIndexPage() {
  const { disclaimer, criteria } = getCriteria();
  const series = getSeriesMeta();

  return (
    <div className="stack">
      <PageHeader
        title="Testing Criterion · Security"
        description="Series and criterion titles for the proposed 2027 common criteria. Mapped NIST SP 800-53 Rev. 5 controls appear under each criterion as we author them."
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Source note</p>
          <p className="muted text-sm callout-copy">{disclaimer}</p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Series</h2>
          <div className="category-grid">
            {series.map((item) => {
              const seriesCriteria = criteria.filter((c) => c.series === item.id);
              const mappedCount = seriesCriteria.reduce(
                (sum, criterion) => sum + controlsForCriterion(criterion.id).length,
                0,
              );
              return (
                <article key={item.id} className="category-card">
                  <p className="doc-index-num" aria-hidden="true">
                    {item.id}
                  </p>
                  <h3 className="doc-index-title">{item.title}</h3>
                  <p className="muted text-sm category-card-copy">
                    {item.count} criteria · {mappedCount} mapped control
                    {mappedCount === 1 ? "" : "s"}
                  </p>
                  <div className="doc-index-actions">
                    <Link className="button-link" href={`/testing/${item.id}/`}>
                      Open series
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </Reveal>
    </div>
  );
}
