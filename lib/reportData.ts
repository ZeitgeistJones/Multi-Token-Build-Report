/**
 * Assembles public page data from the seeded roster, with optional GitHub hints.
 * Never describes a failed lookup as quiet. Core tokens show initial letter grades.
 */

import { baselineGradeFor, type BaselineGrade } from '@/lib/baselineGrades'
import { loadLiveHints, hintForProject, type ProjectLiveHint, type RepoLiveHint } from '@/lib/githubEnrichment'
import { INITIAL_GRADE_LABEL } from '@/lib/plainCopy'
import { repoSeedFor } from '@/lib/repoSeeds'
import {
  CORE_PROJECTS,
  DEFAULT_FOLLOWED_KEYS,
  IDENTITY_CAVEAT,
  REFERENCE_REPORTS,
  ROSTER_AS_OF,
  documentedChainLabel,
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

export interface GradeStripItem {
  key: string
  slug: string
  symbol: string
  name: string
  overallLetter: string
  latestStatus: string
  plainEnglish: string
}

export interface ProjectRow {
  key: string
  slug: string
  symbol: string
  name: string
  product: string
  classification: 'proposed_core' | 'reference_only'
  lastSubstantiveChange: string | null
  lastSubstantiveLabel: string
  evidenceAge: string
  gradeTrend: string
  tokenRole: string
  coverage: string
  lookup: ProjectLiveHint['lookup']
  overallLetter: string | null
  builderActivityLetter: string | null
  productUtilityLetter: string | null
  builderStandardsLetter: string | null
  holderLabels: string[]
  plainEnglish: string
  plainEnglishPressroom: string
}

export interface WhatsNewPayload {
  asOf: string
  stories: FeedStory[]
  defaultFollowedKeys: string[]
  coreCount: number
  coverageGaps: CoverageGap[]
  lastSuccessfulCheck: string
  githubLookupFailed: boolean
  gradeStrip: GradeStripItem[]
  needle: {
    material: boolean
    changed: string
    changedPressroom: string
    why: string
    whyPressroom: string
    proofLabel: string
    proofUrl: string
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

function plainQuestion(key: string, fallback: string): string {
  switch (key) {
    case 'swarm':
      return 'We would want to see repeat storage-stamp purchases kept separate from later node payouts.'
    case 'nym':
      return 'We would want dated order evidence before treating subscription growth as token buying.'
    case 'olas':
      return 'We would want payments, fees, burns, and emissions kept separate. Model usage counts are not OLAS spent.'
    case 'aleph-cloud':
      return 'We would want processor logs checked for swaps. A direct ALEPH payment is not proof of a market purchase.'
    case 'helium':
      return 'We would want inventory, purchases, subsidies, and new issuance checked separately. A wallet change is not higher traffic.'
    case 'livepeer':
      return 'We would want growth in ETH fees kept separate from changes to required LPT stake.'
    default:
      return fallback
  }
}

function coverageFor(hint: ProjectLiveHint | null): string {
  if (!hint || hint.lookup === 'skipped') return 'Showing the seeded roster. Live GitHub did not finish in time.'
  if (hint.lookup === 'failed') return 'Showing the seeded roster. At least one GitHub lookup failed.'
  return 'Seeded roster loaded. Live GitHub heads were observed.'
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
        message: `${project.symbol}: live GitHub check did not finish. Seeded roster evidence is shown.`,
      })
      continue
    }
    if (hint.lookup === 'failed') {
      gaps.push({
        projectKey: project.key,
        symbol: project.symbol,
        message: `${project.symbol}: GitHub lookup failed for at least one repo. Seeded roster evidence is shown.`,
      })
    }
  }
  return gaps
}

export function buildGradeStrip(): GradeStripItem[] {
  return CORE_PROJECTS.map(project => {
    const grade = baselineGradeFor(project.key)
    return {
      key: project.key,
      slug: tokenSlugForKey(project.key),
      symbol: project.symbol,
      name: project.project,
      overallLetter: grade?.overallLetter ?? '—',
      latestStatus: grade?.latestStatus ?? 'No dated status',
      plainEnglish: grade?.plainEnglish ?? '',
    }
  })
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
    gradeStrip: buildGradeStrip(),
    needle: {
      material: true,
      changed: 'Swarm released Bee 2.8.5 to fix uploads that were stalling.',
      changedPressroom: 'Bee 2.8.5 shipped an upload-stall fix for Swarm node operators.',
      why: 'If uploads stall, the storage network is not doing its job. Operators should upgrade.',
      whyPressroom: 'Upload stalls block the storage product. The release notice is the proof.',
      proofLabel: 'Bee 2.8.5 release notice',
      proofUrl: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/',
    },
  }
}

