import * as React from 'react'

import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

import type { Source } from '../mocks/data'
import { CitationChip } from './CitationChip'
import { ConfidenceBadge } from './ConfidenceBadge'
import type { ConfidenceLevel } from '../mocks/data'
import { ReviewCallout } from './ReviewCallout'

export type StreamingMessageProps = {
  text: string
  streaming?: boolean
  sources?: Source[]
  confidence?: ConfidenceLevel
  confidenceReason?: string
  showReviewCallout?: boolean
  onStop?: () => void
  onOpenCitation?: (source: Source) => void
  onApprove?: () => void
  onEdit?: () => void
  className?: string
}

/** Split text into tokens + citation markers like [1]. */
function tokenize(text: string): Array<{ type: 'text' | 'cite'; value: string }> {
  const parts = text.split(/(\[\d+\])/g).filter(Boolean)
  return parts.map((part) =>
    /^\[\d+\]$/.test(part)
      ? { type: 'cite', value: part }
      : { type: 'text', value: part },
  )
}

export function StreamingMessage({
  text,
  streaming = false,
  sources = [],
  confidence,
  confidenceReason,
  showReviewCallout = false,
  onStop,
  onOpenCitation,
  onApprove,
  onEdit,
  className,
}: StreamingMessageProps) {
  const sourceByNumber = React.useMemo(() => {
    const map = new Map<number, Source>()
    for (const s of sources) map.set(s.number, s)
    return map
  }, [sources])

  return (
    <div className={cn('space-y-2', className)}>
      <div
        className="rounded-lg border border-border bg-card px-4 py-3 text-sm text-card-foreground shadow-xs"
        aria-live="polite"
        aria-busy={streaming || undefined}
      >
        <p className="whitespace-pre-wrap leading-relaxed">
          {tokenize(text).map((token, i) => {
            if (token.type === 'cite') {
              const num = Number(token.value.replace(/\D/g, ''))
              const source = sourceByNumber.get(num)
              if (!source || !onOpenCitation) {
                return (
                  <span key={`${token.value}-${i}`} className="font-mono text-xs">
                    {token.value}
                  </span>
                )
              }
              return (
                <CitationChip
                  key={`${source.id}-${i}`}
                  source={source}
                  onOpen={onOpenCitation}
                />
              )
            }
            return <React.Fragment key={`t-${i}`}>{token.value}</React.Fragment>
          })}
          {streaming ? (
            <span
              className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-foreground align-middle"
              aria-hidden
            />
          ) : null}
        </p>
        {streaming && onStop ? (
          <div className="mt-3">
            <Button type="button" size="sm" variant="outline" onClick={onStop}>
              Stop generating
            </Button>
          </div>
        ) : null}
      </div>

      {!streaming && confidence && confidenceReason ? (
        <ConfidenceBadge level={confidence} reason={confidenceReason} />
      ) : null}

      {!streaming && showReviewCallout && onApprove && onEdit ? (
        <ReviewCallout onApprove={onApprove} onEdit={onEdit} />
      ) : null}
    </div>
  )
}
