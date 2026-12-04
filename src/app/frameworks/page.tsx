import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function FrameworksMovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Moved to Testing Criterion"
        description="Frameworks is now Testing Criterion under Lab example."
      />
      <p className="panel" style={{ margin: 0 }}>
        Continue at <Link href="/testing/">Testing Criterion</Link>.
      </p>
    </div>
  );
}
