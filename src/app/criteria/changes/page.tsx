import Link from "next/link";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";

const FIRM_NOTES = [
  {
    firm: "Baker Tilly",
    href: "https://www.bakertilly.com/insights/soc-2-trust-services-criteria-2027-changes",
    takeaways: [
      "Treats the update as structural, not cosmetic: remapping existing controls is expected work.",
      "Highlights change management splitting into infrastructure, acquired software, and internally developed software.",
      "Calls out vendor management as its own common-criteria series with more third-party and AI-component attention.",
      "Frames AI as integrated through points of focus, not a separate mandatory AI program.",
      "Urges a gap assessment and AI inventory now, while monitoring the final text after comments.",
    ],
  },
  {
    firm: "HBK",
    href: "https://hbkgroup.com/insights/proposed-2027-soc-2-trust-services-criteria/",
    takeaways: [
      "Emphasizes the move away from COSO-principle numbering and the risk of assuming old CC numbers still mean the same thing.",
      "Stresses inventorying AI agents, service accounts, and unsanctioned tools before examinations under any final 2027 text.",
      "Keeps the reminder that points of focus illustrate application and are not a universal checklist.",
    ],
  },
  {
    firm: "Crowe",
    href: "https://www.linkedin.com/posts/jaclyn-dettloff_aicpa-exposure-drafts-proposed-2027-soc-activity-7521011514930016257-JYq8",
    takeaways: [
      "Public commentary from Crowe practitioners stresses stronger risk-program and vendor-management expectations.",
      "Crowe’s November 2026 financial-institution briefing flags the proposal as relevant for firms that rely on SOC 2 when overseeing technology providers.",
    ],
  },
  {
    firm: "Deloitte Tohmatsu (Japan)",
    href: "https://www.deloitte.com/jp/ja/services/audit-assurance/perspectives/soc2-tsc.html",
    takeaways: [
      "Summarizes the cut from 61 to 50 criteria and common criteria from 33 to 20 (CC1–CC8).",
      "Notes that the five Trust Services Categories remain, with consolidation of overlapping concepts and clearer wording.",
    ],
  },
] as const;

export default function CriteriaChangesPage() {
  return (
    <div className="stack">
      <PageHeader
        title="Changes from 2017"
        description="How the proposed 2027 Trust Services Criteria differ from the 2017 criteria (with 2022 points of focus), guided by what audit firms are emphasizing publicly. Lab opinion follows. Description Criteria are not covered here."
      />

      <Reveal>
        <aside className="doc-meta-banner">
          <p className="doc-meta-kicker">Proposal status</p>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            Exposure draft dated October 27, 2026. Comments requested by January 15,
            2027. If finalized, effective for engagements beginning on or after
            December 31, 2027, with early implementation permitted. Official materials:{" "}
            <a
              href="https://www.aicpa-cima.com/news/article/aicpa-proposes-update-of-soc-2-r-trust-services-criteria-to-enhance-the-relevance-usability-and-value-of-cpas-reports"
              target="_blank"
              rel="noopener noreferrer"
            >
              AICPA announcement
            </a>
            .
          </p>
        </aside>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Headline differences</h2>
          <table className="data-table">
            <thead>
              <tr>
                <th>Topic</th>
                <th>2017</th>
                <th>Proposed 2027</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Total criteria</td>
                <td>61</td>
                <td>50</td>
              </tr>
              <tr>
                <td>Common criteria (Security)</td>
                <td>33 across CC1–CC9</td>
                <td>20 across CC1–CC8</td>
              </tr>
              <tr>
                <td>Availability</td>
                <td>3 (A1.1–A1.3)</td>
                <td>4 (A1.1–A1.4)</td>
              </tr>
              <tr>
                <td>Confidentiality</td>
                <td>2 (C1.1–C1.2)</td>
                <td>3 (C1.1–C1.3)</td>
              </tr>
              <tr>
                <td>Processing Integrity</td>
                <td>5</td>
                <td>5 (same count; short titles and AI points of focus)</td>
              </tr>
              <tr>
                <td>Privacy</td>
                <td>18</td>
                <td>18 (P3.2 moves to P2.2)</td>
              </tr>
              <tr>
                <td>COSO framing</td>
                <td>CC1–CC5 mapped to 17 COSO principles</td>
                <td>COSO references dropped; SOC 2–specific structure</td>
              </tr>
              <tr>
                <td>AI</td>
                <td>Limited explicit AI language</td>
                <td>AI in points of focus across many criteria; no AI criterion</td>
              </tr>
              <tr>
                <td>Change management</td>
                <td>One broad CC8.1</td>
                <td>Three criteria: infrastructure, acquired, internal software</td>
              </tr>
              <tr>
                <td>Vendor management</td>
                <td>Under CC9 risk mitigation</td>
                <td>Own CC8 series</td>
              </tr>
            </tbody>
          </table>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">What firms are emphasizing</h2>
          <p className="muted text-sm" style={{ margin: 0, maxWidth: "65ch" }}>
            Summaries below are our reading of public firm articles and posts. They are
            not the firms’ formal opinions on any engagement, and they are not AICPA
            guidance.
          </p>
          <div className="stack">
            {FIRM_NOTES.map((note) => (
              <article key={note.firm} className="firm-quote">
                <h3 className="section-title" style={{ fontSize: "16px" }}>
                  {note.firm}
                </h3>
                <ul style={{ margin: "12px 0 0", paddingLeft: "24px" }}>
                  {note.takeaways.map((item) => (
                    <li key={item} style={{ margin: "8px 0" }}>
                      {item}
                    </li>
                  ))}
                </ul>
                <cite>
                  Source:{" "}
                  <a href={note.href} target="_blank" rel="noopener noreferrer">
                    {note.firm} public write-up
                  </a>
                </cite>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="stack-sm">
          <h2 className="section-title">Lab reading</h2>
          <div className="prose">
            <p>
              The firms align on a few points that matter for planning. First, count
              reduction does not mean less work: Baker Tilly and HBK both warn that
              familiar criterion numbers will point at different subjects, so control
              matrices keyed to 2017 IDs need a content-based remap. Second, the
              operational hotspots are change management (now three paths), vendor
              management (elevated to its own series), and clearer encryption and
              vulnerability criteria inside the new CC5 series.
            </p>
            <p>
              Third, AI is real but not a bolt-on category. Firm commentary and the
              AICPA announcement agree that AI shows up in points of focus under risk,
              access, operations, change, vendor, and selected category criteria. That
              matches how this lab treats AI: explain points of focus, list criteria,
              and keep the mock Security narrative on common criteria without pasting
              draft PoF text.
            </p>
            <p>
              Fourth, Security-only reports should watch the old CC9.1 business-disruption
              planning language. Secondary analyses note that resilience planning now
              sits primarily under Availability (A1.3). If customer commitments depend on
              continuity, firms will likely ask whether Availability belongs in scope.
            </p>
            <p>
              Our working opinion for this educational lab: prepare inventories (AI
              components, vendors, control-to-criterion maps) against the proposal, keep
              producing 2017-based evidence until a CPA firm names the version for a
              given engagement, and treat finalization after the January 15, 2027 comment
              deadline as the moment to freeze remaps. Description Criteria stay out of
              this lab’s published materials.
            </p>
          </div>
        </section>
      </Reveal>

      <p className="muted text-sm" style={{ margin: 0 }}>
        <Link href="/criteria">Back to criteria lists</Link>
        {" · "}
        <Link href="/criteria/security">Security list</Link>
      </p>
    </div>
  );
}
