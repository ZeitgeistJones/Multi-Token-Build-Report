import { isAutoInferredNote } from './repoFilters'

export const ABOUT_SCORE_TYPES_SECTIONS = [
  {
    title: 'Launch baseline',
    body: `Fixed grades from a Dec 26, 2026 editorial pass. Each rubric row cites a public source — README, docs, or GitHub fact. These are snapshots, not re-run automatically.`,
  },
  {
    title: 'Live AI score',
    body: `The model infers grades from repo metadata, GitHub files, and Matrioshka scoring context. Rubric rows are AI-generated inference notes. Overnight autoscore can refresh them. No wallet payment is required.`,
  },
  {
    title: 'Overnight refresh',
    body: `Same live AI pass, triggered by cron when tracked repos ship. Result is cached for everyone. First live score on a baseline card can shift the letter — different method, not always a repo change overnight.`,
  },
] as const

export const ABOUT_SCORE_TYPES_CALLOUT =
  'Baseline = fixed, source-cited snapshot. Live AI = overnight inference with public scoring context. Both can use a model; they are not the same pass.'

export const RESCORE_SUMMARY_NOTE =
  'Live AI uses today\'s repo data — different from the launch baseline.'

export const CONFIDENCE_LABEL = {
  high: 'High confidence',
  mid: 'Medium confidence',
  low: 'Low confidence',
} as const

export const BASELINE_CONFIDENCE_TOOLTIP =
  'Launch baseline — Dec 26 editorial snapshot with cited README and GitHub sources. Not re-run automatically.'

export const LIVE_AI_CONFIDENCE_TOOLTIP =
  'Live AI — inferred from repo metadata, GitHub activity, and public scoring context. Overnight autoscore can refresh it.'

export const APPROX_USD_NOTE =
  'This site does not take wallet payments in v1.'

export const APPROX_USD_NOTE_SHORT = 'No wallet payment in v1.'

export const RESCORE_BUTTON_TOOLTIP =
  'Overnight autoscore refreshes grades when tracked repos ship. No wallet required.'

export const RESCORE_PROMO_TOOLTIP =
  'Paid rescore and launch promo are off in v1.'

export const RESCORE_TOKEN_GATE_TOOLTIP =
  'No token gate in v1. The site is readable without a wallet.'

export const ECOSYSTEM_ADD_CONTEXT_LABEL =
  'Community context is off in v1'

export const ECOSYSTEM_ADD_CONTEXT_TOOLTIP =
  'v1 does not take wallet-gated community context. Scores use public GitHub evidence and the scoring handbook.'

export const RESCORE_PROMO_SITE_BANNER = {
  title: 'Rescore promo',
  summary: 'Paid rescore and wallet promo are off in v1.',
  bullets: [
    'The site is readable without a wallet.',
    'Overnight autoscore refreshes grades when repos ship.',
  ],
  disclaimer: 'Not financial advice.',
  minimizeLabel: 'Minimize',
  expandLabel: 'Show details',
  minimizedHint: 'v1 — no wallet required',
} as const

export const SCORE_TYPE_BASELINE_LABEL = 'Baseline'
export const SCORE_TYPE_LIVE_AI_LABEL = 'Live AI'

export const SCORE_TYPE_BASELINE_TOOLTIP =
  'Launch baseline — fixed Dec 26 grade with cited README and GitHub sources. Editorial snapshot, not re-run automatically.'

export const SCORE_TYPE_LIVE_AI_TOOLTIP =
  'Live AI — inferred from repo metadata, GitHub activity, and public scoring context. Overnight autoscore can refresh it.'

export const SCORE_TYPE_STYLES = {
  baseline: {
    color: 'var(--text-secondary)',
    bg: 'var(--surface-2)',
    border: 'var(--border)',
  },
  liveAi: {
    color: 'var(--text-secondary)',
    bg: 'var(--surface-2)',
    border: 'var(--border)',
  },
} as const

export function isLaunchBaseline(adminNote: string | null | undefined): boolean {
  return !isAutoInferredNote(adminNote)
}

export function getConfidenceTooltip(isBaseline: boolean): string {
  return isBaseline ? BASELINE_CONFIDENCE_TOOLTIP : LIVE_AI_CONFIDENCE_TOOLTIP
}

function parseScoredAt(scoredAt: string): Date | null {
  const scored = new Date(scoredAt)
  return Number.isNaN(scored.getTime()) ? null : scored
}

export function formatBaselineDate(scoredAt: string): string {
  const scored = parseScoredAt(scoredAt)
  if (!scored) return 'Dec 26 snapshot'
  const dateLabel = scored.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
  return `${dateLabel} snapshot`
}

/** Launch baseline dates use ISO (2026-12-26); live AI uses locale strings. */
export function looksLikeBaselineDate(scoredAt: string | null | undefined): boolean {
  if (!scoredAt) return false
  return /^\d{4}-\d{2}-\d{2}$/.test(scoredAt.trim())
}

export function formatScoredDateLabel(scoredAt: string | null | undefined): string {
  if (!scoredAt) return 'Not scored yet'
  const d = new Date(scoredAt)
  if (!Number.isNaN(d.getTime())) {
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }
  return scoredAt
}

/** Prior score date in rescore before/after — first live score has no prior timestamp. */
export function formatRescoreOldDateLabel(scoredAt: string | null | undefined): string {
  if (!scoredAt) return 'First score'
  return formatScoredDateLabel(scoredAt)
}

export const RESCORE_NOT_SCORED_LABEL = 'Not scored'
