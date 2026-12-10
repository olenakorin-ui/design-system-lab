# Design System Decision Log

Use this format for meaningful decisions.

## Decision

### Context

### Options considered

### Decision

### Reason

### Impact

### Revisit when


---

## D001 — Color direction: cool-neutral + indigo/violet

### Context
The v0.1 system needed a neutral-first B2B palette with enough brand character for AI/product tooling without becoming visually noisy or cyberpunk.

### Options considered
- Generic blue + neutral
- Warm gray + purple
- Cool neutral + indigo/violet

### Decision
Use a cool-neutral scale as the structural UI palette and an indigo/violet scale as the brand/action palette.

### Reason
The neutral scale supports dense admin UI and readable light/dark surfaces. The indigo/violet brand creates a more distinctive identity than default SaaS blue while remaining practical for actions, focus, selected states, and branded accents.

### Impact
Semantic tokens map to the neutral and brand primitives rather than hardcoded values. Status colors remain independent from brand.

### Revisit when
Visual direction testing shows the brand hue is too expressive or too muted for the target portfolio/product context.

---

## D002 — Separate decorative borders from interactive control boundaries

### Context
A subtle decorative border can be visually appropriate but may not provide enough non-text contrast when the boundary is necessary to identify a control.

### Decision
Keep `border` subtle, while mapping `input` and `border-strong` to stronger neutrals. Focus rings use the brand scale.

### Reason
This lets cards/dividers remain quiet while interactive controls and focus states remain more identifiable.

### Impact
Component recipes must use `input` for interactive control boundaries rather than assuming `border` is appropriate everywhere.

### Revisit when
Component accessibility QA indicates stronger or weaker boundaries are needed.

---

## D003 — Import Design System V2 Figma tokens as v0.3 source

### Context
The lab v0.2 palette (cool-neutral + indigo/violet) was a placeholder direction. The working Figma file **Design System V2 (historical)** already contained a complete shadcn/ui variable set (imported as v0.3).

### Options considered
- Keep v0.2 lab values and only document Figma separately
- Extract Figma variables into the repository as the canonical token source

### Decision
Extract Figma collections `1. TailwindCSS`, `2. Theme`, `3. Mode`, and `4. Custom` into `/tokens/*.tokens.json` and mirror them in `/src/styles/tokens.css`.

### Reason
The Figma file is the implemented visual system. Aligning code tokens with Mode/Theme aliases prevents drift between design and code.

### Impact
- Neutral primitives switch from cool-neutral to Tailwind Neutral.
- Brand/primary in light mode aliases `blue/600` (`#2563EB`); dark primary aliases `neutral/200`.
- Spacing, radius, typography, shadows, chart, and sidebar tokens are now first-class.
- Lab-only status tokens (`success`, `warning`, `info`, `border-strong`, `surface-*`) remain as extensions on top of the Figma set.

### Revisit when
A custom brand palette replaces the default shadcn blue/neutral theme in Figma.

---

## D004 — Three-tier migration + architecture decisions 1–4

### Context
Gap analysis compared Figma Design System V2 (760 variables, 4 collections) with the flattened v0.3 repo import. Four architecture decisions were approved before further migration.

### Options considered
See gap analysis Decision Required items (brand direction, lab-only semantics, naming fidelity, Theme tier).

### Decision
1. **A** — Figma blue/neutral theme wins (deprecate indigo/violet lab direction for production tokens).
2. **B** — Remove lab-only semantic tokens (`success*`, `warning*`, `info*`, `error-subtle*`, `border-strong`, `surface-*`, `focus-ring`, invented `brand/*`) from the active production set unless they exist in Figma.
3. **B** — Normalize names for code; maintain explicit Figma → repo/CSS mappings in `tokens/mappings/figma-to-code.json`.
4. **A** — Preserve three-tier architecture: TailwindCSS → Theme → Mode in `tokens/{primitive,theme,semantic,custom}/`.

### Reason
Keeps GitHub aligned with the implemented Figma system, avoids placeholder drift, and makes theming (Theme knobs) + mode switching (Mode) first-class in code.

### Impact
- Token files restructured; CSS generated only from JSON via `scripts/migrate-tokens.py`.
- D001 indigo/violet production use superseded for active tokens (historical record retained).
- Status/surface lab tokens require a future Figma + product decision before reuse.
- `docs/figma-parity.md` tracks included/deferred parity items.

### Revisit when
Live full-variable re-export is run; or product adds Figma Mode tokens for status/surfaces; or brand theming changes Theme `primary-*` aliases.

---

## D005 — Live Figma parity: ring-offset alias + custom key stability

