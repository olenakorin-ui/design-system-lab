Source: `src/components/ui/tabs.tsx` · Stories: `src/components/ui/tabs.stories.tsx`

PURPOSE
A tabbed interface for switching between peer panels in the same view. Use when content alternatives share context and should not navigate to a new route.

PROPS
Tabs value; string; no default; Controlled active tab value
Tabs defaultValue; string; no default; Uncontrolled initial active tab
Tabs onValueChange; (value: string) => void; no default; Called when the active tab changes
Tabs orientation; "horizontal" | "vertical"; Radix default horizontal; Affects arrow-key navigation
Tabs activationMode; "automatic" | "manual"; Radix default automatic; automatic activates on focus; manual needs Enter/Space
Tabs dir; "ltr" | "rtl"; no default; Reading direction
TabsTrigger value; string; required; Matches the TabsContent value to show
TabsTrigger disabled; boolean; false; Prevents selecting that tab
TabsContent value; string; required; Panel shown when its value is active
className; string; no default; Optional on Tabs, TabsList, TabsTrigger, TabsContent

ANTI-PATTERNS
Do not use Tabs for multi-page primary navigation that needs its own URLs unless the product syncs value to the router. (anticipated)
Do not leave Tabs without a defaultValue or value. Panels will not show correctly.
Do not invent icon or badge props on TabsTrigger. Compose children if needed; dedicated props are not in the API.

COMPOSITION
Tabs > TabsList of TabsTrigger + sibling TabsContent panels. Each trigger value must match a content value. Place in settings-style layouts or sectioned detail views.

ACCESSIBILITY
Radix provides tablist, tab, and tabpanel roles, aria-selected, and roving tabindex. Arrow keys move between triggers; activation follows activationMode. Focus-visible uses custom outline. disabled tabs use opacity and pointer-events none.

EXAMPLES
Intent: Account settings with two panels.
Configuration: defaultValue="account"; triggers and contents for account and password
Expected DOM output:
  Root with tablist and tabpanels (Radix)

Intent: Disabled upcoming section.
Configuration: TabsTrigger disabled on the unavailable value
