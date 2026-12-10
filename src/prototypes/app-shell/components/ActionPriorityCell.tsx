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

/** Kit Priority: Show text = false — icon only, label for assistive tech. */
export function ActionPriorityCell({ priority }: { priority: ActionPriority }) {
  const { Icon, className } = config[priority]
  return (
    <span
      className={cn('inline-flex items-center justify-center', className)}
      aria-label={ACTION_PRIORITY_LABEL[priority]}
    >
      <Icon className="size-4 shrink-0" aria-hidden />
    </span>
  )
}
