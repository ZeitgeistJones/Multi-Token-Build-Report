import { pctToLetter } from './gradeLetters'
import { calcBuilderIntegrityPct } from './rubrics/builderIntegrity'
import { calcShippingLeveragePct } from './rubrics/shippingLeverage'

export type Tag = 'brain' | 'product'
export type Status = 'active' | 'dormant' | 'archived'
export type Level = 'high' | 'mid' | 'low'
export type Confidence = 'high' | 'mid' | 'low'

export interface RubricRow {
  label: string
  weight: string
  level: Level
  source: string
  /** Optional plain-English rewrite of `source` (Gemini-only; new scores). */
  sourceNormie?: string
}

export interface Score {
  letter: string
  pct: number
  rubric: RubricRow[]
}

export interface Repo {
  id: string
  name: string
  githubSlug: string
  tag: Tag
  status: Status
  confidence: Confidence
  /** Brain quality — two-speed architecture, evidence, paper-first safety. Brain repo only. */
  tokenMechanic: Score | null
  /** Public leverage — product built on the brain read API. Product repo only. */
  shippingLeverage?: Score | null
  /** Evidence standards — honesty, safety, transparency, architecture, tests. Every repo. */
  builderIntegrity: Score
  verdict: string
  /** Optional plain-English ("normie") rewrite of the verdict, shown when Plain English mode is on. */
  normieVerdict?: string
  scoredAt: string
  adminNote?: string
  /** Ecosystem context version the AI read at score time. Omitted on legacy cached scores. */
  scoringContextVersion?: number
  /** How this score was written to cache — paid rescores persist without TTL. */
  scoreOrigin?: 'paid' | 'cron' | 'bulk'
  excluded?: boolean
}

function calcScore(rows: RubricRow[]): number {
  function parseWeight(w: string): number {
    if (w === 'equal') return 0.2
    const n = parseFloat(w)
    return Number.isFinite(n) ? n / 100 : 0
  }
  const levelMap: Record<Level, number> = { high: 3, mid: 2, low: 1 }
  let total = 0
  for (const row of rows) {
    total += parseWeight(row.weight) * levelMap[row.level]
  }
  return Math.round((total / 3) * 100)
}

/** Brain quality rubric (3 rows, 50/30/20): (weighted sum ÷ 3) × 100. */
export function calcTokenMechanicPct(rows: RubricRow[]): number {
  return calcScore(rows)
}

/** Rubric rows → numeric score (0–100). Uses TM formula; prefer {@link calcTokenMechanicPct} or {@link calcBuilderIntegrityPct}. */
export function calcRubricPct(rows: RubricRow[]): number {
  return calcTokenMechanicPct(rows)
}

export function normalizeTokenMechanicScore(score: Score): Score {
  if (!score.rubric.length || score.letter === '—') return score
  const pct = calcTokenMechanicPct(score.rubric)
  return { ...score, pct, letter: pctToLetter(pct) }
}

export function normalizeBuilderIntegrityScore(score: Score): Score {
  if (!score.rubric.length || score.letter === '—') return score
  const pct = calcBuilderIntegrityPct(score.rubric)
  return { ...score, pct, letter: pctToLetter(pct) }
}

export function normalizeScore(score: Score): Score {
  if (!score.rubric.length || score.letter === '—') return score
  const pct = calcRubricPct(score.rubric)
  const letter = pctToLetter(pct)
  return { ...score, pct, letter }
}

export function normalizeShippingLeverageScore(score: Score): Score {
  if (!score.rubric.length || score.letter === '—') return score
  const pct = calcShippingLeveragePct(score.rubric)
  return { ...score, pct, letter: pctToLetter(pct) }
}

export function normalizeRepoScores(repo: Repo): Repo {
  if (repo.builderIntegrity.letter === '—' && !repo.builderIntegrity.rubric.length) {
    return repo
  }
  return {
    ...repo,
    tokenMechanic: repo.tokenMechanic ? normalizeTokenMechanicScore(repo.tokenMechanic) : null,
    shippingLeverage: repo.shippingLeverage
      ? normalizeShippingLeverageScore(repo.shippingLeverage)
      : repo.shippingLeverage ?? null,
    builderIntegrity: normalizeBuilderIntegrityScore(repo.builderIntegrity),
  }
}

function tm(rows: RubricRow[]): Score {
  const pct = calcScore(rows)
  return { letter: pctToLetter(pct), pct, rubric: rows }
}

function sl(rows: RubricRow[]): Score {
  const pct = calcShippingLeveragePct(rows)
  return { letter: pctToLetter(pct), pct, rubric: rows }
}

function bi(rows: RubricRow[]): Score {
  const pct = calcBuilderIntegrityPct(rows)
  return { letter: pctToLetter(pct), pct, rubric: rows }
}

