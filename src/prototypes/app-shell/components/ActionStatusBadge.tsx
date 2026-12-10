import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

import {
  ACTION_STATUS_LABEL,
  type ActionStatus,
} from '../data/actions'

const statusClass: Record<ActionStatus, string> = {
  in_progress:
    'border-transparent bg-status-inprogress-foreground text-status-inprogress-text',
  todo: 'border-transparent bg-status-todo-foreground text-status-todo-text',
  complete:
    'border-transparent bg-status-complete-foreground text-status-complete-text',
  cant_do:
    'border-transparent bg-status-incomplete-foreground text-status-incomplete-text',
}

export function ActionStatusBadge({ status }: { status: ActionStatus }) {
  return (
    <Badge className={cn('font-medium', statusClass[status])}>
      {ACTION_STATUS_LABEL[status]}
    </Badge>
  )
}
