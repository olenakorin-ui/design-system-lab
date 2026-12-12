'use client'

import * as React from 'react'
import { createPortal } from 'react-dom'
import {
  Copy,
  Lightbulb,
  Maximize2,
  Menu,
  Mic,
  Minimize2,
  Plus,
  SendHorizontal,
  SquarePen,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react'
import { toast } from 'sonner'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

import {
  AI_ANALYZE_PROMPT,
  AI_ARTIFACTS_EMPTY,
  AI_BRIEF,
  AI_COMPOSER_PLACEHOLDER,
  AI_DISCLAIMER,
  AI_NARRATIVE,
  AI_NEW_CHAT,
  AI_PANEL_TITLE,
  AI_PROMPT_TIPS,
  AI_PROPOSAL,
  AI_REASSIGN_LABEL,
  AI_RECENT_CHATS,
  AI_RECENT_TITLE,
  AI_TOAST,
  AI_WORKING_MS,
  AI_WORKING_STEPS,
} from '../data/ai-analyze'
import {
  PEOPLE_DIRECTORY,
  type ActionPerson,
  type ActionPriority,
  type ActionRow,
} from '../data/actions'
import { AiAssistantIcon } from './AiAssistantIcon'

export type AiAnalyzeScreen =
  | 'working'
  | 'results'
  | 'recent'
  | 'new-chat'
  /** After Stop: user message kept, no Working card / Results. */
  | 'stopped'

const PANEL_WIDTH = { normal: 380, wide: 520 } as const
const SESSION_POS_KEY = 'ai-analyze-panel-pos'
const MD_QUERY = '(min-width: 768px)'
/** 16px inset top + bottom → height = 100dvh − 32px */
const VIEW_INSET = 16

type Pos = { x: number; y: number }

function loadPos(): Pos | null {
  try {
    const raw = sessionStorage.getItem(SESSION_POS_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Pos
    if (typeof parsed.x === 'number' && typeof parsed.y === 'number') return parsed
  } catch {
    /* ignore */
  }
  return null
}

function savePos(pos: Pos) {
  try {
    sessionStorage.setItem(SESSION_POS_KEY, JSON.stringify(pos))
  } catch {
    /* ignore */
  }
}

function panelHeightPx() {
  return Math.max(0, window.innerHeight - VIEW_INSET * 2)
}

function defaultPos(width: number): Pos {
  return {
    x: Math.max(VIEW_INSET, window.innerWidth - width - VIEW_INSET),
    y: VIEW_INSET,
  }
}

function clampPos(pos: Pos, width: number): Pos {
  const h = panelHeightPx()
  const maxX = Math.max(VIEW_INSET, window.innerWidth - width - VIEW_INSET)
  const maxY = Math.max(VIEW_INSET, window.innerHeight - h - VIEW_INSET)
  return {
    x: Math.min(maxX, Math.max(VIEW_INSET, pos.x)),
    y: Math.min(maxY, Math.max(VIEW_INSET, pos.y)),
  }
}

function useIsMdUp() {
  const [mdUp, setMdUp] = React.useState(() =>
    typeof window !== 'undefined' ? window.matchMedia(MD_QUERY).matches : true,
  )
  React.useEffect(() => {
    const mq = window.matchMedia(MD_QUERY)
    const sync = () => setMdUp(mq.matches)
    sync()
    mq.addEventListener('change', sync)
    return () => mq.removeEventListener('change', sync)
  }, [])
  return mdUp
}

export type AiAnalyzePanelProps = {
  open: boolean
  action: ActionRow
  /** Controlled screen for Storybook; omit for live flow. */
  screen?: AiAnalyzeScreen
  onClose: () => void
  onChange: (next: ActionRow) => void
  className?: string
  /** Skip sessionStorage position (Storybook / tests). */
  persistPosition?: boolean
  /**
   * Position inside a relative parent instead of the viewport
   * (Storybook previews).
   */
  embedded?: boolean
}

export function AiAnalyzePanel({
  open,
  action,
  screen: screenProp,
  onClose,
  onChange,
  className,
  persistPosition = true,
  embedded = false,
}: AiAnalyzePanelProps) {
  const mdUp = useIsMdUp()
  const controlled = screenProp !== undefined
  const [wide, setWide] = React.useState(false)
  const [screen, setScreen] = React.useState<AiAnalyzeScreen>('working')
  const [historyTab, setHistoryTab] = React.useState<'chats' | 'artifacts'>(
    'chats',
  )
  const [userPrompt, setUserPrompt] = React.useState(AI_ANALYZE_PROMPT)
  const [showProposal, setShowProposal] = React.useState(true)
  const [draft, setDraft] = React.useState('')
  const [pos, setPos] = React.useState<Pos | null>(null)

  const panelRef = React.useRef<HTMLDivElement>(null)
  const headerRef = React.useRef<HTMLDivElement>(null)
  const dragRef = React.useRef<{
    pointerId: number
    startX: number
    startY: number
    origX: number
    origY: number
  } | null>(null)
  const timerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)
  /** Bumps to cancel an in-flight Working→Results timer. */
  const runIdRef = React.useRef(0)

  const activeScreen = controlled ? screenProp! : screen
  const width = wide ? PANEL_WIDTH.wide : PANEL_WIDTH.normal

  const clearTimer = React.useCallback(() => {
    if (timerRef.current != null) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const beginWorking = React.useCallback(
    (prompt: string) => {
      if (controlled) {
        setUserPrompt(prompt)
        return
      }
      runIdRef.current += 1
      const runId = runIdRef.current
      clearTimer()
      setUserPrompt(prompt)
      setShowProposal(true)
      setScreen('working')
      timerRef.current = setTimeout(() => {
        if (runIdRef.current !== runId) return
        setScreen('results')
        timerRef.current = null
      }, AI_WORKING_MS)
    },
    [clearTimer, controlled],
  )

  // Start Working→Results only when the panel opens or the action changes —
  // not on every parent re-render. Cleanup invalidates the run so Strict Mode
  // does not leave a stale timer, then the remount starts a fresh one.
  React.useEffect(() => {
    if (!open || controlled) {
      clearTimer()
      return
    }
    beginWorking(AI_ANALYZE_PROMPT)
    return () => {
      runIdRef.current += 1
      clearTimer()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- open + action.id only
  }, [open, action.id, controlled])

  React.useLayoutEffect(() => {
    if (!open || !mdUp || embedded) return
    setPos((prev) => {
      const stored = persistPosition ? loadPos() : null
      return clampPos(prev ?? stored ?? defaultPos(width), width)
    })
  }, [open, mdUp, width, persistPosition, embedded])

  React.useEffect(() => {
    if (!open || !mdUp || embedded) return
    const onResize = () => {
      setPos((p) => (p ? clampPos(p, width) : clampPos(defaultPos(width), width)))
    }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [open, mdUp, width, embedded])

  // Window-level drag so capture / overlays don't swallow move events.
  React.useEffect(() => {
    const onMove = (e: PointerEvent) => {
      const drag = dragRef.current
      if (!drag || drag.pointerId !== e.pointerId) return
      e.preventDefault()
      setPos(
        clampPos(
          {
            x: drag.origX + (e.clientX - drag.startX),
            y: drag.origY + (e.clientY - drag.startY),
          },
          width,
        ),
      )
    }
    const onUp = (e: PointerEvent) => {
      const drag = dragRef.current
      if (!drag || drag.pointerId !== e.pointerId) return
      dragRef.current = null
      try {
        headerRef.current?.releasePointerCapture(e.pointerId)
      } catch {
        /* ignore */
      }
      setPos((p) => {
        if (p && persistPosition) savePos(p)
        return p
      })
    }
    window.addEventListener('pointermove', onMove)
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerup', onUp)
      window.removeEventListener('pointercancel', onUp)
    }
  }, [width, persistPosition])

  if (!open) return null

  const contextLabel = `${action.id} · ${action.title}`
  const chatLike =
    activeScreen === 'working' ||
    activeScreen === 'results' ||
    activeScreen === 'stopped'

  const handleStop = () => {
    runIdRef.current += 1
    clearTimer()
    if (!controlled) setScreen('stopped')
  }

  const go = (next: AiAnalyzeScreen) => {
    if (controlled) return
    if (next === 'working' || next === 'results' || next === 'stopped') {
      /* keep */
    } else {
      runIdRef.current += 1
      clearTimer()
    }
    setScreen(next)
  }

  const patch = (partial: Partial<ActionRow>) => {
    onChange({ ...action, ...partial, modifiedAt: new Date().toISOString() })
  }

  const confirmPriority = () => {
    const previous = action.priority
    patch({ priority: 'high' as ActionPriority })
    setShowProposal(false)
    toast.success(AI_TOAST.priority, {
      action: {
        label: 'Undo',
        onClick: () => patch({ priority: previous }),
      },
    })
  }

  const reassign = (person: ActionPerson) => {
    const previous = action.assignee
    patch({ assignee: person })
    toast.success(AI_TOAST.reassign(person.name), {
      action: {
        label: 'Undo',
        onClick: () => patch({ assignee: previous }),
      },
    })
  }

  const onHeaderPointerDown = (e: React.PointerEvent) => {
    if (!mdUp || embedded) return
    if (e.button !== 0) return
    if ((e.target as HTMLElement).closest('button, a, [role="menuitem"]')) {
      return
    }
    const current =
      pos ?? clampPos(loadPos() ?? defaultPos(width), width)
    if (!pos) setPos(current)
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      origX: current.x,
      origY: current.y,
    }
    headerRef.current?.setPointerCapture(e.pointerId)
    e.preventDefault()
  }

  const desktopStyle: React.CSSProperties | undefined =
    mdUp && !embedded
      ? {
          width,
          height: 'calc(100dvh - 32px)',
          left: pos?.x ?? undefined,
          top: pos?.y ?? VIEW_INSET,
          right: pos ? 'auto' : VIEW_INSET,
        }
      : embedded
        ? { width, height: 'calc(100% - 2rem)' }
        : {
            width: '100%',
            height: 'calc(100dvh - 32px)',
            top: VIEW_INSET,
            left: 0,
            right: 0,
          }

  const panel = (
    <div
      ref={panelRef}
      role="dialog"
      aria-label={AI_PANEL_TITLE}
      data-ai-analyze-panel=""
      className={cn(
        'pointer-events-auto flex flex-col overflow-hidden border border-border bg-card text-card-foreground shadow-lg',
        embedded
          ? 'absolute top-4 right-4 z-50 rounded-xl'
          : mdUp
            ? 'fixed z-[60] rounded-xl'
            : 'fixed z-[60] w-full max-w-none rounded-none border-x-0',
        className,
      )}
      style={desktopStyle}
    >
      <div
        ref={headerRef}
        className={cn(
          'flex shrink-0 items-center gap-1 border-b border-border px-2 py-2 touch-none',
          mdUp && !embedded && 'cursor-grab active:cursor-grabbing',
        )}
        onPointerDown={onHeaderPointerDown}
      >
        {activeScreen === 'recent' ? (
          <span className="flex-1 px-2 text-sm font-semibold">
            {AI_RECENT_TITLE}
          </span>
        ) : null}
        {activeScreen === 'new-chat' ? (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1 px-2 text-muted-foreground"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={() => go('recent')}
          >
            ← {AI_RECENT_TITLE}
          </Button>
        ) : null}
        {chatLike ? (
          <>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={AI_RECENT_TITLE}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => go('recent')}
            >
              <Menu className="size-4" />
            </Button>
            <AiAssistantIcon />
            <span className="flex-1 truncate text-sm font-semibold">
              {AI_PANEL_TITLE}
            </span>
          </>
        ) : null}

        <div className="ml-auto flex items-center gap-0.5">
          {activeScreen !== 'new-chat' ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="New chat"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => go('new-chat')}
            >
              <SquarePen className="size-4" />
            </Button>
          ) : null}
          {mdUp ? (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={wide ? 'Narrow panel' : 'Widen panel'}
              onPointerDown={(e) => e.stopPropagation()}
              onClick={() => setWide((w) => !w)}
            >
              {wide ? (
                <Minimize2 className="size-4" />
              ) : (
                <Maximize2 className="size-4" />
              )}
            </Button>
          ) : null}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Close"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onClose}
          >
            <X className="size-4" />
          </Button>
        </div>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
        {activeScreen === 'recent' ? (
          <RecentChatsView
            tab={historyTab}
            onTabChange={setHistoryTab}
            onOpenChat={() => {
              setShowProposal(true)
              go('results')
            }}
          />
        ) : null}

        {activeScreen === 'new-chat' ? (
          <NewChatView onPrompt={(p) => beginWorking(p)} />
        ) : null}

        {chatLike ? (
          <div className="flex flex-col gap-3">
            <Badge className="w-fit font-normal">{contextLabel}</Badge>
            <div className="w-fit max-w-full rounded-lg bg-primary px-3 py-2 text-sm text-primary-foreground">
              {userPrompt}
            </div>

            {activeScreen === 'working' ? (
              <>
                <div className="rounded-lg border border-border p-3">
                  <p className="text-sm font-semibold">Working</p>
                  <ol className="mt-2 space-y-1 text-sm text-muted-foreground">
                    {AI_WORKING_STEPS.map((step) => (
                      <li key={step}>{step}</li>
                    ))}
                  </ol>
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="w-fit"
                  onClick={handleStop}
                >
                  Stop
                </Button>
              </>
            ) : null}

            {activeScreen === 'results' ? (
              <ResultsBody
                showProposal={showProposal}
                onConfirm={confirmPriority}
                onCancelProposal={() => setShowProposal(false)}
                onReassign={reassign}
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <div className="shrink-0 space-y-2 border-t border-border px-4 py-3">
        <Input
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder={AI_COMPOSER_PLACEHOLDER}
          aria-label={AI_COMPOSER_PLACEHOLDER}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && draft.trim()) {
              e.preventDefault()
              const prompt = draft.trim()
              setDraft('')
              beginWorking(prompt)
            }
          }}
        />
        <div className="flex items-center gap-1">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-label="Attach"
          >
            <Plus className="size-4" />
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="gap-1.5 px-2 text-muted-foreground"
          >
            <Lightbulb className="size-4" />
            {AI_PROMPT_TIPS}
          </Button>
          <div className="ml-auto flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label="Voice"
            >
              <Mic className="size-4" />
            </Button>
            <Button
              type="button"
              size="icon"
              aria-label="Send"
              disabled={!draft.trim()}
              onClick={() => {
                const prompt = draft.trim()
                if (!prompt) return
                setDraft('')
                beginWorking(prompt)
              }}
            >
              <SendHorizontal className="size-4" />
            </Button>
          </div>
        </div>
        <p className="text-center text-[11px] text-muted-foreground">
          {AI_DISCLAIMER}
        </p>
      </div>
    </div>
  )

  if (embedded) return panel
  if (typeof document === 'undefined') return null
  return createPortal(panel, document.body)
}

function RecentChatsView({
  tab,
  onTabChange,
  onOpenChat,
}: {
  tab: 'chats' | 'artifacts'
  onTabChange: (t: 'chats' | 'artifacts') => void
  onOpenChat: () => void
}) {
  const today = AI_RECENT_CHATS.filter((c) => c.group === 'Today')
  const week = AI_RECENT_CHATS.filter((c) => c.group === 'This week')

  return (
    <Tabs
      value={tab}
      onValueChange={(v) => onTabChange(v as 'chats' | 'artifacts')}
      className="gap-4"
    >
      <TabsList>
        <TabsTrigger value="chats">Chats</TabsTrigger>
        <TabsTrigger value="artifacts">Artifacts</TabsTrigger>
      </TabsList>
      <TabsContent value="chats" className="mt-0 space-y-4">
        <ChatGroup label="Today" items={today} onOpen={onOpenChat} />
        <ChatGroup label="This week" items={week} onOpen={onOpenChat} />
      </TabsContent>
      <TabsContent value="artifacts" className="mt-0">
        <p className="py-10 text-center text-sm text-muted-foreground">
          {AI_ARTIFACTS_EMPTY}
        </p>
      </TabsContent>
    </Tabs>
  )
}

function ChatGroup({
  label,
  items,
  onOpen,
}: {
  label: string
  items: typeof AI_RECENT_CHATS
  onOpen: () => void
}) {
  return (
    <div className="space-y-2">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <ul className="space-y-2">
        {items.map((chat) => (
          <li key={chat.id}>
            <button
              type="button"
              onClick={onOpen}
              className="flex w-full items-start gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-left hover:bg-accent/50"
            >
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium">{chat.title}</p>
                <p className="text-xs text-muted-foreground">{chat.when}</p>
              </div>
              <span className="text-muted-foreground" aria-hidden>
                ⋯
              </span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

function NewChatView({ onPrompt }: { onPrompt: (prompt: string) => void }) {
  return (
    <div className="flex flex-col items-stretch gap-6 pt-4">
      <div className="flex flex-col items-center gap-3 text-center">
        <AiAssistantIcon className="size-10" />
        <h2 className="text-base font-semibold">{AI_NEW_CHAT.heading}</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {AI_NEW_CHAT.badges.map((b) => (
            <Badge key={b} variant="secondary" className="font-normal">
              {b}
            </Badge>
          ))}
        </div>
      </div>
      <ul className="space-y-2">
        {AI_NEW_CHAT.prompts.map((p) => (
          <li key={p}>
            <button
              type="button"
              onClick={() => onPrompt(p)}
              className="w-full rounded-lg border border-border bg-secondary/60 px-3 py-2.5 text-left text-sm hover:bg-secondary"
            >
              {p}
            </button>
          </li>
        ))}
      </ul>
      <button
        type="button"
        className="flex w-full items-center justify-between rounded-full border border-border px-4 py-2 text-sm text-muted-foreground"
      >
        {AI_NEW_CHAT.connect}
        <span aria-hidden>→</span>
      </button>
    </div>
  )
}

function ResultsBody({
  showProposal,
  onConfirm,
  onCancelProposal,
  onReassign,
}: {
  showProposal: boolean
  onConfirm: () => void
  onCancelProposal: () => void
  onReassign: (person: ActionPerson) => void
}) {
  return (
    <div className="flex flex-col gap-3">
      <div className="rounded-lg border border-border p-3">
        <p className="text-sm font-semibold">{AI_BRIEF.title}</p>
        <ul className="mt-2 space-y-1 text-sm text-foreground">
          {AI_BRIEF.lines.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
      <p className="text-sm text-foreground">{AI_NARRATIVE}</p>
      <div className="flex gap-1">
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Helpful"
        >
          <ThumbsUp className="size-3" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Not helpful"
        >
          <ThumbsDown className="size-3" />
        </Button>
        <Button
          type="button"
          variant="ghost"
          size="icon-sm"
          aria-label="Copy"
          onClick={() => {
            void navigator.clipboard?.writeText(AI_NARRATIVE)
          }}
        >
          <Copy className="size-3" />
        </Button>
      </div>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button type="button" variant="outline" size="sm" className="w-fit">
            {AI_REASSIGN_LABEL}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="start" className="w-48">
          {PEOPLE_DIRECTORY.map((person) => (
            <DropdownMenuItem
              key={person.id}
              onSelect={() => onReassign(person)}
            >
              {person.name}
            </DropdownMenuItem>
          ))}
        </DropdownMenuContent>
      </DropdownMenu>
      {showProposal ? (
        <div className="rounded-lg border border-border p-3">
          <p className="text-sm font-semibold">{AI_PROPOSAL.title}</p>
          <p className="mt-2 text-sm">{AI_PROPOSAL.change}</p>
          <div className="mt-3 flex gap-2">
            <Button type="button" size="sm" onClick={onConfirm}>
              {AI_PROPOSAL.confirm}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onCancelProposal}
            >
              {AI_PROPOSAL.cancel}
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}
