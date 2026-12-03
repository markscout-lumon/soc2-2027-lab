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
            <p className="doc-meta-kicker">Start with the criteria</p>
            <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
              Browse identifier lists for all five Trust Services Categories, then read
              the 2017→2027 change notes. This lab does not host full AICPA draft text.
            </p>
          </div>
          <div className="start-strip-actions">
            <Link className="button-link" href="/criteria">
              Open criteria lists
            </Link>
            <Link className="button-link" href="/criteria/changes">
              Read changes from 2017
            </Link>
            <Link href="/criteria/security" className="text-sm">
              Security (CC) list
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
            <Link href="/criteria">proposed 2027 criteria lists</Link>, open the{" "}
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
                  <Link href="/criteria/availability">Criteria list</Link>
                </td>
              </tr>
              <tr>
                <td>Confidentiality</td>
                <td>
                  <StatusBadge value="soon" label="Coming soon" />
                </td>
                <td>
                  <Link href="/criteria/confidentiality">Criteria list</Link>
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
