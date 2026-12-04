import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function ReportCoverOutOfScopePage() {
  return (
    <div className="stack">
      <PageHeader
        title="Cover out of scope"
        description="This lab focuses on the system description and Section 4 tests."
      />
      <p className="panel" style={{ margin: 0 }}>
        Continue to <Link href="/report/section-3/">system description</Link> or{" "}
        <Link href="/report/section-4/">Section 4 tests</Link>.
      </p>
    </div>
  );
}
