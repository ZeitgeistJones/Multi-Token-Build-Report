/** Holder-facing rubric copy for How we score and tooltips. */

export type RubricReferenceRow = {
  label: string
  weight: string
  teaser: string
  detail: string
  /** How we score anchor for standards examples + path-to-C links */
  anchorId?: string
}

export type RubricReferenceBlock = {
  id: string
  title: string
  appliesTo: string
  note: string
  rows: RubricReferenceRow[]
  /** Repo-card rubrics vs ecosystem-only grade */
  scope: 'repo' | 'ecosystem'
}

export const RUBRIC_REFERENCE: RubricReferenceBlock[] = [
  {
    id: 'token-mechanic',
    title: 'Brain quality',
    appliesTo: 'the core brain repo (matrioshka-brain)',
    note: 'Each row is low / mid / high (33 / 67 / 100). Score = weighted sum of row points. This is not a token-burn grade. The Ecosystem Grade for Brain quality uses this repo.',
    scope: 'repo',
    rows: [
      {
        label: 'Two-speed architecture is real',
        weight: '50%',
        teaser: 'Are System 1 and System 2 both actually in the repo?',
        detail:
          'Score the live tree: mb-engine for microsecond decisions, mb-brain for research, evidence, and replay. Marketing language without those processes scores low. Squash-heavy GitHub history is not missing architecture.',
      },
      {
        label: 'Evidence for every number',
        weight: '30%',
        teaser: 'Can a reader trace a number back to stored data?',
        detail:
          'High = hashed provider responses, look-ahead guards, findings that list transactions. Low = unsourced numbers or price predictions.',
      },
      {
        label: 'Paper-first safety and gated live path',
        weight: '20%',
        teaser: 'Does it stay on paper unless the owner opts in?',
        detail:
          'Paper by default, live trading off unless enabled, on-chain spending limits, owner approvals. Live-as-default scores low.',
      },
    ],
  },
  {
    id: 'shipping-leverage',
    title: 'Public leverage',
    appliesTo: 'product repos built on the brain read API (murmuration)',
    note: 'Sibling grade for the first-party product. Score whether the app is a real client of the brain, not whether it burns a token. Rolls up into the Public leverage Ecosystem Grade.',
    scope: 'repo',
    rows: [
      {
        label: 'Built on the brain read API',
        weight: '40%',
        teaser: 'Does it read the brain instead of gathering its own market data?',
        detail:
          'High = README and code show /api/v1 as the source of universe, bars, trades, holders, features, and stream. Low = independent scraper.',
      },
      {
        label: 'Evidence stays checkable downstream',
        weight: '35%',
        teaser: 'Can a visitor still check where a number came from?',
        detail:
          'High = trades link to stored provider responses; replay never sees the future. Low = unsourced market claims.',
      },
      {
        label: 'Useful as a first-party product',
        weight: '25%',
        teaser: 'Is there a live public app, not just a README?',
        detail:
          'High = murmuration.metavert.io shows what the brain perceives. Low = stub or docs-only.',
      },
    ],
  },
  {
    id: 'builder-integrity',
    title: 'Evidence standards',
    appliesTo: 'every tracked repo — rules vary by brain vs product',
    note: 'Commit-weighted honesty, safety, transparency, architecture alignment, and tests. Not a token-economics verdict.',
    scope: 'repo',
    rows: [
      {
        label: 'Honesty of claims',
        weight: '22%',
        anchorId: 'bi-on-chain',
        teaser: 'Does it only report what it found, with sources?',
        detail:
          'No price predictions, no “this will pump”, no calling anyone a scammer. Coordination is not treated as ownership. Product copy should say when a finding beat chance.',
      },
      {
        label: 'Safety posture',
        weight: '20%',
        anchorId: 'bi-safety',
        teaser: 'Paper-first, read-only wallets, gated live path.',
        detail:
          'Brain: paper default, owner approvals, screens, kill switch. Product: wallet connect is read-only and nothing is signed.',
      },
      {
        label: 'Transparency and verifiability',
        weight: '18%',
        anchorId: 'bi-transparency',
        teaser: 'Can outsiders verify what this repo claims?',
        detail:
          'Public MIT code, README, docs, Proof of Foresight verifiers, evidence hashes, attributed data sources.',
      },
      {
        label: 'Architecture alignment',
        weight: '20%',
        anchorId: 'bi-governance',
        teaser: 'Does the repo serve the two-speed brain and its public API?',
        detail:
          'Brain: System 1 + System 2, MCP, /api/v1. Product: client of that API, no private market database.',
      },
      {
        label: 'Security, testing, and CI',
        weight: '20%',
        anchorId: 'bi-security',
        teaser: 'Evidence of tests and CI proportional to risk.',
        detail:
          'Brain README lists cargo test, clippy, latency gates, venue tests. Product: numerical core tests. Missing Solidity is not a penalty.',
      },
    ],
  },
  {
    id: 'builder-activity',
    title: 'Builder activity',
    appliesTo: 'ecosystem-wide grade only — not shown on repo cards',
    note: 'Each signal contributes up to 25%. Targets are tuned to two fixed squash-heavy repos, not a growing org.',
    scope: 'ecosystem',
    rows: [
      {
        label: 'Total commits in window',
        weight: '25%',
        teaser: 'Raw commit volume across the two tracked repos.',
        detail: 'Compared to window target (e.g. 6 commits in 30d). Capped at 100% of target. Squashed history keeps this modest on purpose.',
      },
      {
        label: 'Active days in window',
        weight: '25%',
        teaser: 'Days with at least one commit.',
        detail: 'Rewards showing up across the window.',
      },
      {
        label: 'Repos with new commits',
        weight: '25%',
        teaser: 'Breadth — did the brain, the product, or both move?',
        detail: 'Full marks when both tracked repos have commits in a 30d/60d window.',
      },
      {
        label: 'Longest dry spell',
        weight: '25%',
        teaser: 'Longest gap without commits ÷ window length.',
        detail:
          'Penalizes one long inactive stretch that active-day count alone cannot distinguish from evenly scattered rest days.',
      },
    ],
  },
]

export function rubricBlockById(id: string): RubricReferenceBlock | undefined {
  return RUBRIC_REFERENCE.find(b => b.id === id)
}

export const RUBRIC_REFERENCE_REPO = RUBRIC_REFERENCE.filter(b => b.scope === 'repo')
export const RUBRIC_REFERENCE_ECOSYSTEM = RUBRIC_REFERENCE.filter(b => b.scope === 'ecosystem')
