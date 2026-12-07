import { Badge } from '@/components/ui/badge'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'
import { cn } from '@/lib/utils'

import type { Source } from '../mocks/data'

export type CitationChipProps = {
  source: Source
  onOpen: (source: Source) => void
  className?: string
}

export function CitationChip({ source, onOpen, className }: CitationChipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <button
          type="button"
          className={cn(
            'mx-0.5 inline-flex align-super focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2',
            className,
          )}
          aria-label={`Citation ${source.number}: ${source.title}`}
          onClick={() => onOpen(source)}
        >
          <Badge variant="outline" className="h-5 min-w-5 px-1 font-mono text-[10px]">
            [{source.number}]
          </Badge>
        </button>
      </TooltipTrigger>
      <TooltipContent side="top" className="max-w-xs space-y-1 text-left">
        <p className="font-medium">{source.title}</p>
        <p className="opacity-90">{source.snippet}</p>
      </TooltipContent>
    </Tooltip>
  )
}
