/**
 * Typed registry loaded from docs/Build_Report_Roster.json.
 * Projects are keyed by stable project key. Never join market data by ticker.
 * chain_bindings stay empty in v1.
 */

import rosterJson from '@/docs/Build_Report_Roster.json'

export type ProjectClassification = 'proposed_core' | 'reference_only'

export type HolderEconomicsLabel =
  | 'Required'
  | 'Staking'
  | 'Buyback'
  | 'Optional'
  | 'Indirect'
  | 'Unproven'

export interface RosterRepo {
  github_id: string
  full_name: string
  url: string
  default_branch: string
  owner_type: string
  role: string
  public: boolean
  archived: boolean
  source: string
}

export interface DeveloperProof {
  repo: string
  commit: string
  url: string
  github_author: string
  github_timestamp: string
  change: string
  release_or_use_proven_by_this_change: boolean
}

export interface RosterDeveloper {
  name: string
  login: string
  identity_source: string
  credit: string
  proof: DeveloperProof
  corroboration?: string
}

export interface CoreProject {
  key: string
  symbol: string
  project: string
  classification: 'proposed_core'
  product: string
  utility: string
  utility_source: string
  question: string
  developer: RosterDeveloper
  repos: RosterRepo[]
  grade: null
  chain_bindings: unknown[]
  economic_source?: string
  supply_source?: string
}

export interface ReferenceExample {
  repo: string
  commit: string
  url: string
  github_author: string
  github_timestamp: string
  change: string
  release_or_use_proven_by_this_change: boolean
}

export interface ReferenceReport {
  key: string
  symbol: string
  classification: 'reference_only'
  report: string
  reason: string
  context_source: string
  utility: string
  utility_source: string
  repos: RosterRepo[]
  examples: ReferenceExample[]
  grade: null
}

export interface RosterFile {
  schema_version: number
  as_of: string
  purpose: string
  identity_scope: string
  scope: string
  projects: CoreProject[]
  reference_reports: ReferenceReport[]
}

export interface HolderEconomicsProfile {
  labels: HolderEconomicsLabel[]
  summary: string
  caveat: string
  source: string
}

const ROSTER = rosterJson as RosterFile

export const ROSTER_AS_OF = ROSTER.as_of
export const IDENTITY_CAVEAT =
  'This is a public credit, not a legal identity check.'

export const CORE_PROJECTS: CoreProject[] = ROSTER.projects
export const REFERENCE_REPORTS: ReferenceReport[] = ROSTER.reference_reports

export const CORE_PROJECT_KEYS = CORE_PROJECTS.map(p => p.key)
export const DEFAULT_FOLLOWED_KEYS = [...CORE_PROJECT_KEYS]

const SLUG_TO_KEY: Record<string, string> = {
  bzz: 'swarm',
  swarm: 'swarm',
  nym: 'nym',
  olas: 'olas',
  aleph: 'aleph-cloud',
  'aleph-cloud': 'aleph-cloud',
  hnt: 'helium',
  helium: 'helium',
  lpt: 'livepeer',
  livepeer: 'livepeer',
  clawd: 'clawd',
  matrioshka: 'matrioshka',
}

const KEY_TO_SLUG: Record<string, string> = {
  swarm: 'bzz',
  nym: 'nym',
  olas: 'olas',
  'aleph-cloud': 'aleph',
  helium: 'hnt',
  livepeer: 'lpt',
  clawd: 'clawd',
  matrioshka: 'matrioshka',
}

export function resolveProjectKey(slugOrKey: string): string | null {
  const normalized = slugOrKey.trim().toLowerCase()
  return SLUG_TO_KEY[normalized] ?? null
}

export function tokenSlugForKey(key: string): string {
  return KEY_TO_SLUG[key] ?? key
}

export function getCoreProject(key: string): CoreProject | undefined {
  return CORE_PROJECTS.find(p => p.key === key)
}

export function getReferenceReport(key: string): ReferenceReport | undefined {
  return REFERENCE_REPORTS.find(p => p.key === key)
}

export function isCoreProjectKey(key: string): boolean {
  return CORE_PROJECT_KEYS.includes(key)
}

export function isReferenceKey(key: string): boolean {
  return REFERENCE_REPORTS.some(p => p.key === key)
}

export function productRepos(project: CoreProject): RosterRepo[] {
  return project.repos.filter(r => r.role !== 'evidence_only')
}

