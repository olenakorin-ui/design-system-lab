Source: `src/components/ui/table.tsx` · Stories: `src/components/ui/table.stories.tsx`

PURPOSE
A semantic HTML table with overflow scrolling for tabular data. Use for rows of comparable fields such as users, roles, and statuses. Narrow viewports scroll horizontally (decision D009).

PROPS
Table children; ReactNode; no default; TableHeader, TableBody, TableFooter, rows and cells
Table className; string; no default; Classes on the table element (wrapper is separate)
TableRow data-state; "selected" via data attribute; no default; Selected row styling when data-state=selected
TableHead / TableCell children; ReactNode; no default; Header and body cell content
TableCaption children; ReactNode; no default; Optional caption text below the table
other native table attrs; as per HTML; no default; Pass through to table/thead/tbody/tr/th/td

ANTI-PATTERNS
Do not replace this with stacked cards on small screens in the production pattern without an approved decision. Horizontal scroll is intentional (D009).
Do not put interactive menus only in cells without keyboard-accessible triggers. Stories use Button and DropdownMenu correctly.
Do not omit TableHead labels for columns that convey meaning. (anticipated)

COMPOSITION
Table wraps a scroll container around a native table. Compose TableHeader/TableBody/TableFooter with TableRow, TableHead, TableCell, optional TableCaption. Stories combine Checkbox, Badge, Button, and DropdownMenu inside cells.

ACCESSIBILITY
Native table semantics (table, thead, tbody, tr, th, td, caption). Header cells use th. Selected rows use data-state styling only; selection state for checkboxes comes from Checkbox ARIA. Overflow container is visual; keyboard access follows focusable cell contents.

EXAMPLES
Intent: Simple three-column data table.
Configuration: TableHeader with TableHead labels; TableBody rows of TableCell
Expected DOM output:
  <div data-slot="table-container">...<table data-slot="table">...</table></div>

Intent: Selectable rows with row actions.
Configuration: Checkbox in first cell; DropdownMenu in actions cell; optional data-state=selected on TableRow
