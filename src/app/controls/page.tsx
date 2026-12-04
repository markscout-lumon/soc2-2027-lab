import { ControlsLibraryTable } from "@/components/ControlsLibraryTable";
import { PageHeader } from "@/components/PageHeader";
import { getControls } from "@/lib/content";

export default function ControlsPage() {
  const controls = getControls();

  return (
    <div className="stack">
      <PageHeader
        title="Control library"
        description="NIST SP 800-53 Rev. 5 control IDs mapped to proposed 2027 Trust Services Criteria. Sort any column, search text, and filter by type, status, family, or label. CC1 is populated; later series come criterion by criterion."
      />
      <ControlsLibraryTable controls={controls} />
    </div>
  );
}
