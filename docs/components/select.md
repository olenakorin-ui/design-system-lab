Source: `src/components/ui/select.tsx` · Stories: `src/components/ui/select.stories.tsx`

PURPOSE
A single-choice dropdown field for forms. Use when the user picks one option from a list that should not occupy permanent page space.

PROPS
Select value; string; no default; Controlled selected value
Select defaultValue; string; no default; Uncontrolled initial value
Select onValueChange; (value: string) => void; no default; Called when selection changes
Select disabled; boolean; false; Disables opening and selection
Select name; string; no default; Form name for Radix hidden input
Select required; boolean; false; Marks required for form submission
SelectTrigger size; "default" | "sm"; "default"; Trigger height (h-9 or h-8)
SelectTrigger children; ReactNode; no default; Typically SelectValue
SelectValue placeholder; string; no default; Shown when no value selected
SelectItem value; string; required; Option value
SelectContent position; Radix position; "popper"; Positioning mode (code default popper)

ANTI-PATTERNS
Do not use Select for multi-select. This API is single value only. (anticipated)
Do not omit a visible label outside the trigger. Stories wrap with a label. (anticipated)
Do not leave SelectItem without a stable value string.

COMPOSITION
Select > SelectTrigger (SelectValue) + SelectContent (SelectGroup, SelectLabel, SelectItem, SelectSeparator). Scroll buttons are included inside SelectContent. Pair with external label like Input.

ACCESSIBILITY
Radix Select: trigger is focusable; Space/Enter open; arrows move; Enter selects; Escape closes. Placeholder styles via data-placeholder. Disabled uses opacity and cursor. Check indicator icons are aria-hidden. Focus-visible and open states use custom outline on the trigger.

EXAMPLES
Intent: Fruit picker with label.
Configuration: defaultValue or controlled value; SelectItem per option; placeholder on SelectValue
Expected DOM output:
  Trigger button with listbox/popup semantics via Radix

Intent: Compact trigger in dense UI.
Configuration: SelectTrigger size="sm"
