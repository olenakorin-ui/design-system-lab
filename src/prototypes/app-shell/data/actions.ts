export type ActionStatus = 'in_progress' | 'todo' | 'complete' | 'cant_do'
export type ActionPriority = 'high' | 'medium' | 'low'

export type ActionAssignee = {
  id: string
  name: string
  initials: string
}

export type ActionRow = {
  id: string
  title: string
  status: ActionStatus
  priority: ActionPriority
  /** ISO datetime */
  dueAt: string
  /** ISO datetime — used by “Modified date” sort */
  modifiedAt: string
  assignee: ActionAssignee
  /** When true, due cell shows relative overdue copy in destructive color */
  dueOverdueLabel?: string
}

/** Prototype “current user” for Assigned to me filter */
export const CURRENT_ASSIGNEE_ID = 'usr_jordan'

export const ACTION_STATUS_LABEL: Record<ActionStatus, string> = {
  in_progress: 'In progress',
  todo: 'To do',
  complete: 'Complete',
  cant_do: "Can't do",
}

export const ACTION_PRIORITY_LABEL: Record<ActionPriority, string> = {
  high: 'High',
  medium: 'Medium',
  low: 'Low',
}

const assignees = {
  jordan: { id: CURRENT_ASSIGNEE_ID, name: 'Jordan Lee', initials: 'JL' },
  casey: { id: 'usr_casey', name: 'Casey Morgan', initials: 'CM' },
  riley: { id: 'usr_riley', name: 'Riley Chen', initials: 'RC' },
  avery: { id: 'usr_avery', name: 'Avery Brooks', initials: 'AB' },
  quinn: { id: 'usr_quinn', name: 'Quinn Patel', initials: 'QP' },
  morgan: { id: 'usr_morgan', name: 'Morgan Diaz', initials: 'MD' },
  sam: { id: 'usr_sam', name: 'Sam Ortiz', initials: 'SO' },
  taylor: { id: 'usr_taylor', name: 'Taylor Kim', initials: 'TK' },
} as const satisfies Record<string, ActionAssignee>

/** 12 neutral mock rows for the Actions default list */
export const ACTION_ROWS: ActionRow[] = [
  {
    id: 'AC-166',
    title: 'Review quarterly goals',
    status: 'in_progress',
    priority: 'low',
    dueAt: '2026-12-02T02:10:00',
    modifiedAt: '2026-12-08T14:20:00',
    assignee: assignees.jordan,
  },
  {
    id: 'AC-165',
    title: 'Approve team budget',
    status: 'cant_do',
    priority: 'high',
    dueAt: '2026-12-08T00:00:00',
    modifiedAt: '2026-12-09T09:00:00',
    assignee: assignees.casey,
    dueOverdueLabel: 'Due 2 days ago',
  },
  {
    id: 'AC-164',
    title: 'Plan product launch',
    status: 'in_progress',
    priority: 'medium',
    dueAt: '2026-11-16T00:00:00',
    modifiedAt: '2026-12-07T11:15:00',
    assignee: assignees.riley,
  },
  {
    id: 'AC-163',
    title: 'Update staffing plan',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T09:35:00',
    modifiedAt: '2026-11-12T08:00:00',
    assignee: assignees.avery,
  },
  {
    id: 'AC-162',
    title: 'Resolve client escalation',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-12T19:37:00',
    modifiedAt: '2026-11-13T10:30:00',
    assignee: assignees.quinn,
  },
  {
    id: 'AC-161',
    title: 'Review team priorities',
    status: 'todo',
    priority: 'medium',
    dueAt: '2026-12-03T09:28:00',
    modifiedAt: '2026-12-06T16:45:00',
    assignee: assignees.morgan,
  },
  {
    id: 'AC-160',
    title: 'Renew vendor contract',
    status: 'todo',
    priority: 'high',
    dueAt: '2026-11-24T03:21:00',
    modifiedAt: '2026-12-05T12:00:00',
    assignee: assignees.jordan,
  },
  {
    id: 'AC-159',
    title: 'Prepare team review',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T07:45:00',
    modifiedAt: '2026-11-11T18:20:00',
    assignee: assignees.sam,
  },
  {
    id: 'AC-158',
    title: 'Assess project risks',
    status: 'cant_do',
    priority: 'low',
    dueAt: '2026-11-13T03:39:00',
    modifiedAt: '2026-11-14T09:10:00',
    assignee: assignees.taylor,
  },
  {
    id: 'AC-157',
    title: 'Draft onboarding checklist',
    status: 'todo',
    priority: 'medium',
    dueAt: '2026-12-15T10:00:00',
    modifiedAt: '2026-12-09T08:30:00',
    assignee: assignees.casey,
  },
  {
    id: 'AC-156',
    title: 'Schedule architecture review',
    status: 'in_progress',
    priority: 'high',
    dueAt: '2026-12-12T15:00:00',
    modifiedAt: '2026-12-09T13:00:00',
    assignee: assignees.riley,
  },
  {
    id: 'AC-155',
    title: 'Archive closed tickets',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-05T12:00:00',
    modifiedAt: '2026-11-06T09:00:00',
    assignee: assignees.avery,
  },
]
