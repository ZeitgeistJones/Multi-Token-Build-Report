/**
 * Optional live GitHub enrichment. Pages must still render from seeded roster
 * data if GitHub, Redis, or tokens are missing. One repo failing must not
 * break the others.
 */

import { unstable_cache } from 'next/cache'
import { withTimeout } from '@/lib/timeout'
import {
  CORE_PROJECTS,
  REFERENCE_REPORTS,
  type RosterRepo,
} from '@/lib/roster'

export const GITHUB_ENRICH_TIMEOUT_MS = 4000

export type LookupState = 'ok' | 'failed' | 'skipped'

export interface RepoLiveHint {
  githubId: string
  fullName: string
  lastCommitAt: string | null
  lastCommitMessage: string | null
  lastCommitUrl: string | null
  description: string | null
  language: string | null
  stars: number | null
  lookup: LookupState
  error: string | null
}

export interface ProjectLiveHint {
  projectKey: string
  repos: RepoLiveHint[]
  lookup: LookupState
  checkedAt: string
}

function githubHeaders(): Record<string, string> {
  const headers: Record<string, string> = {
    Accept: 'application/vnd.github.v3+json',
    'User-Agent': 'multi-token-build-report',
  }
  const token = process.env.GITHUB_TOKEN?.trim()
  if (token) headers.Authorization = `Bearer ${token}`
  return headers
}

function emptyHint(repo: RosterRepo, lookup: LookupState, error: string | null): RepoLiveHint {
  return {
    githubId: repo.github_id,
    fullName: repo.full_name,
    lastCommitAt: null,
    lastCommitMessage: null,
    lastCommitUrl: repo.url,
    description: null,
    language: null,
    stars: null,
    lookup,
    error,
  }
}

async function fetchRepoMeta(repo: RosterRepo): Promise<{
  description: string | null
  language: string | null
  stars: number | null
}> {
  try {
    const res = await fetch(`https://api.github.com/repos/${repo.full_name}`, {
      headers: githubHeaders(),
      signal: AbortSignal.timeout(GITHUB_ENRICH_TIMEOUT_MS),
      next: { revalidate: 300 },
    })
    if (!res.ok) return { description: null, language: null, stars: null }
    const body: unknown = await res.json()
    if (!body || typeof body !== 'object') return { description: null, language: null, stars: null }
    const rec = body as { description?: unknown; language?: unknown; stargazers_count?: unknown }
    return {
      description: typeof rec.description === 'string' ? rec.description : null,
      language: typeof rec.language === 'string' ? rec.language : null,
      stars: typeof rec.stargazers_count === 'number' ? rec.stargazers_count : null,
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'GitHub repo lookup failed'
    console.error(`[github-enrich] repo ${repo.full_name}:`, message)
    return { description: null, language: null, stars: null }
  }
}

async function fetchLatestCommit(repo: RosterRepo): Promise<RepoLiveHint> {
  const fallback = emptyHint(repo, 'failed', 'GitHub lookup failed')

  try {
    const [commitRes, meta] = await Promise.all([
      fetch(
        `https://api.github.com/repos/${repo.full_name}/commits?sha=${encodeURIComponent(repo.default_branch)}&per_page=1`,
        {
          headers: githubHeaders(),
          signal: AbortSignal.timeout(GITHUB_ENRICH_TIMEOUT_MS),
          next: { revalidate: 300 },
        },
      ),
      fetchRepoMeta(repo),
    ])
    if (!commitRes.ok) {
      return { ...fallback, ...meta, error: `GitHub returned ${commitRes.status}` }
    }
    const body: unknown = await commitRes.json()
    if (!Array.isArray(body) || body.length === 0) {
      return { ...fallback, ...meta, lookup: 'ok', error: null }
    }
    const first = body[0] as {
      sha?: string
      html_url?: string
      commit?: { message?: string; author?: { date?: string }; committer?: { date?: string } }
    }
    const message = first.commit?.message?.split('\n')[0]?.trim() || null
    const lastCommitAt = first.commit?.committer?.date || first.commit?.author?.date || null
    return {
      githubId: repo.github_id,
      fullName: repo.full_name,
      lastCommitAt,
      lastCommitMessage: message,
      lastCommitUrl: first.html_url || (first.sha ? `${repo.url}/commit/${first.sha}` : repo.url),
      description: meta.description,
      language: meta.language,
      stars: meta.stars,
      lookup: 'ok',
      error: null,
    }
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'GitHub lookup failed'
    console.error(`[github-enrich] ${repo.full_name}:`, message)
    return { ...fallback, error: message }
  }
}

async function enrichRepos(repos: RosterRepo[]): Promise<RepoLiveHint[]> {
  const settled = await Promise.allSettled(repos.map(repo => fetchLatestCommit(repo)))
  return settled.map((result, i) => {
    if (result.status === 'fulfilled') return result.value
    const repo = repos[i]
    return emptyHint(repo, 'failed', 'GitHub lookup failed')
  })
}

function projectLookup(repos: RepoLiveHint[]): LookupState {
  if (repos.length === 0) return 'skipped'
  if (repos.every(r => r.lookup === 'ok')) return 'ok'
  if (repos.every(r => r.lookup === 'failed')) return 'failed'
  return 'failed'
}

async function loadLiveHintsUncached(): Promise<ProjectLiveHint[]> {
  const checkedAt = new Date().toISOString()
  const core = CORE_PROJECTS.map(async project => {
    const repos = await enrichRepos(project.repos)
    return {
      projectKey: project.key,
      repos,
      lookup: projectLookup(repos),
      checkedAt,
    }
  })
  const refs = REFERENCE_REPORTS.map(async project => {
    const repos = await enrichRepos(project.repos)
    return {
      projectKey: project.key,
      repos,
      lookup: projectLookup(repos),
      checkedAt,
    }
  })
  return Promise.all([...core, ...refs])
}

const loadLiveHintsCached = unstable_cache(loadLiveHintsUncached, ['multi-token-github-hints-v2'], {
  revalidate: 300,
})

export async function loadLiveHints(): Promise<ProjectLiveHint[]> {
  const skipped: ProjectLiveHint[] = [...CORE_PROJECTS, ...REFERENCE_REPORTS].map(p => ({
    projectKey: p.key,
    repos: p.repos.map(repo =>
      emptyHint(repo, 'skipped', 'Live GitHub enrichment timed out; showing seeded roster data.'),
    ),
    lookup: 'skipped',
    checkedAt: new Date().toISOString(),
  }))

  return withTimeout(
    loadLiveHintsCached().catch(err => {
      console.error('[github-enrich] roster enrichment failed', err)
      return skipped.map(row => ({ ...row, lookup: 'failed' as const }))
    }),
    5000,
    skipped,
  )
}

export function hintForProject(hints: ProjectLiveHint[], projectKey: string): ProjectLiveHint | null {
  return hints.find(h => h.projectKey === projectKey) ?? null
}
