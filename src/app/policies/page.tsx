import { PageHeader } from "@/components/PageHeader";
import { getPolicies, readPolicyMarkdown, readRego } from "@/lib/content";

export default function PoliciesPage() {
  const { policies, rego } = getPolicies();

  return (
    <div className="stack">
      <PageHeader
        title="Policies & Rego"
        description="Written security policies alongside policy-as-code samples the agent proposes for human review."
      />

      {policies.map((p) => (
        <section key={p.id} className="panel stack-sm">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
            <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
              {p.title}
            </h2>
            <span className="mono text-sm muted">{p.id}</span>
          </div>
          <p className="muted text-sm" style={{ margin: 0 }}>
            Owner {p.owner} · Reviewed {p.reviewedAt}
          </p>
          <pre className="code-block" style={{ whiteSpace: "pre-wrap" }}>
            {readPolicyMarkdown(p.path)}
          </pre>
        </section>
      ))}

      {rego.map((r) => (
        <section key={r.id} className="panel stack-sm">
          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
            <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
              {r.title}
            </h2>
            <span className="mono text-sm muted">{r.id}</span>
          </div>
          <p className="muted text-sm" style={{ margin: 0 }}>
            Controls {r.controlIds.join(", ")} · Last PR {r.lastPr}
          </p>
          <pre className="code-block">{readRego(r.path)}</pre>
        </section>
      ))}
    </div>
  );
}
