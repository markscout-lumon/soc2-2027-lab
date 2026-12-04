import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function FrameworksSecurityMovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Moved to Testing Criterion"
        description="Security framework mapping now lives under Testing Criterion."
      />
      <p className="panel" style={{ margin: 0 }}>
        Open <Link href="/testing/">Testing Criterion</Link> or{" "}
        <Link href="/testing/CC1/">CC1: Control environment</Link>.
      </p>
    </div>
  );
}
