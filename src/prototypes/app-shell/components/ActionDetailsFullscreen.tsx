'use client'

import * as React from 'react'
import { createPortal } from 'react-dom'
import {
  ChevronDown,
  Eye,
  Maximize2,
  MoreHorizontal,
  Paperclip,
  Repeat,
  SendHorizontal,
  User,
  X,
} from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { cn } from '@/lib/utils'

import {
  ACTION_PRIORITY_LABEL,
  ACTION_REPEATS_OPTIONS,
  ACTION_STATUS_LABEL,
  CURRENT_USER_ID,
  PEOPLE_DIRECTORY,
  canEditActionDetails,
  formatActionMetaDate,
  type ActionActivity,
  type ActionPerson,
  type ActionPriority,
  type ActionRow,
  type ActionStatus,
} from '../data/actions'
import { ActionDueDatePicker } from './ActionDueDatePicker'
import { ActionPriorityCell } from './ActionPriorityCell'
import { AiAssistantIcon } from './AiAssistantIcon'

const statusTone: Record<ActionStatus, string> = {
  in_progress:
    'bg-status-inprogress-foreground text-status-inprogress-text hover:bg-status-inprogress-foreground',
  todo: 'bg-status-todo-foreground text-status-todo-text hover:bg-status-todo-foreground',
  complete:
    'bg-status-complete-foreground text-status-complete-text hover:bg-status-complete-foreground',
  cant_do:
    'bg-status-incomplete-foreground text-status-incomplete-text hover:bg-status-incomplete-foreground',
}

type ActivityFilter = 'all' | 'comments' | 'attachments' | 'history'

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

function ActivityItem({ item }: { item: ActionActivity }) {
  if (item.kind === 'comment') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <span className="text-sm font-medium text-foreground">
            {item.actorName}
          </span>
          <time className="shrink-0 text-xs text-muted-foreground">
            {formatActionMetaDate(item.at)}
          </time>
        </div>
        <div className="w-fit max-w-full rounded-lg bg-primary px-3 py-2 text-sm text-foreground">
          {item.text}
        </div>
      </div>
    )
  }

  if (item.kind === 'attachment') {
    return (
      <div className="flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <p className="text-sm text-foreground">
            <span className="font-medium">{item.actorName}</span>
          </p>
          <time className="shrink-0 text-xs text-muted-foreground">
            {formatActionMetaDate(item.at)}
          </time>
        </div>
        <div className="aspect-[4/3] w-full max-w-[220px] overflow-hidden rounded-lg bg-muted" />
      </div>
    )
  }

  return (
    <div className="flex items-baseline justify-between gap-2">
      <p className="text-sm text-foreground">
        <span className="font-medium">{item.actorName}</span> {item.text}
      </p>
      <time className="shrink-0 text-xs text-muted-foreground">
        {formatActionMetaDate(item.at)}
      </time>
    </div>
  )
}

export type ActionDetailsFullscreenProps = {
  action: ActionRow
  onChange: (next: ActionRow) => void
  onClose: () => void
  onAnalyzeWithAi: () => void
  /** Fill a relative parent instead of the viewport (Storybook). */
  embedded?: boolean
}

