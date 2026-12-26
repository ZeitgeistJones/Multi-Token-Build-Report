/**
 * Holder features — dated public milestones for $MATRIOSHKA holders
 * (staking, voting, research questions, founder badge).
 *
 * Curated from the Matrioshka Brain v1 brief. This Build Report does not
 * score staking yield or token burns. Admin merges these with the daily
 * scan of the two tracked repos in lib/holderRepoScan.ts.
 *
 * Pure data only — imported by a client component.
 */

export type HolderBenefitKind = 'burn' | 'lock' | 'utility' | 'access' | 'cv'

export interface HolderBenefit {
  /** ISO date used for sorting (approximate when dateLabel says so). */
  sortDate: string
  dateLabel: string
  kind: HolderBenefitKind
  /** Tracked GitHub repo name — curated entries with a slug suppress the scanned duplicate. */
  slug?: string
  project: string
  title: string
  detail: string
  /** Plain-English version for Normie mode. */
  detailNormie: string
  source: string
  /** True when the mechanic ran once / is dormant now — still history, not a live perk. */
  ended?: boolean
  /** Link to the live app or repo. */
  url?: string
  /** Found by the daily GitHub scan (lib/holderRepoScan.ts) rather than written by hand. */
  auto?: boolean
  /** Unused leftover from the original CLAWD job-marketplace scan. */
  leftclawJob?: boolean
}

export const HOLDER_BENEFIT_KIND_LABELS: Record<HolderBenefitKind, string> = {
  burn: 'Not scored',
  lock: 'Stake',
  utility: 'Token use',
  access: 'Holder access',
  cv: 'Vote / research',
}

export const HOLDER_BENEFITS: HolderBenefit[] = [
  {
    sortDate: '2026-12-16',
    dateLabel: 'Dec 16, 2026',
    kind: 'cv',
    project: 'community voting',
    title: 'Community voting server announced',
    detail:
      'The pump.fun community launched $MATRIOSHKA. Jon Radoff said he did not make the coin. A community voting server was announced the same day. The open-source brain itself is free.',
    detailNormie:
      'A community token appeared. The builder said he did not launch it. Holders were pointed at a voting server. The brain code stays free.',
    source: 'Public project timeline, Dec 16 2026',
    url: 'https://pump-matrioshka.metavert.io/#/holders/vote',
  },
  {
    sortDate: '2026-12-18',
    dateLabel: 'Dec 18, 2026',
    kind: 'lock',
    project: 'holder staking',
    slug: 'matrioshka-brain',
    title: 'Stake $MATRIOSHKA for weighted voting',
    detail:
      'Community site describes staking via Streamflow pools: 7 days 1x, 30 days 1.5x, 90 days 2x. Staked weight is for voting, not a burn. This Build Report does not score staking yield.',
    detailNormie:
      'Holders can lock the token for a week, a month, or three months to get more vote weight. Longer lock, more say. This site does not grade that as a score.',
    source: 'Community site holder staking, described Dec 18 2026',
    url: 'https://pump-matrioshka.metavert.io/#/holders/stake',
  },
  {
    sortDate: '2026-12-18',
    dateLabel: 'Dec 18, 2026',
    kind: 'cv',
    project: 'research votes',
    title: 'Vote on what the brain investigates next',
    detail:
      'Holders can submit research questions and vote on what the brain looks at next. Founder badge: one of 100, non-transferable, with no votes, rewards, or rights.',
    detailNormie:
      'Holders can ask the brain to look into something, then vote. A founder badge exists, but it does not give extra votes or rewards.',
    source: 'Community site holders vote / badge routes',
    url: 'https://pump-matrioshka.metavert.io/#/holders/vote',
  },
]

/**
 * Curated highlights first (they carry real stats), then every scanned repo whose slug the
 * curated list doesn't already cover. Newest first.
 */
export function mergeHolderBenefits(scanned: HolderBenefit[]): HolderBenefit[] {
  const curatedSlugs = new Set(HOLDER_BENEFITS.map(b => b.slug).filter(Boolean))
  const extra = scanned.filter(b => !b.slug || !curatedSlugs.has(b.slug))
  return [...HOLDER_BENEFITS, ...extra].sort((a, b) => b.sortDate.localeCompare(a.sortDate))
}
