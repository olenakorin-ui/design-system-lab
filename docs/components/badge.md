Source: `src/components/ui/badge.tsx` · Stories: `src/components/ui/badge.stories.tsx`

PURPOSE
A compact non-interactive label for status, category, or verification chips. Use when short text (and optional icon) needs to sit inline without becoming a button. Default element is a span.

PROPS
variant; "default" | "secondary" | "outline" | "destructive" | "verified"; "default"; Visual treatment. default primary fill; secondary muted; outline bordered; destructive danger chip; verified blue status chip
asChild; boolean; false; When true, merge badge styles onto the single child via Radix Slot
children; ReactNode; no default; Label and optional leading or trailing icons
className; string; no default; Optional class names merged onto the badge

ANTI-PATTERNS
Do not add tabIndex to Badge to make it focusable. Keep it non-interactive or compose via asChild onto a real control.
Do not invent success, warning, or info variants. They are not in the production set.
Do not use Badge as the only control for an action. Use Button. (anticipated)

COMPOSITION
Badge may contain text and decorative icons (aria-hidden in stories). Place inline in tables, headers, or cards. verified often pairs with a BadgeCheck icon. When the host must be focusable, use asChild on a link or button.

ACCESSIBILITY
Default render is a non-interactive span, not in the tab order. Accessible name comes from visible text children. Decorative icons should be aria-hidden. Focus styles are not applied on the span; use asChild on a focusable host if needed.

EXAMPLES
Intent: Primary category chip.
Configuration: variant="default", children="Badge"
Expected DOM output:
  <span data-slot="badge" class="...">Badge</span>

Intent: Verified status with icon.
Configuration: variant="verified", children include BadgeCheck (aria-hidden) and "Verified"

Intent: Destructive status chip.
Configuration: variant="destructive", children="Badge" (uses text-destructive-foreground)