export function ActionDetailsFullscreen({
  action,
  onChange,
  onClose,
  onAnalyzeWithAi,
  embedded = false,
}: ActionDetailsFullscreenProps) {
  const [activityFilter, setActivityFilter] =
    React.useState<ActivityFilter>('all')
  const [draft, setDraft] = React.useState('')
  const editable = canEditActionDetails(action)

  const filteredActivity = action.activity.filter((item) => {
    if (activityFilter === 'all') return true
    if (activityFilter === 'comments') return item.kind === 'comment'
    if (activityFilter === 'attachments') return item.kind === 'attachment'
    return item.kind !== 'comment' && item.kind !== 'attachment'
  })

  const patch = (partial: Partial<ActionRow>) => {
    onChange({ ...action, ...partial, modifiedAt: new Date().toISOString() })
  }

  const sendUpdate = () => {
    const text = draft.trim()
    if (!text) return
    const entry: ActionActivity = {
      id: `local-${Date.now()}`,
      kind: 'comment',
      actorName: 'You',
      actorId: CURRENT_USER_ID,
      at: new Date().toISOString(),
      text,
    }
    patch({ activity: [...action.activity, entry] })
    setDraft('')
  }

  const shell = (
    <div
      className={cn(
        'flex flex-col bg-background',
        embedded
          ? 'absolute inset-0 z-40'
          : 'pointer-events-auto fixed inset-0 z-[55]',
      )}
      data-action-details-fullscreen=""
    >
      <div className="flex shrink-0 items-center justify-end gap-1 border-b border-border px-4 py-3">
        <Button type="button" variant="ghost" size="icon" aria-label="Expand">
          <Maximize2 className="size-4" />
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label="More">
          <MoreHorizontal className="size-4" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          aria-label="Close"
          onClick={onClose}
        >
          <X className="size-4" />
        </Button>
      </div>

      <div className="mx-auto grid min-h-0 w-full max-w-6xl flex-1 gap-4 overflow-hidden px-4 pb-4 md:grid-cols-2">
        {/* Details */}
        <div className="flex min-h-0 flex-col overflow-y-auto rounded-xl border border-border bg-card p-4 shadow-sm">
          <div className="mb-6 flex flex-wrap gap-2">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className={cn('border-transparent', statusTone[action.status])}
                >
                  {ACTION_STATUS_LABEL[action.status]}
                  <ChevronDown />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="start">
                {(Object.keys(ACTION_STATUS_LABEL) as ActionStatus[]).map(
                  (status) => (
                    <DropdownMenuItem
                      key={status}
                      onSelect={() => patch({ status })}
                    >
                      {ACTION_STATUS_LABEL[status]}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="group"
              onClick={onAnalyzeWithAi}
            >
              <AiAssistantIcon />
              Analyze with AI
            </Button>
          </div>

          {editable ? (
            <>
              <div className="relative mb-4 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Label htmlFor={`fs-title-${action.id}`}>Title</Label>
                  <Badge variant="secondary" className="font-normal">
                    {action.id}
                  </Badge>
                </div>
                <Input
                  id={`fs-title-${action.id}`}
                  value={action.title}
                  onChange={(e) => patch({ title: e.target.value })}
                />
              </div>
              <div className="mb-6 space-y-2">
                <Label htmlFor={`fs-desc-${action.id}`}>Description</Label>
                <Textarea
                  id={`fs-desc-${action.id}`}
                  value={action.description}
                  onChange={(e) => patch({ description: e.target.value })}
                  className="min-h-24"
                />
              </div>
            </>
          ) : (
            <div className="mb-6 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <h2 className="text-lg font-semibold tracking-tight">
                  {action.title}
                </h2>
                <Badge variant="secondary" className="shrink-0 font-normal">
                  {action.id}
                </Badge>
              </div>
              <p className="text-sm">{action.description}</p>
            </div>
          )}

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
                    <ActionPriorityCell priority={action.priority} />
                    <span
                      className={cn(
                        action.priority === 'high' && 'text-priority-high',
                        action.priority === 'medium' && 'text-priority-medium',
                        action.priority === 'low' && 'text-priority-low',
                      )}
                    >
                      {ACTION_PRIORITY_LABEL[action.priority]}
                    </span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {(Object.keys(ACTION_PRIORITY_LABEL) as ActionPriority[]).map(
                    (priority) => (
                      <DropdownMenuItem
                        key={priority}
                        onSelect={() => patch({ priority })}
                      >
                        {ACTION_PRIORITY_LABEL[priority]}
                      </DropdownMenuItem>
                    ),
                  )}
                </DropdownMenuContent>
              </DropdownMenu>
            </MetaRow>
            <MetaRow label="Due date">
              <ActionDueDatePicker
                value={action.dueAt}
                onChange={(dueAt) =>
                  patch({ dueAt, dueOverdueLabel: undefined })
                }
              />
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
                    {action.repeats}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {ACTION_REPEATS_OPTIONS.map((opt) => (
                    <DropdownMenuItem
                      key={opt}
                      onSelect={() => patch({ repeats: opt })}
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
                      <AvatarFallback>{action.assignee.initials}</AvatarFallback>
                    </Avatar>
                    {action.assignee.name}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start" className="w-48">
                  {PEOPLE_DIRECTORY.map((person) => (
                    <DropdownMenuItem
                      key={person.id}
                      onSelect={() => patch({ assignee: person })}
                    >
                      {person.name}
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </MetaRow>
            <MetaRow label="Collaborators">
              {action.collaborators.length ? (
                <CollaboratorStack people={action.collaborators} />
              ) : (
                <span className="text-sm text-muted-foreground">None</span>
              )}
            </MetaRow>
            <MetaRow label="Attachments">
              <Button type="button" variant="secondary" size="sm" className="h-8">
                <Paperclip />
                Add attachment
              </Button>
            </MetaRow>
          </div>

          <div className="mt-8 space-y-1.5 text-xs text-muted-foreground">
            <p className="flex items-center gap-1.5">
              <User className="size-3.5 shrink-0" />
              Created by {action.creator.name} on{' '}
              {formatActionMetaDate(action.createdAt)}
            </p>
            <p className="flex items-center gap-1.5">
              <Eye className="size-3.5 shrink-0" />
              Visible to collaborators (creator and assignee).
            </p>
          </div>
        </div>

        {/* Activity */}
        <div className="flex min-h-0 flex-col gap-4 overflow-hidden rounded-xl border border-border bg-card p-4 shadow-sm">
          <Tabs
            value={activityFilter}
            onValueChange={(v) => setActivityFilter(v as ActivityFilter)}
          >
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="attachments">Attachments</TabsTrigger>
              <TabsTrigger value="history">History</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto">
            {filteredActivity.length ? (
              filteredActivity.map((item) => (
                <ActivityItem key={item.id} item={item} />
              ))
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No activity in this filter.
              </p>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Add attachment"
            >
              <Paperclip />
            </Button>
            <Input
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Add an update..."
              aria-label="Add an update"
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  sendUpdate()
                }
              }}
            />
            <Button
              type="button"
              size="icon"
              aria-label="Send update"
              onClick={sendUpdate}
              disabled={!draft.trim()}
            >
              <SendHorizontal />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  if (embedded || typeof document === 'undefined') {
    return shell
  }

  return createPortal(shell, document.body)
}
