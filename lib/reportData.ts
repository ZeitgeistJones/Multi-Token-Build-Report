/**
 * Assembles public page data from the seeded roster, with optional GitHub hints.
 * Never describes a failed lookup as quiet. Never fabricates letter grades.
 */

import { loadLiveHints, hintForProject, type ProjectLiveHint, type RepoLiveHint } from '@/lib/githubEnrichment'
import {
  CORE_PROJECTS,
  DEFAULT_FOLLOWED_KEYS,
  IDENTITY_CAVEAT,
  REFERENCE_REPORTS,
  ROSTER_AS_OF,
  getCoreProject,
  getReferenceReport,
  holderEconomicsFor,
  productRepos,
  tokenSlugForKey,
  whatItIs,
  whyHoldersCare,
  type CoreProject,
  type ReferenceReport,
} from '@/lib/roster'
import { scoreProject, type ProjectScorecard } from '@/lib/scoringV1'
import {
  SEED_STORIES,
  latestCoreStory,
  storiesForProject,
  type FeedStory,
} from '@/lib/seedStories'

export interface CoverageGap {
  projectKey: string
  symbol: string
  message: string
}

export interface ProjectRow {
  key: string
  slug: string
  symbol: string
  name: string
  classification: 'proposed_core' | 'reference_only'
  lastSubstantiveChange: string | null
  lastSubstantiveLabel: string
  evidenceAge: string
  gradeTrend: string
  tokenRole: string
  coverage: string
  lookup: ProjectLiveHint['lookup']
}

export interface WhatsNewPayload {
  asOf: string
  stories: FeedStory[]
  defaultFollowedKeys: string[]
  coreCount: number
  coverageGaps: CoverageGap[]
  lastSuccessfulCheck: string
  githubLookupFailed: boolean
  needle: {
    material: boolean
    changed: string
    why: string
  }
}

function evidenceAgeLabel(iso: string | null): string {
  if (!iso) return 'Unknown'
  const then = new Date(iso).getTime()
  if (!Number.isFinite(then)) return 'Unknown'
  const days = Math.max(0, Math.round((Date.now() - then) / 86400000))
  if (days === 0) return 'Today'
  if (days === 1) return '1 day'
  return `${days} days`
}

function latestHintCommit(hint: ProjectLiveHint | null): RepoLiveHint | null {
  if (!hint) return null
  const dated = hint.repos.filter(r => r.lastCommitAt)
  if (dated.length === 0) return null
  return dated.slice().sort((a, b) => (b.lastCommitAt || '').localeCompare(a.lastCommitAt || ''))[0]
}

function coverageFor(score: ProjectScorecard, hint: ProjectLiveHint | null): string {
  const gradeBit = score.anyWithheld ? 'Grades withheld — coverage incomplete' : 'Grades complete'
  if (!hint || hint.lookup === 'skipped') return `${gradeBit}. Live GitHub check skipped or timed out.`
  if (hint.lookup === 'failed') return `${gradeBit}. GitHub lookup failed for at least one repo.`
  return `${gradeBit}. Seeded evidence loaded; live GitHub heads observed.`
}

export async function loadPublicReport() {
  const hints = await loadLiveHints()
  return { hints, asOf: ROSTER_AS_OF }
}

export function buildCoverageGaps(hints: ProjectLiveHint[]): CoverageGap[] {
  const gaps: CoverageGap[] = []
  for (const project of CORE_PROJECTS) {
    const hint = hintForProject(hints, project.key)
    if (!hint || hint.lookup === 'skipped') {
      gaps.push({
        projectKey: project.key,
        symbol: project.symbol,
        message: `${project.symbol}: live GitHub check did not finish. Seeded roster evidence is shown. This is not a quiet project.`,
      })
      continue
    }
    if (hint.lookup === 'failed') {
      gaps.push({
        projectKey: project.key,
        symbol: project.symbol,
        message: `${project.symbol}: GitHub lookup failed for at least one repo. Seeded roster evidence is shown. This is not a quiet project.`,
      })
    }
    gaps.push({
      projectKey: project.key,
      symbol: project.symbol,
      message: `${project.symbol}: software grades withheld because required scoring checks are unknown.`,
    })
  }
  return gaps
}

