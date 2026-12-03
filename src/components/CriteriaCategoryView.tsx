import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import type { CriteriaCategory } from "@/lib/schema";

export function CriteriaCategoryView({
  category,
  disclaimer,
}: {
  category: CriteriaCategory;
  disclaimer: string;
}) {
  const count = category.series.reduce(
    (sum, series) => sum + series.criteria.length,
    0,
  );

  return (
    <div className="stack">
      <PageHeader
        title={`${category.label} · proposed 2027`}
        description={`${category.blurb} ${count} criteria listed by identifier and short title only.`}
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Source note</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            {disclaimer}
          </p>
          <p className="muted text-sm" style={{ margin: "12px 0 0", maxWidth: "65ch" }}>
            Official drafts:{" "}
            <a
              href="https://www.aicpa-cima.com/resources/download/aicpa-exposure-drafts-proposed-2027-soc-2-trust-services-criteria-and-description-criteria"
              target="_blank"
              rel="noopener noreferrer"
            >
              AICPA exposure drafts
            </a>
            .
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="criteria-series">
          {category.series.map((series) => (
            <div key={series.id} className="criteria-series-block">
              <h2 className="criteria-series-heading">
                {series.id} · {series.title}
              </h2>
              <ul className="criteria-list">
                {series.criteria.map((criterion) => (
                  <li key={criterion.id}>
                    <span className="mono">{criterion.id}</span>
                    <span>{criterion.title}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      </Reveal>

      <p className="muted text-sm" style={{ margin: 0 }}>
        <Link href="/criteria">All categories</Link>
        {" · "}
        <Link href="/criteria/changes">Changes from 2017</Link>
      </p>
    </div>
  );
}