### Context
Live MCP re-export (2026-09-22) showed Mode `base/ring-offset` aliases Theme `colors/background-*`, not invented `colors/ring-offset-*`. Mode `custom/*` sanitizer also risked longer keys that would churn CSS names.

### Options considered
- ring-offset: (A) alias Theme background; (B) keep synthetic Theme knobs; (C) ask design to add Theme ring-offset tokens
- custom keys: (A) keep shorter v0.4 keys; (B) accept live-derived longer keys

### Decision
- **ringOffset=A** — Semantic `ring-offset` aliases `theme.color.background-{light|dark}`; do not invent Theme `ring-offset-*`.
- **customKeys=A** — Preserve shorter v0.4 normalized keys; keep exact Figma names in mappings; sanitizer collapses repeated stems.

### Reason
Faithful to live Figma alias graph without inventing Theme tokens; stable CSS for consumers.

### Impact
- `modeBaseThemeTargets` in curated export / semantic meta
- CSS: `--ring-offset: var(--theme-background-light|dark)`
- Live inventory at `tokens/_raw/figma-export.live.json`; parity documented in `docs/figma-parity.md`

### Revisit when
Design adds Theme `colors/ring-offset-*` in Figma, or product needs distinct ring-offset knobs independent of background.

---

## D006 — Storybook vs Prototype Lab

### Context
Experiment 01 (Access Request Review) was first exercised heavily via Storybook. Product workflows need deployable sharing, routing, mocked scenarios, and end-to-end interaction that do not belong in component documentation.

### Options considered
- Keep prototypes primarily in Storybook (pages as stories)
- Dedicated Prototype Lab SPA + Storybook for DS only
- Separate repository for prototypes

### Decision
- **Storybook** = component documentation, states, Figma parity, accessibility validation, component regression.
- **Prototype Lab** (`src/prototype-shell` + `src/prototypes`) = pages, product flows, mocked data, product states, E2E interactions, external sharing, experiment validation.
- Prototype Storybook stories may remain as **internal regression only**, not the primary runtime or sharing path.

### Reason
Preserves Storybook as the DS contract surface while giving product experiments a normal web app lifecycle (routes, query scenarios, deployable `dist/`).

### Impact
- App entry mounts `PrototypeRouter` (hub + client History routes).
- Registry at `src/prototypes/registry.ts`.
- Architecture guide: `docs/prototype-architecture.md`.
- Branches: prefer `prototype/<flow-name>` for durable flows; `experiment/*` for DS usage experiments.

### Revisit when
Multiple apps need isolation, or deployment/auth requirements exceed a static SPA.

---

## D007 — Prototype Lab host: Vercel

### Context
Prototype Lab needs SPA fallback for client routes (`/`, `/prototypes/...`, scenario query deep links). Host choice determines rewrite config.

### Options considered
- A — Netlify (`public/_redirects`)
- B — Vercel (`vercel.json` rewrites)
- C — Defer deploy; local/preview only

### Decision
**B — Vercel.** Use `vercel.json` rewrites so non-asset paths fall back to `index.html`. Build output remains Vite `dist/`.

**Deployment method (2026-09-23):** Connect the GitHub repository in the Vercel dashboard via **Git integration** (not local CLI login).

| Git ref | Vercel deployment |
|---|---|
| `main` | Production — stable Prototype Lab |
| `prototype/*` | Preview — new flows |
| `concept/*` | Preview — alternative concepts |
| `experiment/*` | Optional preview |

### Reason
Matches the approved host choice for first external sharing of Prototype Lab. Git integration gives branch previews without requiring a local Vercel CLI session.

### Impact
- `vercel.json` checked in on `prototype/lab-shell`
- Netlify `_redirects` not used
- First preview requires a one-time Vercel ↔ GitHub project import (human dashboard step)
- External reviewers get Prototype Lab URLs, not Storybook

### Revisit when
Hosting moves off Vercel, or Storybook needs a separate deploy target.

---

## D008 — Preview sharing: protected + shareable bypass

### Context
Experiment 02 Preview URLs required Vercel SSO login, blocking unauthenticated/incognito external reviewers.

### Options considered
- A — Keep SSO only (collaborators with Vercel/GitHub access)
- B — Disable Deployment Protection on Preview (fully public)
- C — Keep protection; use a shareable external-access method

### Decision
**C.** Previews stay protected by default. External reviewers receive a **shareable Protection Bypass** (or dashboard Shareable Link / password)—**without repository access**. Production (`main`) remains the **public** stable Prototype Lab.

