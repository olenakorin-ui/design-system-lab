import type { Meta, StoryObj } from '@storybook/react-vite'

import { TooltipProvider } from '@/components/ui/tooltip'

import { ConfidenceBadge } from './ConfidenceBadge'

const meta = {
  title: 'Prototypes/AgentWorkspace/ConfidenceBadge',
  component: ConfidenceBadge,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <Story />
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof ConfidenceBadge>

export default meta
type Story = StoryObj<typeof meta>

export const High: Story = {
  args: {
    level: 'high',
    reason: '3 of 3 sources agree on indemnity and liability posture.',
  },
}

export const Medium: Story = {
  args: {
    level: 'medium',
    reason: 'Only 1 of 3 intended sources available after search timeout.',
  },
}

export const Low: Story = {
  args: {
    level: 'low',
    reason: '2 of 3 sources agree on the preferred liability cap.',
  },
}
