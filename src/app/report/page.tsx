import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

const sections = [
  { href: "/report/cover/", label: "Cover page" },
  { href: "/report/section-1/", label: "Section 1 — Opinion" },
  { href: "/report/section-2/", label: "Section 2 — Assertion" },
  { href: "/report/section-3/", label: "Section 3 — Description" },
  { href: "/report/section-4/", label: "Section 4 — Tests & results" },
  { href: "/report/section-5/", label: "Section 5 — Other information" },
];

export default function ReportIndexPage() {
  return (
    <div className="stack">
      <PageHeader
        title="SOC 2 Type 2 report"
        description="Dense mock examination package for the example company (Security · proposed 2027 TSC). Teaching aid only — not an audit platform output."
      />
      <ul className="panel" style={{ margin: 0 }}>
        {sections.map((s) => (
          <li key={s.href} style={{ marginBottom: "0.45rem" }}>
            <Link href={s.href}>{s.label}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
