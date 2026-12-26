/**
 * Proposal v1 scoring. Same rules for every project.
 * Never reward raw commit counts, stars, repo count, famous names, or market cap.
 * If any required check or activity block is unknown, withhold the grade.
 * Holder Economics is a separate badge and is never mixed into software grades.
 */

import { pctToLetter } from '@/lib/gradeLetters'
import { CORE_PROJECTS, ROSTER_AS_OF, getCoreProject, productRepos } from '@/lib/roster'

export const RUBRIC_VERSION = 'v1-2026-12-26'

export type CheckScore = 25 | 12.5 | 0
export type CheckResult = CheckScore | 'unknown'

export interface ActivityBlock {
  index: number
  startUtc: string
  endUtc: string
  result: CheckResult
  note: string
}

export interface NamedCheck {
  id: string
  label: string
  result: CheckResult
  note: string
  source: string | null
}

export interface GradeCard {
  id: 'builder-activity' | 'product-utility' | 'builder-standards'
  label: string
  withheld: boolean
  pct: number | null
  letter: string | null
  coverageKnown: number
  coverageRequired: number
  verdict: string
  blocks?: ActivityBlock[]
  checks?: NamedCheck[]
}

export interface ProjectScorecard {
  projectKey: string
  rubricVersion: string
  cutoffUtc: string
  builderActivity: GradeCard
  productUtility: GradeCard
  builderStandards: GradeCard
  anyWithheld: boolean
}

function trailingBlocks(cutoff: Date): ActivityBlock[] {
  const blocks: ActivityBlock[] = []
  for (let i = 0; i < 4; i++) {
    const end = new Date(cutoff.getTime() - i * 7 * 86400000)
    const start = new Date(end.getTime() - 7 * 86400000)
    blocks.push({
      index: 4 - i,
      startUtc: start.toISOString(),
      endUtc: end.toISOString(),
      result: 'unknown',
      note: 'This seven-day block has not been fully verified. Unknown is not scored as inactivity.',
    })
  }
  return blocks.reverse()
}

function withheldCard(
  id: GradeCard['id'],
  label: string,
  coverageRequired: number,
  verdict: string,
  extra: Partial<GradeCard> = {},
): GradeCard {
  return {
    id,
    label,
    withheld: true,
    pct: null,
    letter: null,
    coverageKnown: 0,
    coverageRequired,
    verdict,
    ...extra,
  }
}

/**
 * Compute a letter only when every required input is known.
 * Partial coverage never substitutes for a complete grade.
 */
export function letterFromCompleteScore(values: CheckResult[]): { pct: number; letter: string } | null {
  if (values.length === 0) return null
  if (values.some(v => v === 'unknown')) return null
  const nums = values as CheckScore[]
  const raw = nums.reduce<number>((sum, n) => sum + n, 0)
  const pct = Math.round(raw)
  return { pct, letter: pctToLetter(pct) }
}

export function scoreProject(projectKey: string, cutoffIso = `${ROSTER_AS_OF}T00:00:00.000Z`): ProjectScorecard {
  const project = getCoreProject(projectKey)
  const cutoff = new Date(cutoffIso)
  const repoCount = project ? productRepos(project).length : 0

  const builderActivity = withheldCard(
    'builder-activity',
    'Builder Activity',
    4,
    'Grade withheld. Four complete trailing seven-day blocks are not fully verified.',
    { blocks: trailingBlocks(cutoff) },
  )

  const productUtility = withheldCard(
    'product-utility',
    'Product Utility',
    4,
    'Grade withheld. User access, core-task completion, external use, and repeat or paid demand are not fully corroborated.',
    {
      checks: [
        {
          id: 'access',
          label: 'User can access it',
          result: 'unknown',
          note: 'Roster sources name public products, but access was not independently re-checked for a current grade.',
          source: project?.repos[0]?.source ?? null,
        },
        {
          id: 'core-task',
          label: 'Core task can be completed',
          result: 'unknown',
          note: 'A dated commit is evidence of code only. It does not prove a user can finish the core task.',
          source: project?.developer.proof.url ?? null,
        },
        {
          id: 'external-use',
          label: 'Observed external use',
          result: 'unknown',
          note: 'Subsidized trials, internal tests, and bot loops would not count. External use is not fully observed here.',
          source: null,
        },
        {
          id: 'repeat-or-paid',
          label: 'Repeat use or paid demand',
          result: 'unknown',
          note: 'Token-role documents are not treated as paid-demand evidence for this software grade.',
          source: project?.utility_source ?? null,
        },
      ],
    },
  )

  const builderStandards = withheldCard(
    'builder-standards',
    'Builder Standards',
    4,
    'Grade withheld. Tests, review history, reproducible releases, and failure handling are not fully reviewed as one system.',
    {
      checks: [
        {
          id: 'tests',
          label: 'Effective automated tests',
          result: 'unknown',
          note: 'Test effectiveness has not been reviewed for a current grade.',
          source: null,
        },
        {
          id: 'review',
          label: 'Visible review and change history',
          result: 'unknown',
          note: 'Public commits exist. Review quality across eligible repos is not fully checked.',
          source: project?.developer.proof.url ?? null,
        },
        {
          id: 'releases',
          label: 'Reproducible releases with upgrade instructions',
          result: 'unknown',
          note:
            projectKey === 'swarm'
              ? 'A Bee 2.8.5 notice exists as historical evidence. The full release-and-upgrade check is still incomplete.'
              : 'Release and upgrade instructions have not been fully reviewed.',
          source:
            projectKey === 'swarm' ? 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/' : null,
        },
        {
          id: 'failures',
          label: 'Documented handling of operational or safety failures',
          result: 'unknown',
          note: 'Failure-handling documentation has not been fully reviewed.',
          source: null,
        },
      ],
    },
  )

  void repoCount

  return {
    projectKey,
    rubricVersion: RUBRIC_VERSION,
    cutoffUtc: cutoff.toISOString(),
    builderActivity,
    productUtility,
    builderStandards,
    anyWithheld: true,
  }
}

export function scoreAllCoreProjects(cutoffIso?: string): ProjectScorecard[] {
  return CORE_PROJECTS.map(p => scoreProject(p.key, cutoffIso))
}

export function coverageSummary(card: GradeCard): string {
  return `${card.coverageKnown} of ${card.coverageRequired} required checks known`
}

export const LETTER_THRESHOLDS: { min: number; letter: string }[] = [
  { min: 97, letter: 'A+' },
  { min: 93, letter: 'A' },
  { min: 90, letter: 'A-' },
  { min: 87, letter: 'B+' },
  { min: 83, letter: 'B' },
  { min: 80, letter: 'B-' },
  { min: 77, letter: 'C+' },
  { min: 73, letter: 'C' },
  { min: 70, letter: 'C-' },
  { min: 67, letter: 'D+' },
  { min: 63, letter: 'D' },
  { min: 60, letter: 'D-' },
  { min: 50, letter: 'F+' },
  { min: 40, letter: 'F' },
  { min: 0, letter: 'F-' },
]
