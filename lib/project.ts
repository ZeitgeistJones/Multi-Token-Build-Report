/**
 * Multi-Token Build Report — site identity.
 * Scope lives in the roster registry, not a single GitHub owner.
 */

export const SITE_NAME = 'The Build Report'
export const SITE_TITLE = 'The Build Report · Multi-token'
export const PROJECT_NAME = 'Multi-Token Build Report'
export const SITE_DESCRIPTION =
  'A plain-English cross-token report: what changed, what users can do now, and whether holders have a reason to care.'

export const REDIS_PREFIX = 'multi-token-build-report:'

/** Leftover Matrioshka-era modules still compile against these exports. Public pages do not use them. */
export const TOKEN_SYMBOL = 'MATRIOSHKA'
export const TOKEN_CASHTAG = '$MATRIOSHKA'
export const TOKEN_MINT = '9HPjA1uhgKdtGet6DRQaKX7LRNGRKpTEH7M9bcNEpump'
export const CHAIN_NAME = 'Solana'
export const GITHUB_OWNER = 'metavert-io'
export const TRACKED_REPO_SLUGS = ['matrioshka-brain', 'murmuration'] as const
export type TrackedRepoSlug = (typeof TRACKED_REPO_SLUGS)[number]
export const BRAIN_REPO_SLUG: TrackedRepoSlug = 'matrioshka-brain'
export const PRODUCT_REPO_SLUG: TrackedRepoSlug = 'murmuration'
export const GITHUB_BRAIN_URL = `https://github.com/${GITHUB_OWNER}/${BRAIN_REPO_SLUG}`
export const GITHUB_PRODUCT_URL = `https://github.com/${GITHUB_OWNER}/${PRODUCT_REPO_SLUG}`
export const LIVE_BRAIN_URL = 'https://matrioshka.metavert.io'
export const COMMUNITY_SITE_URL = 'https://pump-matrioshka.metavert.io'
export const MURMURATION_URL = 'https://murmuration.metavert.io'
export const X_HANDLE = '@MatrioshkaX'
export const BUILDER_NAME = 'Jon Radoff'
export const BUILDER_HANDLE = '@jradoff'

export function githubRepoUrl(slug: string): string {
  return `https://github.com/${GITHUB_OWNER}/${slug}`
}

export function isTrackedRepoSlug(slug: string): slug is TrackedRepoSlug {
  return (TRACKED_REPO_SLUGS as readonly string[]).includes(slug)
}
