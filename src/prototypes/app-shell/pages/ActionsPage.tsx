import * as React from 'react'
import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

import { ActionsDataTable } from '../components/ActionsDataTable'

export function ActionsPage() {
  const [createOpen, setCreateOpen] = React.useState(false)

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
          Actions
        </h1>
        <Button type="button" onClick={() => setCreateOpen(true)}>
          <Plus />
          Create action
        </Button>
      </div>
      <ActionsDataTable
        createOpen={createOpen}
        onCreateOpenChange={setCreateOpen}
      />
    </div>
  )
}
