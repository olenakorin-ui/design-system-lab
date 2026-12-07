Source: `src/components/ui/pagination.tsx` · Stories: `src/components/ui/pagination.stories.tsx`

PURPOSE
A navigation control for moving between pages of a list or table. Use when results are split across pages and the user needs previous, next, and numbered links.

PROPS
Pagination children; ReactNode; no default; Compose content and items
Pagination className; string; no default; Optional class names on the nav
Pagination aria-label; string; "Pagination" default in component; Accessible name for the nav landmark
PaginationLink isActive; boolean; no default; Marks current page with aria-current="page" and outline Button variant
PaginationLink / Previous / Next; Button props; no default; Pass disabled, onClick, aria-label, etc.
PaginationEllipsis; span props; no default; Visual gap indicator (aria-hidden) with sr-only "More pages"

ANTI-PATTERNS
Do not mark more than one PaginationLink isActive at a time. (anticipated)
Do not omit aria-labels on Previous and Next when the visible text may be insufficient in context. Stories set explicit aria-labels.
Do not use Pagination for tab-like content switching. Use Tabs. (anticipated)

COMPOSITION
Pagination (nav) > PaginationContent (ul) > PaginationItem (li) wrapping PaginationPrevious, PaginationLink, PaginationEllipsis, PaginationNext. PaginationLink and previous/next are built on Button.

ACCESSIBILITY
Root is a nav with role="navigation" and aria-label defaulting to "Pagination". Active link sets aria-current="page". Ellipsis is aria-hidden with sr-only text. Previous/Next include visible text and chevron icons that are aria-hidden. Keyboard follows Button behaviour.

EXAMPLES
Intent: Three-page list with current page 2.
Configuration: PaginationLink isActive on page 2; Previous/Next with aria-labels
Expected DOM output:
  <nav data-slot="pagination" role="navigation" aria-label="Pagination">...</nav>

Intent: Long range with ellipsis.
Configuration: Include PaginationEllipsis between page clusters
