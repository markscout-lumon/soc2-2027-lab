# SOC 2 2027 Lab

Interactive **open-source portfolio lab**: a Drata/Vanta-style GRC platform plus a dense mock **SOC 2 Type 2** report. A fictitious company (**praeparo** in the content) is the examination example only — not product branding.

- **In scope:** Security (proposed 2027 Trust Services Criteria)
- **Coming soon:** Availability, Confidentiality, AIUC-1

> This is **not** a real attestation. Criterion identifiers follow secondary summaries of the AICPA October 2026 exposure draft and may change when the criteria are finalized.

Live demo (after Cloudflare deploy): [soc2-2027-lab.pages.dev](https://soc2-2027-lab.pages.dev)  
Portfolio: [markjanowski.dev](https://markjanowski.dev)

## Why this exists

Show how a modern GRC engineering story (AWS + Terraform + GitHub Actions OIDC + an internal evidence/policy agent) maps into:

1. A day-to-day **compliance console** (controls, evidence, policies/Rego, agent activity)
2. A **full mock report** (cover + sections 1–5) with interactive Section 4 tests and evidence

Suggestions and PRs are welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Stack

- Next.js (App Router) + TypeScript + Tailwind CSS v4
- Content in `content/**` (YAML, markdown, Rego)
- Static export → Cloudflare Pages (`out/`)

## Develop

```bash
npm install
npm run dev
```

```bash
npm run build   # static site → out/
```

## Open source + hosting

| Piece | Where |
| --- | --- |
| Source | Public GitHub repo (you) |
| Site | Cloudflare Pages, build from `main` |
| License | [MIT](./LICENSE) |

Step-by-step: **[DEPLOY.md](./DEPLOY.md)** (GitHub → Cloudflare Pages connect).

## Content map

| Path | Purpose |
| --- | --- |
| `content/company.yaml` | Company + examination metadata |
| `content/criteria/soc2-2027.yaml` | Proposed 2027 CC1–CC8 |
| `content/controls/PRE-*.yaml` | Control library |
| `content/evidence/*.yaml` | Evidence artifacts |
| `content/report/*.yaml` | Cover + sections 1–5 |
| `content/policies/` · `content/rego/` | Policies and Rego samples |

## License

MIT © Mark Janowski
