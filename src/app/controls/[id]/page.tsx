import Link from "next/link";
import { notFound } from "next/navigation";
import { ControlMappedCard } from "@/components/ControlMappedCard";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getControl, getControls } from "@/lib/content";

export function generateStaticParams() {
  return getControls().map((c) => ({ id: c.id }));
}

export default async function ControlDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const control = getControl(id);
  if (!control) notFound();

  return (
    <div className="stack">
      <PageHeader
        title={`${control.id} · ${control.title}`}
        description={control.language}
      />

      <section className="panel">
        <dl className="meta-grid">
          <div>
            <dt>NIST family</dt>
            <dd className="mono">{control.nistFamily}</dd>
          </div>
          <div>
            <dt>Owner</dt>
            <dd>{control.owner}</dd>
          </div>
          <div>
            <dt>Frequency</dt>
            <dd>{control.frequency}</dd>
          </div>
          <div>
            <dt>Type</dt>
            <dd>
              <StatusBadge value={control.type} />
            </dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>
              <StatusBadge value={control.status} />
            </dd>
          </div>
          <div>
            <dt>Labels</dt>
            <dd>{control.labels.join(", ") || "—"}</dd>
          </div>
          <div>
            <dt>2027 criteria</dt>
            <dd className="mono">
              {control.maps.soc2.map((cid) => (
                <Link
                  key={cid}
                  href={`/testing/${cid.split(".")[0]}/#${cid}`}
                  style={{ marginRight: "0.6rem" }}
                >
                  {cid}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      <ControlMappedCard control={control} />

      <p className="muted text-sm" style={{ margin: 0 }}>
        <Link href="/controls/">Control library</Link>
        {" · "}
        <Link href="/testing/">Testing Criterion</Link>
        {" · "}
        <Link href="/report/section-4/">Section 4</Link>
      </p>
    </div>
  );
}
