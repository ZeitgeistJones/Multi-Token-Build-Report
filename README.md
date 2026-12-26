# Multi-Token Build Report

A plain-English cross-token report. Open **What’s New** first: what changed, what users can do now, and whether holders have a reason to care.

This site follows six core projects — Swarm (BZZ), Nym (NYM), Olas (OLAS), Aleph Cloud (ALEPH), Helium (HNT), and Livepeer (LPT). CLAWD and MATRIOSHKA appear only as labeled **Reference Reports**. They are excluded from core averages, core What’s New counts, and core compare rankings.

## What it does

- Shows a cross-token What’s New feed with local unread markers
- Lets you follow projects on this device
- Compares up to four core projects with aligned cutoff, coverage, and rubric
- Opens a token report with latest change, user benefit, token economics, named developers, repo cards, evidence timeline, and the roster question
- Documents the v1 rubric on How we score

v1 is readable with no wallet.

## Scoring

Three shared software grades, same rules for every project:

- **Builder Activity** — four complete trailing seven-day blocks
- **Product Utility** — access, core task, external use, repeat or paid demand
- **Builder Standards** — tests, review history, releases, failure handling

If any required check is unknown, the grade is withheld and coverage is shown. Roster grades start null. This site does not invent letter grades.

**Holder Economics** is a separate badge: Required, Staking, Buyback, Optional, Indirect, Unproven.

## Setup

Install dependencies, then start the app from your usual project runner. The homepage renders from the seeded roster even when Redis and `GITHUB_TOKEN` are missing.

## Environment variables

| Variable | Required | Description |
|---|---|---|
| `GITHUB_TOKEN` | Optional | GitHub PAT for live repo enrichment. Pages still render without it. |
| `UPSTASH_REDIS_REST_URL` | Optional | Upstash Redis URL |
| `UPSTASH_REDIS_REST_TOKEN` | Optional | Upstash Redis token |
| `ADMIN_PASSWORD` | For `/admin` | Password for the admin page |
| `CRON_SECRET` | For cron | Used only if a cron route is called |

Redis keys use the prefix `multi-token-build-report:`.

## Stack

- Next.js 14 (App Router)
- Seeded roster in `docs/Build_Report_Roster.json`
- Optional GitHub public API enrichment
- Optional Upstash Redis

## Disclaimer

Independent community project. Not financial advice. Scores are interpretive. Public developer attribution is not legal identity.
