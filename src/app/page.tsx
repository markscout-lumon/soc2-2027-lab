import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { getCompany, overviewStats } from "@/lib/content";

export default function OverviewPage() {
  const company = getCompany();
  const stats = overviewStats();

  return (
    <div className="stack">
      <PageHeader
        title="Lab overview"
        description={`Example narrative only, not an audit platform. Fictitious company (${company.legalName}): ${company.product}`}
      />

      <Reveal>
        <section className="start-strip">
          <div>
            <p className="doc-meta-kicker">Start with the criteria</p>
            <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
              Browse criterion statements for all five Trust Services Categories, then
              read the 2017→2027 change notes. Points of focus are explained, not listed.
            </p>
          </div>
          <div className="start-strip-actions">
            <Link className="button-link" href="/criteria/">
              Open criteria lists
            </Link>
            <Link className="button-link" href="/criteria/changes/">
              Read changes from 2017
            </Link>
            <Link href="/testing/" className="text-sm">
              Testing Criterion
            </Link>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <dl className="metric-strip">
          <div>
            <dt>Controls in library</dt>
            <dd>{stats.controlCount}</dd>
          </div>
          <div>
            <dt>2027 CC covered</dt>
            <dd>
              {stats.criteriaCovered}/{stats.criterionCount}
            </dd>
          </div>
          <div>
            <dt>With evidence</dt>
            <dd>{stats.evidencedCount}</dd>
          </div>
          <div>
            <dt>With auditor test</dt>
            <dd>{stats.testedCount}</dd>
          </div>
        </dl>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Examination</h2>
          <dl className="meta-grid">
            <div>
              <dt>Type</dt>
              <dd>{company.examination.type}</dd>
            </div>
            <div>
              <dt>Category</dt>
              <dd>{company.examination.category}</dd>
            </div>
            <div>
              <dt>Period</dt>
              <dd>
                {company.examination.periodStart} to {company.examination.periodEnd}
              </dd>
            </div>
            <div>
              <dt>Criteria</dt>
              <dd>{company.examination.criteriaVersion}</dd>
            </div>
            <div>
              <dt>Auditor</dt>
              <dd>{company.examination.serviceAuditor}</dd>
            </div>
            <div>
              <dt>Report date</dt>
              <dd>{company.examination.reportDate}</dd>
            </div>
          </dl>
          <p className="muted text-sm" style={{ margin: 0 }}>
            Start with the{" "}
            <Link href="/criteria/">proposed 2027 criteria lists</Link>, open{" "}
            <Link href="/testing/">Testing Criterion</Link>, or browse the{" "}
            <Link href="/controls/">control library</Link>.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Lab surfaces</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Surface</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Testing Criterion (Security CC)</td>
                <td>
                  <StatusBadge value="operating" label="Live" />
                </td>
                <td>
                  <Link href="/testing/">Open</Link>
                </td>
              </tr>
              <tr>
                <td>Control library (NIST 800-53 Rev. 5 IDs)</td>
                <td>
                  <StatusBadge value="operating" label="Scaffold" />
                </td>
                <td>
                  <Link href="/controls/">Open</Link>
                </td>
              </tr>
              <tr>
                <td>Availability / Confidentiality testing</td>
                <td>
                  <StatusBadge value="soon" label="Hidden until started" />
                </td>
                <td>
                  <Link href="/criteria/availability/">Criteria lists</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </Reveal>
    </div>
  );
}
