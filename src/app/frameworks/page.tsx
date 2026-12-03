import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";

const rows = [
  { href: "/frameworks/security", name: "SOC 2 Security (proposed 2027)", status: "live" as const },
  { href: "/frameworks/availability", name: "Availability", status: "soon" as const },
  { href: "/frameworks/confidentiality", name: "Confidentiality", status: "soon" as const },
  { href: "/frameworks/aiuc-1", name: "AIUC-1", status: "soon" as const },
];

export default function FrameworksPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Frameworks"
        description="Security is live for this lab. Availability, Confidentiality, and AIUC-1 are placeholders for later expansion."
      />
      <table className="data-table">
        <thead>
          <tr>
            <th>Framework</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.href}>
              <td>{r.name}</td>
              <td>
                <StatusBadge
                  value={r.status === "live" ? "operating" : "soon"}
                  label={r.status === "live" ? "Live" : "Coming soon"}
                />
              </td>
              <td>
                <Link href={r.href}>Open</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
