import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getControls } from "@/lib/content";

export default function ControlsPage() {
  const controls = getControls();

  return (
    <div className="stack">
      <PageHeader
        title="Control library"
        description="Twenty Security controls mapped to the proposed 2027 common criteria. Fully evidenced controls include auditor tests and artifacts."
      />
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Control</th>
            <th>Owner</th>
            <th>Type</th>
            <th>Frequency</th>
            <th>Maps</th>
            <th>Evidence</th>
          </tr>
        </thead>
        <tbody>
          {controls.map((c) => (
            <tr key={c.id}>
              <td>
                <Link href={`/controls/${c.id}`} className="mono">
                  {c.id}
                </Link>
              </td>
              <td>
                <div>{c.title}</div>
                <div className="muted text-sm">{c.description}</div>
              </td>
              <td>{c.owner}</td>
              <td>
                <StatusBadge value={c.type} />
              </td>
              <td>{c.frequency}</td>
              <td className="mono text-sm">{c.maps.soc2.join(", ")}</td>
              <td>
                {(c.tests?.length ?? 0) > 0 ? (
                  <StatusBadge
                    value={c.tests?.some((t) => t.result === "deviation") ? "deviation" : "pass"}
                    label={c.tests?.some((t) => t.result === "deviation") ? "Deviation" : "Tested"}
                  />
                ) : (
                  <StatusBadge value="soon" label="Listed" />
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
