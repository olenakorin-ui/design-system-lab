import { Bell, HelpCircle, Menu, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Separator } from '@/components/ui/separator'
import { SidebarTrigger, useSidebar } from '@/components/ui/sidebar'

type AppHeaderProps = {
  /** Compact top bar used only for Storybook mobile framing when needed */
  forceMobileChrome?: boolean
}

export function AppHeader({ forceMobileChrome }: AppHeaderProps) {
  const { isMobile, toggleSidebar } = useSidebar()
  const mobile = forceMobileChrome ?? isMobile

  if (mobile) {
    return (
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-3">
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-9"
          aria-label="Open menu"
          onClick={toggleSidebar}
        >
          <Menu className="size-5" />
        </Button>
        <div className="mx-auto flex items-center">
          <span
            className="flex size-8 items-center justify-center rounded-md bg-primary text-xs font-semibold text-primary-foreground"
            aria-hidden
          >
            P
          </span>
          <span className="sr-only">Prototype</span>
        </div>
        <Button type="button" variant="ghost" size="icon" className="size-9" aria-label="Search">
          <Search className="size-5" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="size-9"
          aria-label="Notifications"
        >
          <Bell className="size-5" />
        </Button>
      </header>
    )
  }

  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border px-4">
      <div className="flex flex-1 items-center gap-2">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-1 hidden h-4 sm:block" />
      </div>
      <div className="flex items-center gap-1 sm:gap-2">
        <div className="relative hidden w-[200px] md:block">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search"
            className="h-9 pl-8"
            aria-label="Search"
          />
        </div>
        <Button type="button" variant="ghost" size="icon" aria-label="Help">
          <HelpCircle />
        </Button>
        <Button type="button" variant="ghost" size="icon" aria-label="Notifications">
          <Bell />
        </Button>
      </div>
    </header>
  )
}
