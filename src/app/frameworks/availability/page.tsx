import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";

export default function AvailabilitySoonPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Availability"
        description="Planned extension of the lab beyond Security."
      />
      <div className="coming-soon">
        <StatusBadge value="soon" label="Coming soon" />
        <p style={{ margin: 0, maxWidth: "55ch" }}>
          Availability criteria and controls are intentionally deferred. The platform
          structure is ready so this page can grow into a full A1 series mapping later
          without redesigning navigation.
        </p>
      </div>
    </div>
  );
}
