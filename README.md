# Matrioshka Brain Build Report

A plain English look at two public GitHub repos — `metavert-io/matrioshka-brain` and `metavert-io/murmuration` — scored and sourced.

This site tracks those two repos only. It does not list or score the rest of the metavert-io org.

## What it does

- Tracks GitHub activity for the brain repo and Murmuration (commits, active days, repos with commits)
- Shows four Ecosystem Grades: Builder activity, Brain quality, Public leverage, and Evidence standards
- Scores `matrioshka-brain` on Brain quality and Evidence standards
- Scores `murmuration` on Public leverage and Evidence standards
- Each repo score is broken into weighted rubric rows, cited to public sources
- v1 is readable with no wallet, no paid rescore, and no burn flow

## Scoring

- **Builder activity** — shipping pace across the two fixed repos
- **Brain quality** — whether the core repo is a real two-speed, evidence-backed, paper-first brain
- **Public leverage** — whether Murmuration is a real product on the brain's public read API
- **Evidence standards** — honesty, safety, transparency, architecture alignment, and tests

Launch baseline grades are a fixed Dec 26 snapshot. Live AI scores refresh from cached overnight autoscores when Redis is configured.

This report does not score `$MATRIOSHKA` burns, staking yield, or CLAWD-style holder economics.

## Setup

```bash
npm install
cp .env.example .env.local
# fill in your env vars
npm run dev
```

The homepage is built to render even when Redis and `GITHUB_TOKEN` are missing. Live scores and commit counts are better with both configured.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_TOKEN` | Recommended | GitHub PAT — no scopes needed. Prevents rate limiting. |
| `UPSTASH_REDIS_REST_URL` | Recommended | Upstash Redis URL for cached scores, admin notes, and GitHub snapshots |
| `UPSTASH_REDIS_REST_TOKEN` | Recommended | Upstash Redis token |
| `ADMIN_PASSWORD` | Yes, for `/admin` | Password for the admin page |
| `ANTHROPIC_API_KEY` | For autoscore | Claude API key for auto-inferred repo scores |
| `GEMINI_API_KEY` | For overnight digest | Gemini key for Yesterday's Build and The Needle |
| `CRON_SECRET` | For cron | Random string; Vercel sends it as `Authorization: Bearer …` on cron routes |

Redis keys use the prefix `matrioshka-build-report:`.

## Deploy

Push to GitHub, connect to Vercel, add env vars in the Vercel dashboard. Auto-deploys on push.

**Vercel Hobby:** cron jobs may run **once per day** only. `npm run build` checks `vercel.json` for that limit.

## Updating scores

Baseline scores live in `lib/scores.ts`. Rubric weights and the public handbook live in How we score. Add changelog entries in the `CHANGELOG` array at the bottom of `lib/scores.ts`.

## Stack

- Next.js 14 (App Router)
- Upstash Redis (score cache, admin notes, GitHub snapshot)
- GitHub public API (activity for the two tracked repos)
- Vercel (deployment)

## Disclaimer

Independent community project. Not affiliated with Jon Radoff, Metavert, or the Matrioshka Brain team. Not financial advice. Scores are interpretive. See `/about` for the full disclaimer.