export function buildWhatsNewPayload(hints: ProjectLiveHint[]): WhatsNewPayload {
  const gaps = buildCoverageGaps(hints)
  const githubLookupFailed = CORE_PROJECTS.some(p => {
    const hint = hintForProject(hints, p.key)
    return !hint || hint.lookup !== 'ok'
  })

  return {
    asOf: ROSTER_AS_OF,
    stories: SEED_STORIES,
    defaultFollowedKeys: DEFAULT_FOLLOWED_KEYS,
    coreCount: CORE_PROJECTS.length,
    coverageGaps: gaps,
    lastSuccessfulCheck: `${ROSTER_AS_OF} seeded roster snapshot`,
    githubLookupFailed,
    needle: {
      material: false,
      changed: 'No material change verified.',
      why: 'The December records on this page are labeled historical baseline. They do not fire live alerts or score movements on import.',
    },
  }
}

function coreRow(project: CoreProject, hints: ProjectLiveHint[]): ProjectRow {
  const story = latestCoreStory(project.key)
  const hint = hintForProject(hints, project.key)
  const live = latestHintCommit(hint)
  const score = scoreProject(project.key)
  const econ = holderEconomicsFor(project.key)
  const lastIso = live?.lastCommitAt || story?.occurredAt || project.developer.proof.github_timestamp
  const lastLabel = live?.lastCommitAt
    ? `Live GitHub head observed ${live.lastCommitAt.slice(0, 10)}`
    : story
      ? `${story.dateLabel} · ${story.status}`
      : 'Seeded developer proof only'

  return {
    key: project.key,
    slug: tokenSlugForKey(project.key),
    symbol: project.symbol,
    name: project.project,
    classification: 'proposed_core',
    lastSubstantiveChange: lastIso,
    lastSubstantiveLabel: lastLabel,
    evidenceAge: evidenceAgeLabel(story?.occurredAt ?? project.developer.proof.github_timestamp),
    gradeTrend: 'Withheld — no complete comparable grade yet',
    tokenRole: econ.labels.join(', '),
    coverage: coverageFor(score, hint),
    lookup: hint?.lookup ?? 'skipped',
  }
}

function referenceRow(report: ReferenceReport, hints: ProjectLiveHint[]): ProjectRow {
  const hint = hintForProject(hints, report.key)
  const example = report.examples[0]
  const econ = holderEconomicsFor(report.key)
  return {
    key: report.key,
    slug: tokenSlugForKey(report.key),
    symbol: report.symbol,
    name: report.symbol,
    classification: 'reference_only',
    lastSubstantiveChange: example?.github_timestamp ?? null,
    lastSubstantiveLabel: example ? `${example.github_timestamp.slice(0, 10)} · ${example.change}` : 'No dated example',
    evidenceAge: evidenceAgeLabel(example?.github_timestamp ?? null),
    gradeTrend: 'Unranked reference — excluded from core averages',
    tokenRole: econ.labels.join(', '),
    coverage: hint?.lookup === 'ok' ? 'Reference snapshot loaded' : 'Reference snapshot loaded from seed; live GitHub incomplete',
    lookup: hint?.lookup ?? 'skipped',
  }
}

export function buildFollowingRows(hints: ProjectLiveHint[]): {
  core: ProjectRow[]
  references: ProjectRow[]
} {
  return {
    core: CORE_PROJECTS.map(p => coreRow(p, hints)),
    references: REFERENCE_REPORTS.map(p => referenceRow(p, hints)),
  }
}

