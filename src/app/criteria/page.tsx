import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { listReferenceDocs } from "@/lib/reference";

export default function CriteriaOverviewPage() {
  const docs = listReferenceDocs();

  return (
    <div className="stack">
      <PageHeader
        title="Proposed 2027 criteria"
        description="Educational reference for the AICPA exposure drafts — Trust Services Criteria (Security common criteria) and Description Criteria — plus the big differences from the 2017 editions. This lab is not an audit or compliance platform."
      />

      <aside className="panel muted text-sm">
        Source drafts: Trust Services Criteria exposure draft dated October 27, 2026;
        Description Criteria exposure draft dated November 16, 2026. Comments were
        requested by January 15, 2027. If issued as final, criteria would apply to
        engagements beginning on or after December 31, 2027 (early implementation
        permitted). Reproduction here is for reviewing, analyzing, and discussing
        the drafts, with attribution to the AICPA. Not an official AICPA publication.
        Not for sale.
      </aside>

      <section className="stack-sm">
        <h2 className="section-title">Documents</h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Document</th>
              <th>Web</th>
              <th>For agents</th>
            </tr>
          </thead>
          <tbody>
            {docs.map((doc) => (
              <tr key={doc.id}>
                <td>
                  <div>{doc.title}</div>
                  <div className="muted text-sm">{doc.summary}</div>
                </td>
                <td>
                  <Link href={doc.href}>Read</Link>
                </td>
                <td>
                  <a href={doc.downloadHref} download className="mono text-sm">
                    .md
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="stack-sm">
        <h2 className="section-title">Also in this lab</h2>
        <p className="muted" style={{ margin: 0, maxWidth: "68ch" }}>
          The <Link href="/">lab example</Link> and{" "}
          <Link href="/report/cover">mock report</Link> use a fictitious company to
          show how these criteria can look in a narrative Type 2 package. They are
          teaching aids, not a product for running audits.
        </p>
      </section>
    </div>
  );
}
