import Link from "next/link";
import { MarkdownDocument } from "@/components/MarkdownDocument";
import { PageHeader } from "@/components/PageHeader";
import type { ReferenceDoc } from "@/lib/reference";

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function extractSeries(body: string) {
  return [...body.matchAll(/^##\s+(.+)$/gm)]
    .map((match) => match[1].trim())
    .filter((title) => !/attribution|notice/i.test(title));
}

export function ReferenceDocPage({ doc }: { doc: ReferenceDoc }) {
  const series = extractSeries(doc.body);

  return (
    <div className="stack doc-page">
      <header className="doc-masthead">
        <PageHeader title={doc.title} description={doc.summary} />
        <div className="doc-toolbar">
          <a className="button-link" href={doc.downloadHref} download>
            {doc.downloadLabel}
          </a>
          <Link href="/criteria" className="text-sm">
            All criteria docs
          </Link>
        </div>
      </header>

      <aside className="doc-meta">
        <div className="doc-meta-banner">
          <p className="doc-meta-kicker">Exposure draft extract</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            For reviewing and discussing the AICPA draft. Not an official AICPA
            publication. Not for sale. Attribute excerpts to the American Institute of
            Certified Public Accountants.
          </p>
        </div>
        {doc.meta.draft_date || doc.meta.comments_due || doc.meta.effective ? (
          <div className="doc-meta-chips">
            {doc.meta.draft_date ? (
              <div className="doc-chip">
                <span className="doc-chip-label">Draft</span>
                <span className="doc-chip-value">{doc.meta.draft_date}</span>
              </div>
            ) : null}
            {doc.meta.comments_due ? (
              <div className="doc-chip">
                <span className="doc-chip-label">Comments due</span>
                <span className="doc-chip-value">{doc.meta.comments_due}</span>
              </div>
            ) : null}
            {doc.meta.effective ? (
              <div className="doc-chip">
                <span className="doc-chip-label">If finalized</span>
                <span className="doc-chip-value">{doc.meta.effective}</span>
              </div>
            ) : null}
          </div>
        ) : null}
      </aside>

      {series.length > 1 ? (
        <nav className="doc-jump" aria-label="Sections in this document">
          <p className="doc-jump-label">On this page</p>
          <ul className="doc-jump-list">
            {series.map((title) => (
              <li key={title}>
                <a href={`#${slugify(title)}`}>{title}</a>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <MarkdownDocument source={doc.body} />
    </div>
  );
}
