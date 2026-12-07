Source: `src/components/ui/empty-state.tsx` · Stories: `src/components/ui/empty-state.stories.tsx`

PURPOSE
A centered placeholder when a list, search, or section has no content to show. Use to explain the empty condition and optionally offer a next action.

PROPS
EmptyState children; ReactNode; no default; Compose icon, header, and actions
EmptyState className; string; no default; Optional class names on the dashed container
EmptyStateIcon children; ReactNode; no default; Decorative icon wrapper (stories use aria-hidden icons)
EmptyStateTitle children; ReactNode; no default; Heading text (renders h2)
EmptyStateDescription children; ReactNode; no default; Supporting paragraph
EmptyStateActions children; ReactNode; no default; Action row for Buttons
EmptyStateHeader children; ReactNode; no default; Groups title and description

ANTI-PATTERNS
Do not use EmptyState as a general card layout for populated content. (anticipated)
Do not omit a clear title that states why the area is empty. (anticipated)
Do not place more than a small set of primary actions in EmptyStateActions. (anticipated)

COMPOSITION
Typical order: EmptyStateIcon, EmptyStateHeader (Title + Description), EmptyStateActions with Button. Place where a table, list, or search results would otherwise appear.

ACCESSIBILITY
EmptyStateTitle is an h2. Description is a paragraph. Icons in stories are aria-hidden. Actions use real Button controls for keyboard and focus. No additional ARIA role on the container beyond native landmarks from heading structure.

EXAMPLES
Intent: Empty inbox.
Configuration: Icon Inbox, title "No items yet", description explaining when content appears
Expected DOM output:
  <div data-slot="empty-state">...<h2 data-slot="empty-state-title">...</h2>...</div>

Intent: Empty search with retry action.
Configuration: Add EmptyStateActions with a Button