function coreRow(project: CoreProject, hints: ProjectLiveHint[]): ProjectRow {
  const story = latestCoreStory(project.key)
  const hint = hintForProject(hints, project.key)
  const live = latestHintCommit(hint)
  const grade = baselineGradeFor(project.key)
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
    product: project.product,
    classification: 'proposed_core',
    lastSubstantiveChange: lastIso,
    lastSubstantiveLabel: lastLabel,
    evidenceAge: evidenceAgeLabel(story?.occurredAt ?? project.developer.proof.github_timestamp),
    gradeTrend: INITIAL_GRADE_LABEL,
    tokenRole: econ.labels.join(', '),
    coverage: coverageFor(hint),
    lookup: hint?.lookup ?? 'skipped',
    overallLetter: grade?.overallLetter ?? null,
    builderActivityLetter: grade?.builderActivity.letter ?? null,
    productUtilityLetter: grade?.productUtility.letter ?? null,
    builderStandardsLetter: grade?.builderStandards.letter ?? null,
    holderLabels: econ.labels,
    plainEnglish: grade?.plainEnglish ?? '',
    plainEnglishPressroom: grade?.plainEnglishPressroom ?? '',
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
    product: 'Reference report',
    classification: 'reference_only',
    lastSubstantiveChange: example?.github_timestamp ?? null,
    lastSubstantiveLabel: example ? `${example.github_timestamp.slice(0, 10)} · ${example.change}` : 'No dated example',
    evidenceAge: evidenceAgeLabel(example?.github_timestamp ?? null),
    gradeTrend: 'Unranked reference — excluded from core averages',
    tokenRole: econ.labels.join(', '),
    coverage: hint?.lookup === 'ok' ? 'Reference snapshot loaded' : 'Reference snapshot loaded from seed',
    lookup: hint?.lookup ?? 'skipped',
    overallLetter: null,
    builderActivityLetter: null,
    productUtilityLetter: null,
    builderStandardsLetter: null,
    holderLabels: econ.labels,
    plainEnglish: report.utility,
    plainEnglishPressroom: report.utility,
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

export interface TokenRepoCard {
  github_id: string
  full_name: string
  url: string
  default_branch: string
  role: string
  source: string
  description: string
  descriptionPressroom: string
  language: string | null
  stars: number | null
  lastCommitAt: string | null
  lastCommitMessage: string | null
  lastCommitUrl: string | null
  notableLabel: string
  notableUrl: string
  notableDate: string
  lookup: RepoLiveHint['lookup'] | 'seeded'
}

export interface TokenReportModel {
  key: string
  slug: string
  symbol: string
  name: string
  product: string
  chainLabel: string | null
  classification: 'proposed_core' | 'reference_only'
  whatItIs: string
  whyHoldersCare: string
  verdict: string
  verdictPressroom: string
  latest: FeedStory | null
  economics: ReturnType<typeof holderEconomicsFor>
  developerName: string | null
  developerLogin: string | null
  developerIdentitySource: string | null
  developerCredit: string | null
  developerRole: string | null
  identityCaveat: string
  repos: TokenRepoCard[]
  productRepoCount: number
  stories: FeedStory[]
  scorecard: ProjectScorecard | null
  baseline: BaselineGrade | null
  question: string
  questionPlain: string
  hint: ProjectLiveHint | null
  referenceReason: string | null
  nativeReport: string | null
}

function repoCardsFor(
  repos: CoreProject['repos'],
  hint: ProjectLiveHint | null,
): TokenRepoCard[] {
  return repos.map(repo => {
    const live = hint?.repos.find(r => r.fullName === repo.full_name)
    const seed = repoSeedFor(repo.full_name)
    return {
      github_id: repo.github_id,
      full_name: repo.full_name,
      url: repo.url,
      default_branch: repo.default_branch,
      role: repo.role,
      source: repo.source,
      description: live?.description || seed?.description || `${repo.full_name} is a tracked ${repo.role} repository.`,
      descriptionPressroom:
        live?.description || seed?.descriptionPressroom || `${repo.full_name} · role ${repo.role}`,
      language: live?.language ?? null,
      stars: live?.stars ?? null,
      lastCommitAt: live?.lastCommitAt ?? null,
      lastCommitMessage: live?.lastCommitMessage ?? null,
      lastCommitUrl: live?.lastCommitUrl ?? null,
      notableLabel: seed?.notableLabel ?? 'Roster source',
      notableUrl: seed?.notableUrl ?? repo.source,
      notableDate: seed?.notableDate ?? '',
      lookup: live?.lookup ?? 'seeded',
    }
  })
}

export function buildTokenReport(key: string, hints: ProjectLiveHint[]): TokenReportModel | null {
  const core = getCoreProject(key)
  const reference = getReferenceReport(key)
  if (!core && !reference) return null

  if (core) {
    const grade = baselineGradeFor(core.key)
    return {
      key: core.key,
      slug: tokenSlugForKey(core.key),
      symbol: core.symbol,
      name: core.project,
      product: core.product,
      chainLabel: documentedChainLabel(core.key),
      classification: 'proposed_core',
      whatItIs: whatItIs(core.key),
      whyHoldersCare: whyHoldersCare(core.key),
      verdict: grade?.verdict ?? whatItIs(core.key),
      verdictPressroom: grade?.verdictPressroom ?? whatItIs(core.key),
      latest: latestCoreStory(core.key),
      economics: holderEconomicsFor(core.key),
      developerName: core.developer.name,
      developerLogin: core.developer.login,
      developerIdentitySource: core.developer.identity_source,
      developerCredit: core.developer.credit,
      developerRole: `${core.developer.credit} on ${core.developer.proof.change}`,
      identityCaveat: IDENTITY_CAVEAT,
      repos: repoCardsFor(core.repos, hintForProject(hints, core.key)),
      productRepoCount: productRepos(core).length,
      stories: storiesForProject(core.key),
      scorecard: scoreProject(core.key),
      baseline: grade,
      question: core.question,
      questionPlain: plainQuestion(core.key, core.question),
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
    product: 'Reference report',
    chainLabel: null,
    classification: 'reference_only',
    whatItIs: whatItIs(report.key),
    whyHoldersCare: whyHoldersCare(report.key),
    verdict:
      report.key === 'matrioshka'
        ? 'MATRIOSHKA is a labeled reference report for a Solana market-analysis brain. Token utility is still unresolved, and this page stays out of core averages.'
        : 'CLAWD is a labeled reference report. Named human code attribution is still open, and this page stays out of core averages.',
    verdictPressroom: report.reason,
    latest: storiesForProject(report.key)[0] ?? null,
    economics: holderEconomicsFor(report.key),
    developerName: report.key === 'matrioshka' ? 'Jon Radoff' : 'Austin Griffith (publicly connected; named human code attribution open)',
    developerLogin: report.key === 'matrioshka' ? 'jonradoff' : null,
    developerIdentitySource: report.context_source,
    developerCredit: report.key === 'matrioshka' ? 'author' : 'public association only',
    developerRole: report.key === 'matrioshka' ? 'Public project code' : 'Public association only',
    identityCaveat: IDENTITY_CAVEAT,
    repos: repoCardsFor(report.repos, hintForProject(hints, report.key)),
    productRepoCount: report.repos.length,
    stories: storiesForProject(report.key),
    scorecard: null,
    baseline: null,
    question: report.reason,
    questionPlain: report.reason,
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
      const grade = baselineGradeFor(core.key)
      const latest = latestCoreStory(core.key)
      const econ = holderEconomicsFor(core.key)
      return {
        key: core.key,
        slug: tokenSlugForKey(core.key),
        symbol: core.symbol,
        name: core.project,
        product: core.product,
        latestHeadline: latest?.headline ?? 'No seeded story',
        latestHeadlinePressroom: latest?.headlinePressroom ?? 'No seeded story',
        latestDate: latest?.dateLabel ?? 'Unknown',
        shipping: score.builderActivity.verdict,
        shippingPressroom: score.builderActivity.verdictPressroom,
        users: score.productUtility.verdict,
        usersPressroom: score.productUtility.verdictPressroom,
        requiredTokenUse: econ.summary,
        unresolvedRisks: core.question,
        unresolvedRisksPlain: plainQuestion(core.key, core.question),
        overallLetter: score.overallLetter,
        builderActivityLetter: score.builderActivity.letter,
        productUtilityLetter: score.productUtility.letter,
        builderStandardsLetter: score.builderStandards.letter,
        plainEnglish: grade?.plainEnglish ?? '',
        plainEnglishPressroom: grade?.plainEnglishPressroom ?? '',
        coverage: coverageFor(hintForProject(hints, core.key)),
        tokenLabels: econ.labels,
      }
    })
    .filter((row): row is NonNullable<typeof row> => row != null)
}
