import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";

export default function ConfidentialitySoonPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Confidentiality"
        description="Planned extension of the lab beyond Security."
      />
      <div className="coming-soon">
        <StatusBadge value="soon" label="Coming soon" />
        <p style={{ margin: 0, maxWidth: "55ch" }}>
          Confidentiality criteria and controls are intentionally deferred for a later
          iteration of this portfolio lab.
        </p>
      </div>
    </div>
  );
}
