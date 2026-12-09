import type { Meta, StoryObj } from '@storybook/react-vite'

const radii = [
  { name: 'xs', className: 'rounded-xs', token: '2px' },
  { name: 'sm', className: 'rounded-sm', token: '6px' },
  { name: 'md', className: 'rounded-md', token: '8px' },
  { name: 'lg', className: 'rounded-lg', token: '10px' },
  { name: 'xl', className: 'rounded-xl', token: '14px' },
  { name: '2xl', className: 'rounded-2xl', token: '16px' },
  { name: '3xl', className: 'rounded-3xl', token: '24px' },
  { name: 'full', className: 'rounded-full', token: '9999px' },
] as const

const meta = {
  title: 'Foundations/Radius',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Theme radius tokens from the shadcn kit (md = 8px).',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Scale: Story = {
  render: () => (
    <div className="grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
      {radii.map((r) => (
        <div key={r.name} className="flex flex-col items-center gap-2">
          <div
            className={`h-20 w-full border border-border bg-primary ${r.className}`}
            aria-hidden
          />
          <p className="text-sm font-medium text-foreground">{r.name}</p>
          <p className="font-mono text-xs text-muted-foreground">{r.token}</p>
        </div>
      ))}
    </div>
  ),
}
