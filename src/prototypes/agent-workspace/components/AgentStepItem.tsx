import {
  CheckCircle2,
  ChevronDown,
  Circle,
  LoaderCircle,
  MinusCircle,
  XCircle,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import { ScrollArea } from '@/components/ui/scroll-area'
import { cn } from '@/lib/utils'

import type { AgentStep, StepStatus } from '../mocks/data'

export type AgentStepItemProps = {
  step: AgentStep
  defaultOpen?: boolean
  className?: string
}

const STATUS_LABEL: Record<StepStatus, string> = {
  pending: 'Pending',
  running: 'Running',
  done: 'Done',
  failed: 'Failed',
  skipped: 'Skipped',
}

function StatusIcon({ status }: { status: StepStatus }) {
  switch (status) {
    case 'running':
      return <LoaderCircle className="size-4 animate-spin text-primary" aria-hidden />
    case 'done':
      return <CheckCircle2 className="size-4 text-primary" aria-hidden />
    case 'failed':
      return <XCircle className="size-4 text-destructive" aria-hidden />
    case 'skipped':
      return <MinusCircle className="size-4 text-muted-foreground" aria-hidden />
    default:
      return <Circle className="size-4 text-muted-foreground" aria-hidden />
  }
}

function statusBadgeVariant(status: StepStatus) {
  if (status === 'failed') return 'destructive' as const
  if (status === 'done') return 'verified' as const
  if (status === 'running') return 'default' as const
  return 'secondary' as const
}

export function AgentStepItem({
  step,
  defaultOpen = false,
  className,
}: AgentStepItemProps) {
  const duration =
    typeof step.durationMs === 'number' ? `${(step.durationMs / 1000).toFixed(1)}s` : '—'

  return (
    <Collapsible
      defaultOpen={defaultOpen || step.status === 'running' || step.status === 'failed'}
      className={cn('rounded-lg border border-border bg-card', className)}
    >
      <CollapsibleTrigger className="flex w-full items-start gap-3 px-3 py-3 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        <StatusIcon status={step.status} />
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="text-sm font-medium text-foreground">{step.label}</p>
            <Badge variant={statusBadgeVariant(step.status)}>
              {STATUS_LABEL[step.status]}
            </Badge>
          </div>
          <p className="text-xs text-muted-foreground">Duration {duration}</p>
        </div>
        <ChevronDown className="size-4 shrink-0 text-muted-foreground" aria-hidden />
        <span className="sr-only">Toggle tool-call log for {step.label}</span>
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="border-t border-border px-3 py-2">
          <ScrollArea className="h-28">
            <pre className="font-mono text-[11px] leading-relaxed text-muted-foreground whitespace-pre-wrap">
              {step.toolLog.join('\n')}
            </pre>
          </ScrollArea>
        </div>
      </CollapsibleContent>
    </Collapsible>
  )
}