export const REPOS: Repo[] = [
  {
    id: 'matrioshka-brain',
    name: 'matrioshka-brain',
    githubSlug: 'matrioshka-brain',
    tag: 'brain',
    status: 'active',
    confidence: 'high',
    scoredAt: '2026-12-26',
    tokenMechanic: tm([
      {
        label: 'Two-speed architecture is real',
        weight: '50%',
        level: 'high',
        source: 'README: mb-engine (System 1) and mb-brain (System 2); CI gate holds event-to-decision under 50 µs at p99',
      },
      {
        label: 'Evidence for every number',
        weight: '30%',
        level: 'high',
        source: 'README: every CoinGecko response stored under its blake3 hash; Wallet Forensics lists transactions; Proof of Foresight Merkle roots',
      },
      {
        label: 'Paper-first safety and gated live path',
        weight: '20%',
        level: 'high',
        source: 'README Safety: paper by default; live off unless MB_LIVE=1 and a signer key; Swig on-chain SOL limit',
      },
    ]),
    shippingLeverage: null,
    builderIntegrity: bi([
      {
        label: 'Honesty of claims',
        weight: '22%',
        level: 'high',
        source: 'Stated rule: only reports what it found and where the data came from; no price predictions',
      },
      {
        label: 'Safety posture',
        weight: '20%',
        level: 'high',
        source: 'Paper default, owner approvals, screens before attention, kill switch, mandate limits twice',
      },
      {
        label: 'Transparency and verifiability',
        weight: '18%',
        level: 'high',
        source: 'MIT; public README, docs/, CLAUDE.md; mb verify and /api/proofs; own-copy mode needs no token',
      },
      {
        label: 'Architecture alignment',
        weight: '20%',
        level: 'high',
        source: 'Two-speed brain, MCP tools status/find/describe/run, public read API used by Murmuration',
      },
      {
        label: 'Security, testing, and CI',
        weight: '20%',
        level: 'high',
        source: 'cargo test, clippy -D warnings, CI latency and benchmark gates, LiteSVM/Surfpool venue tests, gitleaks',
      },
    ]),
    verdict:
      'The public repo is the two-speed brain it claims to be: a microsecond engine, a research layer that keeps evidence, paper trading by default, and a read API other apps can use. GitHub history is squash-heavy, so the grade follows the live tree and README, not commit count.',
    normieVerdict:
      'This is the actual brain: a fast part that watches Solana, a slower part that researches with sources, and a rule that it only says what it found. It practices on paper unless the owner turns live trading on. The GitHub history looks short because a lot of work landed in a few big updates.',
  },
  {
    id: 'murmuration',
    name: 'murmuration',
    githubSlug: 'murmuration',
    tag: 'product',
    status: 'active',
    confidence: 'high',
    scoredAt: '2026-12-26',
    tokenMechanic: null,
    shippingLeverage: sl([
      {
        label: 'Built on the brain read API',
        weight: '40%',
        level: 'high',
        source: 'README: gathers nothing itself; every price, trade, wallet and holder comes from matrioshka-brain /api/v1',
      },
      {
        label: 'Evidence stays checkable downstream',
        weight: '35%',
        level: 'high',
        source: 'README: latest trades link to the exact provider response the brain recorded; replay uses readings as the brain knew them',
      },
      {
        label: 'Useful as a first-party product',
        weight: '25%',
        level: 'high',
        source: 'Live at murmuration.metavert.io — first full product built on the Matrioshka read API',
      },
    ]),
    builderIntegrity: bi([
      {
        label: 'Honesty of claims',
        weight: '22%',
        level: 'high',
        source: 'README states when findings beat chance, and that "ahead of" never means "causes"',
      },
      {
        label: 'Safety posture',
        weight: '20%',
        level: 'high',
        source: 'Wallet connect is read-only; nothing is signed',
      },
      {
        label: 'Transparency and verifiability',
        weight: '18%',
        level: 'high',
        source: 'MIT; README lists every brain route; CoinGecko and GeckoTerminal attributed',
      },
      {
        label: 'Architecture alignment',
        weight: '20%',
        level: 'high',
        source: 'Client of the brain data API; no database of its own; sky rebuilt from the brain',
      },
      {
        label: 'Security, testing, and CI',
        weight: '20%',
        level: 'mid',
        source: 'Numerical core has cargo test; no .github workflows at repo root',
      },
    ]),
    verdict:
      'Murmuration is the first public proof that the brain’s read API is real: a live 3D sky that keeps no market database of its own and can point a trade back to the brain’s stored evidence. Tests cover the math; CI is thinner than the brain repo.',
    normieVerdict:
      'This is a live picture of Solana’s smaller tokens, built entirely on the brain’s public data. It does not collect its own market feed. You can check where a number came from. The math is tested; the automatic checks on GitHub are lighter than the brain’s.',
  },
]

export const CHANGELOG = [
  {
    date: 'Dec 26, 2026',
    note: 'Matrioshka Brain v1 scoring. Tracks metavert-io/matrioshka-brain and metavert-io/murmuration only. Rubrics follow the two-speed brain, evidence-for-every-number rule, paper-first safety, and the public read API — not CLAWD burn, lock, or CV grades.',
  },
  {
    date: 'Dec 26, 2026',
    note: 'Builder activity now scores two fixed repos only: commits, active days, repos with commits, and longest dry spell. New repos created is no longer a signal.',
  },
]