| Ref | Environment | Access |
|---|---|---|
| `main` | Production | Public |
| `prototype/*` | Preview | Protected + shareable bypass |
| `concept/*` | Preview | Protected + shareable bypass (same model) |

Storybook is not the external product-prototype environment.

### Reason
Balances Prototype Lab confidentiality for WIP with portfolio-ready public Production and external review without granting GitHub access.

### Impact
- Project setting: **Protection Bypass** enabled for `design-system-lab` (automation/share secret).
- Share pattern: append `x-vercel-protection-bypass=<secret>` (and optionally `x-vercel-set-bypass-cookie=true`) to Preview URLs — **never commit the secret**.
- Production custom-domain / public Production URL remains suitable for portfolio sharing.
- Documented in `docs/prototype-architecture.md` (lifecycle + access model).

### Revisit when
Team standardizes on Password Protection instead of Bypass, or Preview Protection scope changes for `prototype/*` only.

---

## D009 — Table narrow viewport: horizontal scroll

### Context
Table foundation (v0.2 Sprint 1) needed a global responsive rule for dense admin tables. Options were horizontal scroll vs stacked mobile rows.

### Options considered
- A — Horizontal scroll (`overflow-x-auto` on the table container)
- B — Stacked mobile rows (card-like; may leave native `<table>` on small screens)

### Decision
**A — Horizontal scroll.**

**Global DS rule:** Base Table preserves native table structure across breakpoints. When content exceeds the viewport: keep native `<table>` semantics, preserve columns, use horizontal overflow; do not auto-convert rows to cards, auto-hide columns, or create duplicate mobile markup. Figma min-width / overflow remains the visual baseline.

### Reason
Preserves column alignment and native table semantics for data-dense admin workflows (Exp 02). Matches Figma dense table / min-width patterns. Stacked rows would need a separate layout recipe and is not the default foundation behavior.

### Impact
- `Table` keeps `overflow-x-auto` as the canonical narrow-viewport behavior
- Documented in `docs/components/table.md`; `NarrowViewport` Storybook story remains the validation surface
- No `responsive="cards"` (or equivalent) on the core Table API in v0.2
- Stacked / card-row recipes deferred as a separate pattern/component investigation (backlog)

### Revisit when
Future prototype evidence requires stacked mobile data presentation as its own pattern, or Figma ships an explicit stacked-table recipe that should become a second composition (not a Table API prop).

---

## D010 — Snapshot Architecture / Schema v1.0 freeze

### Context
Sprint 01 needed a durable, deterministic Figma Design System V2 snapshot after MCP bulk transport failed (~20 KB truncation).

### Options considered
- MCP-only bulk extraction
- Plugin bulk transport + MCP targeted audit + Git canonical history
- Defer freeze until mapping collisions = 0

### Decision
Freeze **Snapshot Architecture v1** and **Snapshot Schema v1.0**: Plugin = bulk transport; MCP = targeted audit; Git = durable canonical source. Canonical identity excludes `exportedAt` / `capturedAt`. Mapping collisions remain warnings (token-mapping debt), not blockers.

### Reason
A/B plugin exports proved source semantic and repository canonical determinism (hash match, diff 0). MCP remains valuable for inspection but is not viable as complete transport.

### Impact
- Schema `1.0` frozen under `design-system/snapshots/schema/`
- Pipeline: ingest → normalize → validate → SHA-256 → `latest/` + `history/`
- Docs: `docs/snapshot-architecture.md`, `docs/experiments/design-system-snapshot-v1.md`

### Revisit when
Opening Schema v1.1 (new entity types, preview layer, or stricter mapping-collision policy).

---

## D011 — Cursor adaptation of design-system-ops

### Context
design-system-ops is documented for Claude Code and Cowork. This lab works in Cursor.

### Options considered
- A — Install in Claude Code or Cowork
- B — Vendor the relevant skills into this repo
- C — Keep a pinned reference clone outside the repo plus a thin adapter rule

### Decision
**C.** Pinned to `f1678981b69bb0a55d1003f494fff37e95ff6e74` (2.0.0).

### Reason
Nothing to keep in sync inside a public repo, no copied files, and the skills' relative paths keep working because the clone's layout is intact.

### Impact
`.cursor/rules/ds-ops-audit.mdc`, `docs/ds-ops/README.md`, `.ds-ops-config.yml`, audit reports in `docs/audits/`.

### Revisit when
The pack changes materially, Cursor gains native support, or the clone cannot be read from Cursor.

---

## D012 — Orange shadcn kit wins for Theme brand aliases

