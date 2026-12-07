# Lab baseline audit

The lab’s token tiers, Light/Dark Mode parity, and 13-component Storybook/docs surface are in solid shape for a v0.2 system; the first things to fix are theme-unsafe hardcoded colors (`text-white`, Dialog `bg-black/80` debt) and the AI-readiness gap (no manifest, no six-section descriptions, zero story prop descriptions).

**Date:** 2026-12-07 · **Commit:** `b6c2c48` · **Branch audited:** `audit/lab-baseline` (from `ds/ds-ops-adaptation`) · **Mode:** read-only, no code changed · **Library type:** Design system (tokens + `src/components/ui` + Storybook + decisions/AGENTS governance)

## Inventory (one pass, reused)

| Area | Count | Paths |
|---|---:|---|
| UI components | 13 | `src/components/ui/{alert,badge,button,checkbox,dialog,dropdown-menu,empty-state,input,pagination,select,skeleton,table,tabs}.tsx` |
| Stories (CSF) | 13 | matching `*.stories.tsx` beside each component |
| Public exports | 71 | PascalCase roots + compound parts + 3 `*Variants` helpers |
| Token JSON | 12 | `tokens/{primitive,theme,semantic,custom}/**/*.tokens.json` + `tokens/mappings/figma-to-code.json` |
| Generated CSS | 1 | `src/styles/tokens.css` (459 unique custom properties in `:root`; 59 Mode/alpha/custom overrides in `.dark`) |
| Component docs | 13 | `docs/components/<name>.md` (+ 8 implementation-plan / parity helpers, not join targets) |
| Root/architecture docs | 7+ | `docs/{decisions,token-spec,figma-parity,design-system-v0.2-backlog,...}.md`, `docs/ds-ops/README.md` |
| Storybook config | 2 | `.storybook/main.ts`, `.storybook/preview.tsx` (no `storybook-static`) |
| Consumers in scope | 17 TS/TSX files | `src/prototypes/**`, `src/prototype-shell/**` |

## Overview

| Audit | 🔴 | 🟠 | 🟡 | ⚪ | Top finding |
|---|---:|---:|---:|---:|---|
| token-audit | 0 | 0 | 3 | 2 | High in-repo orphan rate on full Tailwind primitive emit; Theme raw `#FFFFFF`+alpha |
| naming-audit | 0 | 0 | 0 | 1 | Convention is consistent; `*Variants` are the only casing outliers |
| component-audit | 0 | 1 | 2 | 0 | `Badge` `text-white` breaks theme foreground contract |
| docs-coverage | 0 | 0 | 2 | 1 | 13/13 stories+docs; story `description` ratio 0; uneven prop tables |
| theme-audit | 1 | 1 | 0 | 0 | Mode Light/Dark key parity is complete; hardcoded whites/blacks are the risk |
| system-health | — | — | — | — | Synthesis: Managed maturity; AI-readiness 🟠 Weak |
| token-compliance (optional, prototypes) | 0 | 0 | 0 | 0 | No product hex/palette utilities in prototypes (positive control OK) |

---

## 1. Token audit

**Hand-off → naming:** Inventory as above. Tier map stated under Assumptions. Orphans: 363/459 CSS vars unreferenced in-repo (79%), mostly primitives; positive control `--primary` via `bg-primary`/`text-primary`. Top: orphan rate 🟡; Theme raw `#FFFFFF` 🟡; no interaction-state semantics 🟡.

### Assumptions (tier mapping)

| Lab architecture | Skill tier |
|---|---|
| `tokens/primitive` (Figma TailwindCSS) | Primitive |
| `tokens/theme` (Figma Theme knobs) | Intermediate theme layer (between primitive and semantic; not a skill “component” tier) |
| `tokens/semantic` + Mode alpha/custom recipes | Semantic |
| Component-scoped token files | **Not used** — not a finding |

### Orphan checkpoint

- Declared CSS custom properties: **459** (`src/styles/tokens.css`)
- Referenced via CSS `var(--*)` alias and/or in-repo UI/prototype Tailwind/`var()` usage: **100**
- Orphan candidates: **363** (79%) — **unconfirmed for outside consumers** (no consuming repos in scope)
- Positive control: `--primary` found via `bg-primary` / `text-primary` in `src/components/ui/button.tsx` (and others); search patterns therefore fit this codebase
- Consumers checked: `src/components/ui` (excl. stories), `src/prototypes`, `src/prototype-shell`, plus CSS alias edges
- Semantic Mode orphans in-repo include `chart-1`…`chart-5`, full `sidebar*`, `ring-offset` (present in both `:root` and `.dark`, unused by current UI)

