import Link from "next/link";
import { notFound } from "next/navigation";
import { EvidenceDropdown } from "@/components/EvidenceDropdown";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import { getControl, getControls, getEvidenceById } from "@/lib/content";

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
      <PageHeader title={`${control.id} · ${control.title}`} description={control.description} />

      <section className="panel">
        <dl className="meta-grid">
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
            <dt>2027 criteria</dt>
            <dd className="mono">
              {control.maps.soc2.map((cid) => (
                <Link
                  key={cid}
                  href={`/report/section-4/${cid.split(".")[0]}`}
                  style={{ marginRight: "0.6rem" }}
                >
                  {cid}
                </Link>
              ))}
            </dd>
          </div>
        </dl>
      </section>

      {(control.tests ?? []).length === 0 ? (
        <section className="panel">
          <p className="muted" style={{ margin: 0 }}>
            This control is mapped in the library. A full auditor evidence package can be added in a later lab iteration.
          </p>
        </section>
      ) : (
        control.tests?.map((test, idx) => {
          const evidence = test.evidenceIds
            .map((eid) => getEvidenceById(eid))
            .filter(Boolean);
          return (
            <section key={idx} className="panel stack">
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <h2 className="section-title" style={{ margin: 0, fontSize: "1.35rem" }}>
                  Auditor test
                </h2>
                <StatusBadge
                  value={test.result}
                  label={test.result === "pass" ? "Pass" : "Deviation"}
                />
              </div>
              <p>{test.procedure}</p>
              <p className="muted text-sm">Sample: {test.sampleSize}</p>
              <h3 style={{ margin: 0, fontSize: "1rem" }}>Evidence artifacts</h3>
              <EvidenceDropdown items={evidence as NonNullable<(typeof evidence)[number]>[]} />
              <div>
                <h3 style={{ margin: "0 0 0.35rem", fontSize: "1rem" }}>Conclusion</h3>
                <p style={{ margin: 0 }}>{test.conclusion}</p>
                {test.deviation ? (
                  <p className="text-sm" style={{ marginTop: "0.65rem" }}>
                    <strong>Deviation:</strong> {test.deviation}
                  </p>
                ) : null}
              </div>
              <p className="text-sm muted" style={{ margin: 0 }}>
                Also appears in{" "}
                <Link href="/report/section-4">Section 4</Link> of the mock report.
              </p>
            </section>
          );
        })
      )}
    </div>
  );
}
