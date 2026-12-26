/**
 * Initial baseline software grades for the six core tokens.
 * Grounded in roster repos, December releases/commits, named developers,
 * and documented product utility. Holder Economics is never mixed in.
 * These are interpretive starting grades, labeled for rescore.
 */

import { pctToLetter } from '@/lib/gradeLetters'

export interface GradeProof {
  label: string
  url: string
}

export interface PillarGrade {
  id: 'builder-activity' | 'product-utility' | 'builder-standards'
  label: string
  pct: number
  letter: string
  rationale: string
  rationalePressroom: string
  working: string
  workingPressroom: string
  holdingBack: string
  holdingBackPressroom: string
  proofs: GradeProof[]
}

export interface BaselineGrade {
  projectKey: string
  symbol: string
  overallPct: number
  overallLetter: string
  overallRationale: string
  overallRationalePressroom: string
  plainEnglish: string
  plainEnglishPressroom: string
  verdict: string
  verdictPressroom: string
  latestStatus: string
  builderActivity: PillarGrade
  productUtility: PillarGrade
  builderStandards: PillarGrade
}

function overallFrom(activity: number, utility: number, standards: number): { pct: number; letter: string } {
  const pct = Math.round((activity + utility + standards) / 3)
  return { pct, letter: pctToLetter(pct) }
}

function pillar(
  id: PillarGrade['id'],
  label: string,
  pct: number,
  fields: Omit<PillarGrade, 'id' | 'label' | 'pct' | 'letter'>,
): PillarGrade {
  return { id, label, pct, letter: pctToLetter(pct), ...fields }
}

const BZZ_ACTIVITY = 88
const BZZ_UTILITY = 91
const BZZ_STANDARDS = 88
const BZZ_OVERALL = overallFrom(BZZ_ACTIVITY, BZZ_UTILITY, BZZ_STANDARDS)

const NYM_ACTIVITY = 84
const NYM_UTILITY = 87
const NYM_STANDARDS = 84
const NYM_OVERALL = overallFrom(NYM_ACTIVITY, NYM_UTILITY, NYM_STANDARDS)

const OLAS_ACTIVITY = 83
const OLAS_UTILITY = 84
const OLAS_STANDARDS = 83
const OLAS_OVERALL = overallFrom(OLAS_ACTIVITY, OLAS_UTILITY, OLAS_STANDARDS)

const ALEPH_ACTIVITY = 83
const ALEPH_UTILITY = 84
const ALEPH_STANDARDS = 82
const ALEPH_OVERALL = overallFrom(ALEPH_ACTIVITY, ALEPH_UTILITY, ALEPH_STANDARDS)

const HNT_ACTIVITY = 85
const HNT_UTILITY = 91
const HNT_STANDARDS = 87
const HNT_OVERALL = overallFrom(HNT_ACTIVITY, HNT_UTILITY, HNT_STANDARDS)

const LPT_ACTIVITY = 87
const LPT_UTILITY = 88
const LPT_STANDARDS = 87
const LPT_OVERALL = overallFrom(LPT_ACTIVITY, LPT_UTILITY, LPT_STANDARDS)

