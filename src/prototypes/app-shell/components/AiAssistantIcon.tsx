'use client'

import * as React from 'react'

import { cn } from '@/lib/utils'

type AiAssistantIconProps = {
  className?: string
  title?: string
}

/**
 * Figma “AI assistant icon” (16×16) — rounded tile + sparkles.
 * Gradient stops animate; speed up on parent `.group:hover` / `:focus-visible`.
 */
export function AiAssistantIcon({ className, title }: AiAssistantIconProps) {
  const reactId = React.useId()
  const gradId = `ai-assistant-grad-${reactId.replace(/:/g, '')}`
  const clipId = `ai-assistant-clip-${reactId.replace(/:/g, '')}`
  const labelled = Boolean(title)

  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn('ai-assistant-icon size-4 shrink-0', className)}
      aria-hidden={labelled ? undefined : true}
      role={labelled ? 'img' : undefined}
      aria-label={labelled ? title : undefined}
    >
      <defs>
        <linearGradient
          id={gradId}
          className="ai-assistant-icon__grad"
          x1="16"
          y1="14.5"
          x2="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop className="ai-assistant-icon__stop-a" offset="0" stopColor="#FDE047" />
          <stop className="ai-assistant-icon__stop-b" offset="0.5" stopColor="#FDBA74" />
          <stop className="ai-assistant-icon__stop-c" offset="1" stopColor="#EA580C" />
        </linearGradient>
        <clipPath id={clipId}>
          <rect width="12" height="12" transform="translate(2 2)" />
        </clipPath>
      </defs>
      <path
        d="M0 2C0 0.895431 0.895431 0 2 0H14C15.1046 0 16 0.895431 16 2V14C16 15.1046 15.1046 16 14 16H2C0.895431 16 0 15.1046 0 14V2Z"
        fill={`url(#${gradId})`}
      />
      <g clipPath={`url(#${clipId})`}>
        <path
          d="M6.96847 9.75012C6.92383 9.57709 6.83364 9.41918 6.70728 9.29282C6.58092 9.16646 6.42301 9.07626 6.24997 9.03162L3.18247 8.24062C3.13014 8.22577 3.08407 8.19425 3.05128 8.15085C3.01848 8.10744 3.00073 8.05453 3.00073 8.00012C3.00073 7.94572 3.01848 7.89281 3.05128 7.8494C3.08407 7.806 3.13014 7.77448 3.18247 7.75962L6.24997 6.96812C6.42294 6.92353 6.58082 6.83341 6.70717 6.70714C6.83353 6.58088 6.92375 6.42307 6.96847 6.25012L7.75947 3.18262C7.77417 3.13008 7.80566 3.0838 7.84913 3.05082C7.8926 3.01785 7.94566 3 8.00022 3C8.05478 3 8.10784 3.01785 8.15131 3.05082C8.19478 3.0838 8.22627 3.13008 8.24097 3.18262L9.03147 6.25012C9.07611 6.42316 9.1663 6.58107 9.29266 6.70743C9.41902 6.83379 9.57693 6.92399 9.74997 6.96862L12.8175 7.75912C12.8702 7.77367 12.9167 7.80513 12.9499 7.84866C12.983 7.8922 13.001 7.94541 13.001 8.00012C13.001 8.05484 12.983 8.10805 12.9499 8.15159C12.9167 8.19512 12.8702 8.22657 12.8175 8.24112L9.74997 9.03162C9.57693 9.07626 9.41902 9.16646 9.29266 9.29282C9.1663 9.41918 9.07611 9.57709 9.03147 9.75012L8.24047 12.8176C8.22577 12.8702 8.19428 12.9165 8.15081 12.9494C8.10734 12.9824 8.05428 13.0002 7.99972 13.0002C7.94516 13.0002 7.8921 12.9824 7.84863 12.9494C7.80516 12.9165 7.77367 12.8702 7.75897 12.8176L6.96847 9.75012Z"
          fill="white"
        />
        <path
          d="M12 3.50012V5.50012M13 4.50012H11M4 10.5001V11.5001M4.5 11.0001H3.5"
          stroke="white"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