### DTCG

Token JSON uses `$type` / `$value` (e.g. `tokens/primitive/color.tokens.json:black`, `tokens/semantic/color.tokens.json` Mode aliases). Value shapes are predominantly **string hex / alias strings** (`string_value` 439, `alias_string` 147 measured across `*.tokens.json`), not DTCG 2025.10 object forms (`colorSpace` / `unit`). Lowest-risk next step if migrating: annotate primitives with richer `$type` payloads without changing resolved CSS; theming today is CSS `:root` / `.dark`, not `.resolver.json`.

### Findings

| ID | Severity | Evidence | Description | Recommended action |
|---|---|---|---|---|
| TA-01 | 🟡 Medium | Orphan pass on `src/styles/tokens.css` + `src/components/ui` + prototypes; 363/459 unreferenced | Full Figma TailwindCSS primitive emit leaves most `--color-*` / dimension primitives with no in-repo consumer (expected for a DS lab; still >20% orphan threshold) | Keep as inventory from Figma; optionally document “CSS emit subset vs live inventory” in `docs/figma-parity.md`; do not delete without Figma decision |
| TA-02 | 🟡 Medium | `tokens/theme/color.tokens.json:23–27` (`input-dark`), `:156–160` (`border-dark`), `:253–257` (`sidebar-border-dark`) | Three Theme color tokens use raw `#FFFFFF` plus `alpha` instead of a primitive alias (61 other theme colors alias `{primitive…}`) | Prefer primitive white/neutral aliases + documented alpha recipe, or record why these must stay raw |
| TA-03 | 🟡 Medium | `tokens/semantic/color.tokens.json` light/dark keys (33 each); no `hover`/`focus`/`disabled`/`success`/`warning` name segments | No semantic interaction-state or status color tokens; components encode hover/focus via CSS and `--custom-*` / `--alpha-*` recipes | Status tokens: **Figma decision for Olena** (D004). Interaction: keep recipe approach or add Mode states only after Figma |
| TA-04 | ⚪ Low | Semantic Mode orphans: `chart-*`, `sidebar*`, `ring-offset` in CSS + JSON | Mode tokens ship for Figma parity but have zero in-repo UI usage yet | Leave until a sidebar/chart surface exists; treat as unconfirmed externally |
| TA-05 | ⚪ Low | DTCG shape counts above; no `.resolver.json` | Pre-2025.10 string values; theming via CSS scopes | Optional migration note only; no runtime defect |

**Tier health:** Primitive 🟢 Strong · Semantic (Mode) 🟢 Strong · Theme knobs 🟡 Functional (raw whites) · Component tier: not used.

---

## 2. Naming audit

**Hand-off → component:** Covers component/pattern names only; token naming cited from TA. Derived convention below. Figma→code name normalization is Decision3=B — not reported as defects.

### Derived convention (no separate naming ADR)

- **Files:** kebab-case (`dropdown-menu.tsx`, `empty-state.tsx`) — 13/13
- **Exports:** PascalCase React components; compound parts prefix with parent (`DropdownMenuItem`, `EmptyStateTitle`, …)
- **Helpers:** camelCase `alertVariants` / `badgeVariants` / `buttonVariants` (CVA)
- **Docs/Story titles:** align to component stem

Library type for calibration: **Design system**. Pattern library / separate Patterns Storybook hierarchy: **not present** (skipped).

### Findings

| ID | Severity | Evidence | Description | Recommended action |
|---|---|---|---|---|
| NA-01 | ⚪ Low | `alert.tsx:66`, `badge.tsx:55`, `button.tsx:121` (`*Variants` exports) | Only non-PascalCase public exports are the three CVA `*Variants` helpers | Accept as established CVA convention, or note in README; no rename required |

Token naming: see TA (Mode roles are intent-based: `primary`, `destructive`, `muted-foreground`). Custom recipe CSS names like `--custom-blue-500-dark-blue-600` encode appearance; they mirror Figma Mode `custom/*` (Decision3=B / mappings) — **Known and deliberate**, not NA defects.

---

## 3. Component audit

**Hand-off → docs:** Design system, 13 components, all imported ≥1× in prototypes/shell. Light import graph (no `.ai/index`). Top: Badge `text-white` 🟠; Dialog overlay debt (known); FormField/status gaps are Research/backlog.

### Usage signals

- Signal used: **in-repo imports** from `src/prototypes` + `src/prototype-shell`
- Positive control: `Button` imported in **6** files (e.g. `src/prototypes/user-access-management/components/UserAccessManagement.tsx`, `src/prototype-shell/PrototypeIndex.tsx`)
- Per-component file counts: alert 2, badge 3, button 6, checkbox 2, dialog 2, dropdown-menu 1, empty-state 1, input 2, pagination 1, select 2, skeleton 1, table 1, tabs 2
- npm / Figma analytics: **not available** (config integrations disabled)

