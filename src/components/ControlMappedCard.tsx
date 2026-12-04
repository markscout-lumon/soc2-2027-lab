import Link from "next/link";
import type { Control } from "@/lib/schema";
import { StatusBadge } from "./StatusBadge";

function ArtifactBlock({
  kind,
  title,
  summary,
  body,
}: {
  kind: string;
  title: string;
  summary: string;
  body?: string;
}) {
  return (
    <details className="control-artifact">
      <summary>
        <span className="mono text-sm">{kind}</span>
        <span>{title}</span>
      </summary>
      <p className="muted text-sm control-artifact-summary">{summary}</p>
      {body ? <pre className="control-artifact-body">{body}</pre> : null}
    </details>
  );
}

export function ControlMappedCard({ control }: { control: Control }) {
  return (
    <article className="control-mapped-card">
      <header className="control-mapped-head">
        <div>
          <Link href={`/controls/${control.id}/`} className="mono">
            {control.id}
          </Link>
          <h3 className="control-mapped-title">{control.title}</h3>
        </div>
        <div className="control-mapped-meta">
          <StatusBadge value={control.type} />
          <span className="muted text-sm">
            {control.owner} · {control.frequency}
          </span>
        </div>
      </header>

      <div className="control-mapped-block">
        <p className="doc-meta-kicker">Control language</p>
        <p className="control-mapped-copy">{control.language}</p>
      </div>

      {control.auditorTest ? (
        <div className="control-mapped-block">
          <p className="doc-meta-kicker">Auditor test</p>
          <p className="control-mapped-copy">{control.auditorTest}</p>
        </div>
      ) : null}

      {control.evidence.length > 0 ? (
        <div className="control-mapped-block">
          <p className="doc-meta-kicker">Evidence collected</p>
          <div className="control-artifact-list">
            {control.evidence.map((item) => (
              <ArtifactBlock
                key={`${item.kind}-${item.title}`}
                kind={item.kind}
                title={item.title}
                summary={item.summary}
                body={item.body}
              />
            ))}
          </div>
        </div>
      ) : null}

      {control.policyAsCode ? (
        <div className="control-mapped-block">
          <p className="doc-meta-kicker">Policy as code</p>
          <pre className="control-artifact-body">{control.policyAsCode}</pre>
        </div>
      ) : null}

      {control.rego ? (
        <div className="control-mapped-block">
          <p className="doc-meta-kicker">Rego test</p>
          <pre className="control-artifact-body">{control.rego}</pre>
        </div>
      ) : null}

      {control.terraform ? (
        <div className="control-mapped-block">
          <p className="doc-meta-kicker">Terraform</p>
          <pre className="control-artifact-body">{control.terraform}</pre>
        </div>
      ) : null}
    </article>
  );
}
