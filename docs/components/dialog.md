Source: `src/components/ui/dialog.tsx` · Stories: `src/components/ui/dialog.stories.tsx`

PURPOSE
A modal panel that interrupts the page for a focused task or confirmation. Use when the user must complete or dismiss a short flow before returning to the underlying content.

PROPS
Dialog open; boolean; no default; Controlled open state (Radix Root)
Dialog defaultOpen; boolean; no default; Uncontrolled initial open state
Dialog onOpenChange; (open: boolean) => void; no default; Called when open state changes
Dialog modal; boolean; Radix default true; When true, interaction outside is blocked while open
DialogContent showCloseButton; boolean; true; Renders the top-right close control with sr-only "Close"
DialogContent children; ReactNode; no default; Header, body, and footer content
DialogTitle / DialogDescription children; ReactNode; no default; Accessible title and description

ANTI-PATTERNS
Do not omit DialogTitle. Radix relies on it for accessible naming.
Do not invent a destructive Dialog variant. Use Button variant="destructive" in the footer for confirm flows.
Do not assume overlay uses a Mode token. Overlay is currently bg-black/80 pending a Figma overlay token. (anticipated)

COMPOSITION
Structure: Dialog > DialogTrigger + DialogContent. Inside content: DialogHeader (DialogTitle, DialogDescription), body, DialogFooter with Button and DialogClose. DialogPortal and DialogOverlay are used inside DialogContent.

ACCESSIBILITY
Radix Dialog: focus trap while open, Escape closes, focus restores to trigger, overlay blocks background. Title and Description wire accessible name and description. Close button includes sr-only "Close" text. Focus-visible ring on the close control uses custom outline.

EXAMPLES
Intent: Simple informational dialog.
Configuration: DialogTrigger asChild Button; DialogContent with title, description, footer Cancel/Confirm
Expected DOM output:
  role="dialog" content with labelled title and described description (Radix)

Intent: Destructive confirmation.
Configuration: Footer primary Button variant="destructive"; Cancel via DialogClose

Intent: Hide the built-in close icon.
Configuration: DialogContent showCloseButton={false}
