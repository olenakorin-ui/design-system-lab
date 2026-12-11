'use client'

import * as React from 'react'
import { Paperclip, Repeat } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

import {
  ACTION_PRIORITY_LABEL,
  ACTION_REPEATS_OPTIONS,
  CURRENT_USER,
  PEOPLE_DIRECTORY,
  type ActionPerson,
  type ActionPriority,
  type ActionRow,
} from '../data/actions'
import { ActionDueDatePicker } from './ActionDueDatePicker'
import { ActionPriorityCell } from './ActionPriorityCell'

function CollaboratorStack({ people }: { people: ActionPerson[] }) {
  const shown = people.slice(0, 3)
  const extra = Math.max(0, people.length - shown.length)
  return (
    <div className="flex items-center -space-x-2">
      {shown.map((p) => (
        <Avatar key={p.id} size="sm" className="ring-2 ring-background">
          <AvatarFallback>{p.initials}</AvatarFallback>
        </Avatar>
      ))}
      {extra > 0 ? (
        <span className="flex size-6 items-center justify-center rounded-full bg-muted text-xs font-medium text-muted-foreground ring-2 ring-background">
          +{extra}
        </span>
      ) : null}
    </div>
  )
}

function MetaRow({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="grid grid-cols-[6rem_1fr] items-center gap-3">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="min-w-0">{children}</div>
    </div>
  )
}

function defaultDueAt() {
  const d = new Date()
  d.setDate(d.getDate() + 7)
  d.setHours(10, 0, 0, 0)
  return d.toISOString()
}

export type ActionCreateSheetProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCreate: (row: ActionRow) => void
  nextId: string
}

export function ActionCreateSheet({
  open,
  onOpenChange,
  onCreate,
  nextId,
}: ActionCreateSheetProps) {
  const [title, setTitle] = React.useState('')
  const [description, setDescription] = React.useState('')
  const [priority, setPriority] = React.useState<ActionPriority>('low')
  const [dueAt, setDueAt] = React.useState(defaultDueAt)
  const [repeats, setRepeats] = React.useState<string>('Does not repeat')
  const [assignee, setAssignee] = React.useState<ActionPerson>(CURRENT_USER)
  const collaborators = React.useMemo(
    () => PEOPLE_DIRECTORY.filter((p) => p.id !== CURRENT_USER.id).slice(0, 5),
    [],
  )

  React.useEffect(() => {
    if (!open) return
    setTitle('')
    setDescription('')
    setPriority('low')
    setDueAt(defaultDueAt())
    setRepeats('Does not repeat')
    setAssignee(CURRENT_USER)
  }, [open])

  const canCreate = title.trim().length > 0

  const submit = () => {
    if (!canCreate) return
    const now = new Date().toISOString()
    onCreate({
      id: nextId,
      title: title.trim(),
      description: description.trim(),
      status: 'todo',
      priority,
      dueAt,
      createdAt: now,
      modifiedAt: now,
      creator: CURRENT_USER,
      assignee,
      collaborators,
      repeats,
      activity: [
        {
          id: `${nextId}-created`,
          kind: 'created',
          actorName: 'You',
          actorId: CURRENT_USER.id,
          at: now,
          text: 'created the action.',
        },
      ],
    })
    onOpenChange(false)
  }

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex w-full flex-col gap-0 p-0 sm:max-w-sm"
      >
        <SheetHeader className="space-y-0 px-6 pt-6 pb-3">
          <SheetTitle className="pr-8 text-base font-semibold leading-7">
            Create action
          </SheetTitle>
          <SheetDescription className="sr-only">
            Create a new action
          </SheetDescription>
        </SheetHeader>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-4">
          <div className="space-y-2">
            <Label htmlFor="create-title">Title</Label>
            <Input
              id="create-title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Add title..."
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="create-desc">Description</Label>
            <Textarea
              id="create-desc"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add description..."
              className="min-h-24"
            />
          </div>

          <div className="flex flex-col gap-4">
            <MetaRow label="Priority">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="h-8 gap-1.5 px-2"
                  >
                    <ActionPriorityCell priority={priority} />
                    <span
                      className={cn(
                        priority === 'high' && 'text-priority-high',
                        priority === 'medium' && 'text-priority-medium',
                        priority === 'low' && 'text-priority-low',
                      )}
                    >
                      {ACTION_PRIORITY_LABEL[priority]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {(Object.keys(ACTION_PRIORITY_LABEL) as ActionPriority[]).map(
                    (p) => (
                      <DropdownMenuItem key={p} onSelect={() => setPriority(p)}>
                        {ACTION_PRIORITY_LABEL[p]}
                      </DropdownMenuItem>
                    ),
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </MetaRow>

            <MetaRow label="Due date">
              <ActionDueDatePicker value={dueAt} onChange={setDueAt} />
            </MetaRow>

            <MetaRow label="Repeats">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="h-8 gap-1.5 px-2 text-muted-foreground"
                  >
                    <Repeat className="size-4" />
                    {repeats}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {ACTION_REPEATS_OPTIONS.map((opt) => (
                    <DropdownMenuItem
                      key={opt}
                      onSelect={() => setRepeats(opt)}
                    >
                      {opt}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </MetaRow>

            <MetaRow label="Assignee">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    type="button"
                    variant="secondary"
                    size="sm"
                    className="h-8 gap-2 px-2"
                  >
                    <Avatar size="sm">
                      <AvatarFallback>{assignee.initials}</AvatarFallback>
                    </Avatar>
                    {assignee.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {PEOPLE_DIRECTORY.map((person) => (
                    <DropdownMenuItem
                      key={person.id}
                      onSelect={() => setAssignee(person)}
                    >
                      {person.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </MetaRow>

            <MetaRow label="Collaborators">
              <CollaboratorStack people={collaborators} />
            </MetaRow>

            <MetaRow label="Attachments">
              <Button type="button" variant="secondary" size="sm" className="h-8">
                <Paperclip />
                Add attachment
              </Button>
            </MetaRow>
          </div>

          <p className="text-xs text-muted-foreground">
            This feature is available in the Pro Plan for additional $10 per
            month.
          </p>
        </div>

        <SheetFooter className="flex-row justify-end gap-2 border-t border-border px-6 py-4 sm:space-x-0">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
          >
            Cancel
          </Button>
          <Button type="button" disabled={!canCreate} onClick={submit}>
            Create
          </Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  )
}
