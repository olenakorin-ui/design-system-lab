import type { Meta, StoryObj } from '@storybook/react-vite'

import { ReviewCallout } from './ReviewCallout'

const meta = {
  title: 'Prototypes/AgentWorkspace/ReviewCallout',
  component: ReviewCallout,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof ReviewCallout>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    onApprove: () => undefined,
    onEdit: () => undefined,
  },
}

export const Disabled: Story = {
  args: {
    onApprove: () => undefined,
    onEdit: () => undefined,
    disabled: true,
  },
}
