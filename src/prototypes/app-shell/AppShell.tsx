import { TooltipProvider } from '@/components/ui/tooltip'
import {
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar'

import { AppHeader } from './components/AppHeader'
import { AppSidebar } from './components/AppSidebar'
import { matchAppPath, type AppNavItem } from './nav'
import { ActionsPage } from './pages/ActionsPage'
import { PlaceholderPage } from './pages/PlaceholderPage'

export type AppShellProps = {
  pathname: string
  onNavigate: (path: string) => void
  onBack?: () => void
  /** Force mobile header chrome (Storybook mobile story). */
  forceMobileChrome?: boolean
  defaultSidebarOpen?: boolean
}

export function AppShell({
  pathname,
  onNavigate,
  forceMobileChrome,
  defaultSidebarOpen = true,
}: AppShellProps) {
  const active = matchAppPath(pathname)

  const handleNav = (item: AppNavItem) => {
    onNavigate(item.path)
  }

  return (
    <TooltipProvider delayDuration={0}>
      <SidebarProvider defaultOpen={defaultSidebarOpen}>
        <AppSidebar activeId={active.id} onNavigate={handleNav} />
        <SidebarInset>
          <AppHeader forceMobileChrome={forceMobileChrome} />
          {active.id === 'actions' ? (
            <ActionsPage />
          ) : (
            <PlaceholderPage title={active.label} />
          )}
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
