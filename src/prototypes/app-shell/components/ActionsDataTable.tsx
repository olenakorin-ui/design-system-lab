'use client'

import * as React from 'react'
import {
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  type ColumnDef,
  type RowSelectionState,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import {
  ArrowDownWideNarrow,
  CalendarClock,
  CalendarDays,
  ChevronDown,
  Columns3,
  Kanban,
  Plus,
  Search,
  UserRoundCheck,
  X,
} from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Checkbox } from '@/components/ui/checkbox'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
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
import { toast } from 'sonner'

import { cn } from '@/lib/utils'

import {
  ACTION_FILTER_FIELDS,
  ACTION_FILTER_FIELDS_WITH_VALUES,
  ACTION_PRIORITY_LABEL,
  ACTION_ROWS,
  ACTION_SORT_LABEL,
  ACTION_STATUS_LABEL,
  ACTION_VIEW_LABEL,
  CURRENT_ASSIGNEE_ID,
  PRIORITY_SORT_ORDER,
  type ActionAssignee,
  type ActionFilterField,
  type ActionPriority,
  type ActionRow,
  type ActionSortField,
  type ActionStatus,
  type ActionViewMode,
} from '../data/actions'
import { ActionCreateSheet } from './ActionCreateSheet'
import { ActionDetailsFullscreen } from './ActionDetailsFullscreen'
import { ActionDetailsSheet } from './ActionDetailsSheet'
import { ActionsBulkFooter } from './ActionsBulkFooter'
import { ActionPriorityCell } from './ActionPriorityCell'
import { ActionStatusBadge } from './ActionStatusBadge'
import { AiAnalyzePanel } from './AiAnalyzePanel'

type AppliedFilter = {
  field: ActionFilterField
  /** Empty = chip shown, no row constraint yet */
  values: string[]
}

const VALUE_FILTER_FIELDS = new Set<string>(ACTION_FILTER_FIELDS_WITH_VALUES)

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

function chipSummary(filter: AppliedFilter, assignees: { id: string; name: string }[]) {
  if (!filter.values.length) return filter.field
  const labels = filter.values.map((v) => {
    if (filter.field === 'Status')
      return ACTION_STATUS_LABEL[v as ActionStatus] ?? v
    if (filter.field === 'Priority')
      return ACTION_PRIORITY_LABEL[v as ActionPriority] ?? v
    if (filter.field === 'Assignee')
      return assignees.find((a) => a.id === v)?.name ?? v
    return v
  })
  if (labels.length === 1) return `${filter.field}: ${labels[0]}`
  return `${filter.field}: ${labels.length}`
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
  return <Columns3 />
}

