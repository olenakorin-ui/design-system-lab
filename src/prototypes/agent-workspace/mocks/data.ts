export type RunStatus = 'running' | 'needs_review' | 'completed' | 'failed'

export type StepStatus = 'pending' | 'running' | 'done' | 'failed' | 'skipped'

export type ConfidenceLevel = 'high' | 'medium' | 'low'

export type Source = {
  id: string
  number: number
  title: string
  snippet: string
  excerpt: string
  passage: string
}

export type AgentStep = {
  id: string
  label: string
  status: StepStatus
  durationMs?: number
  toolLog: string[]
}

export type ScenarioId =
  | 'happy'
  | 'low-confidence'
  | 'failure'
  | 'empty'
  | 'loading'

export const SCENARIO_OPTIONS: { id: ScenarioId; label: string }[] = [
  { id: 'happy', label: 'Happy path' },
  { id: 'low-confidence', label: 'Low confidence' },
  { id: 'failure', label: 'Failure and fallback' },
  { id: 'empty', label: 'Empty state' },
  { id: 'loading', label: 'Loading' },
]

export const WORKSPACE_NAME = 'Vendor Contract Ops'
export const RUN_TITLE = 'Acme Logistics MSA — clause risk review'

export const USER_PROMPT =
  'Review the Acme Logistics MSA for indemnity, liability caps, and termination risk against our vendor policy.'

export const SOURCES: Source[] = [
  {
    id: 'src-1',
    number: 1,
    title: 'Acme Logistics MSA v3.2',
    snippet: 'Indemnity is mutual; liability capped at 12 months of fees…',
    excerpt:
      'Section 9 — Limitation of Liability\n\nExcept for willful misconduct, each party’s aggregate liability under this Agreement shall not exceed the fees paid or payable in the twelve (12) months preceding the claim. Indirect, incidental, and consequential damages are excluded to the fullest extent permitted by law.',
    passage:
      'each party’s aggregate liability under this Agreement shall not exceed the fees paid or payable in the twelve (12) months preceding the claim',
  },
  {
    id: 'src-2',
    number: 2,
    title: 'Vendor Policy — Liability Caps',
    snippet: 'Preferred cap is 12 months fees; exceptions require Legal…',
    excerpt:
      'Policy VP-14 — Liability Caps\n\nPreferred standard: twelve (12) months of fees. Caps below six (6) months require Legal escalation. Caps above twenty-four (24) months are discouraged unless enterprise strategic vendors with compensating controls.',
    passage: 'Preferred standard: twelve (12) months of fees',
  },
  {
    id: 'src-3',
    number: 3,
    title: 'Prior review — Acme Logistics 2024',
    snippet: 'Prior cycle accepted mutual indemnity with carve-outs…',
    excerpt:
      'Review memo — Acme Logistics (2024-11-02)\n\nAccepted mutual indemnity with IP infringement carve-outs. Flagged auto-renewal notice window (30 days) as operational risk for Procurement.',
    passage: 'Accepted mutual indemnity with IP infringement carve-outs',
  },
]

export const CONFLICTING_SOURCE: Source = {
  id: 'src-4',
  number: 2,
  title: 'Vendor Policy — Liability Caps (regional addendum)',
  snippet: 'EMEA addendum prefers 6-month caps for logistics vendors…',
  excerpt:
      'Addendum VP-14-E — EMEA logistics\n\nFor logistics and freight vendors in EMEA, preferred liability cap is six (6) months of fees unless the vendor is Tier-1 strategic.',
  passage: 'preferred liability cap is six (6) months of fees',
}

export const HAPPY_ANSWER =
  'The Acme Logistics MSA aligns with our preferred liability posture. The mutual indemnity and twelve-month fee cap match Vendor Policy VP-14 [1] [2]. Prior review notes support accepting the current indemnity carve-outs [3]. Recommend approving with a Procurement follow-up on the 30-day auto-renewal notice window.'

export const LOW_CONFIDENCE_ANSWER =
  'Sources disagree on the preferred liability cap for logistics vendors. The MSA and primary policy support a twelve-month fee cap [1] [2], but the EMEA addendum prefers six months [2]. I recommend Legal review before approval.'

export const FAILURE_ANSWER =
  'Partial answer, 1 source unavailable. Based on the MSA alone [1], indemnity is mutual and liability is capped at twelve months of fees. Policy comparison could not be completed because “Search policy docs” timed out.'

export const SAMPLE_PROMPT =
  'Compare termination notice periods in this MSA to our standard 60-day requirement.'

export const BASE_STEPS: Omit<AgentStep, 'status' | 'durationMs'>[] = [
  {
    id: 'read',
    label: 'Read contract',
    toolLog: [
      'tool:open_document id=acme-msa-v3.2',
      'tool:extract_sections sections=[indemnity,liability,termination]',
      'ok extracted 3 sections (4.2s)',
    ],
  },
  {
    id: 'search',
    label: 'Search policy docs',
    toolLog: [
      'tool:search corpus=vendor-policy query="liability cap logistics"',
      'tool:rank hits=12 top=3',
      'ok retrieved VP-14, VP-14-E, prior memo',
    ],
  },
  {
    id: 'compare',
    label: 'Compare clauses',
    toolLog: [
      'tool:diff clause=liability_cap msa=12mo policy=12mo',
      'tool:diff clause=indemnity msa=mutual policy=mutual',
      'ok 2 alignments, 0 blockers',
    ],
  },
  {
    id: 'draft',
    label: 'Draft summary',
    toolLog: [
      'tool:compose_answer citations=3 confidence=high',
      'ok draft ready (1.1s)',
    ],
  },
  {
    id: 'approval',
    label: 'Wait for approval',
    toolLog: ['awaiting human action: Approve | Edit'],
  },
]

export function parseScenario(value: string | null): ScenarioId {
  const match = SCENARIO_OPTIONS.find((o) => o.id === value)
  return match?.id ?? 'happy'
}
