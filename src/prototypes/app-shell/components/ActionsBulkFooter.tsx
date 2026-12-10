'use client'

import {
  Check,
  ChevronDown,
  CircleCheck,
  CircleX,
  Download,
  Trash,
  UserRoundPlus,
} from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/lib/utils'

import {
  ACTION_STATUS_LABEL,
  type ActionAssignee,
  type ActionStatus,
} from '../data/actions'

const barButtonClass =
  'border-transparent bg-background text-foreground shadow-xs hover:bg-background/90 hover:text-foreground'

type ActionsBulkFooterProps = {
  selectedCount: number
  assignees: ActionAssignee[]
  onClear: () => void
  onUpdateStatus: (status: ActionStatus) => void
  onAssignTo: (assignee: ActionAssignee) => void
  onDelete: () => void
  className?: string
}

export function ActionsBulkFooter({
  selectedCount,
  assignees,
  onClear,
  onUpdateStatus,
  onAssignTo,
  onDelete,
  className,
}: ActionsBulkFooterProps) {
  if (selectedCount < 1) return null

  const countLabel =
    selectedCount === 1
      ? '1 action selected'
      : `${selectedCount} actions selected`

  return (
    <div
      role="toolbar"
      aria-label="Bulk actions"
      className={cn(
        'fixed bottom-4 z-50 flex h-[60px] items-center justify-between gap-4 rounded-md bg-foreground px-4 text-background shadow-lg',
        'inset-x-4 md:left-[calc(var(--sidebar-width)+1rem)]',
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Check className="size-6 shrink-0" aria-hidden />
        <span className="truncate text-sm font-medium">{countLabel}</span>
        <span
          className="hidden h-5 w-px shrink-0 bg-background/40 sm:block"
          aria-hidden
        />
        <Button
          type="button"
          variant="ghost"
          className="text-background hover:bg-background/10 hover:text-background"
          onClick={onClear}
        >
          Clear all
        </Button>
      </div>

      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" className={barButtonClass}>
              <Download />
              <span className="hidden sm:inline">Download</span>
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            <DropdownMenuItem disabled>CSV (prototype)</DropdownMenuItem>
            <DropdownMenuItem disabled>PDF (prototype)</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" className={barButtonClass}>
              <CircleCheck />
              <span className="hidden md:inline">Update status</span>
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-44">
            {(Object.keys(ACTION_STATUS_LABEL) as ActionStatus[]).map(
              (status) => (
                <DropdownMenuItem
                  key={status}
                  onSelect={() => onUpdateStatus(status)}
                >
                  {ACTION_STATUS_LABEL[status]}
                </DropdownMenuItem>
              ),
            )}
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button type="button" variant="outline" className={barButtonClass}>
              <UserRoundPlus />
              <span className="hidden md:inline">Assign to</span>
              <ChevronDown />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-48">
            {assignees.map((person) => (
              <DropdownMenuItem
                key={person.id}
                onSelect={() => onAssignTo(person)}
              >
                {person.name}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <Button
          type="button"
          variant="outline"
          className={barButtonClass}
          onClick={onDelete}
        >
          <Trash />
          <span className="hidden sm:inline">Delete</span>
        </Button>

        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="text-background hover:bg-background/10 hover:text-background"
          aria-label="Dismiss bulk actions"
          onClick={onClear}
        >
          <CircleX className="size-4" />
        </Button>
      </div>
    </div>
  )
}
