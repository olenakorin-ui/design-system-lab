# Design system ops (Cursor adaptation)

## What this is

This lab uses a Cursor adaptation of [design-system-ops](https://github.com/murphytrueman/design-system-ops) for audits and AI-readiness work. The pack is referenced from a pinned clone outside the repository; its skills and notes are not vendored into this repo.

## Attribution and license

Credit: **Murphy Trueman**. Repository: https://github.com/murphytrueman/design-system-ops. License: **MIT**. Pinned commit: `f1678981b69bb0a55d1003f494fff37e95ff6e74` (release **2.0.0**).

### License text of the referenced pack

```text
MIT License

Copyright (c) 2026 Murphy Trueman

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Setup

Clone the reference pack next to this repo (paths relative to the lab repo root):

```bash
mkdir -p ../ds-ops-ref
cd ../ds-ops-ref
git clone https://github.com/murphytrueman/design-system-ops.git
cd design-system-ops
git checkout f1678981b69bb0a55d1003f494fff37e95ff6e74
bash verify-install.sh .
```

Then return to the lab repo root. Smoke test: Cursor should be able to read `../ds-ops-ref/design-system-ops/skills/token-audit/SKILL.md`. If not, add `../ds-ops-ref` as an extra workspace folder.

### Updating the pin

1. Checkout a new commit in `../ds-ops-ref/design-system-ops`.
2. Re-read that release's changelog.
3. Update this page, `.cursor/rules/ds-ops-audit.mdc`, and `docs/decisions.md` **D011** together.

## How to run

Ask Cursor for an audit; the rule `.cursor/rules/ds-ops-audit.mdc` applies.

| Skill | Covers |
|---|---|
| `token-audit` | Token tiers, naming, orphans |
| `naming-audit` | Component names |
| `component-audit` | Inventory, duplication, gaps |
| `docs-coverage` | Stories and docs vs components |
| `theme-audit` | Light and Dark parity |
| `system-health` | Seven dimensions including AI readiness |
| `ai-component-description` | Phase 2 |
| `metadata-schema-generator` | Phase 2 |
| `agent-instructions` | Phase 2 |
| `figma-variable-audit` | Phase 1, Figma files |

## Figma audits (Phase 1, not started)

Need the Figma MCP added in Cursor's MCP settings and signed in. The official Figma MCP reads by node link or selection. Collection-wide variable audits need the [Figma Console MCP](https://github.com/southleft/figma-console-mcp) with its Desktop Bridge plugin running in Figma Desktop with the file open. Never commit tokens; use an environment variable such as `FIGMA_ACCESS_TOKEN`. Any write to Figma must be shown first (exact text or change) and confirmed by Olena. Token changes go Figma first, then code.

## Figma targets

Links received 2026-12-07; not yet opened or audited.

| Name | File key | Node | Link |
|---|---|---|---|
| Design System V2 (lab token source) | `ZllxQplWi5QJcNeUHeY8T3` | (none given) | https://www.figma.com/design/ZllxQplWi5QJcNeUHeY8T3/Design-System-V2 |
| Maverick, file "New-Agent-Scoring" | `vO70p5DzJiryXnzhismTFa` | `791-49489` | https://www.figma.com/design/vO70p5DzJiryXnzhismTFa/New-Agent-Scoring?node-id=791-49489 |
| LearnCove, file "Web-Design-System" | `IWXUgZkO42Gv1kVM02TAqkAp` | `20976-123396` | https://www.figma.com/design/IWXUgZkO42Gv1kVM02TAqkAp/Web-Design-System?node-id=20976-123396 |

## Reports

Audits write to `docs/audits/`.
