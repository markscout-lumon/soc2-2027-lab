# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js App Router, TypeScript, Tailwind CSS v4. Content lives in YAML/Markdown under `content/`. Deployed as a static export to Cloudflare Workers.

## Users

GRC engineers, IT auditors, and hiring managers reviewing Mark Janowski’s portfolio. They want a readable reference to the **proposed 2027 Trust Services Criteria** and **Description Criteria**, clear notes on what changed from 2017, downloadable markdown for agents, and an optional mock report narrative — without mistaking the site for software that runs audits.

## Product Purpose

**SOC 2 2027 Lab** is an educational portfolio lab. It is **not** an audit platform, compliance console, or GRC SaaS product.

Primary jobs:

1. Present the AICPA exposure-draft Trust Services Criteria (Security common criteria) and Description Criteria in a clean web layout
2. Publish downloadable `.md` files of those extracts for agents and offline reading
3. Summarize big differences vs the 2017 editions using the redlined drafts
4. Optionally illustrate the criteria with a fictitious-company mock Type 2 narrative

Success means a visitor can study the proposed criteria, download machine-friendly markdown, understand major 2017→2027 shifts, and browse the labeled mock example without thinking this ships attestations or replaces auditor tools.

## Positioning

Portfolio operate/read hybrid: denser than a blog post, closer to a reference reader than a product UI. Labeled throughout as a lab on the **proposed** 2027 TSC (not final).

## Capabilities

- Criteria reference: Trust Services (CC1–CC8), Description Criteria (DC1–DC9)
- Change notes from redlined 2017→2027 editions
- Downloadable markdown under `/downloads/`
- Lab example library (controls, evidence, policies, agent log) for the fictitious company
- Mock Type 2 report (cover + sections 1–5)

## Constraints

- Security category emphasized for live lab content
- Fictitious company and mock examination — not a real SOC 2 report
- Exposure-draft text reproduced only for reviewing/analyzing/discussing the draft, with AICPA attribution; not for sale; not an official AICPA publication
- Linked from markjanowski.dev via **SOC 2 2027 Lab**
- Product chrome brands the lab, not the example company

## Terminology

- **SOC 2 2027 Lab** — this educational showcase
- **praeparo** — fictitious company used only inside the example examination content
- **Fully evidenced control** — control with auditor-style test, evidence artifacts, and conclusion in the mock narrative
- **Coming soon** — Availability, Confidentiality, AIUC-1 placeholders in the lab example

## Accessibility

Keyboard-navigable left rail and evidence controls; body text contrast ≥ 4.5:1; focus rings visible.
