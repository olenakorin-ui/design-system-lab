import * as React from 'react'
import { FileText, Paperclip, RotateCcw, Square } from 'lucide-react'

import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  EmptyState,
  EmptyStateDescription,
  EmptyStateHeader,
  EmptyStateIcon,
  EmptyStateTitle,
  EmptyStateActions,
} from '@/components/ui/empty-state'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet'
import { Skeleton } from '@/components/ui/skeleton'
import { Textarea } from '@/components/ui/textarea'
import { TooltipProvider } from '@/components/ui/tooltip'

import {
  BASE_STEPS,
  CONFLICTING_SOURCE,
  FAILURE_ANSWER,
  HAPPY_ANSWER,
  LOW_CONFIDENCE_ANSWER,
  RUN_TITLE,
  SAMPLE_PROMPT,
  SCENARIO_OPTIONS,
  SOURCES,
  USER_PROMPT,
  WORKSPACE_NAME,
  type AgentStep,
  type ConfidenceLevel,
  type RunStatus,
  type ScenarioId,
  type Source,
  type StepStatus,
} from '../mocks/data'
import { AgentStepItem } from './AgentStepItem'
import { StreamingMessage } from './StreamingMessage'

export type AgentWorkspaceProps = {
  scenario: ScenarioId
  onScenarioChange: (scenario: ScenarioId) => void
  onBack: () => void
}

type RunState = {
  runStatus: RunStatus
  steps: AgentStep[]
  answer: string
  streaming: boolean
  confidence?: ConfidenceLevel
  confidenceReason?: string
  showReview: boolean
  sources: Source[]
  approvalLog?: string
  partialNotice?: string
  searchError?: string
  composerDisabled: boolean
}

function cloneSteps(
  statuses: StepStatus[],
  durations: Array<number | undefined> = [],
  logOverrides: Record<string, string[]> = {},
): AgentStep[] {
  return BASE_STEPS.map((step, i) => ({
    ...step,
    status: statuses[i] ?? 'pending',
    durationMs: durations[i],
    toolLog: logOverrides[step.id] ?? step.toolLog,
  }))
}

function runStatusBadge(status: RunStatus) {
  switch (status) {
    case 'idle':
      return null
    case 'running':
      return { label: 'Running', variant: 'default' as const }
    case 'needs_review':
      return { label: 'Needs review', variant: 'secondary' as const }
    case 'completed':
      return { label: 'Completed', variant: 'verified' as const }
    case 'failed':
      return { label: 'Failed', variant: 'destructive' as const }
  }
}

function initialForScenario(scenario: ScenarioId): RunState {
  if (scenario === 'empty') {
    return {
      runStatus: 'idle',
      steps: [],
      answer: '',
      streaming: false,
      sources: [],
      showReview: false,
      composerDisabled: true,
    }
  }

  if (scenario === 'loading') {
    return {
      runStatus: 'running',
      steps: [],
      answer: '',
      streaming: false,
      sources: [],
      showReview: false,
      composerDisabled: true,
    }
  }

  if (scenario === 'failure') {
    return {
      runStatus: 'failed',
      steps: cloneSteps(
        ['done', 'failed', 'skipped', 'done', 'skipped'],
        [4200, undefined, undefined, 900, undefined],
        {
          search: [
            'tool:search corpus=vendor-policy query="liability cap logistics"',
            'error: timeout after 15000ms',
            'fallback: continue with available sources (1/3)',
          ],
        },
      ),
      answer: '',
      streaming: true,
      sources: [SOURCES[0]],
      confidence: 'medium',
      confidenceReason: 'Only 1 of 3 intended sources available after search timeout.',
      showReview: false,
      partialNotice: 'Partial answer, 1 source unavailable',
      searchError: 'Search policy docs timed out after 15s.',
      composerDisabled: true,
    }
  }

  if (scenario === 'low-confidence') {
    return {
      runStatus: 'running',
      steps: cloneSteps(['running', 'pending', 'pending', 'pending', 'pending'], []),
      answer: '',
      streaming: true,
      sources: [SOURCES[0], CONFLICTING_SOURCE, SOURCES[2]],
      confidence: 'low',
      confidenceReason: '2 of 3 sources agree on the preferred liability cap.',
      showReview: false,
      composerDisabled: true,
    }
  }

  return {
    runStatus: 'running',
    steps: cloneSteps(['running', 'pending', 'pending', 'pending', 'pending'], []),
    answer: '',
    streaming: true,
    sources: SOURCES,
    confidence: 'high',
    confidenceReason: '3 of 3 sources agree on indemnity and liability posture.',
    showReview: false,
    composerDisabled: true,
  }
}