export const BASELINE_GRADES: Record<string, BaselineGrade> = {
  swarm: {
    projectKey: 'swarm',
    symbol: 'BZZ',
    overallPct: BZZ_OVERALL.pct,
    overallLetter: BZZ_OVERALL.letter,
    overallRationale:
      'Swarm is a working storage network with a named December release. The overall grade averages shipping, product use, and builder standards. Token price is not part of it.',
    overallRationalePressroom:
      'Overall is the rounded mean of Builder Activity, Product Utility, and Builder Standards. Holder Economics is excluded.',
    plainEnglish: 'Swarm stores files on a public network. Bee 2.8.5 just fixed uploads that were stalling.',
    plainEnglishPressroom: 'Decentralized file storage. Bee 2.8.5 shipped an upload-stall fix.',
    verdict:
      'Swarm is a file-storage network. People and apps use it to keep files without a single company’s hard drive. In December the team shipped Bee 2.8.5 so uploads stop stalling, and the core node repo is still moving.',
    verdictPressroom:
      'Swarm is decentralized file storage. Bee is the node. December evidence includes the Bee 2.8.5 release and a Bee access-control commit co-authored by Viktor Trón. xBZZ pays for stamps and node stake.',
    latestStatus: 'Bee 2.8.5 released',
    builderActivity: pillar('builder-activity', 'Builder Activity', BZZ_ACTIVITY, {
      rationale:
        'The core Bee repo shipped a named December release, and a public access-control fix landed the week before.',
      rationalePressroom:
        'ethersphere/bee published Bee 2.8.5 on Dec 16 and a Dec 11 access-control commit. Activity is scored from those dated records.',
      working: 'Bee 2.8.5 is a real release with a public notice, not just a quiet commit.',
      workingPressroom: 'Named Bee 2.8.5 release notice plus a dated core-repo commit.',
      holdingBack: 'This starting grade uses the December roster records. A later rescore can move it.',
      holdingBackPressroom: 'Initial baseline from seeded December evidence. Live four-block rescoring can revise it.',
      proofs: [
        { label: 'Bee 2.8.5 release', url: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/' },
        { label: 'Bee access-control commit', url: 'https://github.com/ethersphere/bee/commit/7ec1f92dd3682c5559a17ac1298e477d99c332ef' },
        { label: 'ethersphere/bee', url: 'https://github.com/ethersphere/bee' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', BZZ_UTILITY, {
      rationale:
        'Swarm’s job is storing and serving files. The public docs describe paying for storage with xBZZ stamps.',
      rationalePressroom:
        'Product is file storage. Utility source documents Gnosis xBZZ for postage stamps and node stake.',
      working: 'There is a public node, public docs, and a documented way to pay for storage.',
      workingPressroom: 'Public Bee node, public docs, documented stamp payment path.',
      holdingBack: 'A storage fix does not by itself prove new paid demand this month.',
      holdingBackPressroom: 'Release evidence is not treated as a new stamp-purchase series.',
      proofs: [
        { label: 'Storage incentives docs', url: 'https://docs.ethswarm.org/docs/concepts/incentives/redistribution-game/' },
        { label: 'Bee 2.8.5 release', url: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', BZZ_STANDARDS, {
      rationale:
        'The core repo is public, the December release has a notice, and Viktor Trón is named on a dated Bee change.',
      rationalePressroom:
        'Public core repo, named release notice, and dated co-author credit for Viktor Trón on ethersphere/bee.',
      working: 'You can open the repo, the release note, and the named developer credit.',
      workingPressroom: 'Public GitHub history, release notice, and identity source github.com/zelig.',
      holdingBack: 'This starting grade does not claim a full test-suite audit.',
      holdingBackPressroom: 'Initial standards grade from public repo, release, and attribution. Full test review is for rescore.',
      proofs: [
        { label: 'ethersphere/bee', url: 'https://github.com/ethersphere/bee' },
        { label: 'Viktor Trón on GitHub', url: 'https://github.com/zelig' },
        { label: 'Bee 2.8.5 release', url: 'https://www.ethswarm.org/blog/2026/bee-2-8-5-release/' },
      ],
    }),
  },
  nym: {
    projectKey: 'nym',
    symbol: 'NYM',
    overallPct: NYM_OVERALL.pct,
    overallLetter: NYM_OVERALL.letter,
    overallRationale:
      'Nym has a public mixnet and a VPN people can download. December mixnet work is visible. The overall grade is the three software pillars only.',
    overallRationalePressroom:
      'Overall is the rounded mean of the three software pillars. NYM staking is reported separately.',
    plainEnglish: 'Nym hides internet traffic. In December the mixnet added cover packets.',
    plainEnglishPressroom: 'Privacy mixnet plus NymVPN. Cover packets landed on nymtech/nym on Dec 22.',
    verdict:
      'Nym builds private internet access. People use NymVPN to hide their traffic, and node operators run the mixnet. In December the core repo added cover packets, which makes it harder to tell real traffic from noise.',
    verdictPressroom:
      'Nym is a mixnet plus VPN clients. December evidence is the cover-packet commit by Bogdan-Ștefan Neacșu. NYM backs node staking; subscription-funded purchases are described, not treated as a proven buyback.',
    latestStatus: 'Cover packets added',
    builderActivity: pillar('builder-activity', 'Builder Activity', NYM_ACTIVITY, {
      rationale: 'The core mixnet repo took a dated December change, and the VPN client is a tracked public app.',
      rationalePressroom: 'nymtech/nym Dec 22 cover-packet commit; nymtech/nym-vpn-client is the application repo.',
      working: 'Named developer, dated commit, and a public VPN client repo.',
      workingPressroom: 'Author credit, commit URL, and application repo on the roster.',
      holdingBack: 'A mixnet commit is not the same thing as a shipped VPN release.',
      holdingBackPressroom: 'Commit evidence is not scored as a verified VPN deployment.',
      proofs: [
        { label: 'Cover packets commit', url: 'https://github.com/nymtech/nym/commit/8acda7534c1157851e828d3166c07c7997d5e8ad' },
        { label: 'nymtech/nym', url: 'https://github.com/nymtech/nym' },
        { label: 'nymtech/nym-vpn-client', url: 'https://github.com/nymtech/nym-vpn-client' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', NYM_UTILITY, {
      rationale: 'NymVPN is a product people can download. The mixnet is the privacy network behind it.',
      rationalePressroom: 'Public VPN download path and mixnet README are the utility sources.',
      working: 'There is a public download page and a public mixnet repo.',
      workingPressroom: 'nym.com download path and nymtech/nym README.',
      holdingBack: 'Download pages do not prove repeat paid use this month.',
      holdingBackPressroom: 'Access evidence is not treated as paid-demand corroboration.',
      proofs: [
        { label: 'NymVPN download', url: 'https://nym.com/download/linux' },
        { label: 'Nym token page', url: 'https://nym.com/token' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', NYM_STANDARDS, {
      rationale: 'Both tracked repos are public, and Bogdan-Ștefan Neacșu is named on the December mixnet change.',
      rationalePressroom: 'Public core and application repos; named author with Keybase identity source.',
      working: 'The code and the author credit are public.',
      workingPressroom: 'Public GitHub history and keybase.io/neacsubn.',
      holdingBack: 'This starting grade is not a full security audit of the mixnet.',
      holdingBackPressroom: 'Initial standards grade from public repos and attribution.',
      proofs: [
        { label: 'nymtech/nym', url: 'https://github.com/nymtech/nym' },
        { label: 'Bogdan-Ștefan Neacșu', url: 'https://keybase.io/neacsubn' },
      ],
    }),
  },
  olas: {
    projectKey: 'olas',
    symbol: 'OLAS',
    overallPct: OLAS_OVERALL.pct,
    overallLetter: OLAS_OVERALL.letter,
    overallRationale:
      'Olas has public agent software and an operate app. December Mech work is on the record. Overall is software only.',
    overallRationalePressroom:
      'Overall is the rounded mean of the three software pillars. OLAS staking stays a separate badge.',
    plainEnglish: 'Olas runs autonomous agents. Operators stake OLAS to do that work.',
    plainEnglishPressroom: 'Autonomous-agent stack. Mech and olas-operate-app are the tracked repos.',
    verdict:
      'Olas builds autonomous agents that can take tasks on a marketplace. Operators run those agents, and they stake OLAS to do it. December’s tracked change kept model usage counts intact when prices were missing.',
    verdictPressroom:
      'Olas is an autonomous-agent stack. December evidence is the Mech usage-count commit by Jose Moreira Sanchez. Operators stake OLAS; protocol fees are noted separately from burns.',
    latestStatus: 'Mech usage-count fix',
    builderActivity: pillar('builder-activity', 'Builder Activity', OLAS_ACTIVITY, {
      rationale: 'The Mech repo has a dated December commit, and the operate app is a tracked public product repo.',
      rationalePressroom: 'valory-xyz/mech Dec 3 commit; valory-xyz/olas-operate-app is the application repo.',
      working: 'Named author, dated commit, and two public Valory repos.',
      workingPressroom: 'Author credit and both roster repos.',
      holdingBack: 'The latest seeded Mech change is earlier in December than the other core tokens.',
      holdingBackPressroom: 'Seeded Mech evidence is dated Dec 3. Later live heads can update the card.',
      proofs: [
        { label: 'Mech usage-count commit', url: 'https://github.com/valory-xyz/mech/commit/d96d2350e222abaf34d2cd44071fe43cfed5199d' },
        { label: 'valory-xyz/mech', url: 'https://github.com/valory-xyz/mech' },
        { label: 'olas-operate-app', url: 'https://github.com/valory-xyz/olas-operate-app' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', OLAS_UTILITY, {
      rationale: 'Olas publishes an agent marketplace and an operate app. Operators stake OLAS against that activity.',
      rationalePressroom: 'Public Mech and operate-app repos; staking docs describe operator stake.',
      working: 'The product repos and staking docs are public.',
      workingPressroom: 'stack.olas.network dependency graph and olas.network/staking.',
      holdingBack: 'Model usage counts are not the same thing as OLAS spent.',
      holdingBackPressroom: 'Usage-count preservation is not scored as fee or burn evidence.',
      proofs: [
        { label: 'Olas staking', url: 'https://olas.network/staking' },
        { label: 'Olas stack graph', url: 'https://stack.olas.network/dependency_graph/' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', OLAS_STANDARDS, {
      rationale: 'The Valory repos are public, and Jose Moreira Sanchez is named in the authors file and on the December commit.',
      rationalePressroom: 'Public repos plus AUTHORS.md identity source and dated Mech commit.',
      working: 'You can open the code and the named author credit.',
      workingPressroom: 'Public GitHub history and open-autonomy AUTHORS.md.',
      holdingBack: 'This starting grade does not claim a full marketplace audit.',
      holdingBackPressroom: 'Initial standards grade from public repos and attribution.',
      proofs: [
        { label: 'Jose Moreira Sanchez credit', url: 'https://github.com/valory-xyz/open-autonomy/blob/main/AUTHORS.md' },
        { label: 'valory-xyz/mech', url: 'https://github.com/valory-xyz/mech' },
      ],
    }),
  },
  'aleph-cloud': {
    projectKey: 'aleph-cloud',
    symbol: 'ALEPH',
    overallPct: ALEPH_OVERALL.pct,
    overallLetter: ALEPH_OVERALL.letter,
    overallRationale:
      'Aleph Cloud is a public compute network with a core node repo. December node work is visible. Overall is software only; ALEPH payment is optional.',
    overallRationalePressroom:
      'Overall is the rounded mean of the three software pillars. Optional ALEPH payment is not mixed in.',
    plainEnglish: 'Aleph Cloud sells cloud compute. Customers can pay with ALEPH or other currencies.',
    plainEnglishPressroom: 'Cloud compute. pyaleph is core; the buyflow dashboard is evidence only.',
    verdict:
      'Aleph Cloud sells cloud compute. Developers use it to run programs without standing up their own servers. Customers can pay with ALEPH for a discount, or pay another way. December’s core-node change skipped a credit rebuild when the balances already matched.',
    verdictPressroom:
      'Aleph Cloud is decentralized compute. December evidence is the pyaleph credit-balance commit by Olivier Desenfans. ALEPH buys discounted credits; other currencies are also accepted.',
    latestStatus: 'Direct ALEPH payment recorded',
    builderActivity: pillar('builder-activity', 'Builder Activity', ALEPH_ACTIVITY, {
      rationale: 'The core pyaleph repo has a dated December commit from a named developer.',
      rationalePressroom: 'aleph-im/pyaleph Dec 21 commit. The buyflow dashboard is not scored as product activity.',
      working: 'Named author and a public core node repo.',
      workingPressroom: 'odesenfans commit on pyaleph; evidence-only dashboard kept separate.',
      holdingBack: 'A bookkeeping skip is useful, but it is not a new customer feature by itself.',
      holdingBackPressroom: 'Credit-balance skip is code evidence, not a new paid workflow.',
      proofs: [
        { label: 'pyaleph credit-balance commit', url: 'https://github.com/aleph-im/pyaleph/commit/431753a185e87504788e93b9e65010ccb2896942' },
        { label: 'aleph-im/pyaleph', url: 'https://github.com/aleph-im/pyaleph' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', ALEPH_UTILITY, {
      rationale: 'Aleph Cloud is a public compute product. Docs describe paying with ALEPH or other currencies.',
      rationalePressroom: 'Public node docs and the PAYG holder-tier sunset note.',
      working: 'There is a public node repo and public payment docs.',
      workingPressroom: 'docs.aleph.cloud compute notes and aleph.cloud payment article.',
      holdingBack: 'A direct ALEPH payment is not proof that someone bought ALEPH on the market.',
      holdingBackPressroom: 'Direct token payment and market purchase are scored as separate facts.',
      proofs: [
        { label: 'ALEPH payment note', url: 'https://aleph.cloud/blog/articles/sunsetting-payg-holder-tier' },
        { label: 'Aleph compute docs', url: 'https://docs.aleph.cloud/nodes/compute/troubleshooting/' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', ALEPH_STANDARDS, {
      rationale: 'The core node repo is public, and Olivier Desenfans is named on the December change.',
      rationalePressroom: 'Public pyaleph repo and LinkedIn identity source for Olivier Desenfans.',
      working: 'The code and the author credit are public.',
      workingPressroom: 'Public GitHub history and be.linkedin.com/in/odesenfans.',
      holdingBack: 'The buyflow dashboard is evidence only, so it does not lift the product-standards grade.',
      holdingBackPressroom: 'Evidence-only repo excluded from product-activity scoring.',
      proofs: [
        { label: 'aleph-im/pyaleph', url: 'https://github.com/aleph-im/pyaleph' },
        { label: 'Olivier Desenfans', url: 'https://be.linkedin.com/in/odesenfans' },
      ],
    }),
  },
  helium: {
    projectKey: 'helium',
    symbol: 'HNT',
    overallPct: HNT_OVERALL.pct,
    overallLetter: HNT_OVERALL.letter,
    overallRationale:
      'Helium is a live wireless data network with public oracles and a CLI wallet. Overall is software only. HNT burn-for-credits stays a separate badge.',
    overallRationalePressroom:
      'Overall is the rounded mean of the three software pillars. HNT Data Credit burns are Holder Economics.',
    plainEnglish: 'Helium runs wireless data networks. HNT is burned to make Data Credits for usage.',
    plainEnglishPressroom: 'Wireless data network. Tracked repos: helium/oracles and helium-wallet-rs.',
    verdict:
      'Helium builds wireless data networks. People and devices use those networks to move data, and usage is paid with Data Credits made by burning HNT. In December the CLI wallet added an extra check for accounts loaded through lookup tables.',
    verdictPressroom:
      'Helium is a wireless data network. December evidence is the helium-wallet-rs lookup-table commit by Marc Nijdam. HNT is burned to create Data Credits.',
    latestStatus: 'Wallet account check landed',
    builderActivity: pillar('builder-activity', 'Builder Activity', HNT_ACTIVITY, {
      rationale: 'The CLI wallet has a dated December commit, and the oracles repo is the tracked core data path.',
      rationalePressroom: 'helium-wallet-rs Dec 22 commit; helium/oracles is the core roster repo.',
      working: 'Named author, dated wallet commit, and two public Helium repos.',
      workingPressroom: 'madninja commit plus both roster repos.',
      holdingBack: 'A wallet check is not proof of higher carrier traffic.',
      holdingBackPressroom: 'Wallet code change is not scored as traffic or demand.',
      proofs: [
        { label: 'Wallet lookup-table commit', url: 'https://github.com/helium/helium-wallet-rs/commit/eacd33031f44eab5932458137d073475b495180f' },
        { label: 'helium/oracles', url: 'https://github.com/helium/oracles' },
        { label: 'helium-wallet-rs', url: 'https://github.com/helium/helium-wallet-rs' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', HNT_UTILITY, {
      rationale: 'Helium’s product is wireless data. Public docs say HNT is burned to create Data Credits for use.',
      rationalePressroom: 'Network-data docs and Data Credit docs are the utility sources.',
      working: 'There is a live product category, public docs, and a required usage path.',
      workingPressroom: 'docs.helium.com network data and Data Credit pages.',
      holdingBack: 'A wallet commit cannot show that traffic or HNT demand went up.',
      holdingBackPressroom: 'Inventory, purchases, subsidies, and issuance stay separate from this software grade.',
      proofs: [
        { label: 'Data Credit docs', url: 'https://docs.helium.com/tokens/data-credit/' },
        { label: 'Network data docs', url: 'https://docs.helium.com/network-data/network-data/' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', HNT_STANDARDS, {
      rationale: 'Helium’s tracked repos are public, and Marc Nijdam is named on the December wallet change.',
      rationalePressroom: 'Public Helium repos and denylist release identity source for Marc Nijdam.',
      working: 'The code, docs, and author credit are public.',
      workingPressroom: 'Public GitHub history and github.com/helium/denylist/releases.',
      holdingBack: 'This starting grade is not a full radio-network audit.',
      holdingBackPressroom: 'Initial standards grade from public repos and attribution.',
      proofs: [
        { label: 'helium-wallet-rs', url: 'https://github.com/helium/helium-wallet-rs' },
        { label: 'Marc Nijdam credit', url: 'https://github.com/helium/denylist/releases' },
      ],
    }),
  },
  livepeer: {
    projectKey: 'livepeer',
    symbol: 'LPT',
    overallPct: LPT_OVERALL.pct,
    overallLetter: LPT_OVERALL.letter,
    overallRationale:
      'Livepeer has a current public node for video and AI jobs. December node work is visible. Overall is software only.',
    overallRationalePressroom:
      'Overall is the rounded mean of the three software pillars. Required LPT stake stays a separate badge.',
    plainEnglish: 'Livepeer transcodes video and runs AI jobs. Operators need staked LPT to do that work.',
    plainEnglishPressroom: 'Video and AI compute. Tracked repo is livepeer/node.',
    verdict:
      'Livepeer builds video and AI compute. Apps send jobs to operators, and those operators need self-staked and delegated LPT. In December the node code let apps signal when a session is done.',
    verdictPressroom:
      'Livepeer is video and AI compute. December evidence is the livepeer/node session-completion commit by Josh Allmann. Active operators need staked and delegated LPT.',
    latestStatus: 'Session completion landed',
    builderActivity: pillar('builder-activity', 'Builder Activity', LPT_ACTIVITY, {
      rationale: 'The current node repo has a dated December commit from a named developer.',
      rationalePressroom: 'livepeer/node Dec 22 commit. The old go-livepeer repo is excluded.',
      working: 'Named author, dated commit, and the current public node repo.',
      workingPressroom: 'j0sh commit on livepeer/node.',
      holdingBack: 'A node commit is not proof that every operator has deployed it.',
      holdingBackPressroom: 'Commit evidence is not scored as a network-wide deployment.',
      proofs: [
        { label: 'Session completion commit', url: 'https://github.com/livepeer/node/commit/b84f19b10cd85a1a34d29b1b36e2aa6344481d66' },
        { label: 'livepeer/node', url: 'https://github.com/livepeer/node' },
      ],
    }),
    productUtility: pillar('product-utility', 'Product Utility', LPT_UTILITY, {
      rationale: 'Livepeer’s product is video and AI compute. Public docs say active operators need staked LPT.',
      rationalePressroom: 'livepeer.org/token documents operator stake. Fees paid in ETH stay a separate question.',
      working: 'There is a public node, public token docs, and a clear operator role.',
      workingPressroom: 'livepeer/node and livepeer.org/token.',
      holdingBack: 'ETH fees and LPT stake are different facts. This grade does not mix them.',
      holdingBackPressroom: 'Fee denomination is not added to the software utility score.',
      proofs: [
        { label: 'Livepeer token docs', url: 'https://livepeer.org/token' },
        { label: 'Node stack note', url: 'https://livepeer.org/blog/third-party-bonding-authorization-livepeer-node-stack' },
      ],
    }),
    builderStandards: pillar('builder-standards', 'Builder Standards', LPT_STANDARDS, {
      rationale: 'The current node repo is public, and Josh Allmann is named on the December change.',
      rationalePressroom: 'Public livepeer/node history and livepeer.org people page for Josh Allmann.',
      working: 'The code and the author credit are public.',
      workingPressroom: 'Public GitHub history and livepeer.org/people/josh-allmann.',
      holdingBack: 'This starting grade is not a full transcoding-network audit.',
      holdingBackPressroom: 'Initial standards grade from public repo and attribution.',
      proofs: [
        { label: 'livepeer/node', url: 'https://github.com/livepeer/node' },
        { label: 'Josh Allmann', url: 'https://livepeer.org/people/josh-allmann' },
      ],
    }),
  },
}

export function baselineGradeFor(projectKey: string): BaselineGrade | null {
  return BASELINE_GRADES[projectKey] ?? null
}

export function allBaselineGrades(): BaselineGrade[] {
  return Object.values(BASELINE_GRADES)
}
