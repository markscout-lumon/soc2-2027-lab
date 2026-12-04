import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const sections = [
  {
    href: "/report/section-3/",
    label: "System description",
    note: "Description of the system in scope",
  },
  {
    href: "/report/section-4/",
    label: "Section 4 — Tests",
    note: "Criteria with linked controls, auditor tests, and evidence",
  },
];

export default function ReportIndexPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Mock report"
        description="Lab focus is the system description and Section 4 tests. Opinion, assertion, cover, and other information are out of scope for now."
      />
      <ul className="panel" style={{ margin: 0, listStyle: "none", padding: "16px" }}>
        {sections.map((s) => (
          <li key={s.href} style={{ marginBottom: "12px" }}>
            <Link href={s.href}>{s.label}</Link>
            <div className="muted text-sm">{s.note}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
