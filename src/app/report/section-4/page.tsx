import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import { StatusBadge } from "@/components/StatusBadge";
import { getControls, getCriteria, getReportSection, getSeriesList } from "@/lib/content";

export default function Section4IndexPage() {
  const intro = getReportSection("section-4");
  const { criteria } = getCriteria();
  const series = getSeriesList();
  const controls = getControls();

  return (
    <div className="stack">
      <PageHeader title={intro.title} />
      <article className="panel">
        <Prose source={intro.body} />
      </article>

      <section className="panel stack-sm">
        <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
          Browse by series
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
          {series.map((s) => (
            <Link key={s} href={`/report/section-4/${s}`} className="badge" style={{ textDecoration: "none" }}>
              {s}
            </Link>
          ))}
        </div>
      </section>

      <section className="panel stack-sm">
        <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
          Control testing summary
        </h2>
        <table className="data-table">
          <thead>
            <tr>
              <th>Control</th>
              <th>Criteria</th>
              <th>Result</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {controls.map((c) => {
              const tested = (c.tests?.length ?? 0) > 0;
              const deviation = c.tests?.some((t) => t.result === "deviation");
              return (
                <tr key={c.id}>
                  <td>
                    <div className="mono">{c.id}</div>
                    <div>{c.title}</div>
                  </td>
                  <td className="mono text-sm">{c.maps.soc2.join(", ")}</td>
                  <td>
                    {tested ? (
                      <StatusBadge
                        value={deviation ? "deviation" : "pass"}
                        label={deviation ? "Deviation" : "Pass"}
                      />
                    ) : (
                      <StatusBadge value="soon" label="Listed" />
                    )}
                  </td>
                  <td>
                    <Link href={`/controls/${c.id}`}>Open</Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="muted text-sm" style={{ margin: 0 }}>
          {criteria.length} Security criteria in the proposed 2027 common criteria set for this lab.
        </p>
      </section>
    </div>
  );
}
