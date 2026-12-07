# Design System Lab

An AI-ready design system and prototype lab by Olena Korin. It is built Figma-first and implemented in React, Tailwind CSS, and shadcn/ui.

## Live

- App: https://design-system-lab-weld.vercel.app
- TODO: case study link
- TODO: LinkedIn link

## What's inside

**Components (v0.2.0):** Button, Input, Checkbox, Badge, Select, Alert, Tabs, Dialog, Dropdown Menu, Table, Empty State, Skeleton, Pagination.

**Token pipeline (v0.4.1):** Figma variables are exported into versioned JSON under `tokens/`, then turned into CSS for the app and Storybook.

**Storybook:** component docs and states for Light/Dark review (`npm run storybook`).

**Prototypes:**

- `/prototypes/access-request` — Access Request Review
- `/prototypes/user-access-management` — User Access Management
- Agent Workspace — concept, in progress on a branch (`prototype/agent-workspace-run-view`)

## How tokens work

Figma is the source of truth for design tokens; code follows that source.

1. Input: `tokens/_raw/figma-export.json` (Figma variable export snapshot)
2. Generator: `python3 scripts/migrate-tokens.py`
3. Output: versioned files under `tokens/{primitive,theme,semantic,custom,mappings}/` and generated CSS at `src/styles/tokens.css`

See `docs/token-spec.md` for the architecture and naming rules.

## Run it locally

```bash
npm install
npm run dev          # Vite app
npm run storybook    # Storybook on port 6006
npm run build        # Typecheck + production build
python3 scripts/migrate-tokens.py   # regenerate tokens CSS from the Figma export
```

## Working with AI agents

Start with [`AGENTS.md`](AGENTS.md). Machine-readable component metadata lives in [`.ai/metadata/manifest.json`](.ai/metadata/manifest.json); six-section prose descriptions are in [`docs/components/`](docs/components/). For audits, see [`docs/ds-ops/README.md`](docs/ds-ops/README.md).

## Credits

Audits use a Cursor adaptation of [design-system-ops](https://github.com/murphytrueman/design-system-ops) by Murphy Trueman (MIT), pinned as an external reference. Details: [`docs/ds-ops/README.md`](docs/ds-ops/README.md).

## Rights

© 2026 Olena Korin. All rights reserved. See [LICENSE](LICENSE).