export function evidenceOnlyRepos(project: CoreProject): RosterRepo[] {
  return project.repos.filter(r => r.role === 'evidence_only')
}

/** Documented token-role badges. Separate from software grades. */
export function holderEconomicsFor(key: string): HolderEconomicsProfile {
  switch (key) {
    case 'swarm':
      return {
        labels: ['Required', 'Staking'],
        summary: 'Gnosis xBZZ pays for storage stamps and provides node stake.',
        caveat: 'A storage reliability fix does not add a new token requirement.',
        source: 'https://docs.ethswarm.org/docs/concepts/incentives/redistribution-game/',
      }
    case 'nym':
      return {
        labels: ['Staking'],
        summary: 'NYM backs node staking. Nym describes subscription-funded purchases.',
        caveat:
          'Nym describes subscription-funded purchases. That is not treated as a proven buyback without dated order evidence.',
        source: 'https://nym.com/token',
      }
    case 'olas':
      return {
        labels: ['Staking'],
        summary: 'Operators stake OLAS against agent activity. The marketplace reports protocol fees.',
        caveat:
          'Protocol fees are noted separately. This report does not claim OLAS burns without evidence.',
        source: 'https://olas.network/staking',
      }
    case 'aleph-cloud':
      return {
        labels: ['Optional'],
        summary: 'ALEPH buys discounted credits. Customers can also pay in other currencies.',
        caveat:
          'A direct ALEPH payment is not proof of a market purchase. The payer’s source of tokens can be unknown.',
        source: 'https://aleph.cloud/blog/articles/sunsetting-payg-holder-tier',
      }
    case 'helium':
      return {
        labels: ['Required'],
        summary: 'HNT is burned to create Data Credits for network use.',
        caveat:
          'A wallet code change cannot establish higher carrier traffic or HNT demand. Inventory, purchases, subsidies, and issuance stay separate.',
        source: 'https://docs.helium.com/tokens/data-credit/',
      }
    case 'livepeer':
      return {
        labels: ['Staking'],
        summary: 'Active operators need self-staked and delegated LPT.',
        caveat: 'Fees paid in ETH are a separate question from required LPT stake.',
        source: 'https://livepeer.org/token',
      }
    case 'clawd':
      return {
        labels: ['Indirect'],
        summary:
          'The proxy describes spending Conviction points earned by staking CLAWD. A point spend is distinct from burning CLAWD.',
        caveat:
          'Reference report only. Named human code attribution remains open. Not included in core averages.',
        source:
          'https://github.com/clawdbotatg/clawd-twitter-proxy/blob/051a3d78ddd59015bd12746648855616d63d13ff/README.md',
      }
    case 'matrioshka':
      return {
        labels: ['Unproven'],
        summary: 'Solana market analysis and paper simulation. Token utility unresolved.',
        caveat:
          'Reference report only. Own-copy use of the brain is described as free. A live hold-or-spend benefit remains unverified.',
        source:
          'https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/components/HowWeScoreContent.tsx',
      }
    default:
      return {
        labels: ['Unproven'],
        summary: 'Token role is not documented in the roster.',
        caveat: 'Unknown token use is not treated as optional or required.',
        source: '',
      }
  }
}

export function whatItIs(key: string): string {
  const core = getCoreProject(key)
  if (core) return `${core.project} is a ${core.product.toLowerCase()} project.`
  if (key === 'clawd') {
    return 'CLAWD is kept as a labeled reference report while named human code attribution remains open.'
  }
  if (key === 'matrioshka') {
    return 'MATRIOSHKA is kept as a labeled reference report for a Solana market-analysis brain and paper simulation.'
  }
  return 'This project is not in the roster.'
}

/** Chain is omitted unless chain_bindings or a cited source records it. Bindings are empty in v1. */
export function documentedChainLabel(_key: string): string | null {
  return null
}

export function whyHoldersCare(key: string): string {
  const econ = holderEconomicsFor(key)
  return `${econ.summary} ${econ.caveat}`
}

export const ALL_TOKEN_SLUGS = [
  'bzz',
  'swarm',
  'nym',
  'olas',
  'aleph',
  'aleph-cloud',
  'hnt',
  'helium',
  'lpt',
  'livepeer',
  'clawd',
  'matrioshka',
] as const
