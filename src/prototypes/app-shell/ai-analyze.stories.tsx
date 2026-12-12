import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

import { ACTION_ROWS, type ActionRow } from './data/actions'
import { ActionDetailsFullscreen } from './components/ActionDetailsFullscreen'
import {
  AiAnalyzePanel,
  type AiAnalyzeScreen,
} from './components/AiAnalyzePanel'

function pickAnalyzeSeed(): ActionRow {
  return (
    ACTION_ROWS.find((r) => r.id === 'AC-166') ??
    ACTION_ROWS.find((r) => r.title.includes('quarterly')) ??
    ACTION_ROWS[0]
  )
}

function AnalyzeStepStory({ screen }: { screen: AiAnalyzeScreen }) {
  const [action, setAction] = useState(pickAnalyzeSeed)

  return (
    <div className="relative h-[800px] w-full max-w-[1280px] overflow-hidden">
      <ActionDetailsFullscreen
        action={action}
        onChange={setAction}
        onClose={() => undefined}
        onAnalyzeWithAi={() => undefined}
        embedded
      />
      <AiAnalyzePanel
        open
        action={action}
        screen={screen}
        onClose={() => undefined}
        onChange={setAction}
        persistPosition={false}
        embedded
      />
    </div>
  )
}

const meta = {
  title: 'Prototype/Actions/AI analyze',
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Interactive Analyze with AI flow: working, results, recent chats, and new chat over fullscreen action details.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const Working: Story = {
  name: 'Working',
  render: () => <AnalyzeStepStory screen="working" />,
}

export const Results: Story = {
  name: 'Results',
  render: () => <AnalyzeStepStory screen="results" />,
}

export const RecentChats: Story = {
  name: 'Recent chats',
  render: () => <AnalyzeStepStory screen="recent" />,
}

export const NewChat: Story = {
  name: 'New chat',
  render: () => <AnalyzeStepStory screen="new-chat" />,
}
