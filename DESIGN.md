# Design

<!-- impeccable:design-schema 1 -->

## World

Operate-mode portfolio lab and criteria reference. Calm ink-on-paper educational UI with precise type, tabular data, and restrained teal accent. Reads as a reference reader plus an optional mock narrative — not an audit/compliance SaaS product and not a branded launch for the fictitious exam company. Ships light and dark themes that keep the same material language (paper, surface, hairline rules).

## Color

### Light

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F3F5F7` | App background |
| `--surface` | `#FFFFFF` | Panels, tables |
| `--ink` | `#0B1220` | Primary text |
| `--muted` | `#3D4656` | Secondary text (≥4.5:1 on paper/surface) |
| `--line` | `#D5DBE3` | Borders, rules |
| `--accent` | `#0E7490` | Links, active nav, focus |
| `--accent-soft` | `#E0F2F7` | Active nav wash, chips |
| `--ok` | `#047857` | Pass / operating effectively |
| `--warn` | `#92400E` | Deviation / attention |
| `--soon` | `#374151` | Coming soon badge text |

### Dark

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#0B1220` | App background |
| `--surface` | `#121A28` | Panels, tables |
| `--ink` | `#E8EEF5` | Primary text |
| `--muted` | `#A8B3C4` | Secondary text |
| `--line` | `#2A3548` | Borders, rules |
| `--accent` | `#5EEAD4` | Links, active nav, focus |
| `--accent-soft` | `#16353A` | Active nav wash |
| `--ok` | `#34D399` | Pass |
| `--warn` | `#FBBF24` | Deviation |
| `--soon` | `#D1D5DB` | Coming soon badge text |

Theme is selected via System / Light / Dark (persisted). Applied as `data-theme` on `<html>`. No purple gradients, no glow.

## Typography

- **UI / titles / body:** Open Sans (widely used; one family for hierarchy via weight and size, not a display serif)
- **Code / evidence / IDs:** IBM Plex Mono

Scale: 12 / 14 / 16 / 18 / 20 / 28. Page titles ~1.75rem / 600 with slight positive tracking. Section titles ~1.125rem / 600. Avoid negative letter-spacing on titles. Report prose ~72ch. Criteria document surfaces span the full main column; body copy inside them uses a wider ~105ch measure. Tabular nums in tables. `text-wrap: pretty` on body.

## Shape

- Sidebar fixed 272px; main content fluid to the full remaining width
- Radius 6px on interactive controls; tables mostly square; status chips 4px
- Hairline borders (`1px solid var(--line)`); no multi-layer shadows
- Cards only for control detail drawers and evidence panels
- Overview metrics use a single segmented strip, not four separate cards
- Criteria docs: full-bleed reader surface; teal series bands; criterion statement blocks; points-of-focus as a responsive card grid (not a bullet wall); on-page jump chips
- Criteria index uses numbered document cards instead of a dense table
- Lab chrome brands as **SOC 2 2027 Lab** — fictitious company names appear only inside the example examination content

## Motion

- Sidebar active indicator 180ms ease-out
- Nav chevron rotate 180ms ease-out
- Evidence dropdown expand 160ms ease-out
- Prefer `prefers-reduced-motion: reduce`

## Components

- Left rail with Criteria / Lab example / Mock report groups; independent collapsible sections with SVG chevrons; ancestors of the active route auto-expand
- Criteria documents rendered like a cleaner exposure-draft reader (`doc` surface) with downloadable `.md` counterparts
- Theme toggle in the sidebar footer (System → Light → Dark)
- Status chips: Pass, Deviation, Coming soon, Not tested
- Dense data tables for controls and Section 4
- Evidence `<details>` / dropdown with mono artifact body
