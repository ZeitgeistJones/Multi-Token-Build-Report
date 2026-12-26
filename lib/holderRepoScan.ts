/**
 * Holder-feature repo scan — reads the two tracked Matrioshka repos for staking, voting,
 * research questions, or holder access by reading description and README. No LLM.
 *
 * Server only (Redis). The admin Holder Benefits section merges these with the curated
 * highlights in lib/holderBenefits.ts.
 */
import { getRedis } from '@/lib/redis'
import type { HolderBenefit, HolderBenefitKind } from '@/lib/holderBenefits'

const GITHUB_ORG = 'metavert-io'
const SCAN_KEY = 'multi-token-build-report:holder-benefits:repo-scan'
const README_FILES = ['README.md', 'readme.md', 'Readme.md']
const FETCH_CONCURRENCY = 10

export interface ScannedHolderRepo {
  slug: string
  createdAt: string
  pushedAt: string
  description: string | null
  homepage: string | null
  archived: boolean
  /** null = no CLAWD/CV mechanic found. */
  kind: HolderBenefitKind | null
  title: string
  line: string | null
  lineSource: 'description' | 'readme' | null
}

interface ScanStore {
  updatedAt: string
  repos: Record<string, ScannedHolderRepo>
}

export interface HolderRepoScanResult {
  listed: number
  readmesFetched: number
  matched: number
  complete: boolean
  updatedAt: string
}

interface GithubRepoListItem {
  name: string
  created_at: string
  pushed_at: string
  description: string | null
  homepage: string | null
  archived: boolean
  fork: boolean
}

// ── Classification ──────────────────────────────────────────────────────────────

/** The community token cashtag / project name. */
const CLAWD_TOKEN_RE = /\$MATRIOSHKA\b|\$matrioshka\b|\bMATRIOSHKA\b|Matrioshka Brain/i
const CV_RE = {
  test: (s: string): boolean =>
    /\b(vote|voting|research question|weighted voting)\b/i.test(s),
}
const KIND_RULES: Array<{ kind: HolderBenefitKind; re: { test(s: string): boolean }; needsClawd: boolean }> = [
  { kind: 'cv', re: CV_RE, needsClawd: false },
  { kind: 'burn', re: /\bburn|0xdead|dead address|zero address|deflationary|incinerat/i, needsClawd: true },
  { kind: 'lock', re: /\b(lock|vest|stak(e|es|ed|ing))\b/i, needsClawd: true },
  { kind: 'access', re: /\bgat(e|ed|ing)\b|holders? only|must hold|requires? .*\bhold/i, needsClawd: true },
  {
    kind: 'utility',
    re: /\b(pay|pays|paid|payment|stake|vote|badge)\b/i,
    needsClawd: true,
  },
]

