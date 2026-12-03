import { ReferenceDocPage } from "@/components/ReferenceDocPage";
import { getReferenceDoc } from "@/lib/reference";

export default function DcChangesPage() {
  return <ReferenceDocPage doc={getReferenceDoc("changes-dc")} />;
}