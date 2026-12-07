Source: `src/components/ui/alert.tsx` · Stories: `src/components/ui/alert.stories.tsx`

PURPOSE
A non-interactive inline notice for page or section feedback. Use when the user needs an immediate, persistent message that does not require a dialog. Renders a div with role="alert".

PROPS
variant; "default" | "destructive"; "default"; Visual treatment. default uses card surface; destructive uses destructive colours for error messaging
children; ReactNode; no default; Compose optional decorative icon, AlertTitle, and AlertDescription
className; string; no default; Optional class names merged onto the alert root
AlertTitle children; ReactNode; no default; Short title text (line-clamped)
AlertDescription children; ReactNode; no default; Supporting body text

ANTI-PATTERNS
Do not invent success, warning, or info variants. Only default and destructive exist in code.
Do not put interactive controls inside Alert as a required part of the API. Optional actions are composed outside if needed. (anticipated)
Do not use Alert for blocking confirmations. Use Dialog for that. (anticipated)

COMPOSITION
Alert is a container for an optional leading SVG icon, AlertTitle, and AlertDescription. Icon should be aria-hidden when decorative. Place Alert in page content or form regions, not inside another alert. Pair with Button outside the alert when an action is required.

ACCESSIBILITY
Renders a div with role="alert". Non-interactive; no keyboard activation of its own. Decorative icons in stories use aria-hidden="true". Title and description are plain text regions without additional ARIA roles beyond the alert live region.

EXAMPLES
Intent: Neutral confirmation after a save.
Configuration: variant="default" with icon, AlertTitle, AlertDescription
Expected DOM output:
  <div role="alert" data-slot="alert" class="...">...</div>

Intent: Form or operation error message.
Configuration: variant="destructive" with CircleAlert icon, title, and description