### Light import / token graph (codebase-index unavailable)

- UI→UI: `pagination.tsx:4` imports `Button`
- Token bindings: components consume Mode semantics (`bg-primary`, `border-input`, …) and Mode `custom`/`alpha` via `var(--custom-*)` / `var(--alpha-*)` (e.g. `button.tsx:15–41`, `input.tsx:23–34`, `badge.tsx:26–30`)

### Findings

| ID | Severity | Evidence | Description | Recommended action |
|---|---|---|---|---|
| CA-01 | 🟠 High | `src/components/ui/badge.tsx:26`, `:30` (`text-white`) | Destructive and “blue” Badge variants hardcode Tailwind `text-white` instead of a semantic foreground token — theme/contrast risk (severity elevated by `.ds-ops-config.yml` `hardcoded_color`) | Replace with `text-primary-foreground` / destructive-foreground (or a Mode recipe) after visual check in Light/Dark |
| CA-02 | 🟡 Medium | Backlog Research: Status semantic model; Field/FormField (`docs/design-system-v0.2-backlog.md`) | Coverage gaps relative to admin-form / status-heavy UIs; prototypes work around with Badge/Alert only | Keep as Research; status tokens need **Figma decision for Olena** before components |
| CA-03 | 🟡 Medium | Composition depth: only Pagination→Button; compounds are Radix wrappers | Little cross-component reuse beyond primitives — fine at v0.2, but FormField-style composition is still missing | Prefer FormField research over new one-off composites in prototypes |

Duplication: no parallel Button/Btn or Modal/Dialog pair in `src/components/ui`. Complexity: mostly foundational Radix wrappers (20–247 lines); DropdownMenu/Select/Dialog are the heaviest compounds.

---

## 4. Docs coverage

**Hand-off → theme:** Join Tier B by file stem; positive control `button` → `button.stories.tsx` + `docs/components/button.md`. 13/13 covered. Story prop `description` ratio 0. Staleness threshold 90 days (config): no stale docs vs code.

### Join matrix (Tier B — stem match; no Storybook `componentPath`)

| Component | Story CSF | `docs/components/*.md` | Confidence |
|---|---|---|---|
| All 13 stems | ✅ | ✅ | Tier B |

Positive control: `Button` documented and storied — join would have failed if stems differed.

### Prop-description ratio

| Component | Stories: `argTypes` present | Stories: `description` keys | Docs prop table / API section |
|---|---|---:|---|
| alert, badge, button, checkbox, input | partial/yes | **0** | Present (button richest) |
| dialog, dropdown-menu, empty-state, pagination, select, skeleton, table, tabs | mostly no | **0** | Thin to moderate API tables |

Measured: no `description:` entries under story `argTypes` in any of the 13 CSF files (sample: `button.stories.tsx` variant control has options only).

### Staleness (`git log -1`, threshold 2026-09-08)

All 13 component / story / doc triples last touched **2026-09-22** or **2026-09-24**, with docs on the same day as code — **no staleness findings**.

### Findings

| ID | Severity | Evidence | Description | Recommended action |
|---|---|---|---|---|
| DC-01 | 🟡 Medium | All `*.stories.tsx` — 0 `description` in argTypes | Stories expose controls without prop intent text — blocks “rung 2” described docs and AI prop completeness | Add `argTypes.*.description` (or JSDoc on props) for public props, starting with Button/Input/Checkbox |
| DC-02 | 🟡 Medium | e.g. `docs/components/tabs.md` (110 words) vs `docs/components/button.md` (879 words) | Doc depth is uneven; most pages are Figma↔code parity notes, not a shared usage template | Adopt one template (purpose / props / anti-patterns / composition / a11y / examples) for Phase 2 |
| DC-03 | ⚪ Low | `button.stories.tsx` has no `DarkMode` story; toolbar theme in `.storybook/preview.tsx` | Button relies on global theme toolbar while peers ship explicit `DarkMode` stories | Optional: add `DarkMode` story for consistency |

---

## 5. Theme audit

**Hand-off → system-health:** Themes = Light (`:root`) + Dark (`.dark`). Mode(+alpha/custom) key parity 59/59. Components mostly semantic; Badge `text-white` and Dialog overlay are the breaks.

### Themes discovered

- Light — `:root` in `src/styles/tokens.css:6`
- Dark — `.dark` in `src/styles/tokens.css:476`
- Storybook toolbar toggles `html.dark` (`.storybook/preview.tsx`)