function fullAnswerFor(scenario: ScenarioId) {
  if (scenario === 'failure') return FAILURE_ANSWER
  if (scenario === 'low-confidence') return LOW_CONFIDENCE_ANSWER
  return HAPPY_ANSWER
}

export function AgentWorkspace({
  scenario,
  onScenarioChange,
  onBack,
}: AgentWorkspaceProps) {
  const [state, setState] = React.useState<RunState>(() => initialForScenario(scenario))
  const [composer, setComposer] = React.useState('')
  const [activeSource, setActiveSource] = React.useState<Source | null>(null)
  const streamRef = React.useRef<number | null>(null)
  const tokenIndexRef = React.useRef(0)

  const clearTimers = React.useCallback(() => {
    if (streamRef.current != null) window.clearInterval(streamRef.current)
    streamRef.current = null
  }, [])

  const stopStreaming = React.useCallback(() => {
    clearTimers()
    setState((prev) => ({
      ...prev,
      streaming: false,
      composerDisabled: false,
      runStatus: prev.runStatus === 'running' ? 'needs_review' : prev.runStatus,
    }))
  }, [clearTimers])

  React.useEffect(() => {
    clearTimers()
    setState(initialForScenario(scenario))
    setComposer('')
    setActiveSource(null)
    tokenIndexRef.current = 0

    if (scenario === 'empty' || scenario === 'loading') {
      return () => clearTimers()
    }

    const full = fullAnswerFor(scenario)
    const tokens = full.split(/(\s+)/)

    // Advance agent steps roughly in sync with streaming progress
    const milestones =
      scenario === 'failure'
        ? [0.2, 0.35, 0.5, 0.85, 1]
        : scenario === 'low-confidence'
          ? [0.15, 0.35, 0.55, 0.8, 0.95]
          : [0.12, 0.32, 0.55, 0.8, 0.95]

    streamRef.current = window.setInterval(() => {
      tokenIndexRef.current += 1
      const next = tokens.slice(0, tokenIndexRef.current).join('')
      const progress = tokenIndexRef.current / tokens.length

      setState((prev) => {
        const steps = prev.steps.map((step, i) => {
          const start = milestones[i] ?? 1
          const end = milestones[i + 1] ?? 1
          if (scenario === 'failure' && step.id === 'search') {
            return { ...step, status: 'failed' as StepStatus }
          }
          if (scenario === 'failure' && (step.id === 'compare' || step.id === 'approval')) {
            return { ...step, status: 'skipped' as StepStatus }
          }
          if (progress < start) return { ...step, status: 'pending' as StepStatus }
          if (progress < end) {
            return {
              ...step,
              status: 'running' as StepStatus,
              durationMs: step.durationMs,
            }
          }
          return {
            ...step,
            status: step.id === 'approval' && scenario === 'low-confidence'
              ? ('running' as StepStatus)
              : ('done' as StepStatus),
            durationMs:
              step.durationMs ??
              (step.id === 'read'
                ? 4200
                : step.id === 'search'
                  ? 3100
                  : step.id === 'compare'
                    ? 2800
                    : step.id === 'draft'
                      ? 1100
                      : undefined),
          }
        })

        return {
          ...prev,
          answer: next,
          steps,
          streaming: true,
        }
      })

      if (tokenIndexRef.current >= tokens.length) {
        clearTimers()
        setState((prev) => {
          if (scenario === 'low-confidence') {
            return {
              ...prev,
              streaming: false,
              showReview: true,
              runStatus: 'needs_review',
              composerDisabled: false,
              steps: prev.steps.map((s) =>
                s.id === 'approval'
                  ? { ...s, status: 'running' as StepStatus }
                  : s.id === 'draft'
                    ? { ...s, status: 'done' as StepStatus, durationMs: s.durationMs ?? 1100 }
                    : s,
              ),
            }
          }
          if (scenario === 'failure') {
            return {
              ...prev,
              streaming: false,
              runStatus: 'failed',
              composerDisabled: false,
            }
          }
          return {
            ...prev,
            streaming: false,
            runStatus: 'completed',
            composerDisabled: false,
            steps: prev.steps.map((s) =>
              s.id === 'approval'
                ? {
                    ...s,
                    status: 'done' as StepStatus,
                    durationMs: 0,
                    toolLog: ['auto-approved: high confidence path'],
                  }
                : { ...s, status: s.status === 'pending' ? ('done' as StepStatus) : s.status },
            ),
          }
        })
      }
    }, 30)

    return () => clearTimers()
  }, [scenario, clearTimers])

  const badge = runStatusBadge(state.runStatus)

  const handleApprove = () => {
    const when = new Date().toISOString()
    setState((prev) => ({
      ...prev,
      showReview: false,
      runStatus: 'completed',
      approvalLog: `Approved by ops.reviewer@example.com at ${when}`,
      steps: prev.steps.map((s) =>
        s.id === 'approval'
          ? {
              ...s,
              status: 'done',
              durationMs: 400,
              toolLog: [
                ...s.toolLog,
                `approved_by=ops.reviewer@example.com at=${when}`,
              ],
            }
          : s,
      ),
    }))
  }

  const handleEdit = () => {
    const when = new Date().toISOString()
    setState((prev) => ({
      ...prev,
      showReview: false,
      runStatus: 'needs_review',
      approvalLog: `Edit requested by ops.reviewer@example.com at ${when}`,
      composer: prev.answer.replace(/\[\d+\]/g, '').trim(),
      steps: prev.steps.map((s) =>
        s.id === 'approval'
          ? {
              ...s,
              status: 'running',
              toolLog: [...s.toolLog, `edit_requested at=${when}`],
            }
          : s,
      ),
    }))
  }

  const handleRetrySearch = () => {
    onScenarioChange('happy')
  }

  const handleSend = () => {
    if (!composer.trim() || state.composerDisabled || state.streaming) return
    setComposer('')
  }

  const onComposerKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault()
      handleSend()
    }
  }

  if (scenario === 'loading') {
    return (
      <TooltipProvider>
        <WorkspaceChrome
          scenario={scenario}
          onScenarioChange={onScenarioChange}
          onBack={onBack}
          runStatus="running"
          onStop={() => undefined}
          onRetry={() => onScenarioChange('happy')}
        >
          <div className="mx-auto flex h-[calc(100vh-8.5rem)] min-h-[640px] w-full min-w-[1024px] max-w-[1600px] flex-col px-4 pb-4 lg:px-6">
            <div className="grid min-h-0 flex-1 grid-cols-1 gap-0 overflow-hidden rounded-lg border border-border lg:grid-cols-[3fr_2fr]">
              <div className="flex min-h-0 flex-col border-b border-border lg:border-b-0 lg:border-r">
                <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
                  <Skeleton className="h-4 w-28" />
                  <Skeleton className="h-5 w-20" />
                </div>
                <div className="space-y-4 p-4">
                  <Skeleton className="ml-auto h-16 w-[85%]" />
                  <Skeleton className="h-28 w-full" />
                  <Skeleton className="h-20 w-full" />
                </div>
              </div>
              <div className="flex min-h-0 flex-col">
                <div className="space-y-1 border-b border-border px-4 py-2">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-3 w-48" />
                </div>
                <div className="space-y-2 p-3">
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                  <Skeleton className="h-16 w-full" />
                </div>
              </div>
            </div>
          </div>
        </WorkspaceChrome>
      </TooltipProvider>
    )
  }

  if (scenario === 'empty') {
    return (
      <TooltipProvider>
        <WorkspaceChrome
          scenario={scenario}
          onScenarioChange={onScenarioChange}
          onBack={onBack}
          runStatus="idle"
          onStop={() => undefined}
          onRetry={() => undefined}
        >
          <div className="mx-auto flex h-[calc(100vh-8.5rem)] min-h-[640px] w-full min-w-[1024px] max-w-[1600px] flex-col px-4 pb-4 lg:px-6">
            <div className="flex min-h-0 flex-1 items-center justify-center rounded-lg border border-border p-6">
              <EmptyState>
                <EmptyStateIcon>
                  <FileText aria-hidden />
                </EmptyStateIcon>
                <EmptyStateHeader>
                  <EmptyStateTitle>No runs yet</EmptyStateTitle>
                  <EmptyStateDescription>
                    Start a vendor contract review run. The agent will read the MSA, search
                    policy docs, and draft a risk summary for ops review.
                  </EmptyStateDescription>
                </EmptyStateHeader>
                <EmptyStateActions>
                  <Button
                    type="button"
                    onClick={() => {
                      onScenarioChange('happy')
                    }}
                  >
                    Use sample prompt
                  </Button>
                </EmptyStateActions>
                <p className="text-xs text-muted-foreground">Sample: {SAMPLE_PROMPT}</p>
              </EmptyState>
            </div>
          </div>
        </WorkspaceChrome>
      </TooltipProvider>
    )
  }

  return (
    <TooltipProvider>
      <WorkspaceChrome
        scenario={scenario}
        onScenarioChange={onScenarioChange}
        onBack={onBack}
        runStatus={state.runStatus}
        onStop={stopStreaming}
        onRetry={() => onScenarioChange(scenario)}
      >
        <div className="mx-auto flex h-[calc(100vh-8.5rem)] min-h-[640px] w-full min-w-[1024px] max-w-[1600px] flex-col px-4 pb-4 lg:px-6">
          <ResizablePanelGroup orientation="horizontal" className="min-h-0 flex-1 rounded-lg border border-border">
            <ResizablePanel defaultSize="60" minSize="40">
              <div className="flex h-full min-h-0 flex-col">
                <div className="flex items-center justify-between gap-2 border-b border-border px-4 py-2">
                  <p className="text-sm font-medium text-foreground">Conversation</p>
                  {badge ? <Badge variant={badge.variant}>{badge.label}</Badge> : null}
                </div>
                <ScrollArea className="min-h-0 flex-1">
                  <div className="space-y-4 p-4">
                    <div className="ml-auto max-w-[85%] rounded-lg bg-secondary px-4 py-3 text-sm text-secondary-foreground">
                      {USER_PROMPT}
                    </div>

                    {state.searchError ? (
                      <Alert variant="destructive">
                        <AlertTitle>Search policy docs failed</AlertTitle>
                        <AlertDescription>
                          <p className="mb-2">{state.searchError}</p>
                          <Button type="button" size="sm" variant="outline" onClick={handleRetrySearch}>
                            Retry
                          </Button>
                        </AlertDescription>
                      </Alert>
                    ) : null}

                    {state.partialNotice ? (
                      <Alert>
                        <AlertTitle>{state.partialNotice}</AlertTitle>
                        <AlertDescription>
                          Continuing with available sources so the run is not blank.
                        </AlertDescription>
                      </Alert>
                    ) : null}

                    {(state.answer || state.streaming) && (
                      <StreamingMessage
                        text={state.answer}
                        streaming={state.streaming}
                        sources={state.sources}
                        confidence={state.confidence}
                        confidenceReason={state.confidenceReason}
                        showReviewCallout={state.showReview}
                        onStop={stopStreaming}
                        onOpenCitation={setActiveSource}
                        onApprove={handleApprove}
                        onEdit={handleEdit}
                      />
                    )}

                    {state.approvalLog ? (
                      <p className="text-xs text-muted-foreground">{state.approvalLog}</p>
                    ) : null}
                  </div>
                </ScrollArea>

                <Separator />
                <div className="space-y-2 p-3">
                  <label className="sr-only" htmlFor="agent-composer">
                    Message composer
                  </label>
                  <Textarea
                    id="agent-composer"
                    value={composer}
                    onChange={(e) => setComposer(e.target.value)}
                    onKeyDown={onComposerKeyDown}
                    placeholder="Ask a follow-up… (⌘/Ctrl + Enter to send)"
                    disabled={state.composerDisabled || state.streaming}
                    rows={3}
                  />
                  <div className="flex items-center justify-between gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      disabled={state.composerDisabled || state.streaming}
                      aria-label="Attach file"
                    >
                      <Paperclip aria-hidden />
                      Attach
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      disabled={
                        state.composerDisabled ||
                        state.streaming ||
                        !composer.trim()
                      }
                      className="disabled:bg-muted disabled:text-muted-foreground disabled:opacity-100 disabled:shadow-none disabled:[background-image:none]"
                      onClick={handleSend}
                    >
                      Send
                    </Button>
                  </div>
                </div>
              </div>
            </ResizablePanel>

            <ResizableHandle withHandle />

            <ResizablePanel defaultSize="40" minSize="28">
              <div className="flex h-full min-h-0 flex-col">
                <div className="border-b border-border px-4 py-2">
                  <p className="text-sm font-medium text-foreground">Agent steps</p>
                  <p className="text-xs text-muted-foreground">
                    Live timeline synced with the streaming answer
                  </p>
                </div>
                <ScrollArea className="min-h-0 flex-1">
                  <ol className="space-y-2 p-3">
                    {state.steps.map((step) => (
                      <li key={step.id}>
                        <AgentStepItem step={step} />
                      </li>
                    ))}
                  </ol>
                </ScrollArea>
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>

        <Sheet open={!!activeSource} onOpenChange={(open) => !open && setActiveSource(null)}>
          <SheetContent side="right" className="w-full sm:max-w-lg">
            {activeSource ? (
              <>
                <SheetHeader>
                  <SheetTitle>
                    [{activeSource.number}] {activeSource.title}
                  </SheetTitle>
                  <SheetDescription>Full source excerpt with cited passage</SheetDescription>
                </SheetHeader>
                <ScrollArea className="h-[calc(100%-5rem)] px-4 pb-4">
                  <HighlightedExcerpt
                    excerpt={activeSource.excerpt}
                    passage={activeSource.passage}
                  />
                </ScrollArea>
              </>
            ) : null}
          </SheetContent>
        </Sheet>
      </WorkspaceChrome>
    </TooltipProvider>
  )
}

