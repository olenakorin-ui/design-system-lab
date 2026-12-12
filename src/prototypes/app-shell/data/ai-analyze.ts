/** Mock copy for the Analyze with AI panel — keep aligned with product frames. */

export const AI_ANALYZE_PROMPT =
  'Analyze this action. Lead with the problem, status, how overdue it is, and who owns it.'

export const AI_WORKING_STEPS = [
  '1. Reading this action',
  '2. Checking due date and owner…',
] as const

export const AI_BRIEF = {
  title: 'Brief',
  lines: [
    'Problem: Quarterly goals review is stalled.',
    'Status: In progress',
    'Overdue: 9 days (due 2 Dec 2026)',
    'Owner: Jordan Lee',
  ],
} as const

export const AI_NARRATIVE =
  'The assignee has not updated progress since status moved to In progress. Recommend clarifying blockers with Jordan, then either extend the due date or raise priority.'

export const AI_REASSIGN_LABEL = 'Reassign action to another user'

export const AI_PROPOSAL = {
  title: 'Proposed changes',
  change: 'Priority: Low → High',
  confirm: 'Confirm',
  cancel: 'Cancel',
} as const

export const AI_COMPOSER_PLACEHOLDER = 'Ask a follow-up about this action…'
export const AI_PROMPT_TIPS = 'Prompt tips'
export const AI_DISCLAIMER = 'AI can make mistakes. Double-check responses.'
export const AI_PANEL_TITLE = 'AI Assistant'
export const AI_RECENT_TITLE = 'Recent chats'
export const AI_ARTIFACTS_EMPTY = 'No artifacts yet'

export const AI_NEW_CHAT = {
  heading: 'What would you like to do?',
  badges: [
    'Only you can access this chat',
    'Your organization data is private',
    'Available to your organization',
  ],
  prompts: [
    'What needs my attention?',
    'Summarize my last inspection',
    'How do I report an inspection?',
  ],
  connect: 'Connect to your business ...',
} as const

export type AiRecentChat = {
  id: string
  title: string
  when: string
  group: 'Today' | 'This week'
}

export const AI_RECENT_CHATS: AiRecentChat[] = [
  {
    id: 'chat-ac-166',
    title: 'Analyze action status — AC-166',
    when: '43 seconds ago',
    group: 'Today',
  },
  {
    id: 'chat-overdue',
    title: 'Summarize overdue actions',
    when: '2 days ago',
    group: 'This week',
  },
  {
    id: 'chat-jordan',
    title: 'Draft update for Jordan',
    when: '2 days ago',
    group: 'This week',
  },
]

/** Simulated thinking delay before Results. */
export const AI_WORKING_MS = 1800

export const AI_TOAST = {
  priority: 'Priority updated to High',
  reassign: (name: string) => `Reassigned to ${name}`,
} as const
