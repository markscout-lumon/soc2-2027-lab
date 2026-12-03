import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { getAllCriteria, getCriteriaCategories, getCriteriaFile } from "@/lib/content";

export default function CriteriaOverviewPage() {
  const { disclaimer } = getCriteriaFile();
  const categories = getCriteriaCategories();
  const total = getAllCriteria().length;

  return (
    <div className="stack">
      <PageHeader
        title="Proposed 2027 Trust Services Criteria"
        description={`Identifier and short-title lists for all five categories (${total} criteria). This lab does not republish AICPA draft criterion text or points of focus.`}
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">What points of focus are</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            Points of focus are optional characteristics the AICPA attaches to a
            criterion to help management and the service auditor judge whether
            controls meet the outcome. Using the criteria does not require assessing
            every point of focus, and no point of focus requires a specific control.
            The 2027 draft adds AI and emerging-technology wording to points of focus
            under many criteria, but it does not add a standalone AI criterion. This
            lab lists criteria only and does not reproduce those points of focus.
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Status</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            {disclaimer}
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Categories</h2>
          <div className="doc-card-grid">
            {categories.map((category, index) => {
              const count = category.series.reduce(
                (sum, series) => sum + series.criteria.length,
                0,
              );
              return (
                <article key={category.id} className="doc-index-card">
                  <p className="doc-index-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="doc-index-title">{category.label}</h3>
                  <p className="muted text-sm" style={{ margin: 0, flex: 1 }}>
                    {category.blurb} {count} criteria.
                  </p>
                  <div className="doc-index-actions">
                    <Link className="button-link" href={`/criteria/${category.id}`}>
                      Open list
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="lab-next panel">
          <h2 className="section-title">Focus of this lab</h2>
          <p className="muted" style={{ margin: "8px 0 16px", maxWidth: "65ch" }}>
            The deeper reading is the 2017→2027 change analysis, including how audit
            firms are framing the differences. Description Criteria are out of scope
            here.
          </p>
          <div className="lab-next-links">
            <Link href="/criteria/changes">Changes from 2017</Link>
            <Link href="/">Lab overview</Link>
            <Link href="/report/cover">Mock report cover</Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
