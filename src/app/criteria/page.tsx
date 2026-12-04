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
        description={`All five categories (${total} criteria). Each list includes the criterion statement from the exposure draft. Points of focus are explained below but not reproduced.`}
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Status</p>
          <p className="muted text-sm callout-copy">{disclaimer}</p>
        </aside>
      </Reveal>

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">What points of focus are</p>
          <p className="muted text-sm callout-copy">
            Points of focus are optional characteristics the AICPA attaches to a
            criterion to help management and the service auditor judge whether
            controls meet the outcome. Using the criteria does not require assessing
            every point of focus, and no point of focus requires a specific control.
            The 2027 draft adds AI and emerging-technology wording to points of focus
            under many criteria, but it does not add a standalone AI criterion. This
            lab shows criterion statements and leaves points of focus out.
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Categories</h2>
          <div className="category-grid">
            {categories.map((category, index) => {
              const count = category.series.reduce(
                (sum, series) => sum + series.criteria.length,
                0,
              );
              return (
                <article key={category.id} className="category-card">
                  <p className="doc-index-num" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </p>
                  <h3 className="doc-index-title">{category.label}</h3>
                  <p className="muted text-sm category-card-copy">
                    {category.blurb}
                  </p>
                  <p className="mono text-sm category-card-count">{count} criteria</p>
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
          <p className="muted callout-copy" style={{ margin: "8px 0 16px" }}>
            Use the category lists as the working index for the mock Security narrative.
            The deeper reading is the 2017→2027 change analysis. Description Criteria stay
            out of scope here.
          </p>
          <div className="lab-next-links">
            <Link href="/criteria/changes">Changes from 2017</Link>
            <Link href="/criteria/security">Security list</Link>
            <Link href="/">Lab overview</Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
