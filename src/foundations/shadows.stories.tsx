import type { Meta, StoryObj } from '@storybook/react-vite'

const shadows = [
  { name: '2xs', className: 'shadow-2xs' },
  { name: 'xs', className: 'shadow-xs' },
  { name: 'sm', className: 'shadow-sm' },
  { name: 'md', className: 'shadow-md' },
  { name: 'lg', className: 'shadow-lg' },
  { name: 'xl', className: 'shadow-xl' },
  { name: '2xl', className: 'shadow-2xl' },
] as const

const meta = {
  title: 'Foundations/Shadows',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: 'Theme shadow tokens from the shadcn kit.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Scale: Story = {
  render: () => (
    <div className="grid max-w-4xl grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
      {shadows.map((s) => (
        <div key={s.name} className="flex flex-col items-center gap-3">
          <div
            className={`flex h-24 w-full items-center justify-center rounded-lg bg-card text-sm text-card-foreground ${s.className}`}
          >
            {s.name}
          </div>
          <p className="font-mono text-xs text-muted-foreground">shadow-{s.name}</p>
        </div>
      ))}
    </div>
  ),
}