Mode semantic + alpha + custom keys: **59 in `:root`, 59 in `.dark`, 0 only-light, 0 only-dark**.

### Findings

| ID | Severity | Evidence | Description | Recommended action |
|---|---|---|---|---|
| TH-01 | 🔴 Critical | `badge.tsx:26`, `:30` | `text-white` ignores Mode foreground tokens when theme flips | Same as CA-01 — treat as theme defect |
| TH-02 | 🟠 High | `dialog.tsx:32` (`bg-black/80`) | Overlay uses hardcoded black scrub; listed debt pending Figma Mode overlay token | Keep as Known debt until overlay token exists in Figma; then replace |

Components reviewed against both modes via token wiring + DarkMode stories (12/13 explicit; Button via toolbar): semantic surfaces (`background`, `card`, `popover`, `primary`, …) switch through `.dark` reassignments. No additional Mode key gaps found in CSS.

---

## 6. System health (synthesis)

**Inferred maturity stage:** **Managed** (published lab app, three-tier tokens, docs for every component, decision log, Storybook). Not yet **Systematic** (no single doc template, no token-compliance lint/CI gate, Theme still holds raw values). Not **Measured** (no external adoption metrics).

| Dimension | Status | Evidence summary |
|---|---|---|
| Tokens | 🟡 Functional | Strong Mode aliases; Theme raw whites; large primitive orphan tail from Figma emit |
| Components | 🟢 Strong | 13 validated v0.2 components; all used in-repo; one theme-unsafe Badge color |
| Documentation | 🟡 Functional | 100% story+md coverage; parity-oriented; weak AI structure / prop descriptions |
| Adoption | 🟡 Functional | Strong inside two prototypes + shell; external/product repos **[needs data: consuming repos]** |
| Governance | 🟡 Functional | `docs/decisions.md` D001–D011, `AGENTS.md`, backlog statuses; informal contribution route |
| AI readiness | 🟠 Weak | See tables below — no manifest/metadata; descriptions not six-section |
| Platform maturity | 🟡 Functional | Token codegen, Storybook, Vercel prototype lab; Figma MCP audits not in this run |

### 6a. Per-component AI-readiness (five checks)

Judged only from repo docs + stories + source (Figma descriptions not inspected).

| Component | Purpose clarity | Prop completeness | Anti-pattern specificity | Composition explicitness | Accessibility completeness |
|---|---|---|---|---|---|
| Alert | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `docs/components/alert.md:30` |
| Badge | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `badge.md` Accessibility results |
| Button | ⚠️ | ✅ `button.md:7–17` | ⚠️ `asChild`+`loading` note `:21–23` | ⚠️ | ✅ `:77–85` |
| Checkbox | ⚠️ | ✅ | ❌ | ⚠️ | ✅ `checkbox.md:36` |
| Dialog | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `dialog.md` Accessibility |
| DropdownMenu | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ |
| EmptyState | ⚠️ | ⚠️ | ❌ | ⚠️ parts listed | ✅ `empty-state.md:37` |
| Input | ⚠️ | ✅ | ❌ | ❌ (label outside) | ⚠️ (mostly in implementation-plan) |
| Pagination | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `pagination.md:37` |
| Select | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ |
| Skeleton | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `skeleton.md:33` |
| Table | ⚠️ | ⚠️ | ❌ | ⚠️ | ✅ `table.md:83` |
| Tabs | ❌ thin | ❌ | ❌ | ❌ | ✅ `tabs.md:23` |

Legend: ✅ PASS · ⚠️ WARN · ❌ FAIL — per `ai-readiness.md` checklist.

### 6b. System-level AI indicators

| Indicator | Result |
|---|---|
| Component manifest present | **N** — no `.ai/` or manifest JSON |
| Structured metadata coverage | **0/13** — `.ds-ops-config.yml` points at `.ai/metadata/` but directory absent |
| Description consistency (six-section format) | **0/13** — parity docs, not PURPOSE/PROPS/ANTI-PATTERNS/… |
| Token documentation rate | Architecture documented (`docs/token-spec.md`); **0/66** semantic color leaves carry `$description` |
| Figma ↔ code sync | **Not inspected** (Figma MCP out of scope this run); last recorded parity v0.4.1 in `docs/figma-parity.md` |

---

## 7. Optional: token-compliance on prototypes

Claim tested: **0 hardcoded product colors in `src/prototypes` + `src/prototype-shell`.**

