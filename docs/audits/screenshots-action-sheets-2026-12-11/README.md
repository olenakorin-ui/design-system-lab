# Actions sheets — kit vs Storybook (2026-12-11)

Storybook captures after visual parity fixes. Kit frames compared live via Desktop Bridge (Mode Light + page Dark). No client/file names.

## Storybook files (`storybook/`)

| Frame | Light | Dark |
|---|---|---|
| Details — creator | `details-creator-light.png` | `details-creator-dark.png` |
| Details — assignee | `details-assignee-light.png` | `details-assignee-dark.png` |
| Activity | `activity-light.png` | `activity-dark.png` |
| Create action | `create-light.png` | `create-dark.png` |
| Success toast | `success-light.png` | `success-dark.png` |

Kit nodes: creator `22192:55373`, assignee `22193:58512`, activity `22193:57841`, create `22184:9963`, success toast `22191:55327`.

## Diffs remaining (intentional / non-bugs)

- Sheet title: action title (Details/Activity) vs kit literal “Create action” — approved override
- Create: no Details/Activity tabs; Create stays disabled until title — approved
- People / copy / IDs differ from kit mock content
- Avatars: initials vs kit photos
- Attachment thumb: muted placeholder vs kit photo
- Success toast surface follows Mode (dark toast in dark); kit Sonner instance stayed light when page Mode was Dark
- Activity count badge = real entry count (not kit’s static “8”)

## Bugs fixed in this pass

1. Comment bubble: solid `primary` (was `primary/15`)
2. Toast Undo: primary orange (was default black)
3. Details/Activity body: bordered card, `p-4`, `gap-8`
4. Activity filters + composer moved inside the card
5. Meta label column `6rem`, row gap `16px`; field triggers `secondary`
6. Header/tabs padding closer to kit (`px-6 pt-6 pb-3`)
7. Assignee description uses `foreground` (not muted)
8. Toast success icon uses `text-status-complete-text`
