import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getCompany, getIntegrations } from "@/lib/content";

export default function IntegrationsPage() {
  const integrations = getIntegrations();
  const company = getCompany();

  return (
    <div className="stack">
      <PageHeader
        title="Integrations"
        description="Systems the example lab agent reaches for evidence and change workflows."
      />
      <table className="data-table">
        <thead>
          <tr>
            <th>System</th>
            <th>Status</th>
            <th>Scope</th>
            <th>Auth</th>
            <th>Last sync</th>
          </tr>
        </thead>
        <tbody>
          {integrations.map((i) => (
            <tr key={i.id}>
              <td>{i.name}</td>
              <td>
                <StatusBadge value={i.status} />
              </td>
              <td>{i.scope}</td>
              <td className="text-sm">{i.auth}</td>
              <td className="mono text-sm">{i.lastSync}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <section className="panel stack-sm">
        <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
          Architecture snapshot
        </h2>
        <p style={{ margin: 0 }}>{company.architecture.summary}</p>
        <p className="muted text-sm" style={{ margin: 0 }}>
          Accounts: {company.architecture.accounts.join(" · ")}
        </p>
        <ul>
          {company.architecture.components.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h3 style={{ margin: 0, fontSize: "1rem" }}>Subservice organizations (carve-out)</h3>
        <table className="data-table">
          <thead>
            <tr>
              <th>Organization</th>
              <th>Method</th>
              <th>Services</th>
            </tr>
          </thead>
          <tbody>
            {company.architecture.subserviceOrgs.map((s) => (
              <tr key={s.name}>
                <td>{s.name}</td>
                <td>{s.method}</td>
                <td>{s.services}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}
