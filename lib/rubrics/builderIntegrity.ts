import type { Level, RubricRow } from '@/lib/scores'

export const BI_ROW_LABELS = [
  'Honesty of claims',
  'Safety posture',
  'Transparency and verifiability',
  'Architecture alignment',
  'Security, testing, and CI',
] as const

export type BiRowLabel = (typeof BI_ROW_LABELS)[number]

export const BI_WEIGHTS = new Set(['22%', '20%', '18%'])

export const BI_WEIGHT_BY_LABEL: Record<BiRowLabel, string> = {
  'Honesty of claims': '22%',
  'Safety posture': '20%',
  'Transparency and verifiability': '18%',
  'Architecture alignment': '20%',
  'Security, testing, and CI': '20%',
}

export const BI_WEIGHTS_TOOLTIP =
  'Weights follow the old 22/20/18/20/20 split. Honesty of claims is weighted up because this project’s stated rule is to report only what it found, with sources.'

export const BI_WEIGHTS_TOOLTIP_SHORT =
  'Honesty of claims is weighted slightly higher — the brain is supposed to show its work.'

export const LEGACY_BI_LABELS = [
  'Serves stated vision at time of build',
  'Genuine autonomous build',
  'Passes walkaway test',
] as const

export const LEGACY_BI_WEIGHTS = new Set(['40%', '35%', '25%'])

export const LEGACY_BI_WEIGHT_BY_LABEL: Record<string, string> = {
  'Serves stated vision at time of build': '40%',
  'Genuine autonomous build': '35%',
  'Passes walkaway test': '25%',
}

export function isNewBuilderIntegrityRubric(rows: RubricRow[]): boolean {
  return rows.length === 5 && rows.some(r => r.label === BI_ROW_LABELS[0])
}

function levelToPct(level: Level): number {
  if (level === 'high') return 100
  if (level === 'mid') return 67
  return 33
}

function parseWeight(w: string): number {
  if (w === 'equal') return 0.2
  const n = parseFloat(w)
  return Number.isFinite(n) ? n / 100 : 0
}

export function calcBuilderIntegrityPct(rows: RubricRow[]): number {
  if (!rows.length) return 0

  if (isNewBuilderIntegrityRubric(rows)) {
    let total = 0
    for (const row of rows) {
      total += parseWeight(row.weight) * levelToPct(row.level)
    }
    return Math.round(total)
  }

  const levelMap: Record<Level, number> = { high: 3, mid: 2, low: 1 }
  let total = 0
  for (const row of rows) {
    total += parseWeight(row.weight) * levelMap[row.level]
  }
  return Math.round((total / 3) * 100)
}

export function isLegacyBuilderIntegrityRubric(rows: RubricRow[]): boolean {
  if (rows.length !== 3) return false
  const labels = rows.map(r => r.label)
  return LEGACY_BI_LABELS.every(l => labels.includes(l))
}

function normalizeBiLevel(level: unknown): Level | null {
  if (level === 'high' || level === 'mid' || level === 'low') return level
  if (level === 'medium') return 'mid'
  return null
}

function validateLegacyBuilderIntegrityRows(rows: RubricRow[]): boolean {
  if (!isLegacyBuilderIntegrityRubric(rows)) return false
  return rows.every(row => {
    const level = normalizeBiLevel(row.level)
    return (
      level !== null &&
      typeof row.source === 'string' &&
      LEGACY_BI_WEIGHTS.has(row.weight) &&
      row.weight === LEGACY_BI_WEIGHT_BY_LABEL[row.label]
    )
  })
}

function validateV3BuilderIntegrityRows(rows: RubricRow[]): boolean {
  if (rows.length !== 5) return false
  const labels = new Set(rows.map(r => r.label))
  if (!BI_ROW_LABELS.every(l => labels.has(l))) return false

  return rows.every(row => {
    const level = normalizeBiLevel(row.level)
    return (
      level !== null &&
      typeof row.source === 'string' &&
      BI_WEIGHTS.has(row.weight) &&
      row.weight === BI_WEIGHT_BY_LABEL[row.label as BiRowLabel]
    )
  })
}

export function validateBuilderIntegrityRows(rows: unknown[]): rows is RubricRow[] {
  if (!Array.isArray(rows)) return false
  const typed = rows as RubricRow[]
  return validateV3BuilderIntegrityRows(typed) || validateLegacyBuilderIntegrityRows(typed)
}

export const BI_PROMPT_ROWS = BI_ROW_LABELS.map(label => {
  const weight = BI_WEIGHT_BY_LABEL[label]
  return `- "${label}" (${weight})`
}).join('\n')

export const BI_PROMPT_HEADER = `builderIntegrity — ALWAYS all 5 rows (exact labels and weights). This is Evidence standards, not CLAWD builder integrity:
${BI_PROMPT_ROWS}
- level: "high" | "mid" | "low"
- source: brief inference note (plain English)`

export const BI_CONSUMER_RULES = `Evidence-standards rules for the brain repo:
- Honesty of claims: only report what it found and where the data came from. No price predictions, no "this will pump", no calling anyone a scammer. Coordination is not treated as ownership.
- Safety posture: paper trading by default; live trading off unless the owner enables it and sets an on-chain spending limit. Screens before attention. Kill switch.
- Transparency: MIT, public README, docs/, Proof of Foresight verifiers, evidence hashes.
- Architecture alignment: two-speed brain (System 1 + System 2), MCP agent loop, public read API.
- Security/testing: cargo test, clippy, CI latency gate, LiteSVM/Surfpool venue tests, gitleaks.`

export const BI_SHIPPING_LEVERAGE_RULES = `Evidence-standards rules for product repos (murmuration):
- Honesty: findings state when chance would match them; "ahead of" never means "causes".
- Safety: wallet connect is read-only; nothing is signed.
- Transparency: README names every brain route used; CoinGecko/GeckoTerminal attributed.
- Architecture alignment: client of matrioshka-brain /api/v1; no private database of market data.
- Security/testing: cargo test on the numerical core; do not auto-low for missing Solidity.`

export const BI_SUPPLY_LOCK_RULES = BI_CONSUMER_RULES

export const BI_PROMPT = `${BI_PROMPT_HEADER}

After choosing tag, apply the matching block:
- brain → brain evidence-standards rules
- product → product evidence-standards rules`

export function applyShippingLeverageBiGuards(
  rows: RubricRow[],
  tag: string,
): RubricRow[] {
  void tag
  return rows
}
