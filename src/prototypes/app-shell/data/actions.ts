export type ActionStatus = 'in_progress' | 'todo' | 'complete' | 'cant_do'
export type ActionPriority = 'high' | 'medium' | 'low'

export type ActionPerson = {
  id: string
  name: string
  initials: string
}

/** @deprecated Prefer ActionPerson — kept for existing imports */
export type ActionAssignee = ActionPerson

export type ActionActivityKind =
  | 'created'
  | 'status'
  | 'comment'
  | 'assign'
  | 'priority'
  | 'attachment'

export type ActionActivity = {
  id: string
  kind: ActionActivityKind
  /** Actor display; use "You" when actor is current user */
  actorName: string
  actorId?: string
  at: string
  /** Plain history sentence without actor prefix, or comment body */
  text: string
  /** Optional attachment thumb (public path or empty) */
  attachmentSrc?: string
}

export type ActionRow = {
  id: string
  title: string
  description: string
  status: ActionStatus
  priority: ActionPriority
  /** ISO datetime */
  dueAt: string
  /** ISO datetime — “Creation date” sort */
  createdAt: string
  /** ISO datetime — “Modified date” sort */
  modifiedAt: string
  creator: ActionPerson
  assignee: ActionPerson
  collaborators: ActionPerson[]
  repeats: string
  activity: ActionActivity[]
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

/** Prototype signed-in user */
export const CURRENT_USER: ActionPerson = {
  id: 'usr_alex',
  name: 'Alex Rivera',
  initials: 'AR',
}

export const CURRENT_USER_ID = CURRENT_USER.id

/** @deprecated Use CURRENT_USER_ID — Assigned to me filter */
export const CURRENT_ASSIGNEE_ID = CURRENT_USER_ID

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

export const ACTION_REPEATS_OPTIONS = [
  'Does not repeat',
  'Daily',
  'Weekly',
  'Monthly',
] as const

const people = {
  alex: CURRENT_USER,
  jordan: { id: 'usr_jordan', name: 'Jordan Lee', initials: 'JL' },
  casey: { id: 'usr_casey', name: 'Casey Morgan', initials: 'CM' },
  riley: { id: 'usr_riley', name: 'Riley Chen', initials: 'RC' },
  avery: { id: 'usr_avery', name: 'Avery Brooks', initials: 'AB' },
  quinn: { id: 'usr_quinn', name: 'Quinn Patel', initials: 'QP' },
  morgan: { id: 'usr_morgan', name: 'Morgan Diaz', initials: 'MD' },
  sam: { id: 'usr_sam', name: 'Sam Ortiz', initials: 'SO' },
  taylor: { id: 'usr_taylor', name: 'Taylor Kim', initials: 'TK' },
  priya: { id: 'usr_priya', name: 'Priya Shah', initials: 'PS' },
  marcus: { id: 'usr_marcus', name: 'Marcus Lee', initials: 'ML' },
  daniel: { id: 'usr_daniel', name: 'Daniel Kim', initials: 'DK' },
  anna: { id: 'usr_anna', name: 'Anna Black', initials: 'AB' },
} as const satisfies Record<string, ActionPerson>

function baseActivity(
  creator: ActionPerson,
  createdAt: string,
): ActionActivity[] {
  const you = creator.id === CURRENT_USER_ID
  return [
    {
      id: `${createdAt}-created`,
      kind: 'created',
      actorName: you ? 'You' : creator.name,
      actorId: creator.id,
      at: createdAt,
      text: 'created the action.',
    },
  ]
}

/** Mock rows — includes creator-only, assignee-only, and both (creator view wins). */
export const ACTION_ROWS: ActionRow[] = [
  {
    id: 'AC-166',
    title: 'Review quarterly goals',
    description: 'Pull goals from the last quarter and flag gaps.',
    status: 'in_progress',
    priority: 'low',
    dueAt: '2026-12-02T02:10:00',
    createdAt: '2026-11-20T10:00:00',
    modifiedAt: '2026-12-09T14:20:00',
    creator: people.alex,
    assignee: people.jordan,
    collaborators: [people.casey, people.riley, people.avery],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.alex, '2026-11-20T10:00:00'),
      {
        id: 'ac166-status',
        kind: 'status',
        actorName: 'You',
        actorId: CURRENT_USER_ID,
        at: '2026-12-01T09:00:00',
        text: 'updated the status to In progress.',
      },
      {
        id: 'ac166-comment',
        kind: 'comment',
        actorName: people.jordan.name,
        actorId: people.jordan.id,
        at: '2026-12-02T11:00:00',
        text: 'Shared the draft summary in the channel.',
      },
      {
        id: 'ac166-attach',
        kind: 'attachment',
        actorName: 'You',
        actorId: CURRENT_USER_ID,
        at: '2026-12-03T11:52:00',
        text: '',
      },
    ],
  },
  {
    id: 'AC-165',
    title: 'Approve team budget',
    description: 'Sign off on the proposed operating budget.',
    status: 'cant_do',
    priority: 'high',
    dueAt: '2026-12-08T00:00:00',
    createdAt: '2026-11-18T09:00:00',
    modifiedAt: '2026-12-09T09:00:00',
    creator: people.casey,
    assignee: people.alex,
    collaborators: [people.morgan, people.quinn],
    repeats: 'Does not repeat',
    dueOverdueLabel: 'Due 2 days ago',
    activity: [
      ...baseActivity(people.casey, '2026-11-18T09:00:00'),
      {
        id: 'ac165-assign',
        kind: 'assign',
        actorName: people.casey.name,
        actorId: people.casey.id,
        at: '2026-11-18T09:05:00',
        text: `assigned the action to ${people.alex.name}.`,
      },
      {
        id: 'ac165-status',
        kind: 'status',
        actorName: 'You',
        actorId: CURRENT_USER_ID,
        at: '2026-12-08T10:00:00',
        text: "updated the status to Can't do.",
      },
    ],
  },
  {
    id: 'AC-164',
    title: 'Plan product launch',
    description: 'Coordinate launch checklist and owners.',
    status: 'in_progress',
    priority: 'medium',
    dueAt: '2026-11-16T00:00:00',
    createdAt: '2026-11-01T12:00:00',
    modifiedAt: '2026-12-08T11:15:00',
    creator: people.riley,
    assignee: people.riley,
    collaborators: [people.alex, people.avery],
    repeats: 'Weekly',
    activity: baseActivity(people.riley, '2026-11-01T12:00:00'),
  },
  {
    id: 'AC-163',
    title: 'Update staffing plan',
    description: 'Refresh headcount plan for next cycle.',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T09:35:00',
    createdAt: '2026-10-28T08:00:00',
    modifiedAt: '2026-11-12T08:00:00',
    creator: people.avery,
    assignee: people.avery,
    collaborators: [people.sam],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.avery, '2026-10-28T08:00:00'),
      {
        id: 'ac163-done',
        kind: 'status',
        actorName: people.avery.name,
        actorId: people.avery.id,
        at: '2026-11-11T18:00:00',
        text: 'updated the status to Complete.',
      },
    ],
  },
  {
    id: 'AC-162',
    title: 'Resolve client escalation',
    description: 'Close the open escalation with a written summary.',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-12T19:37:00',
    createdAt: '2026-11-05T15:00:00',
    modifiedAt: '2026-11-13T10:30:00',
    creator: people.quinn,
    assignee: people.quinn,
    collaborators: [people.marcus, people.daniel],
    repeats: 'Does not repeat',
    activity: baseActivity(people.quinn, '2026-11-05T15:00:00'),
  },
  {
    id: 'AC-161',
    title: 'Review team priorities',
    description: 'Align next-sprint priorities with the team.',
    status: 'todo',
    priority: 'medium',
    dueAt: '2026-12-03T09:28:00',
    createdAt: '2026-11-22T11:00:00',
    modifiedAt: '2026-12-07T16:45:00',
    creator: people.alex,
    assignee: people.alex,
    collaborators: [people.jordan, people.casey, people.riley, people.avery],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.alex, '2026-11-22T11:00:00'),
      {
        id: 'ac161-priority',
        kind: 'priority',
        actorName: 'You',
        actorId: CURRENT_USER_ID,
        at: '2026-12-06T10:00:00',
        text: 'changed the priority to Medium.',
      },
    ],
  },
  {
    id: 'AC-160',
    title: 'Renew vendor contract',
    description: 'Negotiate renewal terms before expiry.',
    status: 'todo',
    priority: 'high',
    dueAt: '2026-11-24T03:21:00',
    createdAt: '2026-11-10T09:30:00',
    modifiedAt: '2026-12-06T12:00:00',
    creator: people.morgan,
    assignee: people.alex,
    collaborators: [people.taylor],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.morgan, '2026-11-10T09:30:00'),
      {
        id: 'ac160-assign',
        kind: 'assign',
        actorName: people.morgan.name,
        actorId: people.morgan.id,
        at: '2026-11-10T09:45:00',
        text: `assigned the action to ${people.alex.name}.`,
      },
    ],
  },
  {
    id: 'AC-159',
    title: 'Prepare team review',
    description: 'Assemble materials for the team review.',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-11T07:45:00',
    createdAt: '2026-10-30T14:00:00',
    modifiedAt: '2026-11-11T18:20:00',
    creator: people.sam,
    assignee: people.sam,
    collaborators: [],
    repeats: 'Monthly',
    activity: baseActivity(people.sam, '2026-10-30T14:00:00'),
  },
  {
    id: 'AC-158',
    title: 'Assess project risks',
    description: 'Document top risks and owners.',
    status: 'cant_do',
    priority: 'low',
    dueAt: '2026-11-13T03:39:00',
    createdAt: '2026-11-02T16:00:00',
    modifiedAt: '2026-11-14T09:10:00',
    creator: people.taylor,
    assignee: people.taylor,
    collaborators: [people.quinn],
    repeats: 'Does not repeat',
    activity: baseActivity(people.taylor, '2026-11-02T16:00:00'),
  },
  {
    id: 'AC-157',
    title: 'Draft onboarding checklist',
    description: 'First-week checklist for new hires.',
    status: 'todo',
    priority: 'medium',
    dueAt: '2026-12-15T10:00:00',
    createdAt: '2026-12-01T08:30:00',
    modifiedAt: '2026-12-09T08:30:00',
    creator: people.alex,
    assignee: people.casey,
    collaborators: [people.priya],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.alex, '2026-12-01T08:30:00'),
      {
        id: 'ac157-attach',
        kind: 'attachment',
        actorName: 'You',
        actorId: CURRENT_USER_ID,
        at: '2026-12-09T08:30:00',
        text: 'added an attachment.',
      },
    ],
  },
  {
    id: 'AC-156',
    title: 'Schedule architecture review',
    description: 'Book reviewers and circulate the agenda.',
    status: 'in_progress',
    priority: 'high',
    dueAt: '2026-12-12T15:00:00',
    createdAt: '2026-12-02T13:00:00',
    modifiedAt: '2026-12-09T13:00:00',
    creator: people.daniel,
    assignee: people.alex,
    collaborators: [people.marcus, people.riley],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.daniel, '2026-12-02T13:00:00'),
      {
        id: 'ac156-comment',
        kind: 'comment',
        actorName: people.priya.name,
        actorId: people.priya.id,
        at: '2026-12-08T11:03:00',
        text: 'Please review the results',
      },
      {
        id: 'ac156-priority',
        kind: 'priority',
        actorName: people.daniel.name,
        actorId: people.daniel.id,
        at: '2026-12-08T11:27:00',
        text: 'changed the priority to High.',
      },
    ],
  },
  {
    id: 'AC-155',
    title: 'Archive closed tickets',
    description: 'Archive tickets closed more than 90 days ago.',
    status: 'complete',
    priority: 'low',
    dueAt: '2026-11-05T12:00:00',
    createdAt: '2026-10-20T09:00:00',
    modifiedAt: '2026-11-06T09:00:00',
    creator: people.anna,
    assignee: people.avery,
    collaborators: [people.alex],
    repeats: 'Does not repeat',
    activity: [
      ...baseActivity(people.anna, '2026-10-20T09:00:00'),
      {
        id: 'ac155-done',
        kind: 'status',
        actorName: people.avery.name,
        actorId: people.avery.id,
        at: '2026-11-05T16:00:00',
        text: 'updated the status to Complete.',
      },
    ],
  },
]

export function isActionCreator(row: ActionRow, userId = CURRENT_USER_ID) {
  return row.creator.id === userId
}

export function isActionAssignee(row: ActionRow, userId = CURRENT_USER_ID) {
  return row.assignee.id === userId
}

/** Creator (editable) wins when current user is both creator and assignee. */
export function canEditActionDetails(
  row: ActionRow,
  userId = CURRENT_USER_ID,
) {
  return isActionCreator(row, userId)
}

export function formatActionMetaDate(iso: string) {
  const d = new Date(iso)
  const date = d.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
  const time = d
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toUpperCase()
  return `${date} ${time}`
}

export const PEOPLE_DIRECTORY: ActionPerson[] = Object.values(people)
