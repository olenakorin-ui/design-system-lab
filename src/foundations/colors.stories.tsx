import type { Meta, StoryObj } from '@storybook/react-vite'

const semanticSwatches = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'border',
  'input',
  'ring',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'sidebar',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
] as const

function Swatch({ name }: { name: (typeof semanticSwatches)[number] }) {
  return (
    <div className="flex flex-col gap-2">
      <div
        className="h-16 w-full rounded-md border border-border shadow-xs"
        style={{ background: `var(--${name})` }}
        title={`var(--${name})`}
      />
      <div className="space-y-0.5">
        <p className="text-sm font-medium text-foreground">{name}</p>
        <p className="font-mono text-xs text-muted-foreground">var(--{name})</p>
      </div>
    </div>
  )
}

function ColorGrid() {
  return (
    <div className="grid max-w-5xl grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
      {semanticSwatches.map((name) => (
        <Swatch key={name} name={name} />
      ))}
    </div>
  )
}

const meta = {
  title: 'Foundations/Colors',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Mode semantic colors from the shadcn kit (Theme knobs → Mode light/dark). Toggle the toolbar theme to compare modes.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Semantic: Story = {
  name: 'Semantic (Mode)',
  render: () => <ColorGrid />,
}

export const BrandCheck: Story = {
  name: 'Brand check',
  render: () => (
    <div className="flex max-w-3xl flex-col gap-6">
      <p className="text-sm text-muted-foreground">
        Primary / sidebar-primary / chart-1 should resolve to orange.600 (#EA580C) in both modes
        for the kit brand paths (sidebar-primary stays neutral.900 in light).
      </p>
      <div className="grid grid-cols-3 gap-4">
        {(['primary', 'sidebar-primary', 'chart-1'] as const).map((name) => (
          <Swatch key={name} name={name} />
        ))}
      </div>
      <div className="flex flex-wrap gap-3">
        <div className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
          Primary action
        </div>
        <div className="rounded-md bg-sidebar-primary px-4 py-2 text-sm text-sidebar-primary-foreground">
          Sidebar primary
        </div>
        <div className="h-10 w-10 rounded-md" style={{ background: 'var(--chart-1)' }} title="chart-1" />
      </div>
    </div>
  ),
}