function HighlightedExcerpt({
  excerpt,
  passage,
}: {
  excerpt: string
  passage: string
}) {
  const idx = excerpt.indexOf(passage)
  if (idx < 0) {
    return (
      <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
        {excerpt}
      </pre>
    )
  }
  const before = excerpt.slice(0, idx)
  const after = excerpt.slice(idx + passage.length)
  return (
    <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-foreground">
      {before}
      <mark className="rounded-sm bg-accent px-0.5 text-accent-foreground">{passage}</mark>
      {after}
    </pre>
  )
}

function WorkspaceChrome({
  children,
  scenario,
  onScenarioChange,
  onBack,
  runStatus,
  onStop,
  onRetry,
}: {
  children: React.ReactNode
  scenario: ScenarioId
  onScenarioChange: (s: ScenarioId) => void
  onBack: () => void
  runStatus: RunStatus
  onStop: () => void
  onRetry: () => void
}) {
  const badge = runStatusBadge(runStatus)
  const actionsDisabled = runStatus === 'idle'
  return (
    <div>
      <div className="border-b border-border px-4 py-3 lg:px-6">
        <div className="mx-auto flex w-full min-w-[1024px] max-w-[1600px] flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Button type="button" size="sm" variant="ghost" onClick={onBack}>
              Back
            </Button>
            <Badge variant="outline">Concept prototype</Badge>
            <span className="text-xs text-muted-foreground">Prototype Lab · DS v0.2</span>
            <div className="ml-auto flex items-center gap-2">
              <label className="text-xs text-muted-foreground" htmlFor="dev-scenario">
                Dev scenario
              </label>
              <Select
                value={scenario}
                onValueChange={(v) => onScenarioChange(v as ScenarioId)}
              >
                <SelectTrigger id="dev-scenario" className="w-[220px]" size="sm" aria-label="Dev scenario">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SCENARIO_OPTIONS.map((opt) => (
                    <SelectItem key={opt.id} value={opt.id}>
                      {opt.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <p className="text-xs font-medium text-muted-foreground">{WORKSPACE_NAME}</p>
              <h1 className="text-lg font-semibold tracking-tight text-foreground">
                {RUN_TITLE}
              </h1>
            </div>
            <div className="flex min-h-8 flex-wrap items-center gap-2">
              {badge ? (
                <Badge variant={badge.variant}>
                  <span aria-hidden className="size-1.5 rounded-full bg-current" />
                  {badge.label}
                </Badge>
              ) : (
                <span className="inline-flex h-5 min-w-[5.5rem]" aria-hidden />
              )}
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onStop}
                disabled={actionsDisabled || runStatus !== 'running'}
              >
                <Square aria-hidden />
                Stop
              </Button>
              <Button
                type="button"
                size="sm"
                variant="secondary"
                onClick={onRetry}
                disabled={actionsDisabled}
              >
                <RotateCcw aria-hidden />
                Retry
              </Button>
            </div>
          </div>
        </div>
      </div>
      {children}
    </div>
  )
}
