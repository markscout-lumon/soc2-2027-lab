import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";

export default function ChangesIndexPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Changes from the 2017 editions"
        description="High-level differences between the 2017 Trust Services Criteria (with 2022 points of focus) / prior description criteria and the proposed 2027 exposure drafts, based on the clean drafts and redlined editions."
      />
      <ul className="stack-sm" style={{ paddingLeft: "1.15rem", margin: 0 }}>
        <li>
          <Link href="/criteria/changes/trust-services">
            Trust Services Criteria vs 2017
          </Link>
        </li>
        <li>
          <Link href="/criteria/changes/description">
            Description Criteria vs prior edition
          </Link>
        </li>
      </ul>
    </div>
  );
}