### Context
D003/D004 locked production Theme brand aliases to the prior Design System V2 blue/neutral shadcn defaults (`primary-light` → `blue/600`, dark `primary` → `neutral/200`, dark `sidebar-primary` / `chart-1` → `blue/700`). The working visual system is now the orange **shadcn kit** (Desktop Bridge). Live re-read confirmed Theme aliases:

| Theme token | Alias | Resolved |
|---|---|---|
| `colors/primary-light` | `orange/600` | `#EA580C` |
| `colors/primary-dark` | `orange/600` | `#EA580C` |
| `colors/sidebar-primary-dark` | `orange/600` | `#EA580C` |
| `colors/chart-1-light` | `orange/600` | `#EA580C` |
| `colors/chart-1-dark` | `orange/600` | `#EA580C` |

Ring, sidebar-ring, and other neutrals are unchanged in the kit.

### Options considered
- Keep D004 blue/neutral Theme knobs and treat orange as a product override only
- Adopt the orange kit Theme aliases as the lab SoT; leave non-orange kit values untouched
- Invent additional orange remaps (ring, sidebar-primary light, remaining charts) beyond Figma

### Decision
**Orange shadcn kit wins** for Theme brand paths above. Update curated `tokens/theme/color.tokens.json` and regenerate `src/styles/tokens.css`. Do not invent remaps the kit did not change. D004 Decision1=A (blue/neutral wins) is superseded for brand/primary Theme aliases; architecture Decisions 2–4 (no lab-only status, normalize + mappings, three-tier) remain in force. Do not commit client or Figma file display names in public repo docs — refer to **the shadcn kit**.

### Reason
Figma Mode/Theme is the visual contract. Parity requires matching the kit’s orange primary (light + dark), dark sidebar-primary, and chart-1 without inventing extras.

### Impact
- `primary-light`, `primary-dark`, `sidebar-primary-dark`, `chart-1-dark` → `{primitive.color.orange.600}`
- CSS Theme knobs resolve to `#ea580c`; Mode semantic `--primary` / `--sidebar-primary` / `--chart-1` follow
- AGENTS.md SoT points at the shadcn kit; Geist must be loaded in app/Storybook
- Full raw re-export of the kit into `tokens/_raw/` remains a follow-up (regen CSS from curated JSON for this change)

### Revisit when
The kit changes Theme brand aliases again; or a product brand collection replaces the shared shadcn kit Theme knobs.

---

## D013 — sidebar-accent-light → orange/100

### Context
Live Theme re-read of the shadcn kit (Desktop Bridge) showed `colors/sidebar-accent-light` aliases `orange/100` (`#FFEDD5`). The curated repo still had `neutral/100` (`#F5F5F5`) from the prior blue/neutral import. Mode `base/sidebar-accent` Light follows this Theme knob (active nav highlight).

### Options considered
- Keep neutral sidebar accent and treat orange accent as product-only
- Align Theme `sidebar-accent-light` to kit `orange/100`
- Invent additional sidebar accent remaps beyond Figma

### Decision
Update `theme.color.sidebar-accent-light` → `{primitive.color.orange.100}` and regenerate `src/styles/tokens.css`. Do not invent further remaps.

### Reason
Figma Theme is SoT for Mode surfaces; active sidebar item uses `sidebar-accent` in light.

### Impact
- Light Mode `--sidebar-accent` resolves to `#ffedd5`
- Dark `sidebar-accent` unchanged (`neutral/800`)

### Revisit when
The kit changes `colors/sidebar-accent-*` again.

---

## D014 — Mode Dark `primary-foreground` follows `primary-foreground-light`

### Context
Live Mode re-read of the shadcn kit (Desktop Bridge) showed `base/primary-foreground` in Dark aliases `colors/primary-foreground-light` (`neutral/50`, `#FAFAFA`), not `colors/primary-foreground-dark` (`neutral/900`). Theme still keeps both knobs; Dark Mode points at the light Theme knob so primary actions on orange keep light text. The curated repo had semantic dark `primary-foreground` → `primary-foreground-dark` (`#171717`).

### Options considered
- Keep Theme-dark alias and treat Mode wiring as a Figma quirk
- Align semantic dark `primary-foreground` to `{theme.color.primary-foreground-light}` to match Mode
- Change Theme `primary-foreground-dark` itself to neutral/50 (would invent vs Theme collection)

### Decision
Update semantic dark `primary-foreground` → `{theme.color.primary-foreground-light}` and hand-sync `.dark --primary-foreground` in `src/styles/tokens.css` to `var(--theme-primary-foreground-light)` (`#fafafa`). Leave Theme `primary-foreground-dark` unchanged. Do not invent remaps.

### Reason
Mode is SoT for semantic surfaces/controls; Dark Mode already aliases the light Theme knob.

