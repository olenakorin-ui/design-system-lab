import { Badge } from '@/components/ui/badge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

import type { ConfidenceLevel } from '../mocks/data'

export type ConfidenceBadgeProps = {
  level: ConfidenceLevel
  reason: string
  className?: string
}

const LABEL: Record<ConfidenceLevel, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

export function ConfidenceBadge({ level, reason, className }: ConfidenceBadgeProps) {
  const variant =
    level === 'high' ? 'verified' : level === 'medium' ? 'secondary' : 'destructive'

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            'inline-flex focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            className,
          )}
          aria-label={`Confidence ${LABEL[level]}. ${reason}`}
        >
          <Badge variant={variant}>
            <span aria-hidden className="size-1.5 rounded-full bg-current" />
            {LABEL[level]} confidence
          </Badge>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs text-left">
        {reason}
      </TooltipContent>
    </Tooltip>
  )
}
