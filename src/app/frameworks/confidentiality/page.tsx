import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function FrameworksConfidentialityMovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Confidentiality testing not started"
        description="Non-Security Testing Criterion surfaces stay hidden until we begin those categories."
      />
      <p className="panel" style={{ margin: 0 }}>
        See the{" "}
        <Link href="/criteria/confidentiality/">Confidentiality criteria list</Link> or{" "}
        <Link href="/testing/">Security Testing Criterion</Link>.
      </p>
    </div>
  );
}
