# Design

<!-- impeccable:design-schema 1 -->

## World

Operate-mode portfolio lab. Calm ink-on-paper compliance product with precise type, tabular data, and restrained teal accent. Feels like a real GRC console that happens to live in a portfolio — not a SaaS marketing page.

## Color

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F3F5F7` | App background |
| `--surface` | `#FFFFFF` | Panels, tables |
| `--ink` | `#0B1220` | Primary text |
| `--muted` | `#4B5568` | Secondary text |
| `--line` | `#D5DBE3` | Borders, rules |
| `--accent` | `#0E7490` | Links, active nav, focus |
| `--accent-soft` | `#E0F2F7` | Active nav wash, chips |
| `--ok` | `#047857` | Pass / operating effectively |
| `--warn` | `#B45309` | Deviation / attention |
| `--soon` | `#6B7280` | Coming soon badge |

Light UI only (desk / portfolio reading). No purple gradients, no glow.

## Typography

- **Display / brand:** Instrument Serif
- **UI / body:** Source Sans 3
- **Code / evidence / IDs:** IBM Plex Mono

Scale: 12 / 14 / 16 / 20 / 28 / 40. Body measure ~70ch in report prose. Tabular nums in tables.

## Shape

- Sidebar fixed 260px; content fluid
- Radius 6px on interactive controls; tables mostly square
- Hairline borders (`1px solid var(--line)`); no multi-layer shadows
- Cards only for control detail drawers and evidence panels

## Motion

- Sidebar active indicator 180ms ease-out
- Evidence dropdown expand 160ms ease-out
- Prefer `prefers-reduced-motion: reduce`

## Components

- Left rail with nested Platform / Report groups
- Status chips: Pass, Deviation, Coming soon, Not tested
- Dense data tables for controls and Section 4
- Evidence `<details>` / dropdown with mono artifact body
