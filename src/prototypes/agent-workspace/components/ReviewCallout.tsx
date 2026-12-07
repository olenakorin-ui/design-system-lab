import { AlertCircle } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type ReviewCalloutProps = {
  onApprove: () => void
  onEdit: () => void
  disabled?: boolean
  className?: string
}

export function ReviewCallout({
  onApprove,
  onEdit,
  disabled = false,
  className,
}: ReviewCalloutProps) {
  return (
    <Alert className={cn('mt-3', className)}>
      <AlertCircle aria-hidden />
      <AlertTitle>Needs human review</AlertTitle>
      <AlertDescription>
        <p className="mb-3">
          Confidence is low because sources disagree. Approve to continue, or edit the
          draft before the run proceeds.
        </p>
        <div className="flex flex-wrap gap-2">
          <Button type="button" size="sm" onClick={onApprove} disabled={disabled}>
            Approve
          </Button>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onEdit}
            disabled={disabled}
          >
            Edit
          </Button>
        </div>
      </AlertDescription>
    </Alert>
  )
}
