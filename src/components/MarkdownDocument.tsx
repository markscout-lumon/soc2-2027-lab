import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export function MarkdownDocument({ source }: { source: string }) {
  return (
    <article className="doc">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: ({ children }) => <h1 className="doc-title">{children}</h1>,
          h2: ({ children }) => <h2 className="doc-section">{children}</h2>,
          h3: ({ children }) => <h3 className="doc-criterion">{children}</h3>,
          h4: ({ children }) => <h4 className="doc-subhead">{children}</h4>,
          p: ({ children }) => <p className="doc-p">{children}</p>,
          ul: ({ children }) => <ul className="doc-list">{children}</ul>,
          ol: ({ children }) => <ol className="doc-list">{children}</ol>,
          li: ({ children }) => <li>{children}</li>,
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
