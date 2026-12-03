import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getAgentEvents, getCompany, overviewStats } from "@/lib/content";

export default function OverviewPage() {
  const company = getCompany();
  const stats = overviewStats();
  const events = getAgentEvents().slice(0, 4);

  return (
    <div className="stack">
      <PageHeader
        title="Compliance overview"
        description={`${company.name} — ${company.product}`}
      />

      <div className="stat-row">
        <div className="stat">
          <div className="stat-value">{stats.controlCount}</div>
          <div className="stat-label">Controls in library</div>
        </div>
        <div className="stat">
          <div className="stat-value">
            {stats.criteriaCovered}/{stats.criterionCount}
          </div>
          <div className="stat-label">2027 CC covered</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.evidencedCount}</div>
          <div className="stat-label">Fully evidenced</div>
        </div>
        <div className="stat">
          <div className="stat-value">{stats.deviationCount}</div>
          <div className="stat-label">Deviations noted</div>
        </div>
      </div>

      <section className="panel stack-sm">
        <h2 className="brand-serif" style={{ margin: 0, fontSize: "1.35rem" }}>
          Examination
        </h2>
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
              {company.examination.periodStart} → {company.examination.periodEnd}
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
          Open the{" "}
          <Link href="/report/cover">mock SOC 2 report</Link> or browse the{" "}
          <Link href="/controls">control library</Link>.
        </p>
      </section>

      <section className="panel stack-sm">
        <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
          <h2 className="brand-serif" style={{ margin: 0, fontSize: "1.35rem" }}>
            Recent agent activity
          </h2>
          <Link href="/agent" className="text-sm">
            View all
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
                    <Link key={id} href={`/controls/${id}`} className="mono text-sm" style={{ marginRight: "0.5rem" }}>
                      {id}
                    </Link>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="panel stack-sm">
        <h2 className="brand-serif" style={{ margin: 0, fontSize: "1.35rem" }}>
          Framework status
        </h2>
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
                <Link href="/frameworks/security">Open</Link>
              </td>
            </tr>
            <tr>
              <td>Availability</td>
              <td>
                <StatusBadge value="soon" label="Coming soon" />
              </td>
              <td>
                <Link href="/frameworks/availability">Preview</Link>
              </td>
            </tr>
            <tr>
              <td>Confidentiality</td>
              <td>
                <StatusBadge value="soon" label="Coming soon" />
              </td>
              <td>
                <Link href="/frameworks/confidentiality">Preview</Link>
              </td>
            </tr>
            <tr>
              <td>AIUC-1</td>
              <td>
                <StatusBadge value="soon" label="Coming soon" />
              </td>
              <td>
                <Link href="/frameworks/aiuc-1">Preview</Link>
              </td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
}
