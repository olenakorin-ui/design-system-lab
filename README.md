# Design System Lab

An AI-ready design system and prototype lab by Olena Korin. It is built Figma-first and implemented in React, Tailwind CSS, and shadcn/ui.

## Live

- App: https://design-system-lab-one.vercel.app
- TODO: case study link
- TODO: LinkedIn link

## What's inside

**Components (v0.2.0):** Button, Input, Checkbox, Badge, Select, Alert, Tabs, Dialog, Dropdown Menu, Table, Empty State, Skeleton, Pagination.

**Token pipeline (v0.4.2):** Figma variables from **the shadcn kit** (orange Theme brand) live in versioned JSON under `tokens/`, then generate CSS for the app and Storybook.

**Storybook:** component docs and states for Light/Dark review (`npm run storybook`).

**Prototypes:**

- `/prototypes/access-request` — Access Request Review
- `/prototypes/user-access-management` — User Access Management
- Agent Workspace — concept, in progress on a branch (`prototype/agent-workspace-run-view`)

## How tokens work

**The shadcn kit** (Desktop Bridge) is the source of truth for Theme/Mode brand tokens; code follows that source (D012).

1. Input: curated `tokens/{primitive,theme,semantic,custom}/**/*.tokens.json` (full raw re-export from the kit is a follow-up)
2. Generator: `python3 scripts/migrate-tokens.py` (from a raw export) or CSS regen from curated JSON
3. Output: versioned token JSON + generated CSS at `src/styles/tokens.css`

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
