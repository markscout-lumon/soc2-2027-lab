# SOC 2 2027 Lab

Interactive **open-source portfolio lab** for studying the **proposed 2027 SOC 2 Trust Services Criteria**. Includes identifier/short-title lists for all five categories, notes on major differences from 2017 informed by public audit-firm commentary, and a clearly labeled mock Type 2 narrative for a fictitious company.

**This is not an audit platform, compliance console, or GRC SaaS product.**

- **Criteria lists:** Security (CC), Availability, Confidentiality, Processing Integrity, Privacy (IDs + short titles only)
- **Changes:** 2017 → proposed 2027 analysis with firm takeaways
- **Lab example / mock report:** optional teaching narrative (Security)

> This is **not** a real attestation. This lab does **not** republish AICPA exposure-draft criterion text or points of focus. Obtain official drafts from the AICPA. Labels may change when finalized.

Live demo (after Cloudflare deploy): [soc2.markjanowski.dev](https://soc2.markjanowski.dev)  
Portfolio: [markjanowski.dev](https://markjanowski.dev)

## Why this exists

Make the proposed 2027 criteria easy to browse as lists, understand major 2017→2027 shifts, and optionally see how a mock Type 2 package can cite them — without hosting copyrighted draft body text.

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

MIT licensed. Deployed on Cloudflare Workers static assets.
