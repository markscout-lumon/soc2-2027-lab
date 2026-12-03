import { ReferenceDocPage } from "@/components/ReferenceDocPage";
import { getReferenceDoc } from "@/lib/reference";

export default function TscChangesPage() {
  return <ReferenceDocPage doc={getReferenceDoc("changes-tsc")} />;
}
