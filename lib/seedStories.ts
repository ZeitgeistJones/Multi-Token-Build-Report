/**
 * Seeded December stories from the roster and proposal.
 * Public copy is Plain English by default. Pressroom wording is stored beside it.
 */

import { CORE_PROJECTS, REFERENCE_REPORTS, getCoreProject } from '@/lib/roster'

export type StoryCategory = 'release' | 'product' | 'token_use' | 'risk' | 'correction' | 'record'

export interface StoryProof {
  label: string
  url: string
}

export interface FeedStory {
  id: string
  projectKey: string
  symbol: string
  projectName: string
  occurredAt: string
  dateLabel: string
  category: StoryCategory
  status: string
  headline: string
  headlinePressroom: string
  whatChanged: string
  whatChangedPressroom: string
  whatUsersCanDo: string
  whatUsersCanDoPressroom: string
  whyHoldersCare: string
  whyHoldersCarePressroom: string
  proofs: StoryProof[]
  historical: boolean
  baseline: boolean
  liveAlert: boolean
  scoreMovement: boolean
  routine: boolean
  coreRoster: boolean
  whoBenefits: string
  tokenImpact: string
}

function dateLabel(iso: string): string {
  const d = new Date(iso)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' })
}

function coreName(key: string): { symbol: string; projectName: string } {
  const p = getCoreProject(key)
  return { symbol: p?.symbol ?? key.toUpperCase(), projectName: p?.project ?? key }
}

