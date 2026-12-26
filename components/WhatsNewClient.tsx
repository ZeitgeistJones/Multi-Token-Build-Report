'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import { useNormieMode } from '@/components/NormieModeProvider'
import type { GradeStripItem } from '@/lib/reportData'
import { pickCopy } from '@/lib/plainCopy'
import type { FeedStory, StoryCategory } from '@/lib/seedStories'
import {
  FOLLOW_STORAGE_KEY,
  LAST_VISIT_STORAGE_KEY,
  READ_STORAGE_KEY,
  SESSION_CUTOFF_KEY,
} from '@/lib/visitStorage'
import { tokenSlugForKey } from '@/lib/roster'

type PeriodFilter = 'visit' | '24h' | '7d' | '30d'
type ScopeFilter = 'following' | 'all'
type CategoryFilter = 'all' | StoryCategory

interface Props {
  stories: FeedStory[]
  defaultFollowedKeys: string[]
  coreCount: number
  lastSuccessfulCheck: string
  githubLookupFailed: boolean
  gradeStrip: GradeStripItem[]
  needleChanged: string
  needleChangedPressroom: string
  needleWhy: string
  needleWhyPressroom: string
  needleProofLabel: string
  needleProofUrl: string
  asOf: string
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function periodMs(period: PeriodFilter, cutoffIso: string | null): number {
  const now = Date.now()
  if (period === '24h') return now - 86400000
  if (period === '7d') return now - 7 * 86400000
  if (period === '30d') return now - 30 * 86400000
  if (cutoffIso) {
    const t = new Date(cutoffIso).getTime()
    if (Number.isFinite(t)) return t
  }
  return now - 30 * 86400000
}

function inWindow(story: FeedStory, startMs: number): boolean {
  return new Date(story.occurredAt).getTime() >= startMs
}

export default function WhatsNewClient({
  stories,
  defaultFollowedKeys,
  coreCount,
  lastSuccessfulCheck,
  githubLookupFailed,
  gradeStrip,
  needleChanged,
  needleChangedPressroom,
  needleWhy,
  needleWhyPressroom,
  needleProofLabel,
  needleProofUrl,
  asOf,
}: Props) {
  const { normie } = useNormieMode()
  const [period, setPeriod] = useState<PeriodFilter>('30d')
  const [scope, setScope] = useState<ScopeFilter>('all')
  const [category, setCategory] = useState<CategoryFilter>('all')
  const [followed, setFollowed] = useState<string[]>(defaultFollowedKeys)
  const [readIds, setReadIds] = useState<string[]>([])
  const [cutoffIso, setCutoffIso] = useState<string | null>(null)
  const [expanded, setExpanded] = useState<Record<string, boolean>>({})
  const [showEverythingElse, setShowEverythingElse] = useState(false)

  useEffect(() => {
    const storedFollows = readJson<string[] | null>(FOLLOW_STORAGE_KEY, null)
    const storedRead = readJson<string[]>(READ_STORAGE_KEY, [])
    const lastVisit = localStorage.getItem(LAST_VISIT_STORAGE_KEY)
    let sessionCutoff = sessionStorage.getItem(SESSION_CUTOFF_KEY)
    if (!sessionCutoff) {
      sessionCutoff = lastVisit || new Date(Date.now() - 30 * 86400000).toISOString()
      sessionStorage.setItem(SESSION_CUTOFF_KEY, sessionCutoff)
    }
    setFollowed(storedFollows && storedFollows.length > 0 ? storedFollows : defaultFollowedKeys)
    setReadIds(storedRead)
    setCutoffIso(sessionCutoff)

    const persistVisitEnd = () => {
      localStorage.setItem(LAST_VISIT_STORAGE_KEY, new Date().toISOString())
    }
    window.addEventListener('pagehide', persistVisitEnd)
    return () => window.removeEventListener('pagehide', persistVisitEnd)
  }, [asOf, defaultFollowedKeys])

  const startMs = periodMs(period, cutoffIso)
  const gradeByKey = useMemo(() => {
    const map = new Map<string, GradeStripItem>()
    for (const item of gradeStrip) map.set(item.key, item)
    return map
  }, [gradeStrip])

  const scopedStories = useMemo(() => {
    return stories.filter(story => {
      if (!story.coreRoster) return false
      if (scope === 'following' && !followed.includes(story.projectKey)) return false
      return true
    })
  }, [stories, scope, followed])

  const windowStories = scopedStories.filter(story => inWindow(story, startMs))
  const material = windowStories.filter(story => !story.routine)
  const routine = windowStories.filter(story => story.routine)
  const visibleMaterial =
    category === 'all' ? material : material.filter(story => story.category === category)

  const unreadVisible = visibleMaterial.filter(story => !readIds.includes(story.id))
  const checkedFollowed = followed.filter(key => defaultFollowedKeys.includes(key)).length
  const releases = material.filter(s => s.category === 'release').length
  const meaningfulDev = material.filter(s => s.category === 'product').length
  const tokenUse = material.filter(s => s.category === 'token_use').length
  const risks = material.filter(s => s.category === 'risk').length
  const affected = new Set(material.map(s => s.symbol)).size

  function markRead(id: string) {
    setReadIds(prev => {
      if (prev.includes(id)) return prev
      const next = [...prev, id]
      localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(next))
      return next
    })
  }

