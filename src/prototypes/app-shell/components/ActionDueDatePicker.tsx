'use client'

import { format } from 'date-fns'
import { Calendar as CalendarIcon } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'

type ActionDueDatePickerProps = {
  value: string
  onChange: (iso: string) => void
  disabled?: boolean
  className?: string
}

export function ActionDueDatePicker({
  value,
  onChange,
  disabled,
  className,
}: ActionDueDatePickerProps) {
  const date = value ? new Date(value) : undefined

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          type="button"
          variant="secondary"
          disabled={disabled}
          className={cn(
            'h-8 justify-start gap-2 px-2 font-normal',
            !date && 'text-muted-foreground',
            className,
          )}
        >
          <CalendarIcon className="size-4 text-muted-foreground" />
          {date ? format(date, 'd MMM yyyy h:mm a') : 'Pick a date'}
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={(next) => {
            if (!next) return
            const nextDate = new Date(next)
            if (date) {
              nextDate.setHours(date.getHours(), date.getMinutes(), 0, 0)
            } else {
              nextDate.setHours(10, 0, 0, 0)
            }
            onChange(nextDate.toISOString())
          }}
        />
      </PopoverContent>
    </Popover>
  )
}
