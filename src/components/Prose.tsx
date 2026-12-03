function escapeHtml(text: string) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

/** Minimal markdown-ish renderer for report YAML bodies (headings, paragraphs, tables, lists). */
export function Prose({ source }: { source: string }) {
  const blocks = source.trim().split(/\n{2,}/);
  return (
    <div className="prose">
      {blocks.map((block, i) => {
        const lines = block.split("\n");
        if (lines[0]?.startsWith("### ")) {
          return (
            <h3 key={i}>{lines[0].slice(4)}</h3>
          );
        }
        if (lines[0]?.startsWith("## ")) {
          return (
            <h2 key={i}>{lines[0].slice(3)}</h2>
          );
        }
        if (lines.every((l) => l.trim().startsWith("|"))) {
          const rows = lines
            .filter((l) => !/^\|\s*-+/.test(l))
            .map((l) =>
              l
                .split("|")
                .slice(1, -1)
                .map((c) => c.trim()),
            );
          const [head, ...body] = rows;
          return (
            <table key={i} className="data-table">
              <thead>
                <tr>
                  {head?.map((c) => (
                    <th key={c}>{c}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {body.map((row, ri) => (
                  <tr key={ri}>
                    {row.map((c, ci) => (
                      <td key={ci} dangerouslySetInnerHTML={{ __html: inline(c) }} />
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          );
        }
        if (lines.every((l) => /^[-*]|\d+\./.test(l.trim()) || l.trim() === "")) {
          return (
            <ul key={i}>
              {lines
                .filter((l) => l.trim())
                .map((l, li) => (
                  <li
                    key={li}
                    dangerouslySetInnerHTML={{
                      __html: inline(l.replace(/^[-*]\s+|\d+\.\s+/, "")),
                    }}
                  />
                ))}
            </ul>
          );
        }
        return (
          <p
            key={i}
            dangerouslySetInnerHTML={{
              __html: lines.map(inline).join("<br />"),
            }}
          />
        );
      })}
    </div>
  );
}

function inline(text: string) {
  return escapeHtml(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(
      /\[(.+?)\]\((https?:\/\/.+?)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>',
    )
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}
