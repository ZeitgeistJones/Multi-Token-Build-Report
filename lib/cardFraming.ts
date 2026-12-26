import { getEffectiveTag } from './criticalPath'
import { showsEconomicNa } from './economicGrade'
import type { Repo, RubricRow } from './scores'

export const HOLDER_PATH_LABEL = 'Evidence stays checkable downstream'

export const HOLDER_RELEVANCE_LABEL = 'Evidence for every number'

export const HOLDER_CARE_LEAD_LABELS = [
  HOLDER_PATH_LABEL,
  HOLDER_RELEVANCE_LABEL,
  'Two-speed architecture is real',
  'Built on the brain read API',
] as const

export type HolderCareLead = {
  text: string
  sourceLabel: string
}

export function integritySectionFraming(repo: Repo, plain = false): string | null {
  if (showsEconomicNa(repo)) {
    return plain
      ? 'How honest, safe, and checkable this product is — scored on evidence, not token burns.'
      : 'Evidence standards for a product built on the brain — honesty, safety, transparency, architecture, tests.'
  }
  return plain
    ? 'Does the brain only report what it found, with sources, and stay paper-first?'
    : 'Evidence standards for the core brain — honesty of claims, safety, transparency, architecture, tests/CI.'
}

export function economicSectionTitle(repo: Repo): string {
  return showsEconomicNa(repo) ? 'Public leverage' : 'Brain quality'
}

export function economicSectionFraming(repo: Repo, plain = false): string | null {
  if (showsEconomicNa(repo)) {
    return plain
      ? 'Does this app actually run on the brain’s public data, and can you check the numbers?'
      : 'Public leverage — built on the brain read API, evidence stays checkable, useful as a live product. Rolls up into the Public leverage Ecosystem Grade.'
  }
  if (getEffectiveTag(repo) === 'brain') {
    return plain
      ? 'Is this really a two-speed brain that keeps evidence and stays on paper unless the owner says otherwise?'
      : 'Brain quality — two-speed architecture, evidence for every number, paper-first safety. Rolls up into the Brain quality Ecosystem Grade.'
  }
  return null
}

export function holderCareLeadFromRubric(
  rows: RubricRow[] | undefined,
  plain = false,
): HolderCareLead | null {
  if (!rows?.length) return null
  for (const label of HOLDER_CARE_LEAD_LABELS) {
    const row = rows.find(r => r.label === label)
    if (!row) continue
    const plainSource = row.sourceNormie?.trim()
    const technical = row.source?.trim()
    const text = (plain && plainSource) || technical
    if (text) return { text, sourceLabel: label }
  }
  return null
}

export function orderEconomicRowsForDisplay(
  rows: RubricRow[],
  leadLabel: string | null,
): RubricRow[] {
  if (!leadLabel) return rows
  const lead = rows.filter(r => r.label === leadLabel)
  const rest = rows.filter(r => r.label !== leadLabel)
  return lead.length ? [...lead, ...rest] : rows
}

export function orderShippingLeverageRowsForDisplay(rows: RubricRow[]): RubricRow[] {
  return orderEconomicRowsForDisplay(rows, HOLDER_PATH_LABEL)
}

export function integrityGradeFootnote(): string {
  return 'Both tracked repos, commit-weighted — evidence standards, not token mechanics.'
}

export function builderActivityGradeFootnote(): string {
  return 'Targets tuned to two squash-heavy repos — velocity vs those benchmarks, not repo quality.'
}
