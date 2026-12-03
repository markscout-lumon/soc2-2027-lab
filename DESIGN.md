# Design

<!-- redesign-skill + portfolio lab -->

## World

Operate-mode portfolio lab and criteria reference. Flat neutral surfaces, Geist type, one muted teal accent, and a floating top nav with a collapsible browse panel. Reads as a reference reader plus an optional mock narrative — not an audit/compliance SaaS product. Light and dark themes share the same material language.

## Color

### Light

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F5F5F5` | App background |
| `--surface` | `#FFFFFF` | Panels, tables, nav glass base |
| `--ink` | `#000000` | Primary text |
| `--muted` | `#666666` | Secondary text |
| `--line` | `#E5E5E5` | Borders, rules |
| `--accent` | `#1A6B7A` | Links, active nav, focus (single accent, sat &lt; 80%) |
| `--accent-soft` | `#E8F2F4` | Active wash |
| `--ok` / `--warn` / `--soon` | muted status hues | Pass / deviation / soon only |

Hero heading text gradient: `#000000` → `#666666` (text only).

### Dark

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#000000` | App background |
| `--surface` | `#181818` | Panels |
| `--elevated` | `#1F1F1F` | Raised surfaces |
| `--ink` | `#FFFFFF` | Primary text |
| `--muted` | `#9B9B9B` | Secondary text |
| `--line` | `#313131` | Borders |
| `--accent` | `#5A9E94` | Links, active nav, focus |
| `--accent-soft` | `#1F1F1F` | Active wash |
| Ladder also available | `#272727` | Intermediate dark steps |

Hero heading text gradient: `#FFFFFF` → `#9B9B9B` (text only). No background gradients. Subtle noise overlay on `body`.

Theme via Appearance dropdown: System / Light / Dark (persisted as `data-theme`).

## Typography

- **UI / titles / body:** Geist
- **Code / evidence / IDs:** Geist Mono
- No italics; weights through bold (700) only; Medium/Semibold for hierarchy
- Tailwind type scale: 12/14/16/18/20/24/30/36…
- Page titles use hero text gradient + slight negative tracking
- Body measure ~65ch; shell max-width 1440px; hero copy max 680px
- Sentence case labels (no all-caps kickers)
- `text-wrap: balance` on headings, `pretty` on body; tabular nums in data UI

## Shape

- Floating translucent top nav (blurred glass), sized to content, inset from edges
- Collapsible full-height browse panel for deep routes (not a permanent left rail)
- Radius: Tailwind steps (`4px` / `8px` / `12px`); nested inner = outer − gap when gap &lt; 32px
- Spacing scale: 0, 2, 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96
- Hairline borders; soft tinted shadows; criteria index uses asymmetric staggered cards
- Criteria docs: reader surface, sentence-case series bands, criterion blocks, points-of-focus card grid, square jump chips
- Lab chrome brands as **SOC 2 2027 Lab**

## Motion

- Base curve `cubic-bezier(0.22, 1, 0.36, 1)`
- Movement `500ms`; color/opacity `300ms`; scroll reveals ~700ms via IntersectionObserver
- Press feedback `scale(0.98)`; menu panel slides; panel links stagger in
- `prefers-reduced-motion: reduce` → fade/instant, no travel

## Components

- Phosphor icons (regular weight)
- Appearance `<select>` (not sun/moon cycle)
- Skip link, branded 404, footer with main paths
- Status chips: Pass, Deviation, Coming soon, Not tested (demoted vs accent)
- Evidence `<details>`; downloadable criteria `.md`
