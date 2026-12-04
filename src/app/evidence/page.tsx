import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function EvidenceRemovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Evidence tab removed"
        description="Evidence now lives on each mapped control under Testing Criterion (documents, Terraform, Rego, and related artifacts)."
      />
      <p className="panel" style={{ margin: 0 }}>
        Start with <Link href="/testing/CC1/">CC1</Link> (seed controls under CC1.1) or
        the <Link href="/controls/">control library</Link>.
      </p>
    </div>
  );
}
