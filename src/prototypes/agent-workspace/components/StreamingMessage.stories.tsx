import type { Meta, StoryObj } from '@storybook/react-vite'

import { TooltipProvider } from '@/components/ui/tooltip'

import { HAPPY_ANSWER, LOW_CONFIDENCE_ANSWER, SOURCES } from '../mocks/data'
import { StreamingMessage } from './StreamingMessage'

const meta = {
  title: 'Prototypes/AgentWorkspace/StreamingMessage',
  component: StreamingMessage,
  parameters: { layout: 'padded' },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <TooltipProvider>
        <div className="max-w-xl">
          <Story />
        </div>
      </TooltipProvider>
    ),
  ],
} satisfies Meta<typeof StreamingMessage>

export default meta
type Story = StoryObj<typeof meta>

export const CompleteHighConfidence: Story = {
  args: {
    text: HAPPY_ANSWER,
    streaming: false,
    sources: SOURCES,
    confidence: 'high',
    confidenceReason: '3 of 3 sources agree on indemnity and liability posture.',
    onOpenCitation: () => undefined,
  },
}

export const Streaming: Story = {
  args: {
    text: 'The Acme Logistics MSA aligns with our preferred liability posture…',
    streaming: true,
    sources: SOURCES,
    onStop: () => undefined,
    onOpenCitation: () => undefined,
  },
}

export const LowConfidenceWithReview: Story = {
  args: {
    text: LOW_CONFIDENCE_ANSWER,
    streaming: false,
    sources: SOURCES,
    confidence: 'low',
    confidenceReason: '2 of 3 sources agree on the preferred liability cap.',
    showReviewCallout: true,
    onOpenCitation: () => undefined,
    onApprove: () => undefined,
    onEdit: () => undefined,
  },
}