  function toggleExpand(story: FeedStory) {
    setExpanded(prev => ({ ...prev, [story.id]: !prev[story.id] }))
    markRead(story.id)
  }

  return (
    <div>
      <p className="page-kicker">What’s New · {asOf}</p>
      <h1 className="page-title">What changed across the six core tokens</h1>
      <p className="page-deck">
        {pickCopy(
          normie,
          'Start here. Each card says what shipped, what people can do now, and why a holder might care.',
          'Cross-token feed with status, proof links, and initial software grades. No wallet required.',
        )}
      </p>

      <section className="grade-strip" aria-label="Core token grades">
        {gradeStrip.map(item => (
          <Link key={item.key} href={`/tokens/${item.slug}`} className="grade-strip__item">
            <div className="grade-strip__top">
              <span className="grade-strip__symbol">{item.symbol}</span>
              <GradeBadge letter={item.overallLetter} size="md" />
            </div>
            <p className="grade-strip__status">{item.latestStatus}</p>
          </Link>
        ))}
      </section>
      <p style={{ margin: '-8px 0 18px', fontSize: '12px', color: 'var(--text-muted)' }}>
        Initial grade · updates on rescore. Holder Economics stays separate.
      </p>

      <section className="editorial-card" style={{ marginBottom: '16px' }}>
        <h2 className="section-title">Since your last visit</h2>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {pickCopy(
            normie,
            `${material.length} notable update${material.length === 1 ? '' : 's'} across ${affected} token${affected === 1 ? '' : 's'}: ${releases} release${releases === 1 ? '' : 's'}, ${meaningfulDev} product change${meaningfulDev === 1 ? '' : 's'}, ${tokenUse} token-use note${tokenUse === 1 ? '' : 's'}.`,
            `${material.length} material records · ${affected} tokens · ${releases} releases · ${meaningfulDev} product · ${tokenUse} token-use · ${risks} risks.`,
          )}
        </p>
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
          Checked {checkedFollowed} of {followed.length} followed · core roster {coreCount} · last check {lastSuccessfulCheck}
        </p>
        {githubLookupFailed && (
          <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Live GitHub did not finish in time, so this page is using the seeded roster. The reports are still complete.
          </p>
        )}
      </section>

      <section className="editorial-card editorial-card--strong" style={{ marginBottom: '16px' }}>
        <div
          style={{
            fontSize: '11px',
            fontWeight: 600,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: 'var(--text-muted)',
          }}
        >
          The Needle
        </div>
        <p style={{ margin: '8px 0 0', fontSize: '16px', lineHeight: 1.5, fontFamily: 'var(--font-display)' }}>
          {pickCopy(normie, needleChanged, needleChangedPressroom)}
        </p>
        <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {pickCopy(normie, needleWhy, needleWhyPressroom)}
        </p>
        <p style={{ margin: '10px 0 0', fontSize: '13px' }}>
          <a href={needleProofUrl} target="_blank" rel="noopener noreferrer">
            {needleProofLabel}
          </a>
        </p>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        {([
          ['visit', 'Since last visit'],
          ['24h', '24h'],
          ['7d', '7d'],
          ['30d', '30d'],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={period === key ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => setPeriod(key)}
          >
            {label}
          </button>
        ))}
        {([
          ['following', 'Following'],
          ['all', 'All'],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={scope === key ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => setScope(key)}
          >
            {label}
          </button>
        ))}
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '16px' }}>
        {([
          ['all', 'All categories'],
          ['release', 'Releases'],
          ['product', 'Product changes'],
          ['token_use', 'Token use'],
          ['risk', 'Risks'],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            className={category === key ? 'filter-chip is-active' : 'filter-chip'}
            onClick={() => setCategory(key)}
          >
            {label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 12px' }}>
        Unread items in this view: {unreadVisible.length}. Filters never mark hidden items read.
      </p>

      <div style={{ display: 'grid', gap: '12px' }}>
        {visibleMaterial.length === 0 && (
          <div className="editorial-card">
            Nothing in this filter. That does not mean every project was quiet.
          </div>
        )}
        {visibleMaterial.map(story => {
          const unread = !readIds.includes(story.id)
          const open = Boolean(expanded[story.id])
          const grade = gradeByKey.get(story.projectKey)
          return (
            <article
              key={story.id}
              className="editorial-card"
              style={{ borderLeft: unread ? '4px solid var(--accent)' : '4px solid var(--border)' }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
                <strong>{story.symbol}</strong>
                {grade ? <GradeBadge letter={grade.overallLetter} size="sm" /> : null}
                <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{story.dateLabel}</span>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>{story.status}</span>
                {unread && <span style={{ fontSize: '11px', color: 'var(--accent)' }}>Unread</span>}
              </div>
              <p style={{ margin: '8px 0', fontSize: '16px', lineHeight: 1.45, fontFamily: 'var(--font-display)' }}>
                {pickCopy(normie, story.headline, story.headlinePressroom)}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                Who benefits: {story.whoBenefits} · Token impact: {story.tokenImpact}
              </p>
              <div style={{ display: 'grid', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <p style={{ margin: 0 }}>
                  <strong>What changed?</strong> {pickCopy(normie, story.whatChanged, story.whatChangedPressroom)}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>What can users do now?</strong>{' '}
                  {pickCopy(normie, story.whatUsersCanDo, story.whatUsersCanDoPressroom)}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Why should holders care?</strong>{' '}
                  {pickCopy(normie, story.whyHoldersCare, story.whyHoldersCarePressroom)}
                </p>
                <p style={{ margin: 0 }}>
                  <strong>Proof</strong>{' '}
                  {story.proofs.map((proof, i) => (
                    <span key={proof.url}>
                      {i > 0 ? ' · ' : ''}
                      <a href={proof.url} target="_blank" rel="noopener noreferrer">
                        {proof.label}
                      </a>
                    </span>
                  ))}
                </p>
              </div>
              <div style={{ display: 'flex', gap: '12px', marginTop: '10px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  onClick={() => toggleExpand(story)}
                  className="filter-chip"
                >
                  {open ? 'Hide evidence' : 'Expand evidence'}
                </button>
                <Link href={`/tokens/${tokenSlugForKey(story.projectKey)}`} style={{ fontSize: '13px' }}>
                  Open token report
                </Link>
              </div>
              {open && (
                <div style={{ marginTop: '10px', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <p style={{ margin: 0 }}>Status: {story.status}. Category: {story.category}.</p>
                  <p style={{ margin: '6px 0 0' }}>
                    First publication time used here: {story.occurredAt}. A single commit is evidence of code only.
                  </p>
                  <ul style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
                    {story.proofs.map(proof => (
                      <li key={proof.url}>
                        <a href={proof.url} target="_blank" rel="noopener noreferrer">
                          {proof.url}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </article>
          )
        })}
      </div>

      <section style={{ marginTop: '24px' }}>
        <button
          type="button"
          className={showEverythingElse ? 'filter-chip is-active' : 'filter-chip'}
          onClick={() => setShowEverythingElse(v => !v)}
        >
          Everything else ({routine.length})
        </button>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '8px 0 0' }}>
          Routine refreshes and automated records stay collapsed here.
        </p>
        {showEverythingElse && (
          <div style={{ display: 'grid', gap: '10px', marginTop: '12px' }}>
            {routine.length === 0 && <p style={{ fontSize: '13px' }}>No routine records in this window.</p>}
            {routine.map(story => (
              <article key={story.id} className="editorial-card" style={{ background: 'var(--surface-2)' }}>
                <strong>{story.symbol}</strong> · {story.dateLabel} · {story.status}
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  {pickCopy(normie, story.headline, story.headlinePressroom)}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>What changed?</strong> {pickCopy(normie, story.whatChanged, story.whatChangedPressroom)}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>What can users do now?</strong>{' '}
                  {pickCopy(normie, story.whatUsersCanDo, story.whatUsersCanDoPressroom)}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>Why should holders care?</strong>{' '}
                  {pickCopy(normie, story.whyHoldersCare, story.whyHoldersCarePressroom)}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>Proof</strong>{' '}
                  {story.proofs.map(proof => (
                    <a key={proof.url} href={proof.url} target="_blank" rel="noopener noreferrer">
                      {proof.label}
                    </a>
                  ))}
                </p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
