import type { Meta, StoryObj } from '@storybook/react-vite'
import { useEffect, useRef, useState } from 'react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'

import { ActionCreateSheet } from './components/ActionCreateSheet'
import { ActionDetailsSheet } from './components/ActionDetailsSheet'
import { ACTION_ROWS, CURRENT_USER_ID, type ActionRow } from './data/actions'

function pickCreatorRow() {
  return (
    ACTION_ROWS.find(
      (r) => r.creator.id === CURRENT_USER_ID && r.assignee.id !== CURRENT_USER_ID,
    ) ?? ACTION_ROWS[0]
  )
}

function pickAssigneeRow() {
  return (
    ACTION_ROWS.find(
      (r) => r.assignee.id === CURRENT_USER_ID && r.creator.id !== CURRENT_USER_ID,
    ) ?? ACTION_ROWS[1]
  )
}

function DetailsStory({
  seed,
  defaultTab = 'details',
}: {
  seed: ActionRow
  defaultTab?: 'details' | 'activity'
}) {
  const [action, setAction] = useState(seed)
  const [open, setOpen] = useState(true)

  return (
    <div className="relative min-h-[640px] w-full max-w-md">
      <Button type="button" onClick={() => setOpen(true)}>
        Open sheet
      </Button>
      <ActionDetailsSheet
        action={action}
        open={open}
        onOpenChange={setOpen}
        onChange={setAction}
        defaultTab={defaultTab}
      />
    </div>
  )
}

const meta = {
  title: 'Prototype/Actions/Sheets',
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'Action details (creator editable / assignee read-only title), Activity tab, Create sheet, and create success toast.',
      },
    },
  },
} satisfies Meta

export default meta
type Story = StoryObj

export const DetailsCreator: Story = {
  name: 'Details — creator',
  render: () => <DetailsStory seed={pickCreatorRow()} />,
}

export const DetailsAssignee: Story = {
  name: 'Details — assignee',
  render: () => <DetailsStory seed={pickAssigneeRow()} />,
}

export const Activity: Story = {
  name: 'Activity',
  render: () => (
    <DetailsStory seed={pickCreatorRow()} defaultTab="activity" />
  ),
}

export const CreateAction: Story = {
  name: 'Create action',
  render: function CreateActionStory() {
    const [open, setOpen] = useState(true)
    return (
      <div className="relative min-h-[640px] w-full max-w-md">
        <Button type="button" onClick={() => setOpen(true)}>
          Open create
        </Button>
        <ActionCreateSheet
          open={open}
          onOpenChange={setOpen}
          nextId="AC-167"
          onCreate={() => {
            toast.success('Action has been created', {
              action: { label: 'Undo', onClick: () => undefined },
            })
          }}
        />
      </div>
    )
  },
}

export const Success: Story = {
  name: 'Success toast',
  render: function SuccessStory() {
    const fired = useRef(false)
    useEffect(() => {
      if (fired.current) return
      fired.current = true
      toast.success('Action has been created', {
        id: 'action-created-demo',
        action: { label: 'Undo', onClick: () => undefined },
        duration: Infinity,
      })
    }, [])
    return (
      <div className="flex min-h-[240px] items-start justify-center pt-10">
        <p className="text-sm text-muted-foreground">
          Success toast shown above (Sonner).
        </p>
      </div>
    )
  },
}
