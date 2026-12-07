import type { Meta, StoryObj } from '@storybook/react-vite'

import type { AgentStep } from '../mocks/data'
import { AgentStepItem } from './AgentStepItem'

const base: AgentStep = {
  id: 'search',
  label: 'Search policy docs',
  status: 'pending',
  toolLog: [
    'tool:search corpus=vendor-policy query="liability cap logistics"',
    'tool:rank hits=12 top=3',
  ],
}

const meta = {
  title: 'Prototypes/AgentWorkspace/AgentStepItem',
  component: AgentStepItem,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
} satisfies Meta<typeof AgentStepItem>

export default meta
type Story = StoryObj<typeof meta>

export const Pending: Story = {
  args: { step: { ...base, status: 'pending' } },
}

export const Running: Story = {
  args: { step: { ...base, status: 'running' }, defaultOpen: true },
}

export const Done: Story = {
  args: {
    step: { ...base, status: 'done', durationMs: 3100 },
  },
}

export const Failed: Story = {
  args: {
    step: {
      ...base,
      status: 'failed',
      toolLog: [...base.toolLog, 'error: timeout after 15000ms'],
    },
    defaultOpen: true,
  },
}

export const Skipped: Story = {
  args: { step: { ...base, status: 'skipped' } },
}
