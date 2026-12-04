import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function ReportSection5OutOfScopePage() {
  return (
    <div className="stack">
      <PageHeader
        title="Section 5 out of scope"
        description="Other information is not part of the current lab focus."
      />
      <p className="panel" style={{ margin: 0 }}>
        Continue to <Link href="/report/section-3/">system description</Link> or{" "}
        <Link href="/report/section-4/">Section 4 tests</Link>.
      </p>
    </div>
  );
}
