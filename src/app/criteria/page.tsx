import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { listReferenceDocs } from "@/lib/reference";

export default function CriteriaOverviewPage() {
  const docs = listReferenceDocs();

  return (
    <div className="stack">
      <PageHeader
        title="Proposed 2027 criteria"
        description="Educational reference for the AICPA exposure drafts: Trust Services Criteria (Security common criteria) and Description Criteria, plus the big differences from the 2017 editions. This lab is not an audit or compliance platform."
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Source drafts</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            Trust Services Criteria dated October 27, 2026. Description Criteria dated
            November 16, 2026. Comments requested by January 15, 2027. If finalized,
            engagements beginning on or after December 31, 2027 (early implementation
            permitted). Reproduction here is for reviewing, analyzing, and discussing the
            drafts, with attribution to the AICPA.
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Documents</h2>
          <div className="doc-card-grid">
            {docs.map((doc, index) => (
              <article key={doc.id} className="doc-index-card">
                <p className="doc-index-num" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="doc-index-title">{doc.title}</h3>
                <p className="muted text-sm" style={{ margin: 0, flex: 1 }}>
                  {doc.summary}
                </p>
                <div className="doc-index-actions">
                  <Link className="button-link" href={doc.href}>
                    Read document
                  </Link>
                  <a href={doc.downloadHref} download className="text-sm mono">
                    Download .md
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="lab-next panel">
          <h2 className="section-title">Also in this lab</h2>
          <p className="muted" style={{ margin: "8px 0 16px", maxWidth: "65ch" }}>
            The lab example and mock report use a fictitious company to show how these
            criteria can look in a narrative Type 2 package. Teaching aids only.
          </p>
          <div className="lab-next-links">
            <Link href="/">Lab overview</Link>
            <Link href="/report/cover">Mock report cover</Link>
            <Link href="/controls">Example controls</Link>
          </div>
        </section>
      </Reveal>
    </div>
  );
}
