import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function PoliciesRemovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Policies tab removed"
        description="Written policy browse is out of the lab nav. Policy-as-code will appear on technical controls inside Testing Criterion."
      />
      <p className="panel" style={{ margin: 0 }}>
        Use <Link href="/testing/">Testing Criterion</Link> or the{" "}
        <Link href="/controls/">control library</Link>.
      </p>
    </div>
  );
}