export function ActionsDataTable({
  data = ACTION_ROWS,
  createOpen: createOpenProp,
  onCreateOpenChange,
}: {
  data?: ActionRow[]
  createOpen?: boolean
  onCreateOpenChange?: (open: boolean) => void
}) {
  const [rows, setRows] = React.useState<ActionRow[]>(data)
  const [sortField, setSortField] =
    React.useState<ActionSortField>('modifiedAt')
  const [sortDesc, setSortDesc] = React.useState(true)
  const [sorting, setSorting] = React.useState<SortingState>([
    { id: 'modifiedAt', desc: true },
  ])
  const [viewMode, setViewMode] = React.useState<ActionViewMode>('columns')
  const [rowSelection, setRowSelection] = React.useState<RowSelectionState>({})
  const [globalFilter, setGlobalFilter] = React.useState('')
  const [hideCompleted, setHideCompleted] = React.useState(false)
  const [overdueOnly, setOverdueOnly] = React.useState(false)
  const [assignedToMe, setAssignedToMe] = React.useState(false)
  const [pageSize, setPageSize] = React.useState(25)
  const [appliedFilters, setAppliedFilters] = React.useState<AppliedFilter[]>(
    [],
  )
  const [detailsOpen, setDetailsOpen] = React.useState(false)
  const [aiAnalyzeOpen, setAiAnalyzeOpen] = React.useState(false)
  const [activeActionId, setActiveActionId] = React.useState<string | null>(
    null,
  )
  const [createOpenInternal, setCreateOpenInternal] = React.useState(false)

  const createOpen = createOpenProp ?? createOpenInternal
  const setCreateOpen = onCreateOpenChange ?? setCreateOpenInternal

  React.useEffect(() => {
    setRows(data)
  }, [data])

  const activeAction =
    rows.find((row) => row.id === activeActionId) ?? null

  const nextActionId = React.useMemo(() => {
    const nums = rows
      .map((r) => Number.parseInt(r.id.replace(/\D/g, ''), 10))
      .filter((n) => !Number.isNaN(n))
    const max = nums.length ? Math.max(...nums) : 166
    return `AC-${max + 1}`
  }, [rows])

  const openDetails = (row: ActionRow) => {
    setActiveActionId(row.id)
    setAiAnalyzeOpen(false)
    setDetailsOpen(true)
  }

  const openAiAnalyze = () => {
    setAiAnalyzeOpen(true)
  }

  const closeAiAnalyze = () => {
    setAiAnalyzeOpen(false)
  }

  const closeDetailsFully = () => {
    setAiAnalyzeOpen(false)
    setDetailsOpen(false)
    setActiveActionId(null)
  }

  const updateAction = (next: ActionRow) => {
    setRows((prev) => prev.map((row) => (row.id === next.id ? next : row)))
  }

  const assignees = React.useMemo(() => {
    const map = new Map<string, ActionAssignee>()
    for (const row of rows) map.set(row.assignee.id, row.assignee)
    return [...map.values()].sort((a, b) => a.name.localeCompare(b.name))
  }, [rows])

  const availableFilterFields = ACTION_FILTER_FIELDS.filter(
    (field) => !appliedFilters.some((f) => f.field === field),
  )

  const addFilterField = (field: ActionFilterField) => {
    setAppliedFilters((prev) =>
      prev.some((f) => f.field === field)
        ? prev
        : [...prev, { field, values: [] }],
    )
  }

  const removeFilterField = (field: ActionFilterField) => {
    setAppliedFilters((prev) => prev.filter((f) => f.field !== field))
  }

  const toggleFilterValue = (field: ActionFilterField, value: string) => {
    setAppliedFilters((prev) =>
      prev.map((f) => {
        if (f.field !== field) return f
        const has = f.values.includes(value)
        return {
          ...f,
          values: has
            ? f.values.filter((v) => v !== value)
            : [...f.values, value],
        }
      }),
    )
  }

  const filteredData = React.useMemo(() => {
    return rows.filter((row) => {
      if (hideCompleted && row.status === 'complete') return false
      if (overdueOnly && !row.dueOverdueLabel) return false
      if (assignedToMe && row.assignee.id !== CURRENT_ASSIGNEE_ID) return false

      for (const filter of appliedFilters) {
        if (!VALUE_FILTER_FIELDS.has(filter.field) || !filter.values.length) {
          continue
        }
        if (filter.field === 'Status' && !filter.values.includes(row.status)) {
          return false
        }
        if (
          filter.field === 'Priority' &&
          !filter.values.includes(row.priority)
        ) {
          return false
        }
        if (
          filter.field === 'Assignee' &&
          !filter.values.includes(row.assignee.id)
        ) {
          return false
        }
      }
      return true
    })
  }, [
    rows,
    hideCompleted,
    overdueOnly,
    assignedToMe,
    appliedFilters,
  ])

  const applySort = (field: ActionSortField, desc: boolean) => {
    setSortField(field)
    setSortDesc(desc)
    setSorting([{ id: field === 'dueAt' ? 'due' : field, desc }])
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
    getRowId: (row) => row.id,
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

  const selectedIds = Object.keys(rowSelection).filter((id) => rowSelection[id])
  const selectedCount = selectedIds.length

  const clearSelection = () => setRowSelection({})

  const bulkUpdateStatus = (status: ActionStatus) => {
    const idSet = new Set(selectedIds)
    setRows((prev) =>
      prev.map((row) => (idSet.has(row.id) ? { ...row, status } : row)),
    )
    clearSelection()
  }

  const bulkAssignTo = (assignee: ActionAssignee) => {
    const idSet = new Set(selectedIds)
    setRows((prev) =>
      prev.map((row) => (idSet.has(row.id) ? { ...row, assignee } : row)),
    )
    clearSelection()
  }

  const bulkDelete = () => {
    const idSet = new Set(selectedIds)
    setRows((prev) => prev.filter((row) => !idSet.has(row.id)))
    clearSelection()
  }

  const quickFilterCount =
    (overdueOnly ? 1 : 0) + (assignedToMe ? 1 : 0) + (hideCompleted ? 1 : 0)
  const valuedFilterCount = appliedFilters.filter((f) => f.values.length).length
  const activeFilterCount = quickFilterCount + valuedFilterCount

  return (
    <div className="flex flex-col gap-0 pb-20">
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
            aria-pressed={overdueOnly}
          >
            <CalendarClock />
            Overdue
          </Button>
          <Button
            type="button"
            variant={assignedToMe ? 'secondary' : 'outline'}
            className="justify-start"
            onClick={() => setAssignedToMe((v) => !v)}
            aria-pressed={assignedToMe}
          >
            <UserRoundCheck />
            Assigned to me
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                className="text-muted-foreground"
                aria-label={
                  activeFilterCount
                    ? `Add filter, ${activeFilterCount} active`
                    : 'Add filter'
                }
              >
                <Plus />
                Add filter
                {activeFilterCount > 0 ? (
                  <Badge
                    variant="secondary"
                    className="ml-0.5 h-5 min-w-5 px-1.5 font-medium tabular-nums"
                  >
                    {activeFilterCount}
                  </Badge>
                ) : null}
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start" className="w-[150px]">
              {availableFilterFields.length ? (
                availableFilterFields.map((field) => (
                  <DropdownMenuItem
                    key={field}
                    onSelect={() => addFilterField(field)}
                  >
                    {field}
                  </DropdownMenuItem>
                ))
              ) : (
                <DropdownMenuItem disabled>All filters added</DropdownMenuItem>
              )}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <label className="flex items-center gap-3 text-sm text-foreground">
          <span>Hide completed</span>
          <Switch
            checked={hideCompleted}
            onCheckedChange={setHideCompleted}
            aria-label="Hide completed"
          />
        </label>
      </div>

      {appliedFilters.length > 0 ? (
        <div
          className="flex flex-wrap items-center gap-2 border-b border-border py-2"
          aria-label="Applied filters"
        >
          {appliedFilters.map((filter) => {
            const hasValues = VALUE_FILTER_FIELDS.has(filter.field)
            return (
              <div key={filter.field} className="flex items-center gap-0.5">
                {hasValues ? (
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button
                        type="button"
                        variant="outline"
                        size="sm"
                        className="h-7 gap-1 rounded-md px-2 text-xs font-medium"
                      >
                        {chipSummary(filter, assignees)}
                        <ChevronDown className="size-3.5 opacity-60" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="start" className="w-48">
                      <DropdownMenuLabel>{filter.field}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      {filter.field === 'Status'
                        ? (
                            Object.keys(ACTION_STATUS_LABEL) as ActionStatus[]
                          ).map((status) => (
                            <DropdownMenuCheckboxItem
                              key={status}
                              checked={filter.values.includes(status)}
                              onCheckedChange={() =>
                                toggleFilterValue(filter.field, status)
                              }
                              onSelect={(e) => e.preventDefault()}
                            >
                              {ACTION_STATUS_LABEL[status]}
                            </DropdownMenuCheckboxItem>
                          ))
                        : null}
                      {filter.field === 'Priority'
                        ? (
                            Object.keys(
                              ACTION_PRIORITY_LABEL,
                            ) as ActionPriority[]
                          ).map((priority) => (
                            <DropdownMenuCheckboxItem
                              key={priority}
                              checked={filter.values.includes(priority)}
                              onCheckedChange={() =>
                                toggleFilterValue(filter.field, priority)
                              }
                              onSelect={(e) => e.preventDefault()}
                            >
                              {ACTION_PRIORITY_LABEL[priority]}
                            </DropdownMenuCheckboxItem>
                          ))
                        : null}
                      {filter.field === 'Assignee'
                        ? assignees.map((person) => (
                            <DropdownMenuCheckboxItem
                              key={person.id}
                              checked={filter.values.includes(person.id)}
                              onCheckedChange={() =>
                                toggleFilterValue(filter.field, person.id)
                              }
                              onSelect={(e) => e.preventDefault()}
                            >
                              {person.name}
                            </DropdownMenuCheckboxItem>
                          ))
                        : null}
                    </DropdownMenuContent>
                  </DropdownMenu>
                ) : (
                  <Badge variant="outline" className="h-7 gap-1 font-medium">
                    {filter.field}
                    <span className="text-muted-foreground">· pending</span>
                  </Badge>
                )}
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-7 text-muted-foreground"
                  aria-label={`Remove ${filter.field} filter`}
                  onClick={() => removeFilterField(filter.field)}
                >
                  <X className="size-3.5" />
                </Button>
              </div>
            )
          })}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="h-7 text-muted-foreground"
            onClick={() => setAppliedFilters([])}
          >
            Clear filters
          </Button>
        </div>
      ) : null}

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
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button type="button" variant="outline" className="rounded-r-none border-r-0">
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
                      onSelect={() => applySort(field, sortDesc)}
                    >
                      {ACTION_SORT_LABEL[field]}
                    </DropdownMenuItem>
                  ),
                )}
              </DropdownMenuContent>
            </DropdownMenu>
            <Button
              type="button"
              variant="outline"
              size="icon"
              className="rounded-l-none"
              aria-label={
                sortDesc ? 'Sort descending, click for ascending' : 'Sort ascending, click for descending'
              }
              onClick={() => applySort(sortField, !sortDesc)}
            >
              <ArrowDownWideNarrow
                className={cn('size-4', !sortDesc && 'rotate-180')}
              />
            </Button>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button type="button" variant="outline">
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
                      className={cn(header.column.id === 'select' && 'w-10')}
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
                    tabIndex={0}
                    className="cursor-pointer focus-visible:bg-muted/50 focus-visible:outline-none focus-visible:shadow-[0_0_0_3px_var(--custom-outline)]"
                    onClick={() => openDetails(row.original)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        openDetails(row.original)
                      }
                    }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        onClick={
                          cell.column.id === 'select'
                            ? (e) => e.stopPropagation()
                            : undefined
                        }
                        onKeyDown={
                          cell.column.id === 'select'
                            ? (e) => e.stopPropagation()
                            : undefined
                        }
                      >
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

      <ActionsBulkFooter
        selectedCount={selectedCount}
        assignees={assignees}
        onClear={clearSelection}
        onUpdateStatus={bulkUpdateStatus}
        onAssignTo={bulkAssignTo}
        onDelete={bulkDelete}
      />

      <ActionDetailsSheet
        action={activeAction}
        open={detailsOpen && !!activeAction && !aiAnalyzeOpen}
        onOpenChange={(open) => {
          if (!open) closeDetailsFully()
          else setDetailsOpen(true)
        }}
        onChange={updateAction}
        onAnalyzeWithAi={openAiAnalyze}
      />

      {detailsOpen && activeAction && aiAnalyzeOpen ? (
        <>
          <ActionDetailsFullscreen
            action={activeAction}
            onChange={updateAction}
            onClose={closeDetailsFully}
            onAnalyzeWithAi={openAiAnalyze}
          />
          <AiAnalyzePanel
            key={activeAction.id}
            open
            action={activeAction}
            onClose={closeAiAnalyze}
            onChange={updateAction}
          />
        </>
      ) : null}

      <ActionCreateSheet
        open={createOpen}
        onOpenChange={setCreateOpen}
        nextId={nextActionId}
        onCreate={(row) => {
          setRows((prev) => [row, ...prev])
          toast.success('Action has been created', {
            action: {
              label: 'Undo',
              onClick: () => {
                setRows((prev) => prev.filter((r) => r.id !== row.id))
              },
            },
          })
        }}
      />
    </div>
  )
}
