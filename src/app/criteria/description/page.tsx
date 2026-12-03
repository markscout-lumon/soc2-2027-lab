import { ReferenceDocPage } from "@/components/ReferenceDocPage";
import { getReferenceDoc } from "@/lib/reference";

export default function DescriptionCriteriaPage() {
  return <ReferenceDocPage doc={getReferenceDoc("description")} />;
}