export interface TokenReportModel {
  key: string
  slug: string
  symbol: string
  name: string
  classification: 'proposed_core' | 'reference_only'
  whatItIs: string
  whyHoldersCare: string
  latest: FeedStory | null
  economics: ReturnType<typeof holderEconomicsFor>
  developerName: string | null
  developerLogin: string | null
  developerIdentitySource: string | null
  developerCredit: string | null
  identityCaveat: string
  repos: CoreProject['repos']
  productRepoCount: number
  stories: FeedStory[]
  scorecard: ProjectScorecard | null
  question: string
  hint: ProjectLiveHint | null
  referenceReason: string | null
  nativeReport: string | null
}

export function buildTokenReport(key: string, hints: ProjectLiveHint[]): TokenReportModel | null {
  const core = getCoreProject(key)
  const reference = getReferenceReport(key)
  if (!core && !reference) return null

  if (core) {
    return {
      key: core.key,
      slug: tokenSlugForKey(core.key),
      symbol: core.symbol,
      name: core.project,
      classification: 'proposed_core',
      whatItIs: whatItIs(core.key),
      whyHoldersCare: whyHoldersCare(core.key),
      latest: latestCoreStory(core.key),
      economics: holderEconomicsFor(core.key),
      developerName: core.developer.name,
      developerLogin: core.developer.login,
      developerIdentitySource: core.developer.identity_source,
      developerCredit: core.developer.credit,
      identityCaveat: IDENTITY_CAVEAT,
      repos: core.repos,
      productRepoCount: productRepos(core).length,
      stories: storiesForProject(core.key),
      scorecard: scoreProject(core.key),
      question: core.question,
      hint: hintForProject(hints, core.key),
      referenceReason: null,
      nativeReport: null,
    }
  }

  const report = reference!
  return {
    key: report.key,
    slug: tokenSlugForKey(report.key),
    symbol: report.symbol,
    name: report.symbol,
    classification: 'reference_only',
    whatItIs: whatItIs(report.key),
    whyHoldersCare: whyHoldersCare(report.key),
    latest: storiesForProject(report.key)[0] ?? null,
    economics: holderEconomicsFor(report.key),
    developerName: report.key === 'matrioshka' ? 'Jon Radoff' : 'Austin Griffith (publicly connected; named human code attribution open)',
    developerLogin: report.key === 'matrioshka' ? 'jonradoff' : null,
    developerIdentitySource: report.context_source,
    developerCredit: report.key === 'matrioshka' ? 'author' : 'public association only',
    identityCaveat: IDENTITY_CAVEAT,
    repos: report.repos,
    productRepoCount: report.repos.length,
    stories: storiesForProject(report.key),
    scorecard: null,
    question: report.reason,
    hint: hintForProject(hints, report.key),
    referenceReason: report.reason,
    nativeReport: report.report,
  }
}

export function compareProjects(keys: string[], hints: ProjectLiveHint[]) {
  return keys
    .map(key => {
      const core = getCoreProject(key)
      if (!core) return null
      const score = scoreProject(core.key)
      const latest = latestCoreStory(core.key)
      const econ = holderEconomicsFor(core.key)
      return {
        key: core.key,
        slug: tokenSlugForKey(core.key),
        symbol: core.symbol,
        name: core.project,
        product: core.product,
        latestHeadline: latest?.headline ?? 'No seeded story',
        latestDate: latest?.dateLabel ?? 'Unknown',
        shipping: score.builderActivity.verdict,
        users: score.productUtility.verdict,
        requiredTokenUse: econ.labels.includes('Required')
          ? econ.summary
          : `Not labeled Required. ${econ.summary}`,
        unresolvedRisks: core.question,
        gradesWithheld: true,
        coverage: coverageFor(score, hintForProject(hints, core.key)),
        tokenLabels: econ.labels,
      }
    })
    .filter((row): row is NonNullable<typeof row> => row != null)
}
