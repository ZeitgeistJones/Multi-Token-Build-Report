import type { Level, RubricRow, Tag } from '@/lib/scores'

/** Brain-quality rubric (brain repo). Internal field remains tokenMechanic. */
export const TM_WEIGHTS = new Set(['50%', '30%', '20%'])

export const TM_CONSUMER_LABELS = [
  'Two-speed architecture is real',
  'Evidence for every number',
  'Paper-first safety and gated live path',
] as const

/** Product repos use shipping leverage, not this rubric. Kept for type compatibility. */
export const TM_INFRA_LABELS = TM_CONSUMER_LABELS

export const LEGACY_TM_LABELS = [
  'Burn mechanic exists and is live',
  'Revenue or burn path built in',
  'Mechanic is operational',
] as const

export const TM_WEIGHT_BY_LABEL: Record<string, string> = {
  'Two-speed architecture is real': '50%',
  'Evidence for every number': '30%',
  'Paper-first safety and gated live path': '20%',
  'Burn mechanic exists and is live': '50%',
  'Revenue or burn path built in': '30%',
  'Mechanic is operational': '20%',
}

export const LEGACY_TM_TO_V3_LABEL: Record<string, string> = {
  'Burn mechanic exists and is live': 'Two-speed architecture is real',
  'Revenue or burn path built in': 'Evidence for every number',
  'Mechanic is operational': 'Paper-first safety and gated live path',
}

export function isInfraTag(tag: Tag): boolean {
  return tag === 'product'
}

export function expectedTmLabels(tag: Tag): readonly string[] {
  return isInfraTag(tag) ? TM_INFRA_LABELS : TM_CONSUMER_LABELS
}

export function isLegacyTokenMechanicRubric(rows: RubricRow[]): boolean {
  if (rows.length !== 3) return false
  const labels = rows.map(r => r.label)
  return LEGACY_TM_LABELS.every(l => labels.includes(l))
}

function rowsMatchExpectedLabels(rows: RubricRow[], expected: readonly string[]): boolean {
  const labels = rows.map(r => r.label)
  return expected.every(l => labels.includes(l))
}

function rowsHaveValidTmShape(rows: RubricRow[]): boolean {
  return rows.every(row => {
    return (
      typeof row.label === 'string' &&
      typeof row.source === 'string' &&
      TM_WEIGHTS.has(row.weight) &&
      (row.level === 'high' || row.level === 'mid' || row.level === 'low') &&
      row.weight === TM_WEIGHT_BY_LABEL[row.label]
    )
  })
}

export function normalizeTokenMechanicRows(rows: RubricRow[], tag: Tag): RubricRow[] {
  if (isInfraTag(tag) || !isLegacyTokenMechanicRubric(rows)) return rows
  return rows.map(row => {
    const label = LEGACY_TM_TO_V3_LABEL[row.label] ?? row.label
    return { ...row, label, weight: TM_WEIGHT_BY_LABEL[label] ?? row.weight }
  })
}

export function validateTokenMechanicRows(rows: unknown[], tag: Tag): rows is RubricRow[] {
  if (!Array.isArray(rows) || rows.length !== 3) return false
  const typed = rows as RubricRow[]
  const labelsOk =
    rowsMatchExpectedLabels(typed, expectedTmLabels(tag)) ||
    (!isInfraTag(tag) && isLegacyTokenMechanicRubric(typed))
  if (!labelsOk) return false
  return rowsHaveValidTmShape(typed)
}

function normalizeLevel(level: unknown): Level | null {
  if (level === 'high' || level === 'mid' || level === 'low') return level
  if (level === 'medium') return 'mid'
  return null
}

function normalizeWeight(weight: unknown): string | null {
  if (typeof weight !== 'string') return null
  const w = weight.trim()
  if (TM_WEIGHTS.has(w)) return w
  if (/^\d+$/.test(w)) return `${w}%`
  return null
}

function normalizeWeightLoose(weight: unknown): string | null {
  if (typeof weight !== 'string') return null
  const w = weight.trim()
  if (/^\d+(\.\d+)?%$/.test(w)) return w
  if (/^\d+$/.test(w)) return `${w}%`
  return null
}

function sanitizeRubricRow(raw: unknown, looseWeight = false): RubricRow | null {
  if (typeof raw !== 'object' || raw === null) return null
  const row = raw as RubricRow
  const level = normalizeLevel(row.level)
  const weight = looseWeight ? normalizeWeightLoose(row.weight) : normalizeWeight(row.weight)
  if (!level || !weight || typeof row.label !== 'string' || typeof row.source !== 'string') return null
  return { ...row, level, weight }
}

export function coerceTokenMechanicRows(rows: unknown, tag: Tag): RubricRow[] | null {
  if (!Array.isArray(rows) || rows.length !== 3) return null
  const sanitized = rows.map(r => sanitizeRubricRow(r, true)).filter((r): r is RubricRow => r !== null)
  if (sanitized.length !== 3) return null

  const tmValid = validateTokenMechanicRows([...sanitized], tag)
  if (tmValid) {
    return normalizeTokenMechanicRows(sanitized, tag)
  }

  if (isInfraTag(tag)) return null

  const ordered = sanitized

  return TM_CONSUMER_LABELS.map((label, i) => ({
    label,
    weight: TM_WEIGHT_BY_LABEL[label] as RubricRow['weight'],
    level: ordered[i]!.level,
    source: ordered[i]!.source,
  }))
}

export function tmRubricLevelScore(
  repo: { tokenMechanic?: { rubric: RubricRow[] } | null },
  labels: string[],
): number {
  for (const label of labels) {
    const row = repo.tokenMechanic?.rubric.find(x => x.label === label)
    if (row) {
      return row.level === 'high' ? 100 : row.level === 'mid' ? 67 : 33
    }
  }
  return 33
}

export const TM_CONSUMER_PROMPT = `- tokenMechanic (brain tag ONLY — this is Brain quality, not a token mechanic):
  "Two-speed architecture is real" (50%): High = System 1 (mb-engine, microsecond deterministic decisions) AND System 2 (mb-brain research, screening, evidence, replay) are both present in the repo with documented roles. Mid = one shell is clearly built and the other is partial or thinly documented. Low = marketing language without the two processes, crates, or CI latency gate.
  "Evidence for every number" (30%): High = stored provider responses, hashes, look-ahead guards, and sources on findings (Wallet Forensics, Ask, Proof of Foresight). Mid = some evidence trail. Low = numbers without sources, or price-prediction / "this will pump" claims.
  "Paper-first safety and gated live path" (20%): High = paper by default, live trading off unless the owner enables it, on-chain spending limits, owner approvals. Mid = paper default documented but live gates thin. Low = live trading implied as default or no safety gates.`

export const TM_INFRA_PROMPT = TM_CONSUMER_PROMPT

export const TM_EDGE_RULES = `Edge rules:
- Product repos (murmuration) use shippingLeverage, not tokenMechanic.
- Do not score $MATRIOSHKA burns, staking APY, or holder-token mechanics. The open-source brain is free; own-copy mode has no token.
- Squashed GitHub history (few commits on main) is not evidence the architecture is missing — score the live tree and README.
- Coordination is not ownership. Findings must list transactions and alternative explanations.
- No price predictions. The stated rule is: only report what it found and where the data came from.`
