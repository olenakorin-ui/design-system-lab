import { ChevronsDown, ChevronsUp, Equal } from 'lucide-react'

import { cn } from '@/lib/utils'

import {
  ACTION_PRIORITY_LABEL,
  type ActionPriority,
} from '../data/actions'

const config: Record<
  ActionPriority,
  { Icon: typeof ChevronsUp; className: string }
> = {
  high: { Icon: ChevronsUp, className: 'text-priority-high' },
  medium: { Icon: Equal, className: 'text-priority-medium' },
  low: { Icon: ChevronsDown, className: 'text-priority-low' },
}

export function ActionPriorityCell({ priority }: { priority: ActionPriority }) {
  const { Icon, className } = config[priority]
  return (
    <span className={cn('inline-flex items-center gap-1 text-sm', className)}>
      <Icon className="size-4 shrink-0" aria-hidden />
      <span className="hidden sm:inline">{ACTION_PRIORITY_LABEL[priority]}</span>
    </span>
  )
}
