/**
 * Seeded repo cards. Used when live GitHub lookup misses the timeout.
 * Do not invent star counts, languages, or market data here.
 */

export interface RepoSeed {
  fullName: string
  description: string
  descriptionPressroom: string
  notableLabel: string
  notableUrl: string
  notableDate: string
}

export const REPO_SEEDS: Record<string, RepoSeed> = {
  'ethersphere/bee': {
    fullName: 'ethersphere/bee',
    description: 'The Swarm node software. This is what stores and serves files on the network.',
    descriptionPressroom: 'Core Swarm Bee node: storage, retrieval, and postage-stamp accounting.',
    notableLabel: 'Bee 2.8.5 release notice',
    notableUrl: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/',
    notableDate: '2026-12-16',
  },
  'nymtech/nym': {
    fullName: 'nymtech/nym',
    description: 'The Nym mixnet. This is the privacy network that hides who is talking to whom.',
    descriptionPressroom: 'Core Nym mixnet node and protocol repository.',
    notableLabel: 'Cover packets commit',
    notableUrl: 'https://github.com/nymtech/nym/commit/8acda7534c1157851e828d3166c07c7997d5e8ad',
    notableDate: '2026-12-22',
  },
  'nymtech/nym-vpn-client': {
    fullName: 'nymtech/nym-vpn-client',
    description: 'The NymVPN apps people install to use the privacy network.',
    descriptionPressroom: 'NymVPN client applications for desktop and mobile.',
    notableLabel: 'NymVPN download page',
    notableUrl: 'https://nym.com/download/linux',
    notableDate: '2026-12-26',
  },
  'valory-xyz/mech': {
    fullName: 'valory-xyz/mech',
    description: 'Olas Mech software. Agents use this marketplace to take paid tasks.',
    descriptionPressroom: 'Olas Mech marketplace and agent-task execution repository.',
    notableLabel: 'Model usage counts commit',
    notableUrl: 'https://github.com/valory-xyz/mech/commit/d96d2350e222abaf34d2cd44071fe43cfed5199d',
    notableDate: '2026-12-03',
  },
  'valory-xyz/olas-operate-app': {
    fullName: 'valory-xyz/olas-operate-app',
    description: 'The app operators use to run Olas agents.',
    descriptionPressroom: 'Operator application for running Olas autonomous agents.',
    notableLabel: 'Olas stack dependency graph',
    notableUrl: 'https://stack.olas.network/dependency_graph/',
    notableDate: '2026-12-26',
  },
  'aleph-im/pyaleph': {
    fullName: 'aleph-im/pyaleph',
    description: 'Aleph Cloud node software. This is the core of the cloud compute network.',
    descriptionPressroom: 'Aleph Cloud core node implementation in Python.',
    notableLabel: 'Credit-balance skip commit',
    notableUrl: 'https://github.com/aleph-im/pyaleph/commit/431753a185e87504788e93b9e65010ccb2896942',
    notableDate: '2026-12-21',
  },
  'aleph-im/aleph-buyflow-dashboard': {
    fullName: 'aleph-im/aleph-buyflow-dashboard',
    description: 'A payment ledger dashboard. We track it as evidence, not as product shipping.',
    descriptionPressroom: 'Evidence-only buyflow ledger. Not scored as a product-activity repo.',
    notableLabel: 'Dated buyflow ledger snapshot',
    notableUrl:
      'https://github.com/aleph-im/aleph-buyflow-dashboard/blob/beccd83b76287c1a268883191b3f1a2a655ce95a/web/data/flow.json',
    notableDate: '2026-12-25',
  },
  'helium/oracles': {
    fullName: 'helium/oracles',
    description: 'Helium network data oracles. These publish the wireless network’s public data.',
    descriptionPressroom: 'Helium oracles for network data publication.',
    notableLabel: 'Helium network data docs',
    notableUrl: 'https://docs.helium.com/network-data/network-data/',
    notableDate: '2026-12-26',
  },
  'helium/helium-wallet-rs': {
    fullName: 'helium/helium-wallet-rs',
    description: 'The Helium command-line wallet used to manage accounts and transactions.',
    descriptionPressroom: 'Helium CLI wallet in Rust.',
    notableLabel: 'Lookup-table account check commit',
    notableUrl: 'https://github.com/helium/helium-wallet-rs/commit/eacd33031f44eab5932458137d073475b495180f',
    notableDate: '2026-12-22',
  },
  'livepeer/node': {
    fullName: 'livepeer/node',
    description: 'The Livepeer node. Apps use it to transcode video and run AI jobs.',
    descriptionPressroom: 'Current Livepeer node stack. The old go-livepeer repo is excluded.',
    notableLabel: 'Session completion commit',
    notableUrl: 'https://github.com/livepeer/node/commit/b84f19b10cd85a1a34d29b1b36e2aa6344481d66',
    notableDate: '2026-12-22',
  },
  'clawdbotatg/clawd-twitter-proxy': {
    fullName: 'clawdbotatg/clawd-twitter-proxy',
    description: 'CLAWD Twitter proxy. Kept here as a labeled reference report.',
    descriptionPressroom: 'Reference-only CLAWD proxy repository.',
    notableLabel: 'Browser worker commit',
    notableUrl: 'https://github.com/clawdbotatg/clawd-twitter-proxy/commit/051a3d78ddd59015bd12746648855616d63d13ff',
    notableDate: '2026-12-21',
  },
  'clawdbotatg/clawd-harness': {
    fullName: 'clawdbotatg/clawd-harness',
    description: 'CLAWD harness. Kept here as a labeled reference report.',
    descriptionPressroom: 'Reference-only CLAWD harness repository.',
    notableLabel: 'Voice note reply commit',
    notableUrl: 'https://github.com/clawdbotatg/clawd-harness/commit/4e6055efb78ede251bd06ffa144d4eec401039b1',
    notableDate: '2026-12-26',
  },
  'metavert-io/matrioshka-brain': {
    fullName: 'metavert-io/matrioshka-brain',
    description: 'Matrioshka brain. Kept here as a labeled reference report.',
    descriptionPressroom: 'Reference-only Matrioshka brain repository.',
    notableLabel: 'Wallet forensics commit',
    notableUrl: 'https://github.com/metavert-io/matrioshka-brain/commit/2fda7514841ccb7a738b180f7575bc3f342b019c',
    notableDate: '2026-12-24',
  },
  'metavert-io/murmuration': {
    fullName: 'metavert-io/murmuration',
    description: 'Murmuration companion repo. Kept here as a labeled reference report.',
    descriptionPressroom: 'Reference-only Murmuration repository.',
    notableLabel: 'Matrioshka project settings',
    notableUrl:
      'https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/lib/project.ts',
    notableDate: '2026-12-26',
  },
}

export function repoSeedFor(fullName: string): RepoSeed | null {
  return REPO_SEEDS[fullName] ?? null
}
