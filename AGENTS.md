# Agent notes — Matrioshka Brain Build Report

Operational facts for AI agents (and humans) working in this repo. Keep this short and current.

## What this site tracks

Only two GitHub repos: `metavert-io/matrioshka-brain` and `metavert-io/murmuration`.
Do not list or score the rest of the metavert-io org.

Redis keys use the prefix `matrioshka-build-report:` so a shared Redis cannot mix this site with the original CLAWD Build Report.

v1 is readable with no wallet. Base wallet, CLAWDGate, burn, and paid-rescore flows are stripped from the public site.

## Scoring cache & flushes

Live repo scores come from cached AI autoscores in Redis, refreshed by overnight scans.

- **Last cache flush: December 26, 2026.** Matrioshka v1 scoring context.
- The authoritative record is `CACHE_FLUSH_LOG` / `LAST_CACHE_FLUSH` in
  [lib/scoringContext.ts](lib/scoringContext.ts). **Read it before reasoning about score freshness,
  and add an entry there whenever you flush the cache.**
- The `scores.ts` `CHANGELOG` is the *user-facing* history of scoring methodology changes.

## Scoring system

Four Ecosystem Grades: Builder activity, Brain quality, Public leverage, Evidence standards.

- Brain quality (`tokenMechanic` internally) applies to `matrioshka-brain` only.
- Public leverage (`shippingLeverage` internally) applies to `murmuration` only.
- Evidence standards (`builderIntegrity` internally) applies to both repos.
- Do not score $MATRIOSHKA burns, staking yield, or CLAWD-style holder economics.

## Rescore evidence vs “what changed”

- The **score** model sees repo metadata + **root file names / README excerpt / CI-test flags** —
  not commit messages. Flat grades with ambitious commit titles usually mean thin tree evidence,
  not a skipped rescore.
- Commit messages feed only the **change-summary** blurb.

## Grades model (quick orientation)

Repo cards show per-repo grades; the ecosystem grades are commit-weighted aggregates.
Brain quality follows the brain repo. Public leverage follows Murmuration.

## Workflow conventions

- Git: commit locally when work is done. Do not add a remote, push, or deploy unless asked.
- **Vercel Hobby cron limit:** schedules may run **at most once per day**. A multi-fire cron
  (e.g. `0 10,14,18,22 * * *`) **fails the entire production deploy**.

## Local debug tooling

After `npm install`, run `npm run setup:playwright` once (downloads Chromium for automation).

| Command | What it does |
|---------|----------------|
| `npm run debug:theme` | Playwright repro against production |
| `npm run debug:theme:local` | Same, against `localhost:3000` (start `npm run dev` first) |
| `npm run scan:dictionary` | Mine universal jargon from live score blurbs (needs `CRON_SECRET` in `.env.cron.local`) |

Gated production debug APIs (use `CRON_SECRET` as `?key=`): `/api/debug/home-perf`, `/api/debug/commit-counts`, `/api/debug/score-blurbs`.
