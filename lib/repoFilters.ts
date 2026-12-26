import { isTrackedRepoSlug } from './project'

/** Repos excluded from listing, autoscore, and recent-unscored surfacing. */
export function shouldSkipRepo(
  name: string,
  opts?: { forceInclude?: ReadonlySet<string> },
): boolean {
  if (opts?.forceInclude?.has(name)) return false
  return !isTrackedRepoSlug(name)
}

export function isAutoInferredNote(note: string | null | undefined): boolean {
  if (!note) return false
  return note.startsWith('Scores auto-inferred') || note.startsWith('Live AI score')
}
