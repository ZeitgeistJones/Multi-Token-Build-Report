import type { Tag } from './scores'

/** Minimum pct for critical-path repos unless explicitly flagged otherwise (C- = 70). */
export const CRITICAL_PATH_FLOOR_PCT = 70

export type CriticalPathRole =
  | 'brain-core'
  | 'read-api-product'

export interface CriticalPathEntry {
  tag: Tag
  role: CriticalPathRole
  /** Floor display grades at C when functioning as designed. */
  floorAtC: boolean
  roleBadge: string
}

/** Locked tags — override LLM-inferred tags for the two tracked repos. */
export const CRITICAL_PATH_REPOS: Record<string, CriticalPathEntry> = {
  'matrioshka-brain': {
    tag: 'brain',
    role: 'brain-core',
    floorAtC: false,
    roleBadge: 'Core brain',
  },
  murmuration: {
    tag: 'product',
    role: 'read-api-product',
    floorAtC: false,
    roleBadge: 'Read-API product',
  },
}

export function getLockedTag(slug: string): Tag | null {
  return CRITICAL_PATH_REPOS[slug]?.tag ?? null
}

export function getEffectiveTag(repo: { githubSlug: string; tag: Tag }): Tag {
  return getLockedTag(repo.githubSlug) ?? repo.tag
}

export function isCriticalPath(slug: string): boolean {
  return slug in CRITICAL_PATH_REPOS
}

export function shouldFloorAtC(slug: string): boolean {
  return CRITICAL_PATH_REPOS[slug]?.floorAtC ?? false
}

export function getCriticalPathRole(slug: string): CriticalPathEntry | null {
  return CRITICAL_PATH_REPOS[slug] ?? null
}
