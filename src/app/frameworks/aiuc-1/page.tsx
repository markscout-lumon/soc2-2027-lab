import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function FrameworksAiucMovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="AIUC-1 not in Testing Criterion yet"
        description="AIUC-1 is out of the Testing Criterion nav until we decide to include it."
      />
      <p className="panel" style={{ margin: 0 }}>
        Return to <Link href="/testing/">Security Testing Criterion</Link>.
      </p>
    </div>
  );
}
