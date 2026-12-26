/**
 * Proposal v1 scoring. Same rules for every project.
 * Never reward raw commit counts, stars, repo count, famous names, or market cap.
 * Public pages show initial baseline letter grades grounded in roster evidence.
 * Holder Economics is a separate badge and is never mixed into software grades.
 */

import { baselineGradeFor, type PillarGrade } from '@/lib/baselineGrades'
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
  verdictPressroom: string
  working: string
  workingPressroom: string
  holdingBack: string
  holdingBackPressroom: string
  proofs: { label: string; url: string }[]
  blocks?: ActivityBlock[]
  checks?: NamedCheck[]
}

export interface ProjectScorecard {
  projectKey: string
  rubricVersion: string
  cutoffUtc: string
  overallPct: number | null
  overallLetter: string | null
  overallRationale: string
  overallRationalePressroom: string
  builderActivity: GradeCard
  productUtility: GradeCard
  builderStandards: GradeCard
  anyWithheld: boolean
}

function cardFromPillar(pillar: PillarGrade): GradeCard {
  return {
    id: pillar.id,
    label: pillar.label,
    withheld: false,
    pct: pillar.pct,
    letter: pillar.letter,
    coverageKnown: 4,
    coverageRequired: 4,
    verdict: pillar.rationale,
    verdictPressroom: pillar.rationalePressroom,
    working: pillar.working,
    workingPressroom: pillar.workingPressroom,
    holdingBack: pillar.holdingBack,
    holdingBackPressroom: pillar.holdingBackPressroom,
    proofs: pillar.proofs,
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
  const baseline = baselineGradeFor(projectKey)
  const repoCount = project ? productRepos(project).length : 0
  void repoCount

  if (!baseline) {
    const empty = (id: GradeCard['id'], label: string): GradeCard => ({
      id,
      label,
      withheld: true,
      pct: null,
      letter: null,
      coverageKnown: 0,
      coverageRequired: 4,
      verdict: 'No initial grade is on file for this report.',
      verdictPressroom: 'No initial grade is on file for this report.',
      working: '',
      workingPressroom: '',
      holdingBack: '',
      holdingBackPressroom: '',
      proofs: [],
    })
    return {
      projectKey,
      rubricVersion: RUBRIC_VERSION,
      cutoffUtc: new Date(cutoffIso).toISOString(),
      overallPct: null,
      overallLetter: null,
      overallRationale: 'No initial grade is on file for this report.',
      overallRationalePressroom: 'No initial grade is on file for this report.',
      builderActivity: empty('builder-activity', 'Builder Activity'),
      productUtility: empty('product-utility', 'Product Utility'),
      builderStandards: empty('builder-standards', 'Builder Standards'),
      anyWithheld: true,
    }
  }

  return {
    projectKey,
    rubricVersion: RUBRIC_VERSION,
    cutoffUtc: new Date(cutoffIso).toISOString(),
    overallPct: baseline.overallPct,
    overallLetter: baseline.overallLetter,
    overallRationale: baseline.overallRationale,
    overallRationalePressroom: baseline.overallRationalePressroom,
    builderActivity: cardFromPillar(baseline.builderActivity),
    productUtility: cardFromPillar(baseline.productUtility),
    builderStandards: cardFromPillar(baseline.builderStandards),
    anyWithheld: false,
  }
}

export function scoreAllCoreProjects(cutoffIso?: string): ProjectScorecard[] {
  return CORE_PROJECTS.map(p => scoreProject(p.key, cutoffIso))
}

export function coverageSummary(card: GradeCard): string {
  if (card.letter) return `Initial grade · ${card.pct}%`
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
