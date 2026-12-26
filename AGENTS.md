# Agent notes — Multi-Token Build Report

Operational facts for AI agents (and humans) working in this repo. Keep this short and current.

## What this site tracks

Six core projects from `docs/Build_Report_Roster.json`: Swarm (BZZ), Nym (NYM), Olas (OLAS), Aleph Cloud (ALEPH), Helium (HNT), Livepeer (LPT).

CLAWD and MATRIOSHKA are labeled Reference Reports only. Do not mix them into core averages, core What’s New counts, or core compare rankings.

Key projects by stable project key. Do not join market data by ticker. `chain_bindings` are empty.

Redis keys use the prefix `multi-token-build-report:`.

v1 is readable with no wallet.

## Scoring

Three shared grades: Builder Activity, Product Utility, Builder Standards.

If any required check or activity block is unknown, withhold the grade and show coverage. Do not fabricate letter grades. Roster grades are null.

Holder Economics is a separate badge and is never mixed into software grades.

Letter thresholds live in `lib/gradeLetters.ts`.

## Workflow conventions

- Git: commit locally when work is done. Do not add a remote, push, or deploy unless asked.
- **Vercel Hobby cron limit:** schedules may run **at most once per day**. A multi-fire cron fails the entire production deploy.
- This v1 preview does not schedule a Daily Loop or daily digest cron.
