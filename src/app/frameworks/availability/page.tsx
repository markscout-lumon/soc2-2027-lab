import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function FrameworksAvailabilityMovedPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Availability testing not started"
        description="Non-Security Testing Criterion surfaces stay hidden until we begin those categories."
      />
      <p className="panel" style={{ margin: 0 }}>
        See the <Link href="/criteria/availability/">Availability criteria list</Link>{" "}
        for now, or return to <Link href="/testing/">Security Testing Criterion</Link>.
      </p>
    </div>
  );
}
