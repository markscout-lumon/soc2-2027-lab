# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4. Content lives in YAML under `content/`. Deployed as a static export to Cloudflare Pages.

## Users

GRC engineers, IT auditors, and hiring managers reviewing Mark Janowski’s portfolio. They want to see how a modern SOC 2 Type 2 examination (proposed 2027 Trust Services Criteria, Security) looks when paired with a Drata/Vanta-style control platform — including Terraform, GitHub, and an internal GRC agent story.

## Product Purpose

Interactive lab showcase for fictitious company **praeparo.ai**: an internal GRC engineering agent that scopes systems, pulls evidence via API/MCP (AWS, GitHub, Okta), drafts Rego/policy-as-code pull requests, and waits for human approval before merge.

Success means a visitor can browse a compliance platform and a dense mock SOC 2 report (cover + sections 1–5), open evidence for fully evidenced controls, and understand the 2027 Security common criteria mapping — without mistaking the lab for a real attestation.

## Positioning

Portfolio operate/read hybrid: denser and closer to a real GRC product than a marketing page, with Impeccable craft. Labeled throughout as a lab built on the **proposed** 2027 TSC (not final).

## Capabilities

- Left-rail navigation across Platform and Report
- Control library mapped to proposed 2027 CC1–CC8
- Frameworks: Security live; Availability, Confidentiality, AIUC-1 Coming soon
- Policies (markdown) and Rego samples
- Evidence catalog and agent activity log
- Integrations (AWS, GitHub, Okta)
- Full mock Type 2 report with Section 4 test / evidence dropdown / conclusion for evidenced controls

## Constraints

- Security category only for live content
- Fictitious company and mock examination — not a real SOC 2 report
- Criterion identifiers follow secondary summaries of the AICPA October 2026 exposure draft; may need refresh when final criteria ship
- Linked from markjanowski.dev via dedicated nav item **SOC 2 2027 Lab**

## Terminology

- **praeparo.ai** — fictitious product company in the lab
- **Fully evidenced control** — control with auditor test, evidence artifacts, and conclusion
- **Coming soon** — Availability, Confidentiality, AIUC-1 placeholders

## Accessibility

Keyboard-navigable left rail and evidence controls; body text contrast ≥ 4.5:1; focus rings visible.
