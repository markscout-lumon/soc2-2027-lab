import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Prose } from "@/components/Prose";
import {
  getControls,
  getCriteria,
  getReportSection,
  getSeriesList,
} from "@/lib/content";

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
            <Link
              key={s}
              href={`/report/section-4/${s}/`}
              className="badge"
              style={{ textDecoration: "none" }}
            >
              {s}
            </Link>
          ))}
        </div>
      </section>

      <section className="panel stack-sm">
        <h2 className="section-title" style={{ margin: 0, fontSize: "1.25rem" }}>
          Controls linked in this examination
        </h2>
        {controls.length === 0 ? (
          <p className="muted text-sm" style={{ margin: 0 }}>
            No controls are mapped yet. Section 4 series pages show a placeholder
            until controls are linked from the library.
          </p>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th>Control</th>
                <th>Criteria</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {controls.map((c) => (
                <tr key={c.id}>
                  <td>
                    <div className="mono">{c.id}</div>
                    <div>{c.title}</div>
                  </td>
                  <td className="mono text-sm">{c.maps.soc2.join(", ")}</td>
                  <td>
                    <Link href={`/controls/${c.id}/`}>Open</Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <p className="muted text-sm" style={{ margin: 0 }}>
          {criteria.length} Security criteria in the proposed 2027 common criteria
          set for this lab. Detail lives under{" "}
          <Link href="/testing/">Testing Criterion</Link>.
        </p>
      </section>
    </div>
  );
}
