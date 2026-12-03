import { ReferenceDocPage } from "@/components/ReferenceDocPage";
import { getReferenceDoc } from "@/lib/reference";

export default function TrustServicesCriteriaPage() {
  return <ReferenceDocPage doc={getReferenceDoc("trust-services")} />;
}
