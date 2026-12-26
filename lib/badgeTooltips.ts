import type { Tag } from './scores'
import type { RepoLifecycle } from './repoLifecycle'

export const CLAWD_CV_PERKS_TOOLTIP =
  'Repos tied to holder staking or voting on the community site.'

export const COMMUNITY_CONTEXT_FILTER_TOOLTIP =
  'Repos where community context was left. Newest activity rises to the top.'

export const REPO_FILTER_TOOLTIPS = {
  all: 'Both tracked repos: the brain and Murmuration.',
  'needs-rescore':
    'Scored repos with new GitHub commits since the last score — the overnight pass refreshes grades when repos ship.',
  'recently-rescored':
    'Repos that got an overnight (or Admin) rescore in the selected window.',
  'new-arrivals': 'Repos created on GitHub in the selected window.',
  'holder-economics': 'The core brain repo — the Brain quality sample.',
  'shipping-leverage':
    'The product repo built on the brain read API — the Public leverage sample.',
  'clawd-cv-perks': CLAWD_CV_PERKS_TOOLTIP,
  'community-context': COMMUNITY_CONTEXT_FILTER_TOOLTIP,
} as const

export const REPO_SORT_TOOLTIPS = {
  recent: 'Sorted by last GitHub push — newest activity first.',
  commits: 'Sorted by commit count in the selected window.',
  'needs-rescore': 'Sorted by commits since the last score — most overdue for the overnight refresh first.',
  grade: 'Sorted by overall rubric grades — highest first.',
} as const

export const REPO_SCOPE_TOOLTIPS = {
  active: 'Only repos with at least one commit in the selected window.',
  all: 'Every repo in this filter, including quiet ones with zero commits.',
} as const

export const PERIOD_TOOLTIPS: Record<'24h' | '7d' | '30d' | '60d', string> = {
  '24h': 'Activity in the last 24 hours.',
  '7d': 'Activity in the last 7 days.',
  '30d': 'Activity in the last 30 days.',
  '60d': 'Activity in the last 60 days.',
}

export const TAG_TOOLTIPS: Record<Tag, string> = {
  brain: 'The core two-speed intelligence system — scored on Brain quality.',
  product: 'An app built on the brain read API — scored on Public leverage.',
}

export const LIFECYCLE_TOOLTIPS: Record<RepoLifecycle, string> = {
  shipping: 'At least one commit in the selected activity window.',
  stable: 'No commits this window — quiet can still be healthy.',
  done: 'Work finished on purpose — quiet is expected.',
}

export const AWAITING_SCORE_TOOLTIP =
  'Recently pushed on GitHub but not scored yet. Overnight autoscore fills this in.'

export const HOLDER_ECONOMICS_COLUMN_TOOLTIP =
  'This repo\'s Brain quality grade — two-speed architecture, evidence for every number, and paper-first safety. Rolls up into the Brain quality Ecosystem Grade at the top.'

export const SHIPPING_LEVERAGE_COLUMN_TOOLTIP =
  'This repo\'s Public leverage grade — how faithfully it uses the brain read API and keeps evidence checkable. Rolls up into the Public leverage Ecosystem Grade at the top.'

export const BUILDER_STANDARDS_COLUMN_TOOLTIP =
  'Evidence standards for this repo — honesty of claims, safety, transparency, architecture alignment, and tests. Feeds the Evidence standards Ecosystem Grade at the top.'

export function criticalPathTooltip(roleBadge: string): string {
  return `${roleBadge} — locked tag for this tracked Matrioshka repo.`
}

export function commitsColumnTooltip(windowLabel: string, count: number | null, capped = false): string {
  if (count === null) {
    return `Commit count not scanned yet for the ${windowLabel}. Data refreshes on the daily cron or admin scan.`
  }
  const displayCount = capped && count >= 100 ? '100+' : String(count)
  const activity =
    count === 0
      ? `No commits in the ${windowLabel}.`
      : `${displayCount} commit${count === 1 && !capped ? '' : 's'} in the ${windowLabel}.`
  const capNote =
    capped && count >= 100
      ? ' GitHub scan caps at 100 commits per repo per refresh — actual count may be higher.'
      : ''
  return `${activity}${capNote}`
}

export function formatPeriodCommitDisplay(count: number | null, commitsCapped?: boolean | null): string {
  if (count === null) return '—'
  if (commitsCapped && count >= 100) return '100+'
  return String(count)
}
