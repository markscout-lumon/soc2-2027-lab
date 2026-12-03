import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { controlsForCriterion, getCriteria } from "@/lib/content";

export default function SecurityFrameworkPage() {
  const { disclaimer, criteria } = getCriteria();
  const series = [...new Set(criteria.map((c) => c.series))];

  return (
    <div className="stack">
      <PageHeader
        title="Security · proposed 2027 common criteria"
        description="CC1–CC8 coverage for the praeparo.ai Type 2 examination narrative."
      />
      <p className="muted text-sm panel">{disclaimer}</p>
      {series.map((s) => {
        const items = criteria.filter((c) => c.series === s);
        return (
          <section key={s} className="panel stack-sm">
            <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
              <h2 className="brand-serif" style={{ margin: 0, fontSize: "1.25rem" }}>
                {s}
              </h2>
              <Link href={`/report/section-4/${s}`} className="text-sm">
                Section 4 · {s}
              </Link>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Criterion</th>
                  <th>Title</th>
                  <th>Mapped controls</th>
                </tr>
              </thead>
              <tbody>
                {items.map((c) => {
                  const mapped = controlsForCriterion(c.id);
                  return (
                    <tr key={c.id}>
                      <td className="mono">{c.id}</td>
                      <td>
                        <div>{c.title}</div>
                        <div className="muted text-sm">{c.summary}</div>
                      </td>
                      <td>
                        {mapped.length === 0 ? (
                          <span className="muted text-sm">—</span>
                        ) : (
                          mapped.map((ctrl) => (
                            <Link
                              key={ctrl.id}
                              href={`/controls/${ctrl.id}`}
                              className="mono text-sm"
                              style={{ marginRight: "0.55rem" }}
                            >
                              {ctrl.id}
                            </Link>
                          ))
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </section>
        );
      })}
    </div>
  );
}
