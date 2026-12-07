import type { Meta, StoryObj } from '@storybook/react-vite'

import { TooltipProvider } from '@/components/ui/tooltip'

import { SOURCES } from '../mocks/data'
import { CitationChip } from './CitationChip'

const meta = {
  title: 'Prototypes/AgentWorkspace/CitationChip',
  component: CitationChip,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <p className="text-sm">
          Clause text
          <Story />
          continues.
        </p>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof CitationChip>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    source: SOURCES[0],
    onOpen: () => undefined,
  },
}
