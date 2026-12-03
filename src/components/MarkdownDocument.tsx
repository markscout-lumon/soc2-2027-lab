import { Children, isValidElement, type ReactNode } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function flattenText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(flattenText).join("");
  if (isValidElement(node)) {
    const props = node.props as { children?: ReactNode };
    return flattenText(props.children);
  }
  return "";
}

function slugify(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function CriterionHeading({ children }: { children: ReactNode }) {
  const raw = flattenText(children).trim();
  const match = raw.match(/^(CC\d+(?:\.\d+)?|DC\d+)\s*[—–-]\s*(.+)$/i);
  if (match) {
    return (
      <h3 className="doc-criterion" id={slugify(match[1])}>
        <span className="doc-criterion-id">{match[1].toUpperCase()}</span>
        <span className="doc-criterion-title">{match[2]}</span>
      </h3>
    );
  }
  return <h3 className="doc-criterion">{children}</h3>;
}

function PointOfFocusItem({ children }: { children: ReactNode }) {
  const nodes = Children.toArray(children);
  const first = nodes[0];
  if (isValidElement(first) && first.type === "strong") {
    const title = flattenText((first.props as { children?: ReactNode }).children).trim();
    const rest = flattenText(nodes.slice(1))
      .replace(/^\s*[—–-]\s*/, "")
      .trim();
    if (title && rest) {
      return (
        <li className="doc-pof-card">
          <div className="doc-pof-title">{title}</div>
          <p className="doc-pof-body">{rest}</p>
        </li>
      );
    }
  }

  const raw = flattenText(children);
  const match = raw.match(/^([\s\S]+?)\s+[—–-]\s+([\s\S]+)$/);
  if (match) {
    return (
      <li className="doc-pof-card">
        <div className="doc-pof-title">{match[1].trim()}</div>
        <p className="doc-pof-body">{match[2].trim()}</p>
      </li>
    );
  }

  return <li className="doc-pof-card doc-pof-card-plain">{children}</li>;
}

function DocParagraph({ children }: { children: ReactNode }) {
  const text = flattenText(children).trim().toLowerCase();
  if (text === "points of focus" || text.startsWith("points of focus")) {
    return <p className="doc-pof-label">Points of focus</p>;
  }
  return <p className="doc-p">{children}</p>;
}

export function MarkdownDocument({ source }: { source: string }) {
  return (
    <article className="doc">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="doc-title">{children}</h1>,
          h2: ({ children }) => {
            const text = flattenText(children);
            return (
              <h2 className="doc-section" id={slugify(text)}>
                <span className="doc-section-label">{children}</span>
              </h2>
            );
          },
          h3: ({ children }) => <CriterionHeading>{children}</CriterionHeading>,
          h4: ({ children }) => <h4 className="doc-subhead">{children}</h4>,
          p: ({ children }) => <DocParagraph>{children}</DocParagraph>,
          ul: ({ children }) => <ul className="doc-list">{children}</ul>,
          ol: ({ children }) => <ol className="doc-list">{children}</ol>,
          li: ({ children }) => <PointOfFocusItem>{children}</PointOfFocusItem>,
          strong: ({ children }) => <strong>{children}</strong>,
          em: ({ children }) => <em>{children}</em>,
          hr: () => <hr className="doc-rule" />,
          blockquote: ({ children }) => (
            <blockquote className="doc-callout">{children}</blockquote>
          ),
          code: ({ children, className }) => {
            const isBlock = Boolean(className);
            if (isBlock) {
              return <code className={className}>{children}</code>;
            }
            return <code className="doc-code">{children}</code>;
          },
          a: ({ href, children }) => (
            <a href={href} target="_blank" rel="noopener noreferrer">
              {children}
            </a>
          ),
        }}
      >
        {source}
      </ReactMarkdown>
    </article>
  );
}
