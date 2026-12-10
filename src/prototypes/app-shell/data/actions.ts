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
  /** ISO datetime — “Creation date” sort */
  createdAt: string
  /** ISO datetime — “Modified date” sort */
  modifiedAt: string
  assignee: ActionAssignee
  /** When set, due cell shows relative overdue copy in destructive color */
  dueOverdueLabel?: string
}

export type ActionSortField =
  | 'modifiedAt'
  | 'createdAt'
  | 'dueAt'
  | 'priority'

export type ActionViewMode = 'columns' | 'board' | 'calendar'

export const ACTION_SORT_LABEL: Record<ActionSortField, string> = {
  modifiedAt: 'Modified date',
  createdAt: 'Creation date',
  dueAt: 'Due date',
  priority: 'Priority',
}

export const ACTION_VIEW_LABEL: Record<ActionViewMode, string> = {
  columns: 'Columns',
  board: 'Board',
  calendar: 'Calendar',
}

export const ACTION_FILTER_FIELDS = [
  'Status',
  'Assignee',
  'Creator',
  'Created',
  'Updated',
  'Priority',
  'Due date',
] as const

export type ActionFilterField = (typeof ACTION_FILTER_FIELDS)[number]

/** Fields with value pickers backed by mock row data (prototype). */
export const ACTION_FILTER_FIELDS_WITH_VALUES = [
  'Status',
  'Assignee',
  'Priority',
] as const satisfies readonly ActionFilterField[]

export const PRIORITY_SORT_ORDER: Record<ActionPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
}

/** Prototype “current user” for Assigned to me filter */
export const CURRENT_ASSIGNEE_ID = 'usr_lorri'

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
  lorri: { id: CURRENT_ASSIGNEE_ID, name: 'Lorri Warf', initials: 'LW' },
  patricia: { id: 'usr_patricia', name: 'Patricia Sanders', initials: 'PS' },
  judith: { id: 'usr_judith', name: 'Judith Rodriguez', initials: 'JR' },
  bradley: { id: 'usr_bradley', name: 'Bradley Lawlor', initials: 'BL' },
  autumn: { id: 'usr_autumn', name: 'Autumn Phillips', initials: 'AP' },
  ricky: { id: 'usr_ricky', name: 'Ricky Smith', initials: 'RS' },
  dennis: { id: 'usr_dennis', name: 'Dennis Callis', initials: 'DC' },
  kathy: { id: 'usr_kathy', name: 'Kathy Pacheco', initials: 'KP' },
  kurt: { id: 'usr_kurt', name: 'Kurt Bates', initials: 'KB' },
} as const satisfies Record<string, ActionAssignee>

/** Mock rows aligned to Actions home / Default list frame */
export const ACTION_ROWS: ActionRow[] = [
  {
    id: 'AC-166',
    title: 'Review quarterly goals',
    status: 'in_progress',
    priority: 'low',
    dueAt: '2026-12-02T02:10:00',
    createdAt: '2026-11-20T10:00:00',
    modifiedAt: '2026-12-09T14:20:00',
    assignee: assignees.lorri,
  },
  {
    id: 'AC-165',
    title: 'Approve team budget',
    status: 'cant_do',
    priority: 'high',
    dueAt: '2026-12-08T00:00:00',
    createdAt: '2026-11-18T09:00:00',
    modifiedAt: '2026-12-09T09:00:00',
    assignee: assignees.patricia,
    dueOverdueLabel: 'Due 2 days ago',
  },
  {
    id: 'AC-164',
    title: 'Plan product launch',
    status: 'in_progress',
    priority: 'medium',
    dueAt: '2026-11-16T00:00:00',
    createdAt: '2026-11-01T12:00:00',
    modifiedAt: '2026-12-08T11:15:00',
    assignee: assignees.judith,
  },
  {
    id: 'AC-163',
    title: 'Update staffing plan',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T09:35:00',
    createdAt: '2026-10-28T08:00:00',
    modifiedAt: '2026-11-12T08:00:00',
    assignee: assignees.bradley,
  },
  {
    id: 'AC-162',
    title: 'Resolve client escalation',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-12T19:37:00',
    createdAt: '2026-11-05T15:00:00',
    modifiedAt: '2026-11-13T10:30:00',
    assignee: assignees.autumn,
  },
  {
    id: 'AC-161',
    title: 'Review team priorities',
    status: 'todo',
    priority: 'medium',
    dueAt: '2026-12-03T09:28:00',
    createdAt: '2026-11-22T11:00:00',
    modifiedAt: '2026-12-07T16:45:00',
    assignee: assignees.ricky,
  },
  {
    id: 'AC-160',
    title: 'Renew vendor contract',
    status: 'todo',
    priority: 'high',
    dueAt: '2026-11-24T03:21:00',
    createdAt: '2026-11-10T09:30:00',
    modifiedAt: '2026-12-06T12:00:00',
    assignee: assignees.dennis,
  },
  {
    id: 'AC-159',
    title: 'Prepare team review',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T07:45:00',
    createdAt: '2026-10-30T14:00:00',
    modifiedAt: '2026-11-11T18:20:00',
    assignee: assignees.kathy,
  },
  {
    id: 'AC-158',
    title: 'Assess project risks',
    status: 'cant_do',
    priority: 'low',
    dueAt: '2026-11-13T03:39:00',
    createdAt: '2026-11-02T16:00:00',
    modifiedAt: '2026-11-14T09:10:00',
    assignee: assignees.kurt,
  },
]