/** Lines that describe a dashboard metric, setup step, app list, or contract address — not a mechanic. */
const NOISE_LINE_RE =
  /^(total|token|contract|address|network|chain|full)\b|basescan\.org\/(token|address)\/0x[0-9a-f]{40}\)?\s*\|?$|^\|.*\|$|0x[0-9a-fA-F]{40}\s*`?\s*$|\b(dashboard|tracker|analytics|chart|transfer events|table|not yet configured)\b|(·[^·]*){4,}/i

function cleanLine(raw: string): string {
  return raw
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/[*_`>]+/g, '')
    .replace(/^#+\s*/, '')
    .replace(/^\s*(\d+\.|[-•])\s+/, '')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function readmeTitle(readme: string, slug: string): string {
  for (const raw of readme.split('\n')) {
    if (!/^#\s+/.test(raw)) continue
    const t = cleanLine(raw).replace(/^[^A-Za-z0-9$]+/, '').trim()
    if (t.length >= 3 && t.length <= 90) return t
  }
  return slug
}

export function classifyHolderMechanic(
  description: string | null,
  readme: string,
): { kind: HolderBenefitKind; line: string; lineSource: 'description' | 'readme' } | null {
  // Dashboards and analytics show burns; they don't create a holder mechanic.
  const heading = readme.split('\n').find(l => /^#\s+/.test(l)) ?? ''
  if (/\b(dashboard|analytics|tracker)\b/i.test(`${description ?? ''} ${heading}`)) return null

  const candidates: Array<{ text: string; source: 'description' | 'readme' }> = []
  if (description) candidates.push({ text: cleanLine(description), source: 'description' })
  for (const raw of readme.split('\n')) {
    const text = cleanLine(raw)
    if (text.length < 25 || text.length > 700) continue
    if (/^\|/.test(raw.trim())) continue
    candidates.push({ text, source: 'readme' })
  }

  for (const rule of KIND_RULES) {
    for (const c of candidates) {
      if (NOISE_LINE_RE.test(c.text)) continue
      if (rule.needsClawd && !CLAWD_TOKEN_RE.test(c.text)) continue
      if (!rule.re.test(c.text)) continue
      return { kind: rule.kind, line: c.text.slice(0, 280), lineSource: c.source }
    }
  }
  return null
}

// ── GitHub fetch ────────────────────────────────────────────────────────────────

async function listOrgRepos(): Promise<GithubRepoListItem[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github.v3+json', 'User-Agent': 'matrioshka-build-report' }
  const token = process.env.GITHUB_TOKEN?.trim()
  if (token) headers.Authorization = `Bearer ${token}`

  const out: GithubRepoListItem[] = []
  for (const slug of ['matrioshka-brain', 'murmuration']) {
    let res = await fetch(`https://api.github.com/repos/${GITHUB_ORG}/${slug}`, {
      headers,
      cache: 'no-store',
    })
    if (res.status === 401 && headers.Authorization) {
      const { Authorization: _drop, ...anon } = headers
      res = await fetch(`https://api.github.com/repos/${GITHUB_ORG}/${slug}`, {
        headers: anon,
        cache: 'no-store',
      })
    }
    if (!res.ok) throw new Error(`GitHub repo fetch failed (${res.status}) for ${slug}`)
    const repo = (await res.json()) as GithubRepoListItem
    if (repo?.name) out.push(repo)
  }
  return out
}

/** raw.githubusercontent.com is not API-rate-limited, so README reads don't eat the token quota. */
async function fetchReadme(slug: string): Promise<string> {
  for (const file of README_FILES) {
    try {
      const res = await fetch(`https://raw.githubusercontent.com/${GITHUB_ORG}/${slug}/HEAD/${file}`, {
        cache: 'no-store',
      })
      if (res.ok) return (await res.text()).slice(0, 60_000)
    } catch (err) {
      console.warn('[holder-repo-scan] readme fetch failed', slug, file, err)
    }
  }
  return ''
}

// ── Store ───────────────────────────────────────────────────────────────────────

export async function getHolderRepoScan(): Promise<ScanStore | null> {
  try {
    const raw = await getRedis().get<ScanStore>(SCAN_KEY)
    if (!raw || typeof raw !== 'object' || !raw.repos) return null
    return raw
  } catch (err) {
    console.error('[holder-repo-scan] failed to read store', err)
    return null
  }
}

/**
 * Incremental: only repos that are new or pushed since the last scan get their README re-read.
 * Saves progress even when the deadline hits, so the next run continues where this one stopped.
 */
export async function scanHolderRepos(opts: { deadlineMs: number }): Promise<HolderRepoScanResult> {
  const prior = await getHolderRepoScan()
  const repos: Record<string, ScannedHolderRepo> = { ...(prior?.repos ?? {}) }
  const listed = (await listOrgRepos()).filter(r => !r.fork && r.name !== '.github')
  const liveSlugs = new Set(listed.map(r => r.name))
  for (const slug of Object.keys(repos)) if (!liveSlugs.has(slug)) delete repos[slug]

  const queue = listed.filter(r => repos[r.name]?.pushedAt !== r.pushed_at)
  let readmesFetched = 0
  let next = 0

  async function worker(): Promise<void> {
    while (next < queue.length && Date.now() < opts.deadlineMs) {
      const r = queue[next++]
      const readme = await fetchReadme(r.name)
      readmesFetched++
      const hit = classifyHolderMechanic(r.description, readme)
      repos[r.name] = {
        slug: r.name,
        createdAt: r.created_at,
        pushedAt: r.pushed_at,
        description: r.description,
        homepage: r.homepage || null,
        archived: r.archived,
        kind: hit?.kind ?? null,
        title: readme ? readmeTitle(readme, r.name) : r.name,
        line: hit?.line ?? null,
        lineSource: hit?.lineSource ?? null,
      }
    }
  }
  await Promise.all(Array.from({ length: FETCH_CONCURRENCY }, worker))

  const updatedAt = new Date().toISOString()
  await getRedis().set(SCAN_KEY, { updatedAt, repos } satisfies ScanStore)
  return {
    listed: listed.length,
    readmesFetched,
    matched: Object.values(repos).filter(r => r.kind).length,
    complete: next >= queue.length,
    updatedAt,
  }
}

// ── Timeline entries ────────────────────────────────────────────────────────────

const LEFTCLAW_JOB_RE = /^leftclaw-service-job-(\d+)$/

function formatDay(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return iso.slice(0, 10)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' })
}

/** Scanned repos with a mechanic, as timeline entries dated by repo creation. */
export function scannedReposToBenefits(store: ScanStore | null): HolderBenefit[] {
  if (!store) return []
  const out: HolderBenefit[] = []
  for (const r of Object.values(store.repos)) {
    if (!r.kind || !r.line) continue
    const job = r.slug.match(LEFTCLAW_JOB_RE)
    out.push({
      sortDate: r.createdAt.slice(0, 10),
      dateLabel: formatDay(r.createdAt),
      kind: r.kind,
      slug: r.slug,
      project: job ? `${r.slug} · LeftClaw job #${job[1]}` : r.slug,
      title: r.title && r.title !== r.slug ? r.title : r.slug,
      detail: r.line,
      detailNormie: r.line,
      source: `GitHub ${r.lineSource === 'description' ? 'description' : 'README'} · repo created ${formatDay(r.createdAt)}`,
      url: r.homepage || `https://github.com/${GITHUB_ORG}/${r.slug}`,
      auto: true,
      leftclawJob: Boolean(job),
      ended: r.archived || undefined,
    })
  }
  return out
}
