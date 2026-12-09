import { Button } from '@/components/ui/button'

import { AppShell } from '../AppShell'
import { APP_SHELL_BASE } from '../nav'

type AppShellPageProps = {
  pathname: string
  onNavigate: (path: string) => void
  onBack: () => void
}

export function AppShellPage({ pathname, onNavigate, onBack }: AppShellPageProps) {
  return (
    <div className="flex min-h-[calc(100vh-3rem)] flex-col">
      <div className="flex items-center gap-2 border-b border-border bg-background px-3 py-1.5 md:hidden">
        <Button type="button" size="sm" variant="ghost" onClick={onBack}>
          Hub
        </Button>
        <span className="text-xs text-muted-foreground">{APP_SHELL_BASE}</span>
      </div>
      <div className="hidden items-center justify-between border-b border-border px-4 py-1.5 md:flex">
        <Button type="button" size="sm" variant="ghost" onClick={onBack}>
          ← Prototype Lab hub
        </Button>
      </div>
      <AppShell pathname={pathname} onNavigate={onNavigate} onBack={onBack} />
    </div>
  )
}
