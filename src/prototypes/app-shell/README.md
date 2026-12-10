# Prototype app — app shell

Shell for **the prototype app** from the shadcn kit Master page (desktop + mobile).

- Sidebar (`md+`, `collapsible="icon"` rail) / Sheet (`<md`)
- Top bar; default route **Actions** is a TanStack data table (quick filters, Add filter → chips, Hide completed, sort field + direction, Columns/Board/Calendar)
- Applied filters: chip row under the filter bar (Status / Priority / Assignee value pickers; other fields pending value UI)
- Bulk selection footer (kit): count + Clear all, Download / Update status / Assign to / Delete, dismiss
- Board/Calendar: menu + empty placeholder until kit frames exist (D017 — Kanban by status / calendar by due date)
- Other nav routes: placeholder pages
- Brand label in UI: **Prototype** (no client/file names)
- Status / priority colors: Mode tokens from D015/D016 (kit-backed)

Routes live under `/prototypes/app/*`.
