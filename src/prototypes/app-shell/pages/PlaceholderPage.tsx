import { Plus, Search } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs'

import { ACTION_TABS } from '../nav'

type PlaceholderPageProps = {
  title: string
  /** When true, mirror the Actions frame chrome (CTA + tabs + search + slot). */
  showActionsChrome?: boolean
}

export function PlaceholderPage({
  title,
  showActionsChrome = false,
}: PlaceholderPageProps) {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          {title}
        </h1>
        {showActionsChrome ? (
          <Button type="button">
            <Plus />
            Create action
          </Button>
        ) : null}
      </div>

      {showActionsChrome ? (
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <Tabs defaultValue="All">
            <TabsList className="h-auto w-full flex-wrap justify-start bg-transparent p-0">
              {ACTION_TABS.map((tab) => (
                <TabsTrigger
                  key={tab}
                  value={tab}
                  className="rounded-md px-3 py-1.5 data-[state=active]:bg-muted data-[state=active]:shadow-none"
                >
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>
          <div className="relative w-full lg:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search" className="pl-8" aria-label="Filter" />
          </div>
        </div>
      ) : null}

      <div
        className="flex min-h-[280px] flex-1 items-center justify-center rounded-lg border border-dashed border-border bg-muted/40 px-6 py-16 text-center text-sm text-muted-foreground md:min-h-[420px]"
        role="region"
        aria-label="Content slot"
      >
        Slot (swap it with your content)
      </div>
    </div>
  )
}
