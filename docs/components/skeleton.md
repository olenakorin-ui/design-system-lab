Source: `src/components/ui/skeleton.tsx` · Stories: `src/components/ui/skeleton.stories.tsx`

PURPOSE
A decorative pulsing placeholder bar for loading UI. Use while content is fetching so layout stays stable without implying interactive controls.

PROPS
className; string; no default; Size and shape via utilities (for example h-4 w-[180px] or rounded-full)
other div props; as per HTML div; no default; Pass through except accessibility should stay on a wrapper

ANTI-PATTERNS
Do not put aria-busy on each Skeleton bar. Set aria-busy and an accessible name on a wrapping container. Documented in the component JSDoc.
Do not invent product-specific skeleton variants in the DS. Compose layouts in stories or consumers.
Do not use Skeleton as permanent empty-state chrome. Use EmptyState when loading is finished and content is absent. (anticipated)

COMPOSITION
Single primitive. Stories compose lines, blocks, and table-row placeholders. Wrap groups in a container with aria-busy="true" and aria-label.

ACCESSIBILITY
Each Skeleton sets aria-hidden="true". Loading announcement belongs on the wrapper (aria-busy, aria-label / aria-live as the product requires). Non-interactive; no keyboard behaviour.

EXAMPLES
Intent: Single text line placeholder.
Configuration: className="h-4 w-[180px]"
Expected DOM output:
  <div data-slot="skeleton" aria-hidden="true" class="animate-pulse ..."></div>

Intent: Loading card body.
Configuration: Wrapper with aria-busy and aria-label; multiple Skeleton children of varying widths
