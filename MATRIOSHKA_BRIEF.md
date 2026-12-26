# Matrioshka Brain Build Report — v1 brief

This folder is a fresh copy of The Build Report (https://github.com/ZeitgeistJones/The-Build-Report, commit d93f0d4), which tracks clawdbotatg. Adapt THIS copy into a Build Report for the Solana token Matrioshka Brain ($MATRIOSHKA). Do not modify C:\dev\The-Build-Report or the Vercel project the-build-report.

## Verified facts

- Name: Matrioshka Brain. Token symbol on DexScreener: Matrioshka. Cashtag used by the project: $MATRIOSHKA.
- Solana contract address: 9HPjA1uhgKdtGet6DRQaKX7LRNGRKpTEH7M9bcNEpump
- Main market: PumpSwap pair HptCNkbHeCKARmC6nzNRaRKDBtxk5qHDuVJ9224MjNKq (Matrioshka/SOL). DexScreener: https://dexscreener.com/solana/9hpja1uhgkdtget6drqakx7lrngrkpteh7m9bcnepump
- pump.fun: https://pump.fun/coin/9HPjA1uhgKdtGet6DRQaKX7LRNGRKpTEH7M9bcNEpump — created Dec 16, 2026. Jon Radoff says he did not launch the coin; the pump.fun community launched it and later took the project over on DexScreener. The open-source brain itself is free; "your own copy" mode has no token.
- X: @MatrioshkaX — "Open-source AI brain for Solana. Two-speed market intelligence, evidence-backed research and community-directed discovery. Built by @jradoff." Profile link: https://pump-matrioshka.metavert.io/#/braincam
- Creator / builder: Jon Radoff (@jradoff), Metavert.
- Telegram: https://t.me/matrioshka_brain
- Community site: https://pump-matrioshka.metavert.io (routes include /#/braincam, /#/holders/stake, /#/holders/vote, /#/holders/badge, /#/holders/roadmap, /#/narratives)
- Product / live brain: https://matrioshka.metavert.io
- Official GitHub: https://github.com/metavert-io/matrioshka-brain — public, MIT, Rust workspace plus React/TypeScript web app, default branch main. Created 2026-12-15. Last push 2026-12-24 3:27 PM ET, commit 2fda751 "Everything since the hackathon: Wallet Forensics, ownership maps, narratives, Ask, and your own copy without a token". Only 4 commits on main.
- Related repo: https://github.com/metavert-io/murmuration — "Solana's long tail as a live 3D murmuration", first full product built on the Matrioshka read API. Homepage https://murmuration.metavert.io
- Do NOT track the whole metavert-io org. It contains many unrelated Metavert projects.

## What Matrioshka Brain builds

A two-speed brain for Solana markets that AI agents operate.

- System 1 (mb-engine): perceives, decides, and acts in microseconds. Deterministic decision engine fed straight from Solana. CI gate holds event-to-decision under 50 microseconds at p99.
- System 2 (mb-brain): discovers, researches, and learns. Chooses which pools to watch from CoinGecko on-chain data, screens them, keeps evidence for every number, replays history, trains models.
- Agents such as Claude Code operate it over MCP (tools: status, find, describe, run).
- Brain Cam: live view of the brain thinking. Sees coins graduating from pump.fun to PumpSwap, reads Solana, looks again at 15 minutes, 1 hour, and 6 hours, checks coins against rules. Paper only.
- Ask the Brain: plain-language questions answered from the brain's own data, with sources. Beta announced Dec 19, 2026.
- Check a Coin: what the brain knows about a coin, announced Dec 19, 2026.
- Narratives: what coins are about, distinct creators and organic participation. Coordinated-buying detection added inside Narratives (announced Dec 21–22, 2026).
- Wallet Forensics: bubble map of early buyers, funding links, wallets that trade alike. Coordination is not treated as ownership. Announced live Dec 22, 2026.
- Ownership maps from Solana records.
- Proof of Foresight: records committed to Solana in a Merkle root before the outcome is known, verifiable by anyone. Whitepaper announced Dec 23, 2026. PDF in the repo at web/public/developers/pof/proof-of-foresight-v1.0.pdf.
- Public read API /api/v1: universe, bars, trades, holders, features, live stream. Announced Dec 21, 2026. Murmuration is built on it.
- Paper trading by default. Live trading stays off unless the owner enables it and sets an on-chain spending limit.
- Holder features on the community site: stake $MATRIOSHKA for weighted voting (7 days 1x, 30 days 1.5x, 90 days 2x) via Streamflow pools; submit research questions; vote on what the brain investigates next. Founder badge: one of 100, non-transferable, no votes, rewards, or rights.
- Stated rule: it only reports what it found and where the data came from. No price predictions, no "this will pump", no calling anyone a scammer.

## Milestones

- Dec 15, 2026: first public release of metavert-io/matrioshka-brain.
- Dec 16, 2026: community token appears on pump.fun; Jon says he did not make the coin. Community voting server announced.
- Dec 17, 2026: Brain Cam live.
- Dec 18, 2026: @MatrioshkaX introduction; Brain Cam watches Solana live; holder staking/voting described.
- Dec 19, 2026: Ask the Brain beta; Check a Coin; Brain Cam stream smoothed.
- Dec 20, 2026: Narratives first revision.
- Dec 21, 2026: public read API; Murmuration; coordinated buying in Narratives.
- Dec 22, 2026: Wallet Forensics live.
- Dec 23, 2026: Proof of Foresight whitepaper.
- Dec 24, 2026: large GitHub update covering Wallet Forensics, ownership maps, narratives, Ask, and own-copy mode.

## v1 requirements

1. Track metavert-io/matrioshka-brain and metavert-io/murmuration directly (not the whole metavert-io org).
2. Design an original, Matrioshka-native scoring system based on Matrioshka Brain's actual repos, architecture, shipping cadence, and public evidence. The CLAWD rating system is based on the story/values of the CLAWD repo and is NOT a one-for-one fit. Do not force-fit CLAWD's story/values rubric, token-mechanic grades, CLAWD burns, or CV staking language. Figure out the best scoring system from the information available, document it (for example on How we score), and make the UI match it.
3. Strip Base wallet / wagmi Base / CLAWDGate / burn / paid-rescore flows for v1. The site should build and read without a wallet.
4. Replace all clawdbotatg / $CLAWD / Base copy, disclaimers, mention regexes, and baseline scores with Matrioshka Brain equivalents.
5. Change Redis key prefix from build-report: to multi-token-build-report: so a shared Redis cannot mix the two sites' caches.
6. npm install if needed, and npm run build and npx tsc --noEmit must succeed cleanly.
7. Do not create a GitHub remote, push, or deploy. Leave the work committed locally in this folder only.
8. Do not read, print, or copy secret values from any .env file or from Vercel.
