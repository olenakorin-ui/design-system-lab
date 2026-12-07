Source: `src/components/ui/input.tsx` · Stories: `src/components/ui/input.stories.tsx`

PURPOSE
A single-line text field for forms and filters. Use for values that fit one line (email, name, search, password, file). Label stays outside the component.

PROPS
type; string (HTML input types); "text"; Native input type (stories demo text, email, password, search, file)
invalid; boolean; false; Sets aria-invalid and destructive border / focus ring (Figma Error states)
disabled; boolean; false; Prevents editing and applies reduced opacity
placeholder; string; no default; Hint when empty
value / defaultValue; string; no default; Controlled or uncontrolled value
id; string; no default; Associate with an external label
aria-describedby; string; no default; Points at helper or error text
className; string; no default; Optional class names
other native input attrs; as per HTML input; no default; Pass through

ANTI-PATTERNS
Do not put the label inside Input. Use a separate label element linked by id. (anticipated)
Do not use invalid without explaining the error via aria-describedby or nearby text. (anticipated)
Do not invent multiline behaviour here. Use a textarea pattern outside this component. (anticipated)

COMPOSITION
Pair with label and optional description as in stories FieldShell. Used in forms alongside Button, Checkbox, and Select. File type uses native file styling hooks in the class list.

ACCESSIBILITY
Native input: Tab focuses; typing edits. Focus-visible uses ring + custom outline. invalid sets aria-invalid and destructive focus ring. disabled uses native disabled. Placeholder is not a substitute for a label.

EXAMPLES
Intent: Email field with helper text.
Configuration: type="email", id linked to label, aria-describedby for description
Expected DOM output:
  <input data-slot="input" type="email" ... />

Intent: Error state after validation.
Configuration: invalid={true}, aria-describedby pointing at error message
