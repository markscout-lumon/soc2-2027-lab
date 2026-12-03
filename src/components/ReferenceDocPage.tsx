import Link from "next/link";
import { MarkdownDocument } from "@/components/MarkdownDocument";
import { PageHeader } from "@/components/PageHeader";
import type { ReferenceDoc } from "@/lib/reference";

export function ReferenceDocPage({ doc }: { doc: ReferenceDoc }) {
  return (
    <div className="stack doc-page">
      <PageHeader title={doc.title} description={doc.summary} />

      <div className="doc-toolbar">
        <a className="button-link" href={doc.downloadHref} download>
          {doc.downloadLabel}
        </a>
        <Link href="/criteria" className="text-sm">
          All criteria docs
        </Link>
      </div>

      <aside className="doc-meta panel">
        <p className="muted text-sm" style={{ margin: 0 }}>
          Educational extract for reviewing and discussing the AICPA exposure draft.
          Not an official AICPA publication. Not for sale. Attribute excerpts to the
          American Institute of Certified Public Accountants.
        </p>
        {doc.meta.draft_date || doc.meta.comments_due || doc.meta.effective ? (
          <dl className="meta-grid" style={{ marginTop: "0.85rem" }}>
            {doc.meta.draft_date ? (
              <div>
                <dt>Draft date</dt>
                <dd>{doc.meta.draft_date}</dd>
              </div>
            ) : null}
            {doc.meta.comments_due ? (
              <div>
                <dt>Comments due</dt>
                <dd>{doc.meta.comments_due}</dd>
              </div>
            ) : null}
            {doc.meta.effective ? (
              <div>
                <dt>If finalized</dt>
                <dd>{doc.meta.effective}</dd>
              </div>
            ) : null}
          </dl>
        ) : null}
      </aside>

      <MarkdownDocument source={doc.body} />
    </div>
  );
}
