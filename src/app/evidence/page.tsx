import Link from "next/link";
import { EvidenceDropdown } from "@/components/EvidenceDropdown";
import { PageHeader } from "@/components/PageHeader";
import { getEvidence } from "@/lib/content";

export default function EvidencePage() {
  const evidence = getEvidence();

  return (
    <div className="stack">
      <PageHeader
        title="Evidence catalog"
        description="Artifacts collected for fully evidenced controls — Terraform plans, GitHub approvals, MCP logs, and hashed objects."
      />
      <EvidenceDropdown items={evidence} />
      <p className="muted text-sm">
        Evidence is linked from individual <Link href="/controls">controls</Link> and{" "}
        <Link href="/report/section-4">Section 4</Link>.
      </p>
    </div>
  );
}
