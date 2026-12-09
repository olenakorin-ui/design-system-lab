import type { Meta, StoryObj } from '@storybook/react-vite'

const scale = [
  { name: 'xs', className: 'text-xs' },
  { name: 'sm', className: 'text-sm' },
  { name: 'base', className: 'text-base' },
  { name: 'lg', className: 'text-lg' },
  { name: 'xl', className: 'text-xl' },
  { name: '2xl', className: 'text-2xl' },
  { name: '3xl', className: 'text-3xl' },
  { name: '4xl', className: 'text-4xl' },
] as const

const meta = {
  title: 'Foundations/Typography',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Geist (sans) and Geist Mono from the shadcn kit. Size scale mirrors Theme text tokens.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Scale: Story = {
  render: () => (
    <div className="flex max-w-3xl flex-col gap-6">
      <div>
        <p className="mb-2 text-sm text-muted-foreground">font-sans · Geist</p>
        <div className="space-y-3">
          {scale.map((row) => (
            <div key={row.name} className="flex items-baseline gap-4 border-b border-border pb-3">
              <span className="w-12 shrink-0 font-mono text-xs text-muted-foreground">{row.name}</span>
              <p className={`${row.className} font-sans text-foreground`}>
                The quick brown fox jumps over the lazy dog
              </p>
            </div>
          ))}
        </div>
      </div>
      <div>
        <p className="mb-2 text-sm text-muted-foreground">font-mono · Geist Mono</p>
        <p className="font-mono text-sm text-foreground">
          const primary = &quot;var(--primary)&quot; // #EA580C
        </p>
      </div>
      <div className="flex flex-wrap gap-6">
        {(['font-normal', 'font-medium', 'font-semibold', 'font-bold'] as const).map((weight) => (
          <p key={weight} className={`text-base text-foreground ${weight}`}>
            {weight.replace('font-', '')}
          </p>
        ))}
      </div>
    </div>
  ),
}
