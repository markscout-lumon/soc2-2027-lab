import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { StatusBadge } from "@/components/StatusBadge";
import { getAgentEvents, getCompany, overviewStats } from "@/lib/content";

export default function OverviewPage() {
  const company = getCompany();
  const stats = overviewStats();
  const events = getAgentEvents().slice(0, 4);

  return (
    <div className="stack">
      <PageHeader
        title="Lab overview"
        description={`Example narrative only, not an audit platform. Fictitious company (${company.legalName}): ${company.product}`}
      />

      <Reveal>
        <section className="start-strip">
          <div>
            <p className="doc-meta-kicker">Start with the drafts</p>
            <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
              The criteria readers are the core of this lab. The example company narrative
              below is optional context.
            </p>
          </div>
          <div className="start-strip-actions">
            <Link className="button-link" href="/criteria/trust-services">
              Open Trust Services CC
            </Link>
            <Link className="button-link" href="/criteria/description">
              Open Description Criteria
            </Link>
            <Link href="/criteria/changes/trust-services" className="text-sm">
              See what changed from 2017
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
            <dt>Fully evidenced</dt>
            <dd>{stats.evidencedCount}</dd>
          </div>
          <div>
            <dt>Deviations noted</dt>
            <dd>{stats.deviationCount}</dd>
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
            <Link href="/criteria">proposed 2027 criteria</Link>, open the{" "}
            <Link href="/report/cover">mock SOC 2 report</Link>, or browse the{" "}
            <Link href="/controls">example control library</Link>.
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <div className="section-head">
            <h2 className="section-title">Recent agent activity</h2>
            <Link href="/agent" className="text-sm">
              View all activity
            </Link>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Actor</th>
                <th>Action</th>
                <th>Controls</th>
              </tr>
            </thead>
            <tbody>
              {events.map((e) => (
                <tr key={e.id}>
                  <td className="mono text-sm">{e.at}</td>
                  <td className="mono text-sm">{e.actor}</td>
                  <td>
                    <div>{e.action}</div>
                    <div className="muted text-sm">{e.detail}</div>
                  </td>
                  <td>
                    {(e.relatedControlIds ?? []).map((id) => (
                      <Link
                        key={id}
                        href={`/controls/${id}`}
                        className="mono text-sm"
                        style={{ marginRight: "0.5rem" }}
                      >
                        {id}
                      </Link>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Framework status</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Framework</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>SOC 2 Security (proposed 2027)</td>
                <td>
                  <StatusBadge value="operating" label="Live" />
                </td>
                <td>
                  <Link href="/frameworks/security">Open framework</Link>
                </td>
              </tr>
              <tr>
                <td>Availability</td>
                <td>
                  <StatusBadge value="soon" label="Coming soon" />
                </td>
                <td>
                  <Link href="/frameworks/availability">Preview framework</Link>
                </td>
              </tr>
              <tr>
                <td>Confidentiality</td>
                <td>
                  <StatusBadge value="soon" label="Coming soon" />
                </td>
                <td>
                  <Link href="/frameworks/confidentiality">Preview framework</Link>
                </td>
              </tr>
              <tr>
                <td>AIUC-1</td>
                <td>
                  <StatusBadge value="soon" label="Coming soon" />
                </td>
                <td>
                  <Link href="/frameworks/aiuc-1">Preview framework</Link>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </Reveal>
    </div>
  );
}
