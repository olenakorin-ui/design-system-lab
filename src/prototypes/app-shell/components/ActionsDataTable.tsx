'use client'

import * as React from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import {
  ArrowDownUp,
  CalendarClock,
  CalendarDays,
  ChevronDown,
  Columns2,
  Ellipsis,
  Kanban,
  Plus,
  Search,
  UserRoundCheck,
} from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { cn } from '@/lib/utils'

import {
  ACTION_FILTER_FIELDS,
  ACTION_ROWS,
  ACTION_SORT_LABEL,
  ACTION_VIEW_LABEL,
  CURRENT_ASSIGNEE_ID,
  PRIORITY_SORT_ORDER,
  type ActionRow,
  type ActionSortField,
  type ActionViewMode,
} from '../data/actions'
import { ActionPriorityCell } from './ActionPriorityCell'
import { ActionStatusBadge } from './ActionStatusBadge'

/** Kit copy shape: "Dec 2, 2026 2:10 am" (no comma before time; lowercase am/pm). */
function formatDueDate(iso: string) {
  const d = new Date(iso)
  const date = d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
  const time = d
    .toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    })
    .toLowerCase()
  return `${date} ${time}`
}

const columns: ColumnDef<ActionRow>[] = [
  {
    id: 'select',
    enableHiding: false,
    header: ({ table }) => (
      <Checkbox
        checked={
          table.getIsAllPageRowsSelected() ||
          (table.getIsSomePageRowsSelected() && 'indeterminate')
        }
        onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
        aria-label="Select all"
      />
    ),
    cell: ({ row }) => (
      <Checkbox
        checked={row.getIsSelected()}
        onCheckedChange={(value) => row.toggleSelected(!!value)}
        aria-label={`Select ${row.original.title}`}
      />
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'title',
    id: 'action',
    header: 'Action',
    cell: ({ row }) => (
      <span className="block max-w-[220px] truncate font-medium text-foreground">
        {row.original.title}
      </span>
    ),
  },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <ActionStatusBadge status={row.original.status} />,
    filterFn: (row, _id, value: string[]) =>
      !value?.length || value.includes(row.original.status),
  },
  {
    accessorKey: 'priority',
    header: 'Priority',
    sortingFn: (a, b) =>
      PRIORITY_SORT_ORDER[a.original.priority] -
      PRIORITY_SORT_ORDER[b.original.priority],
    cell: ({ row }) => <ActionPriorityCell priority={row.original.priority} />,
  },
  {
    accessorKey: 'dueAt',
    id: 'due',
    header: 'Due date',
    cell: ({ row }) => {
      const { dueOverdueLabel, dueAt } = row.original
      if (dueOverdueLabel) {
        return <span className="text-destructive">{dueOverdueLabel}</span>
      }
      return <span className="text-foreground">{formatDueDate(dueAt)}</span>
    },
  },
  {
    id: 'assignee',
    accessorFn: (row) => row.assignee.name,
    header: 'Assign to',
    cell: ({ row }) => (
      <div className="flex items-center gap-2">
        <Avatar size="sm">
          <AvatarFallback>{row.original.assignee.initials}</AvatarFallback>
        </Avatar>
        <span className="truncate">{row.original.assignee.name}</span>
      </div>
    ),
  },
  {
    accessorKey: 'id',
    header: 'ID',
    cell: ({ row }) => (
      <Badge variant="secondary" className="font-normal">
        {row.original.id}
      </Badge>
    ),
  },
  {
    id: 'actions',
    enableHiding: false,
    header: () => <span className="sr-only">Row actions</span>,
    cell: ({ row }) => (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-8"
            aria-label={`Actions for ${row.original.title}`}
          >
            <Ellipsis className="size-4" />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40">
          <DropdownMenuItem>View</DropdownMenuItem>
          <DropdownMenuItem>Edit</DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive">Delete</DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    ),
    enableSorting: false,
  },
  {
    accessorKey: 'modifiedAt',
    id: 'modifiedAt',
    header: 'Modified',
    enableHiding: false,
  },
  {
    accessorKey: 'createdAt',
    id: 'createdAt',
    header: 'Created',
    enableHiding: false,
  },
]

function ViewModeIcon({ mode }: { mode: ActionViewMode }) {
  if (mode === 'board') return <Kanban />
  if (mode === 'calendar') return <CalendarDays />
  return <Columns2 />
}

export function ActionsDataTable({ data = ACTION_ROWS }: { data?: ActionRow[] }) {
  const [sortField, setSortField] =
    React.useState<ActionSortField>('modifiedAt')
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: 'modifiedAt', desc: true },
  ])
  const [viewMode, setViewMode] = React.useState<ActionViewMode>('columns')
  const [rowSelection, setRowSelection] = React.useState({})
  const [globalFilter, setGlobalFilter] = React.useState('')
  const [hideCompleted, setHideCompleted] = React.useState(false)
  const [overdueOnly, setOverdueOnly] = React.useState(false)
  const [assignedToMe, setAssignedToMe] = React.useState(false)
  const [pageSize, setPageSize] = React.useState(25)

  const filteredData = React.useMemo(() => {
    return data.filter((row) => {
      if (hideCompleted && row.status === 'complete') return false
      if (overdueOnly && !row.dueOverdueLabel) return false
      if (assignedToMe && row.assignee.id !== CURRENT_ASSIGNEE_ID) return false
      return true
    })
  }, [data, hideCompleted, overdueOnly, assignedToMe])

  const onSortFieldChange = (field: ActionSortField) => {
    setSortField(field)
    setSorting([{ id: field === 'dueAt' ? 'due' : field, desc: true }])
  }

  const table = useReactTable({
    data: filteredData,
    columns,
    state: {
      sorting,
      columnVisibility: { modifiedAt: false, createdAt: false },
      rowSelection,
      globalFilter,
      pagination: { pageIndex: 0, pageSize },
    },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    globalFilterFn: (row, _columnId, filterValue: string) => {
      const q = filterValue.trim().toLowerCase()
      if (!q) return true
      const r = row.original
      return (
        r.title.toLowerCase().includes(q) ||
        r.id.toLowerCase().includes(q) ||
        r.assignee.name.toLowerCase().includes(q)
      )
    },
    enableRowSelection: true,
  })

  return (
    <div className="flex flex-col gap-0">
      <div className="flex flex-col gap-3 border-b border-border py-3 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <div className="flex min-w-0 flex-1 flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
          <div className="relative w-full sm:max-w-[220px]">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Search"
              value={globalFilter}
              onChange={(e) => setGlobalFilter(e.target.value)}
              className="h-10 pl-8"
              aria-label="Search actions"
            />
          </div>
          <Button
            type="button"
            variant={overdueOnly ? 'secondary' : 'outline'}
            className="justify-start"
            onClick={() => setOverdueOnly((v) => !v)}
          >
            <CalendarClock />
            Overdue
          </Button>
          <Button
            type="button"
            variant={assignedToMe ? 'secondary' : 'outline'}
            className="justify-start"
            onClick={() => setAssignedToMe((v) => !v)}
          >
            <UserRoundCheck />
            Assigned to me
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="ghost" className="text-muted-foreground">
                <Plus />
                Add filter
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[150px]">
              {ACTION_FILTER_FIELDS.map((field) => (
                <DropdownMenuItem key={field}>{field}</DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <label className="flex items-center gap-3 text-sm text-foreground">
          <Switch
            checked={hideCompleted}
            onCheckedChange={setHideCompleted}
            aria-label="Hide completed"
          />
          Hide completed
        </label>
      </div>

      <div className="flex flex-col gap-3 py-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && 'indeterminate')
            }
            onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
            aria-label="Select all rows"
          />
          <span className="text-sm text-muted-foreground">Select:</span>
          <Select
            value={String(pageSize)}
            onValueChange={(v) => setPageSize(Number(v))}
          >
            <SelectTrigger size="sm" className="w-[72px]" aria-label="Rows per page">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="25">25</SelectItem>
              <SelectItem value="50">50</SelectItem>
              <SelectItem value="100">100</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm">
                <ArrowDownUp />
                {ACTION_SORT_LABEL[sortField]}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[150px]">
              {(Object.keys(ACTION_SORT_LABEL) as ActionSortField[]).map(
                (field) => (
                  <DropdownMenuItem
                    key={field}
                    className={cn(sortField === field && 'bg-accent')}
                    onSelect={() => onSortFieldChange(field)}
                  >
                    {ACTION_SORT_LABEL[field]}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline" size="sm">
                <ViewModeIcon mode={viewMode} />
                {ACTION_VIEW_LABEL[viewMode]}
                <ChevronDown />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[121px]">
              {(Object.keys(ACTION_VIEW_LABEL) as ActionViewMode[]).map(
                (mode) => (
                  <DropdownMenuItem
                    key={mode}
                    className={cn(viewMode === mode && 'bg-accent')}
                    onSelect={() => setViewMode(mode)}
                  >
                    {ACTION_VIEW_LABEL[mode]}
                  </DropdownMenuItem>
                ),
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      {viewMode === 'columns' ? (
        <div className="overflow-hidden rounded-md border border-border">
          <Table>
            <TableHeader>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableHead
                      key={header.id}
                      className={cn(
                        header.column.id === 'select' && 'w-10',
                        header.column.id === 'actions' && 'w-12',
                      )}
                    >
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext(),
                          )}
                    </TableHead>
                  ))}
                </TableRow>
              ))}
            </TableHeader>
            <TableBody>
              {table.getRowModel().rows.length ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    data-state={row.getIsSelected() && 'selected'}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getVisibleLeafColumns().length}
                    className="h-24 text-center text-muted-foreground"
                  >
                    No actions match these filters.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      ) : (
        <div
          className="flex min-h-[320px] flex-col items-center justify-center gap-1 rounded-md border border-border px-6 text-center"
          role="status"
        >
          <p className="text-sm font-medium text-foreground">
            {ACTION_VIEW_LABEL[viewMode]}
          </p>
          <p className="text-sm text-muted-foreground">
            View layout pending design frames (D017).
          </p>
        </div>
      )}
    </div>
  )
}
