import type { RubricRow, Tag } from '@/lib/scores'

export const SL_WEIGHTS = new Set(['40%', '35%', '25%'])

export const SL_LABELS = [
  'Built on the brain read API',
  'Evidence stays checkable downstream',
  'Useful as a first-party product',
] as const

export const LEGACY_SL_TM_LABELS = [
  'CLAWD mechanic enablement',
  'Clarity of economic role in ecosystem',
  'Alignment with CLAWD economic story (infra)',
  'Enables consumer apps that burn CLAWD',
  'Downstream path to holder value',
  'Mechanic is operational',
] as const

export const SL_WEIGHT_BY_LABEL: Record<string, string> = {
  'Built on the brain read API': '40%',
  'Evidence stays checkable downstream': '35%',
  'Useful as a first-party product': '25%',
}

export function hasShippingLeverageTag(tag: Tag): boolean {
  return tag === 'product'
}

export function validateShippingLeverageRows(rows: unknown[]): rows is RubricRow[] {
  if (!Array.isArray(rows) || rows.length !== 3) return false
  const labels = rows.map(r => (r as RubricRow).label)
  if (!SL_LABELS.every(l => labels.includes(l))) return false

  return rows.every(r => {
    if (typeof r !== 'object' || r === null) return false
    const row = r as RubricRow
    return (
      typeof row.label === 'string' &&
      typeof row.source === 'string' &&
      SL_WEIGHTS.has(row.weight) &&
      (row.level === 'high' || row.level === 'mid' || row.level === 'low') &&
      row.weight === SL_WEIGHT_BY_LABEL[row.label]
    )
  })
}

function parseWeight(w: string): number {
  const n = parseFloat(w)
  return Number.isFinite(n) ? n / 100 : 0
}

export function calcShippingLeveragePct(rows: RubricRow[]): number {
  const levelMap = { high: 3, mid: 2, low: 1 } as const
  let total = 0
  for (const row of rows) {
    total += parseWeight(row.weight) * levelMap[row.level]
  }
  return Math.round((total / 3) * 100)
}

export function slRubricLevelScore(
  repo: { shippingLeverage?: { rubric: RubricRow[] } | null; tokenMechanic?: { rubric: RubricRow[] } | null },
  labels: string[],
): number {
  const rubric = repo.shippingLeverage?.rubric ?? repo.tokenMechanic?.rubric
  if (!rubric) return 33
  for (const label of labels) {
    const row = rubric.find(x => x.label === label)
    if (row) {
      return row.level === 'high' ? 100 : row.level === 'mid' ? 67 : 33
    }
  }
  return 33
}

export const SL_PROMPT = `- shippingLeverage (product tag ONLY — this is Public leverage, not CLAWD shipping):
  Set tokenMechanic to null. Score how well this app uses Matrioshka Brain as the source of truth.
  "Built on the brain read API" (40%): High = README and code show it gathers nothing itself and reads /api/v1 (universe, bars, trades, holders, features, stream). Mid = uses the brain but still has its own data path. Low = independent scraper with no brain dependency.
  "Evidence stays checkable downstream" (35%): High = numbers link back to brain evidence hashes / provider responses; replay never sees the future. Mid = attributes CoinGecko/brain but thin per-number proof. Low = unsourced market claims or predictions.
  "Useful as a first-party product" (25%): High = live public app (murmuration.metavert.io) that shows what the brain perceives. Mid = runnable but thin product. Low = demo stub or README-only.

  Do NOT score token burns, staking, or holder gates. Murmuration wallet connect is read-only.`
