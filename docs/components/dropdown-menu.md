Source: `src/components/ui/dropdown-menu.tsx` · Stories: `src/components/ui/dropdown-menu.stories.tsx`

PURPOSE
A contextual menu of actions opened from a trigger. Use for overflow actions, profile menus, and dense command lists that should not stay visible on the page.

PROPS
DropdownMenu open; boolean; no default; Controlled open state
DropdownMenu defaultOpen; boolean; no default; Uncontrolled initial open state
DropdownMenu onOpenChange; (open: boolean) => void; no default; Called when open changes
DropdownMenu modal; boolean; Radix default true; Blocks outside interaction while open
DropdownMenu dir; "ltr" | "rtl"; no default; Reading direction
DropdownMenuItem inset; boolean; no default; Extra left padding to align with checkbox/radio rows
DropdownMenuItem variant; "default" | "destructive"; "default"; Destructive styles irreversible actions
DropdownMenuSubTrigger inset; boolean; no default; Extra left padding for submenu triggers
DropdownMenuLabel inset; boolean; no default; Extra left padding for labels
DropdownMenuContent sideOffset; number; 4; Offset from the trigger

ANTI-PATTERNS
Do not use DropdownMenuItem variant="destructive" for safe or reversible actions.
Do not put navigation that needs a persistent landmark only inside a menu. Prefer always-visible nav for primary destinations. (anticipated)
Do not nest interactive Buttons inside menu items in ways that break Radix focus management. (anticipated)

COMPOSITION
DropdownMenu > DropdownMenuTrigger (often Button asChild) + DropdownMenuContent. Content holds Label, Separator, Group, Item, CheckboxItem, RadioItem, Shortcut, and Sub menus. Common beside Table row actions.

ACCESSIBILITY
Radix menu semantics: trigger opens on click/keyboard; arrow keys move between items; Enter/Space activate; Escape closes. Items support data-disabled. Destructive items are visual only; confirm semantics with copy. Chevron and indicator icons are aria-hidden in code.

EXAMPLES
Intent: Overflow actions from a button.
Configuration: Trigger Button outline; Content with Label, Separator, Items, optional Shortcut
Expected DOM output:
  menu role content with menuitem children (Radix)

Intent: Destructive delete row action.
Configuration: DropdownMenuItem variant="destructive", children="Delete"
