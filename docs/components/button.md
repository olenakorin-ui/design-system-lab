Source: `src/components/ui/button.tsx` · Stories: `src/components/ui/button.stories.tsx`

PURPOSE
The primary interactive control for actions. Use for submitting forms, confirming dialogs, opening menus, and navigation-style actions that still behave as buttons. Renders a button unless asChild merges onto a child.

PROPS
variant; "default" | "secondary" | "destructive" | "outline" | "ghost" | "link"; "default"; Visual weight and colour treatment
size; "default" | "sm" | "lg" | "icon" | "icon-sm"; "default"; Height and padding. icon is square for icon-only buttons (size-9); icon-sm is the smaller square (size-8)
disabled; boolean; false; Prevents interaction and applies reduced opacity
loading; boolean; false; Shows spinner, sets aria-busy, disables interaction. Unsupported with asChild
asChild; boolean; false; Render as Radix Slot onto a single child. Ignored when loading is true
children; ReactNode; no default; Label and/or icons
className; string; no default; Optional class names
type and other native button attrs; as per HTML button; no default; Pass through to the button element

ANTI-PATTERNS
Do not use variant="destructive" for reversible or secondary actions. It signals irreversible harm.
Do not combine asChild with loading. Loading forces a real button.
Do not ship icon-only buttons without aria-label. size="icon" stories require an accessible name.
Do not place more than one default (primary) Button competing in the same action group. (anticipated)

COMPOSITION
May contain leading and trailing icons (Lucide). Used inside DialogFooter, EmptyStateActions, Pagination (via PaginationLink wrappers), and DropdownMenuTrigger (asChild). Do not nest Button inside Button.

ACCESSIBILITY
Native button when not using Slot: Tab focuses, Enter/Space activate. Focus-visible uses a 3px custom outline shadow. disabled uses the native disabled attribute (not focusable). loading sets aria-busy and disables interaction; spinner is aria-hidden; icon-only loading exposes "Loading" via sr-only. When asChild and disabled/loading apply, aria-disabled is set on the Slot host instead of native disabled.

EXAMPLES
Intent: Primary submit action.
Configuration: variant="default", size="default", children="Save"
Expected DOM output:
  <button data-slot="button" type="button" class="...">Save</button>

Intent: Destructive confirm in a dialog.
Configuration: variant="destructive", children="Delete"

Intent: Icon-only add action.
Configuration: size="icon", aria-label="Add", children=<Plus />