### Impact
- Dark `--primary-foreground` resolves to `#fafafa`
- Theme `primary-foreground-dark` remains `neutral/900` for any direct Theme consumers

### Revisit when
The kit changes Mode `base/primary-foreground` Dark alias.

---

## D015 — Kit Mode status + priority tokens

### Context
The Actions data table uses Status badges and Priority icons. Live Theme/Mode re-read of the shadcn kit showed Theme `colors/status-*` and Mode `base/status-*` (Mode names typo `foregraund`) for In progress / To do / Complete / Incomplete (“Can't do”). Priority component fills bind Tailwind primitives directly (High `red/600`, Medium `orange/400`, Low `blue/500`) with no Theme/Mode priority variables and no light/dark split. Curated repo had neither set (D004 blocked inventing status until Mode existed).

### Options considered
- A — Import kit status Theme+Mode tokens; add Mode `priority-*` aliased to the exact Priority fill primitives for light and dark
- B — Approximate with existing Badge / destructive only
- C — Prototype-local primitives without promoting Mode semantics

### Decision
**A.** Import status Theme knobs and Mode semantics (normalize `foregraund` → `foreground` in curated names). Add Theme + Mode `priority-high|medium|low` for light and dark, each aliasing the kit Priority fill primitive (same value both modes). Hand-sync `src/styles/tokens.css` and register Tailwind `@theme` colors. Do not invent remaps beyond kit-backed values.

### Reason
Mode now includes status; D004 revisit condition is met. Priority fills are explicit Tailwind bindings in the kit Priority component—Mode tokens document those exact aliases without inventing hues.

### Impact
- Semantic CSS: `--status-*-foreground`, `--status-*-text`, `--priority-high|medium|low`
- Lab-only invents (`success`/`warning`/`info`) remain excluded; kit status replaces that need for Actions

### Revisit when
Kit adds distinct dark Priority fills or renames status Mode paths.

## D016 — Priority icon strokes remapped to live kit bindings

### Context
Re-read of Actions home / Default list showed Priority component **icon strokes** no longer match D015’s fill snapshot: High → Mode `base/destructive` (red/600 light, red/400 dark), Medium → `orange/400`, Low → Mode `base/chart-2` (teal/600 light, emerald/500 dark). Hidden Priority text still referenced blue/500 for Low; visible UI is stroke-only (`Show text` = false).

### Options considered
- A — Update Theme `priority-*` knobs to the live stroke primitives (keep Mode `priority-*` API)
- B — Drop `priority-*` and use `destructive` / `chart-2` / raw orange in components
- C — Keep blue/500 Low from D015 despite stroke change

### Decision
**A.** Remap `priority-high` → red/600|red/400, `priority-low` → teal/600|emerald/500 (same resolved values as destructive / chart-2). Medium unchanged. Prototype Priority cell is icon-only with accessible name.

### Reason
Matches what the kit paints on the Actions table without inventing hues; preserves the `priority-*` semantic API from D015.

### Impact
- `tokens/theme/color.tokens.json`, migrate overlays, regenerated `tokens.css`
- `ActionPriorityCell` icon-only

### Revisit when
Kit adds dedicated Mode `priority-*` variables or changes chart-2 / destructive aliases.

## D017 — Actions Board / Calendar views wait on Figma

### Context
Actions focused menus include view switch **Columns / Board / Calendar**. Product intent: Board = Kanban with status columns; Calendar = actions placed by due date. Full Board/Calendar frames are still in progress on the design side.

### Options considered
- A — Ship placeholder empty states until frames exist
- B — Invent Kanban/Calendar UI in code ahead of Figma
- C — Hide Board/Calendar menu items until designed

### Decision
**A + product note.** Keep the view switcher and Columns table. Board/Calendar stay minimal placeholders. Do not implement Kanban or calendar layouts until kit frames land. Intended behavior when designed: Board columns = action statuses; Calendar items scheduled from due date.

### Reason
Avoid inventing layout/interaction not yet in Figma (AGENTS source-of-truth). Menu parity from the focused frame remains.

### Impact
- Prototype: `ActionViewMode` menu; non-Columns → placeholder only
- Implementation of Board/Calendar blocked on new Figma frames

### Revisit when
Board and Calendar frames are ready for implementation.

## D018 — Bulk footer Download menu stubs

### Context
Actions bulk footer (kit) includes a Download control with chevron. Export formats are not designed yet.

### Decision
**A.** Keep disabled CSV / PDF menu stubs until export formats are specified in Figma.

### Revisit when
Download / export formats and destinations are designed.

