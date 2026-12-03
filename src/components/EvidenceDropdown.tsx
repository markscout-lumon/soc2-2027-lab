import type { Evidence } from "@/lib/schema";

export function EvidenceDropdown({ items }: { items: Evidence[] }) {
  if (items.length === 0) {
    return (
      <p className="muted text-sm">Evidence package forthcoming for this control.</p>
    );
  }

  return (
    <div className="stack-sm">
      {items.map((ev) => (
        <details key={ev.id} className="evidence">
          <summary>
            <span className="mono text-sm">{ev.id}</span>
            <span>{ev.title}</span>
            <span className="muted text-sm">{ev.sourceSystem}</span>
          </summary>
          <div className="evidence-body">
            <p className="text-sm">{ev.summary}</p>
            <dl className="meta-grid">
              <div>
                <dt>Collected</dt>
                <dd className="mono">{ev.collectedAt}</dd>
              </div>
              <div>
                <dt>Kind</dt>
                <dd className="mono">{ev.kind}</dd>
              </div>
              <div>
                <dt>Hash</dt>
                <dd className="mono break-all">{ev.hash}</dd>
              </div>
            </dl>
            <pre className="code-block">{ev.body}</pre>
          </div>
        </details>
      ))}
    </div>
  );
}
