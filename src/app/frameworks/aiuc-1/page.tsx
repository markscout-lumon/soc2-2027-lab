import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";

export default function AiucSoonPage() {
  return (
    <div className="stack">
      <PageHeader
        title="AIUC-1"
        description="Agent security certification narrative planned for a later release."
      />
      <div className="coming-soon">
        <StatusBadge value="soon" label="Coming soon" />
        <p style={{ margin: 0, maxWidth: "55ch" }}>
          An AIUC-1 Statement of Applicability and requirement mapping will land here.
          The praeparo.ai agent story in Section 3 already sets up the capabilities that
          AIUC-1 would evaluate (data access, unauthorized actions, logging, reliability).
        </p>
      </div>
    </div>
  );
}