- Search: hex, `rgb(`/`hsl(`, and Tailwind palette utilities (`bg-blue-600`, `text-red-500`, …) under those trees
- Result: **no matches**
- Positive control (same patterns): `bg-black/80` found at `src/components/ui/dialog.tsx:32` — search works; Dialog is UI debt, not a prototype hit
- Note: UI `text-white` on Badge is outside this optional scope but relevant to the broader claim for the design system package

---

## AI-readiness gap list (Phase 2)

| Gap | Evidence | Needs | Suggested owner |
|---|---|---|---|
| No component manifest / `.ai/metadata` | Missing `.ai/`; config `metadata.output_directory` unused | code only | Rostyslav / Grok Bot |
| Docs not in six-section AI format | e.g. `tabs.md`, `alert.md` structure | docs only | Olena (+ Grok Bot draft) |
| Story prop descriptions absent | 0 `description` in CSF argTypes | code only (stories) | Rostyslav / Grok Bot |
| Semantic tokens lack `$description` | 0/66 in `tokens/semantic/color.tokens.json` | docs only (JSON) or Figma first if descriptions live in variables | Olena |
| Status / success / warning / info tokens | Removed per Decision2=B / D004; Alert documents “No success/warning/info” | **Figma decision for Olena** | Olena |
| Overlay / scrim semantic | `dialog.tsx:32`; backlog Debt | Figma first | Olena |
| FormField pattern | Backlog Research | decision + Figma then code | Olena |
| Figma ↔ code description sync | Not inspected this run | Figma first (MCP) then code | Olena / Rostyslav |
| Badge `text-white` | `badge.tsx:26,30` | code only (after visual check) | Rostyslav / Grok Bot |
| Checkbox Indeterminate in Figma | Backlog Debt; code validated | Figma first | Olena |

Do not invent tokens in code to close status/overlay gaps.

---

## Known and deliberate

| ID / source | Item | How treated |
|---|---|---|
| Decision2=B / D004 | Lab status/surface tokens removed from production set | Not defects; Phase 2 needs Figma |
| Decision3=B | Normalized code names + `tokens/mappings/figma-to-code.json` | Not naming defects |
| D005 | `ring-offset` aliases Theme background | Not a Theme invent |
| D009 | Table narrow viewport = horizontal scroll | Not a responsive defect |
| Backlog Debt | Dialog `bg-black/80` overlay | Known debt (also TH-02) |
| Backlog Debt | Checkbox Indeterminate missing in Figma | Known debt |
| `docs/token-spec.md` Motion | Motion tokens spec-only | Known; not in Figma V2 |
| Backlog Research | Status semantic model; FormField | Research, not silent gaps-as-bugs |
| Backlog Deferred | Stacked mobile table (D009) | Deferred |
| `docs/figma-parity.md` | Deferred Tailwind width/height CSS, text/effect styles | Deferred inventory |

---

## Scope

- **Inspected:** `src/components/ui/**` (components + CSF stories), `src/prototypes/**`, `src/prototype-shell/**`, `tokens/{primitive,theme,semantic,custom,mappings}/**`, `src/styles/tokens.css`, `docs/components/*.md`, `docs/{decisions,token-spec,figma-parity,design-system-v0.2-backlog}.md`, `docs/ds-ops/README.md`, `.storybook/*`, `.ds-ops-config.yml`, `AGENTS.md`, `README.md`, DSOPS skills `token-audit`, `naming-audit`, `component-audit`, `docs-coverage`, `theme-audit`, `system-health` + listed knowledge notes at pin `f1678981`
- **Not inspected:** branch `prototype/agent-workspace-run-view`; Figma files / Figma MCP; Vercel analytics; consuming repos outside this lab; `storybook-static` (not built); npm download stats; `.ai/index` (absent — light import graph substituted)
- **How "none found" was checked:** Prototype hardcoded-color search positively controlled with `dialog.tsx:32` `bg-black/80`; orphan search positively controlled with `--primary` / `bg-primary`; docs join positively controlled with Button story+doc; Mode parity checked by comparing `:root` vs `.dark` Mode/alpha/custom key sets (59/59)
- **Assumptions:** Lab TailwindCSS→Theme→Mode maps to skill primitive / theme-knob / semantic as tabled; missing component token tier is intentional; external consumers may use currently “orphan” primitives; severity `hardcoded_color: critical` from `.ds-ops-config.yml` applied to theme-unsafe whites

---

**A note on context:** This audit sees the repository — it does not see every conversation that shaped it. Some findings may describe intentional choices already listed under Known and deliberate. If any additional finding is intentional, say so for the next run so it can be excluded. The goal is to surface unseen problems, not to re-litigate decided trade-offs.

Generated in Cursor with design-system-ops@f1678981 (MIT).
