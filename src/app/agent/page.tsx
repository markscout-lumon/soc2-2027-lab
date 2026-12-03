import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { getAgentEvents } from "@/lib/content";

export default function AgentPage() {
  const events = getAgentEvents();

  return (
    <div className="stack">
      <PageHeader
        title="Agent activity"
        description="Telemetry of what the example lab agent did — evidence pulls, Rego PRs, and human approvals. Doubles as illustrative evidence for PRE-11 and PRE-17."
      />
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>When</th>
            <th>Actor</th>
            <th>Action</th>
            <th>Related</th>
          </tr>
        </thead>
        <tbody>
          {events.map((e) => (
            <tr key={e.id}>
              <td className="mono text-sm">{e.id}</td>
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
                    style={{ marginRight: "0.45rem" }}
                  >
                    {id}
                  </Link>
                ))}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
