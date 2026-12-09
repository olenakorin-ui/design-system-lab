import type { LucideIcon } from 'lucide-react'
import {
  Bot,
  CalendarRange,
  ClipboardList,
  CopyCheck,
  File,
  GraduationCap,
  Home,
  LayoutDashboard,
  LibraryBig,
  PieChart,
  Sparkles,
} from 'lucide-react'

export type AppNavItem = {
  id: string
  label: string
  path: string
  icon: LucideIcon
}

/** Primary nav for the prototype app (Templates submenu skipped). */
export const APP_NAV: AppNavItem[] = [
  { id: 'home', label: 'Home', path: '/prototypes/app/home', icon: Home },
  {
    id: 'ai-assistant',
    label: 'AI Assistant',
    path: '/prototypes/app/ai-assistant',
    icon: Sparkles,
  },
  { id: 'agents', label: 'Agents', path: '/prototypes/app/agents', icon: Bot },
  {
    id: 'templates',
    label: 'Templates',
    path: '/prototypes/app/templates',
    icon: LayoutDashboard,
  },
  {
    id: 'inspections',
    label: 'Inspections',
    path: '/prototypes/app/inspections',
    icon: ClipboardList,
  },
  {
    id: 'schedules',
    label: 'Schedules',
    path: '/prototypes/app/schedules',
    icon: CalendarRange,
  },
  {
    id: 'actions',
    label: 'Actions',
    path: '/prototypes/app/actions',
    icon: CopyCheck,
  },
  {
    id: 'training',
    label: 'Training',
    path: '/prototypes/app/training',
    icon: GraduationCap,
  },
  {
    id: 'library',
    label: 'Library',
    path: '/prototypes/app/library',
    icon: LibraryBig,
  },
  {
    id: 'documents',
    label: 'Documents',
    path: '/prototypes/app/documents',
    icon: File,
  },
  {
    id: 'analytics',
    label: 'Analytics',
    path: '/prototypes/app/analytics',
    icon: PieChart,
  },
]

export const APP_SHELL_BASE = '/prototypes/app'
export const APP_SHELL_DEFAULT_PATH = '/prototypes/app/actions'

export function matchAppPath(pathname: string): AppNavItem {
  const normalized =
    pathname === APP_SHELL_BASE || pathname === `${APP_SHELL_BASE}/`
      ? APP_SHELL_DEFAULT_PATH
      : pathname
  return APP_NAV.find((item) => item.path === normalized) ?? APP_NAV.find((i) => i.id === 'actions')!
}

export const ACTION_TABS = [
  'All',
  'Active',
  'Overdue',
  'Assigned to me',
  'Completed',
] as const
