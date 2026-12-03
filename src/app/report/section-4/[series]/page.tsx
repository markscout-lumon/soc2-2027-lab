import Link from "next/link";
import { notFound } from "next/navigation";
import { EvidenceDropdown } from "@/components/EvidenceDropdown";
import { PageHeader } from "@/components/PageHeader";
import { StatusBadge } from "@/components/StatusBadge";
import {
  controlsForCriterion,
  getCriteria,
  getEvidenceById,
  getSeriesList,
} from "@/lib/content";

export function generateStaticParams() {
  return getSeriesList().map((series) => ({ series }));
}

export default async function Section4SeriesPage({
  params,
}: {
  params: Promise<{ series: string }>;
}) {
  const { series } = await params;
  const { criteria } = getCriteria();
  const seriesCriteria = criteria.filter((c) => c.series === series);
  if (seriesCriteria.length === 0) notFound();

  return (
    <div className="stack">
      <PageHeader
        title={`Section 4 · ${series}`}
        description="Criteria, related controls, auditor tests, evidence dropdowns, and conclusions."
      />
      <p className="text-sm">
        <Link href="/report/section-4">← All of Section 4</Link>
      </p>

      {seriesCriteria.map((criterion) => {
        const mapped = controlsForCriterion(criterion.id);
        return (
          <section key={criterion.id} className="panel stack">
            <div>
              <div className="mono text-sm muted">{criterion.id}</div>
              <h2 className="section-title" style={{ margin: "0.2rem 0 0.35rem", fontSize: "1.35rem" }}>
                {criterion.title}
              </h2>
              <p className="muted" style={{ margin: 0 }}>
                {criterion.summary}
              </p>
            </div>

            {mapped.length === 0 ? (
              <p className="muted text-sm">No controls mapped to this criterion in the current library.</p>
            ) : (
              mapped.map((control) => (
                <div key={control.id} className="stack-sm" style={{ borderTop: "1px solid var(--line)", paddingTop: "0.85rem" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                    <div>
                      <Link href={`/controls/${control.id}`} className="mono">
                        {control.id}
                      </Link>
                      <div>{control.title}</div>
                    </div>
                    <StatusBadge value={control.type} />
                  </div>

                  {(control.tests?.length ?? 0) === 0 ? (
                    <p className="muted text-sm" style={{ margin: 0 }}>
                      Control listed; full evidence package forthcoming.
                    </p>
                  ) : (
                    control.tests?.map((test, i) => {
                      const evidence = test.evidenceIds
                        .map((id) => getEvidenceById(id))
                        .filter(Boolean);
                      return (
                        <div key={i} className="stack-sm">
                          <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                            <strong>Test of operating effectiveness</strong>
                            <StatusBadge
                              value={test.result}
                              label={test.result === "pass" ? "Pass" : "Deviation"}
                            />
                          </div>
                          <p style={{ margin: 0 }}>{test.procedure}</p>
                          <p className="muted text-sm" style={{ margin: 0 }}>
                            Sample: {test.sampleSize}
                          </p>
                          <EvidenceDropdown
                            items={evidence as NonNullable<(typeof evidence)[number]>[]}
                          />
                          <p style={{ margin: 0 }}>
                            <strong>Conclusion:</strong> {test.conclusion}
                          </p>
                          {test.deviation ? (
                            <p className="text-sm" style={{ margin: 0 }}>
                              <strong>Deviation:</strong> {test.deviation}
                            </p>
                          ) : null}
                        </div>
                      );
                    })
                  )}
                </div>
              ))
            )}
          </section>
        );
      })}
    </div>
  );
}