export const SEED_STORIES: FeedStory[] = [
  {
    id: 'baseline-bzz-bee-2-8-5',
    projectKey: 'swarm',
    ...coreName('swarm'),
    occurredAt: '2026-12-16T00:00:00.000Z',
    dateLabel: 'Dec 16',
    category: 'release',
    status: 'Released',
    headline: 'Swarm shipped Bee 2.8.5 to unstick uploads.',
    headlinePressroom: 'Bee 2.8.5 fixes an upload stall. Node operators should upgrade.',
    whatChanged: 'The Bee node software got a release that fixes uploads that were stalling.',
    whatChangedPressroom: 'Bee 2.8.5 fixes an upload stall. Node operators should upgrade.',
    whatUsersCanDo: 'Node operators can upgrade to Bee 2.8.5 and pick up the upload fix.',
    whatUsersCanDoPressroom: 'Node operators can upgrade to Bee 2.8.5 to pick up the upload-stall fix.',
    whyHoldersCare: 'If uploads stall, Swarm is not doing its job. This fix does not add a new BZZ payment rule.',
    whyHoldersCarePressroom:
      'Storage reliability improved. No new token requirement was announced in this fix.',
    proofs: [
      {
        label: 'Bee 2.8.5 release notice',
        url: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Node operators and people storing files',
    tokenImpact: 'No new BZZ payment rule in this fix',
  },
  {
    id: 'baseline-hnt-wallet-lookup-tables',
    projectKey: 'helium',
    ...coreName('helium'),
    occurredAt: '2026-12-22T17:38:30.000Z',
    dateLabel: 'Dec 22',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Helium’s CLI wallet now double-checks accounts loaded from lookup tables.',
    headlinePressroom: 'The CLI wallet now checks accounts loaded through lookup tables in the reviewed code.',
    whatChanged:
      'Marc Nijdam landed a wallet change that verifies accounts loaded through lookup tables.',
    whatChangedPressroom:
      'The CLI wallet now checks accounts loaded through lookup tables in the reviewed code. Marc Nijdam is the dated author on this change.',
    whatUsersCanDo: 'Wallet users get an extra account check when those lookup-table accounts load.',
    whatUsersCanDoPressroom: 'Wallet users get an extra account check when accounts are loaded through lookup tables.',
    whyHoldersCare: 'Safer wallet checks matter. They do not prove more wireless traffic or more HNT demand.',
    whyHoldersCarePressroom: 'This affects transaction checks. Carrier traffic and HNT demand remain separate questions.',
    proofs: [
      {
        label: 'helium-wallet-rs commit eacd330',
        url: 'https://github.com/helium/helium-wallet-rs/commit/eacd33031f44eab5932458137d073475b495180f',
      },
      {
        label: 'Public identity source for Marc Nijdam',
        url: 'https://github.com/helium/denylist/releases',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'CLI wallet users',
    tokenImpact: 'No automatic change to HNT demand',
  },
  {
    id: 'baseline-aleph-direct-payment',
    projectKey: 'aleph-cloud',
    ...coreName('aleph-cloud'),
    occurredAt: '2026-12-25T00:00:00.000Z',
    dateLabel: 'Dec 25',
    category: 'token_use',
    status: 'Payment recorded',
    headline: 'Someone paid Aleph Cloud directly in ALEPH.',
    headlinePressroom: 'The payment processor recorded a direct ALEPH payment.',
    whatChanged: 'The payment processor logged a direct ALEPH payment.',
    whatChangedPressroom: 'The payment processor recorded a direct ALEPH payment.',
    whatUsersCanDo: 'This shows a payment happened. It does not add a new feature customers can use.',
    whatUsersCanDoPressroom: 'A payment event was recorded. No new customer capability is shown by that record alone.',
    whyHoldersCare:
      'A direct ALEPH payment is not proof of a market purchase. We still do not know where the payer got the tokens.',
    whyHoldersCarePressroom:
      'The processor recorded no market purchase for this event. The payer’s source of tokens is unknown.',
    proofs: [
      {
        label: 'Dated buyflow ledger snapshot',
        url: 'https://github.com/aleph-im/aleph-buyflow-dashboard/blob/beccd83b76287c1a268883191b3f1a2a655ce95a/web/data/flow.json',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Readers checking whether ALEPH was used in a payment',
    tokenImpact: 'Direct payment recorded; market purchase not recorded',
  },
  {
    id: 'baseline-bzz-access-control',
    projectKey: 'swarm',
    ...coreName('swarm'),
    occurredAt: '2026-12-11T08:33:33.000Z',
    dateLabel: 'Dec 11',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Bee got an access-control fix, with Viktor Trón listed as co-author.',
    headlinePressroom: 'Bee access-control fix, with Viktor Trón listed as co-author.',
    whatChanged: 'A Bee access-control fix landed in ethersphere/bee. Viktor Trón is the dated co-author.',
    whatChangedPressroom: 'A Bee access-control fix landed in ethersphere/bee. Viktor Trón is the dated co-author.',
    whatUsersCanDo: 'This is a code fix for node operators. A later release is what puts it in people’s hands.',
    whatUsersCanDoPressroom: 'This commit is evidence of a code change. A release is not proven by this change alone.',
    whyHoldersCare: 'Access-control fixes can matter for node operators. They do not change BZZ stamp or stake rules by themselves.',
    whyHoldersCarePressroom: 'A code fix can matter for node operators. It does not by itself change BZZ stamp or stake rules.',
    proofs: [
      {
        label: 'ethersphere/bee commit 7ec1f92',
        url: 'https://github.com/ethersphere/bee/commit/7ec1f92dd3682c5559a17ac1298e477d99c332ef',
      },
      { label: 'Public identity source for Viktor Trón', url: 'https://github.com/zelig' },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Bee node operators',
    tokenImpact: 'No token-requirement change from this commit alone',
  },
  {
    id: 'baseline-nym-cover-packets',
    projectKey: 'nym',
    ...coreName('nym'),
    occurredAt: '2026-12-22T11:07:06.000Z',
    dateLabel: 'Dec 22',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Nym added cover packets to the mixnet.',
    headlinePressroom: 'Cover packets were added to the mixnet.',
    whatChanged: 'Bogdan-Ștefan Neacșu added cover packets to the mixnet, so dummy traffic can hide real traffic.',
    whatChangedPressroom: 'Bogdan-Ștefan Neacșu authored a change adding cover packets to the mixnet.',
    whatUsersCanDo: 'This is mixnet privacy work. A shipped VPN release is a separate step.',
    whatUsersCanDoPressroom: 'This is evidence of mixnet code work. A shipped VPN release is not proven by this commit alone.',
    whyHoldersCare: 'Better privacy can matter to Nym users. It does not prove NYM buybacks or staking demand.',
    whyHoldersCarePressroom: 'Privacy-network work can matter to users. It does not prove NYM buybacks or staking demand.',
    proofs: [
      {
        label: 'nymtech/nym commit 8acda75',
        url: 'https://github.com/nymtech/nym/commit/8acda7534c1157851e828d3166c07c7997d5e8ad',
      },
      { label: 'Public identity source for Bogdan-Ștefan Neacșu', url: 'https://keybase.io/neacsubn' },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Mixnet users, once the change is released',
    tokenImpact: 'No token-demand change from this commit alone',
  },
  {
    id: 'baseline-olas-model-usage-counts',
    projectKey: 'olas',
    ...coreName('olas'),
    occurredAt: '2026-12-03T18:22:57.000Z',
    dateLabel: 'Dec 3',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Olas Mech kept model usage counts even when prices were missing.',
    headlinePressroom: 'Model usage counts were preserved when prices are missing.',
    whatChanged: 'Jose Moreira Sanchez kept model usage counts from disappearing when prices were missing.',
    whatChangedPressroom: 'Jose Moreira Sanchez authored a mech change that preserved model usage counts when prices are missing.',
    whatUsersCanDo: 'Operators can still see usage counts when a price is missing.',
    whatUsersCanDoPressroom: 'This is evidence of agent-marketplace code work. A user-facing release is not proven by this commit alone.',
    whyHoldersCare: 'Usage counts are not OLAS spent. Fees, burns, and emissions stay separate questions.',
    whyHoldersCarePressroom: 'Model token counts are unrelated to OLAS spent. Fees, burns, and emissions stay separate questions.',
    proofs: [
      {
        label: 'valory-xyz/mech commit d96d235',
        url: 'https://github.com/valory-xyz/mech/commit/d96d2350e222abaf34d2cd44071fe43cfed5199d',
      },
      {
        label: 'Public identity source for Jose Moreira Sanchez',
        url: 'https://github.com/valory-xyz/open-autonomy/blob/main/AUTHORS.md',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Mech operators reading usage counts',
    tokenImpact: 'No OLAS burn or fee change from this commit',
  },
  {
    id: 'baseline-aleph-credit-balance-skip',
    projectKey: 'aleph-cloud',
    ...coreName('aleph-cloud'),
    occurredAt: '2026-12-21T09:51:41.000Z',
    dateLabel: 'Dec 21',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Aleph nodes skip rebuilding credit balances when the numbers already match.',
    headlinePressroom: 'Credit balance rebuilding is skipped when balances agree.',
    whatChanged: 'Olivier Desenfans skipped credit-balance rebuilding when the balances already agreed.',
    whatChangedPressroom: 'Olivier Desenfans authored a pyaleph change that skipped credit balance rebuilding when balances agree.',
    whatUsersCanDo: 'Nodes can skip a rebuild that was not needed. That is operator plumbing, not a new paid feature.',
    whatUsersCanDoPressroom: 'This is evidence of node code work. It does not prove a new paid customer action.',
    whyHoldersCare: 'A bookkeeping skip is not a market purchase of ALEPH.',
    whyHoldersCarePressroom: 'A bookkeeping skip is not a market purchase of ALEPH.',
    proofs: [
      {
        label: 'aleph-im/pyaleph commit 431753a',
        url: 'https://github.com/aleph-im/pyaleph/commit/431753a185e87504788e93b9e65010ccb2896942',
      },
      {
        label: 'Public identity source for Olivier Desenfans',
        url: 'https://be.linkedin.com/in/odesenfans',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'Aleph node operators',
    tokenImpact: 'No market-purchase proof',
  },
  {
    id: 'baseline-lpt-session-completion',
    projectKey: 'livepeer',
    ...coreName('livepeer'),
    occurredAt: '2026-12-22T05:35:04.000Z',
    dateLabel: 'Dec 22',
    category: 'product',
    status: 'Shipped in code',
    headline: 'Livepeer apps can now tell the node when a session is done.',
    headlinePressroom: 'Apps can signal session completion in node code.',
    whatChanged: 'Josh Allmann added a way for apps to signal session completion in livepeer/node.',
    whatChangedPressroom: 'Josh Allmann authored a livepeer/node change so apps can signal session completion.',
    whatUsersCanDo: 'App developers can mark a session complete in node code. A network-wide rollout is a later step.',
    whatUsersCanDoPressroom: 'This is evidence of node code work. A network-wide deployment is not proven by this commit alone.',
    whyHoldersCare: 'Better node plumbing helps apps. Required LPT stake is a separate question from ETH fees.',
    whyHoldersCarePressroom: 'Node capability is separate from required LPT stake. ETH fees and LPT stake stay distinct.',
    proofs: [
      {
        label: 'livepeer/node commit b84f19b',
        url: 'https://github.com/livepeer/node/commit/b84f19b10cd85a1a34d29b1b36e2aa6344481d66',
      },
      { label: 'Public identity source for Josh Allmann', url: 'https://livepeer.org/people/josh-allmann' },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: true,
    whoBenefits: 'App developers using Livepeer nodes',
    tokenImpact: 'No change to required LPT stake from this commit',
  },
  {
    id: 'baseline-aleph-ledger-refresh-note',
    projectKey: 'aleph-cloud',
    ...coreName('aleph-cloud'),
    occurredAt: '2026-12-25T00:00:00.000Z',
    dateLabel: 'Dec 25',
    category: 'record',
    status: 'Routine record',
    headline: 'Automatic buyflow ledger refreshes are not product work.',
    headlinePressroom: 'Automatic buyflow ledger refreshes are not treated as product work.',
    whatChanged: 'The buyflow dashboard can refresh on its own. That is not a new product change.',
    whatChangedPressroom:
      'The roster warns that automatic ledger refreshes on the buyflow dashboard give no proof of a new market order.',
    whatUsersCanDo: 'You can ignore routine ledger refreshes when you are looking for product changes.',
    whatUsersCanDoPressroom: 'Readers can ignore routine ledger refreshes when looking for product changes.',
    whyHoldersCare: 'A generated refresh is not evidence of ALEPH demand.',
    whyHoldersCarePressroom: 'Generated refreshes earn no activity credit and are not evidence of ALEPH demand.',
    proofs: [
      {
        label: 'Aleph buyflow dashboard',
        url: 'https://github.com/aleph-im/aleph-buyflow-dashboard',
      },
    ],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: true,
    coreRoster: true,
    whoBenefits: 'Readers filtering noise',
    tokenImpact: 'No demand signal',
  },
]

export const REFERENCE_STORIES: FeedStory[] = REFERENCE_REPORTS.flatMap(report =>
  report.examples.map(example => ({
    id: `baseline-ref-${report.key}-${example.commit.slice(0, 7)}`,
    projectKey: report.key,
    symbol: report.symbol,
    projectName: report.symbol,
    occurredAt: example.github_timestamp,
    dateLabel: dateLabel(example.github_timestamp),
    category: 'product' as const,
    status: 'Reference code change',
    headline: example.change,
    headlinePressroom: example.change,
    whatChanged: `${example.change} in ${example.repo}.`,
    whatChangedPressroom: `${example.change} in ${example.repo}.`,
    whatUsersCanDo: 'This is a labeled reference example. It is not part of the core feed.',
    whatUsersCanDoPressroom: 'This is a labeled reference example. It is not part of the core roster feed.',
    whyHoldersCare: report.utility,
    whyHoldersCarePressroom: report.utility,
    proofs: [{ label: `${example.repo} commit`, url: example.url }],
    historical: true,
    baseline: true,
    liveAlert: false,
    scoreMovement: false,
    routine: false,
    coreRoster: false,
    whoBenefits: 'Readers of the reference report',
    tokenImpact: 'Reference only — excluded from core averages',
  })),
)

export function storiesForProject(projectKey: string): FeedStory[] {
  const core = SEED_STORIES.filter(s => s.projectKey === projectKey)
  if (core.length > 0) return core.sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))
  return REFERENCE_STORIES.filter(s => s.projectKey === projectKey).sort((a, b) =>
    b.occurredAt.localeCompare(a.occurredAt),
  )
}

export function latestCoreStory(projectKey: string): FeedStory | null {
  const stories = SEED_STORIES.filter(s => s.projectKey === projectKey && !s.routine)
  if (stories.length === 0) return null
  return stories.slice().sort((a, b) => b.occurredAt.localeCompare(a.occurredAt))[0]
}

export function coreProjectCount(): number {
  return CORE_PROJECTS.length
}
