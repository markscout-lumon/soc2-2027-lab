# SOC 2 2027 Lab

Interactive **open-source portfolio lab** for studying the **proposed 2027 SOC 2 Trust Services Criteria** and **Description Criteria**. Includes downloadable markdown for agents, notes on major differences from the 2017 editions, and a clearly labeled mock Type 2 narrative for a fictitious company (**praeparo** in the content).

**This is not an audit platform, compliance console, or GRC SaaS product.**

- **Criteria reference:** proposed 2027 TSC (Security CC) + Description Criteria
- **Changes:** 2017 → proposed 2027 summaries from the redlined drafts
- **Downloads:** `/downloads/*.md` for clankers and offline use
- **Lab example / mock report:** optional teaching narrative (Security); Availability, Confidentiality, AIUC-1 coming soon

> This is **not** a real attestation. Criterion text follows the AICPA exposure drafts (TSC dated October 27, 2026; Description Criteria dated November 16, 2026) and may change when finalized. Reproduction is for reviewing, analyzing, and discussing the drafts, with attribution to the AICPA. Not an official AICPA publication. Not for sale.

Live demo (after Cloudflare deploy): [soc2.markjanowski.dev](https://soc2.markjanowski.dev)  
Portfolio: [markjanowski.dev](https://markjanowski.dev)

## Why this exists

Make the proposed 2027 criteria easy to read on the web and easy to feed to agents as markdown — then optionally show how a mock Type 2 package can cite them.

Suggestions and PRs are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Content in `content/**` (YAML, markdown, Rego)
- Static export → Cloudflare Workers (`out/`)

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build   # static site → out/
```

## Open source + hosting

See [DEPLOY.md](./DEPLOY.md) and [LICENSE](./LICENSE).
