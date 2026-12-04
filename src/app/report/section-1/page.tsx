import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function ReportOpinionOutOfScopePage() {
  return (
    <div className="stack">
      <PageHeader
        title="Opinion out of scope"
        description="Section 1 (auditor opinion) is not part of the current lab focus."
      />
      <p className="panel" style={{ margin: 0 }}>
        Continue to <Link href="/report/section-3/">system description</Link> or{" "}
        <Link href="/report/section-4/">Section 4 tests</Link>.
      </p>
    </div>
  );
}
