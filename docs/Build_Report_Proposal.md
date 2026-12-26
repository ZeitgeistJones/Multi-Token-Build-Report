# The Build Report · Multi-token edition

**Private proposal for Zeitgeist and Grokbot · December 26, 2026**

Open on **What’s New**. In one screen, show what changed across the followed projects, what users can do now and whether the change creates a reason to acquire, hold or spend a token. The reader should be able to finish the daily check here. One click opens the evidence or the full token report.

## Starting point

Use the wallet-free [Matrioshka report](https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/README.md) as the layout reference. Keep its baseline fallback, period controls, source links, Build Brief and The Needle. Bring over the [CLAWD report’s](https://github.com/ZeitgeistJones/The-Build-Report/blob/d93f0d4bb4c5f0aea422f560f38e9b3143495041/README.md) distinction between Holder Economics and Shipping Leverage. Keep its plain-English questions “What it is” and “Why holders care.” Preserve the existing sites and their historical grades.

The [Matrioshka project settings](https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/lib/project.ts) select one owner and two repositories. Its [grades](https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/lib/grades.ts) weight some results by commits. For a shared site, give each project a list of repositories and calculate one result per project. The new comparison rules below are proposed for this site only.

## Proposed roster

Each row has a documented token use, a public developer identity, and a December code change attributed to that person. The linked change is a dated example. Project membership, authorship and token utility are separate checks. Public attribution does not establish legal identity or safety.

| Project | Repositories | Contributor and code | Token role |
|---|---|---|---|
| Swarm · BZZ | [ethersphere/bee](https://github.com/ethersphere/bee) | [Viktor Trón](https://github.com/zelig), [Dec 11 co-author](https://github.com/ethersphere/bee/commit/7ec1f92dd3682c5559a17ac1298e477d99c332ef) | [Gnosis xBZZ pays for storage stamps and provides node stake.](https://docs.ethswarm.org/docs/concepts/incentives/redistribution-game/) |
| Nym · NYM | [nymtech/nym](https://github.com/nymtech/nym), [nymtech/nym-vpn-client](https://github.com/nymtech/nym-vpn-client) | [Bogdan-Ștefan Neacșu](https://keybase.io/neacsubn), [Dec 22 author](https://github.com/nymtech/nym/commit/8acda7534c1157851e828d3166c07c7997d5e8ad) | [NYM backs node staking. Nym describes subscription-funded purchases.](https://nym.com/token) |
| Olas · OLAS | [valory-xyz/mech](https://github.com/valory-xyz/mech), [valory-xyz/olas-operate-app](https://github.com/valory-xyz/olas-operate-app) | [Jose Moreira Sanchez](https://github.com/valory-xyz/open-autonomy/blob/main/AUTHORS.md), [Dec 3 author](https://github.com/valory-xyz/mech/commit/d96d2350e222abaf34d2cd44071fe43cfed5199d) | [Operators stake OLAS against agent activity. The marketplace reports protocol fees.](https://olas.network/staking) |
| Aleph Cloud · ALEPH | [aleph-im/pyaleph](https://github.com/aleph-im/pyaleph), [aleph-im/aleph-buyflow-dashboard](https://github.com/aleph-im/aleph-buyflow-dashboard) (evidence only) | [Olivier Desenfans](https://be.linkedin.com/in/odesenfans), [Dec 21 author](https://github.com/aleph-im/pyaleph/commit/431753a185e87504788e93b9e65010ccb2896942) | [ALEPH buys discounted credits. Customers can also pay in other currencies.](https://aleph.cloud/blog/articles/sunsetting-payg-holder-tier) |
| Helium · HNT | [helium/oracles](https://github.com/helium/oracles), [helium/helium-wallet-rs](https://github.com/helium/helium-wallet-rs) | [Marc Nijdam](https://github.com/helium/denylist/releases), [Dec 22 author](https://github.com/helium/helium-wallet-rs/commit/eacd33031f44eab5932458137d073475b495180f) | [HNT is burned to create Data Credits for network use.](https://docs.helium.com/tokens/data-credit/) |
| Livepeer · LPT | [livepeer/node](https://github.com/livepeer/node) | [Josh Allmann](https://livepeer.org/people/josh-allmann), [Dec 22 author](https://github.com/livepeer/node/commit/b84f19b10cd85a1a34d29b1b36e2aa6344481d66) | [Active operators need self-staked and delegated LPT.](https://livepeer.org/token) |

The six projects have nine product repositories and one supporting data repository. Build_Report_Roster.json records the stable GitHub IDs, default branches, roles, evidence and a falsifiable question for each project. These are proposals for following, with empty grades and no on-chain contract mappings. Livepeer’s [migration notice](https://livepeer.org/blog/third-party-bonding-authorization-livepeer-node-stack) explains why the old go-livepeer repo is excluded.

### Keep the two original reports one click away

- **CLAWD** • [Conviction points](https://github.com/clawdbotatg/clawd-twitter-proxy) have a described use. [Austin Griffith](https://github.com/clawdbotatg/clawd-chronicle/blob/main/clawdbotatg-overview.md) is publicly connected to the agent. The sampled [proxy](https://github.com/clawdbotatg/clawd-twitter-proxy/commit/051a3d78ddd59015bd12746648855616d63d13ff) and [harness](https://github.com/clawdbotatg/clawd-harness/commit/4e6055efb78ede251bd06ffa144d4eec401039b1) changes were credited to other accounts. Keep the reference visible while named human code attribution remains open. Separate spending points from burning CLAWD.
- **MATRIOSHKA** • [Jon Radoff’s code](https://github.com/metavert-io/matrioshka-brain/commit/2fda7514841ccb7a738b180f7575bc3f342b019c) supports a real product. The [scoring handbook](https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/components/HowWeScoreContent.tsx) describes a free self-hosted mode. A specific active token benefit remains to be verified. Keep Brain Quality and Public Leverage on its native report.

## First screen

1. **Since your last visit** shows the number of material changes, affected tokens, changes to token use and unresolved risks. Always show projects checked out of projects followed, the last successful check and gaps. A coverage failure deserves its own line.
2. **The Needle** features the one development worth opening first. Give one sentence on what changed and one on why it matters. Allow “No material change verified.” Never force a winner.
3. **Across the roster** shows one compact row per changed token. Include the ticker, a plain-English headline, status, who benefits, token impact, a source, date, and a link to the report. Expand related changes in place. Pin serious unresolved risks even when there is already a card for that token. Collapse quiet projects into a separate summary.
4. **Everything else** groups smaller fixes and maintenance. Hide generated data, dependency-only updates and bot version bumps by default. Keep changes that fix real breakage or change a release available regardless of who authored them.

Use **Since last visit / 24h / 7d / 30d**, **Following / All**, and filters for releases, product changes, token use, risks and corrections. Start with all proposed core projects followed in a demonstration. Let the reader pin, mute and mark read locally. Keep the old cutoff for the entire visit. Advance the read marker only when the reader has seen or acknowledged the relevant records. A filter must never mark hidden items read.

### Example cards drawn from the baseline

| Event | What changed | Why holders care | Evidence |
|---|---|---|---|
| BZZ · Dec 16 · Released | Bee 2.8.5 fixes an upload stall. Node operators should upgrade. | Storage reliability improved. No new token requirement was announced in this fix. | [Release notice](https://www.ethswarm.org/blog/2026/bee-2-8-5-release/) |
| HNT · Dec 22 · Code change | The CLI wallet now checks accounts loaded through lookup tables in the reviewed code. | This affects transaction checks. Carrier traffic and HNT demand remain separate questions. | [Source change](https://github.com/helium/helium-wallet-rs/commit/eacd33031f44eab5932458137d073475b495180f) |
| ALEPH · Dec 25 · Project record | The payment processor recorded a direct ALEPH payment. | The processor recorded no market purchase for this event. The payer’s source of tokens is unknown. | [Dated ledger](https://github.com/aleph-im/aleph-buyflow-dashboard/blob/beccd83b76287c1a268883191b3f1a2a655ce95a/web/data/flow.json) |

These are historical examples. No notification or score movement should fire on import.

### Editorial order and evidence

- Put urgent risks and material reversals first. Then show verified changes in holder requirements or settled economic activity, followed by releases and meaningful code changes. Break ties by first observed time. Offer a chronological view.
- Merge a pull request, commit, release and announcement about one change into one story. Show stage changes in its history. A later deployment or rollback can make it unread again. An unrelated product update in the same release keeps its own story.
- Keep **proposed → merged → released → deployed** distinct. Separate usage evidence and market purchases from the software timeline. Show who reported the claim and whether an independent source corroborates it. A single commit is evidence of code only.
- Save source publication, first observation, verification and first view separately. Show material delays. A previously unseen old record is backfill unless a new event is independently established. Mark first sync as baseline per source.
- Show stale, partial, failed and healthy-empty states separately. Never describe a failed lookup as “quiet.” Keep the last successful snapshot with its timestamp. Link reversals and corrections to the original with reasons and dates.

## Navigation

| View | Purpose |
|---|---|
| **What’s New** | The daily cross-token report and local unread state. |
| **Following** | Search projects and choose follows. Show all six rows, last substantive change, evidence age, grade trend, token role and coverage. Keep unranked reference reports in their own section. |
| **Compare** | Choose two to four projects. Align the cutoff, coverage and rubric. Highlight differences in shipping, users, required token use and unresolved risks. Offer sector filters. |
| **Token report** | Open from any row at /tokens/{projectKey}. Show the latest change, user benefit, token economics, named developers, repo cards, evidence timeline, score history and a short “What would change our view?” section. Preserve filters and scroll position on return. |
| **How we score** | Rubric versions, letter thresholds, source coverage, known gaps, exclusions and correction log. |

Keep the earlier large letter tiles, color-coded outlines, short verdicts and evidence links on the detail pages. In the feed use compact text rows with an explicit status word. Stack them on mobile. A reader should never need to interpret color alone.

## Proposed scoring v1

**Three grades and a separate Holder Economics panel.** No investment rating. Apply the same rules to all projects. Leave specialized repo rubrics on their own cards. No automatic points for a famous name, stars, repository count, commits or market cap.

| Grade | Calculation |
|---|---|
| Builder Activity | Four complete trailing seven-day blocks ending at the same UTC cutoff. Per block give 25 for a material product release or verified deployment, 12.5 for substantive merged product work without a release, or 0 for verified inactivity. Count the strongest qualifying stage once per block across all eligible repos. Repeated copies of one change earn nothing. A new stage can count in a later block. |
| Product Utility | Four equal checks. Can a user access it? Can the core task be completed? Is there observed external use? Is there evidence of repeat use or paid demand? Count observed users separately from subsidized trials, internal tests and bot loops. |
| Builder Standards | Four equal checks. Effective automated tests, visible review and change history, reproducible releases with upgrade instructions, and documented handling of operational or safety failures. Review the applicable production components as one system. |

For Utility and Standards each check earns **25** for direct corroborated evidence, **12.5** for partial evidence and **0** for demonstrated failure. Show **unknown** when evidence is inadequate. Cite each check. If any required check or activity block is unknown, show coverage and withhold its grade. A partial score never substitutes for complete coverage. Review evidence at least once per 30 days before displaying a current grade. Retain the last dated grade if review lapses.

Calculate with unrounded values, round once and use the existing [letter thresholds](https://github.com/ZeitgeistJones/Matrioshka-Build-Report/blob/6b4f8b97aa8c3f1fe2907c7ff92df6c5e8a4edb5/lib/gradeLetters.ts). For example, three release weeks and one merge-only week yield 87.5, displayed as 88 or B+. Explain the change since the previous comparable period. If the rules or roster of relevant repos changed, label a new baseline. Feed filters do not change the scoring window. Show cadence by sector because a protocol with infrequent releases can still be mature.

**Holder Economics** answers three separate questions.

1. What does the mechanism require? Label required payment, operator stake, optional discount, governance, indirect benefit or unresolved. Multiple labels are allowed.
2. What was observed? Distinguish documented rules, observed use, settled market purchases and verified burns or new locks. Attach amount, unit, period, source and evidence status. A burn can use old inventory. A fee can be paid in a different asset. A staking reward can increase supply.
3. What could offset it? Show emissions, inventory, unlocked supply, subsidies and alternative payment paths where known. Report an effect as unknown when the evidence cannot establish direction.

Compare projects by a selected grade or by date. Never turn missing information into a zero, award a top rank for code churn, or add token evidence to a software quality score. Record grade revisions with old value, new value, evidence, reviewer and version.

## Grokbot handoff

**Proposed first milestone, pending owner direction.** Prepare a private, wallet-free preview using the included static records and labeled examples. Reuse the Matrioshka layout in a separate working copy. Keep the two existing sites unchanged. Use the registry as the single definition of scope. Replace project-wide owner constants with a per-project repository list. Pass the project key through report cards, source filters and score calculations. Render a saved snapshot even when integrations are unavailable.

- Key projects by stable project key, repositories by numeric GitHub ID, and evidence by provider plus immutable source ID. Associate many source records with one story. Keep a per-project impact note when two tokens share a story.
- Store score history separately from story history. Namespace caches and read markers by project, story revision and rubric version where applicable. Verify chain and contract or mint from independent sources before associating any market or on-chain records. Never match a ticker alone.
- Keep arrival time, first view and later results separate. A future research view could test what was actionable at first view. Leave it empty without contemporaneous evidence.

**Acceptance examples for a future preview**

| Test | Expected behavior |
|---|---|
| Import six core projects and two references | Six comparable profiles, two references, zero live alerts, zero fabricated grades. |
| Import one PR, two commits and one release for one fix | One story, four sources, release status. |
| Add 100 generated ALEPH ledger refreshes | No activity credit. A new qualifying processor event is assessed independently. |
| Replay identical records or a late historical import | No duplicated change or unread alert. |
| One project source fails | Other projects still load. Coverage shows the gap. Affected current grades are withheld. |
| A developer fixes a wallet issue | Product evidence may change. No automatic change to token demand. |
| Remove a previously required token payment | A prominent adverse update with before and after sources, even if product utility improves. |
| Open one project, return and filter | Scroll and filters persist. Unseen projects remain unread. |

**Scope of this handoff.** Research and design only. No implementation, live feed, background collection, paid inference, publication, account connection or wallet operation has been started.

