Source: `src/components/ui/checkbox.tsx` · Stories: `src/components/ui/checkbox.stories.tsx`

PURPOSE
A binary or mixed-selection control for forms and filters. Use when the user toggles a single option on or off, or when a parent row represents a partial selection via indeterminate.

PROPS
checked; boolean | "indeterminate"; no default; Controlled state. "indeterminate" shows Minus icon and aria-checked="mixed" via Radix
defaultChecked; boolean; no default; Uncontrolled initial checked state (boolean only)
disabled; boolean; false; Prevents interaction and applies reduced opacity
onCheckedChange; (checked: boolean | "indeterminate") => void; no default; Called when the state changes
id; string; no default; Associate with an external label via htmlFor
aria-label; string; no default; Required accessible name when no visible label is present
aria-describedby; string; no default; Points at helper text id
className; string; no default; Optional class names

ANTI-PATTERNS
Do not rely on a separate indeterminate React prop. Use checked="indeterminate".
Do not omit an accessible name. Pair with a label or aria-label.
Do not treat indeterminate as a third user-clickable cycle unless you implement that in the consumer. (anticipated)

COMPOSITION
Typically paired with an external label and optional description (see stories CheckboxField). Used inside Table rows for selection. Does not include its own label element.

ACCESSIBILITY
Radix Checkbox root: Space toggles; Tab focuses. Focus-visible uses 3px custom outline. Indeterminate exposes aria-checked="mixed". disabled uses native disabled. Check and Minus icons are aria-hidden.

EXAMPLES
Intent: Labeled agreement checkbox.
Configuration: id linked to label, checked controlled via onCheckedChange
Expected DOM output:
  <button role="checkbox" data-slot="checkbox" aria-checked="false|true|mixed" ...>

Intent: Mixed parent selection.
Configuration: checked="indeterminate", aria-label describing the group
