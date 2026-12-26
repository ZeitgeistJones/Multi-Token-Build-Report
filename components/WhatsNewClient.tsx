'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { FeedStory, StoryCategory } from '@/lib/seedStories'
import type { CoverageGap } from '@/lib/reportData'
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
  coverageGaps: CoverageGap[]
  lastSuccessfulCheck: string
  githubLookupFailed: boolean
  needleChanged: string
  needleWhy: string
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
  coverageGaps,
  lastSuccessfulCheck,
  githubLookupFailed,
  needleChanged,
  needleWhy,
  asOf,
}: Props) {
  const [ready, setReady] = useState(false)
  const [period, setPeriod] = useState<PeriodFilter>('visit')
  const [scope, setScope] = useState<ScopeFilter>('following')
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
      // First visit has no prior cutoff. Use a 30-day window so the seeded
      // December baseline remains visible instead of collapsing to empty.
      sessionCutoff = lastVisit || new Date(Date.now() - 30 * 86400000).toISOString()
      sessionStorage.setItem(SESSION_CUTOFF_KEY, sessionCutoff)
    }
    setFollowed(storedFollows && storedFollows.length > 0 ? storedFollows : defaultFollowedKeys)
    setReadIds(storedRead)
    setCutoffIso(sessionCutoff)
    setReady(true)

    const persistVisitEnd = () => {
      localStorage.setItem(LAST_VISIT_STORAGE_KEY, new Date().toISOString())
    }
    window.addEventListener('pagehide', persistVisitEnd)
    return () => window.removeEventListener('pagehide', persistVisitEnd)
  }, [asOf, defaultFollowedKeys])

  const startMs = periodMs(period, cutoffIso)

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

  const unreadVisible = visibleMaterial.filter(
    story => !story.baseline && !readIds.includes(story.id),
  )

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
    if (!story.baseline) markRead(story.id)
  }

  const filterBtn = (active: boolean) =>
    ({
      fontSize: '12px',
      padding: '6px 10px',
      borderRadius: 'var(--radius)',
      border: `1px solid ${active ? 'var(--accent)' : 'var(--border)'}`,
      background: active ? 'var(--accent-dim)' : 'var(--surface-1)',
      color: 'var(--text-primary)',
      cursor: 'pointer',
    }) as const

  return (
    <div>
      <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-muted)' }}>
        What’s New · seeded snapshot {asOf} · no wallet required
      </p>
      <h1 style={{ fontSize: '28px', margin: '0 0 12px', letterSpacing: '-0.03em' }}>
        What changed across followed tokens
      </h1>
      <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', maxWidth: '68ch', lineHeight: 1.55 }}>
        Open here first. Each item says what changed, what users can do now, why holders should care, and where the proof lives.
      </p>

      <section
        style={{
          background: 'var(--surface-1)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          marginBottom: '16px',
        }}
      >
        <h2 style={{ fontSize: '14px', margin: '0 0 10px' }}>Since your last visit</h2>
        <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {ready ? (
            <>
              {material.length} material baseline record{material.length === 1 ? '' : 's'} in this window
              {' · '}
              {affected} token{affected === 1 ? '' : 's'}
              {' · '}
              {releases} release{releases === 1 ? '' : 's'}
              {' · '}
              {meaningfulDev} meaningful dev
              {' · '}
              {tokenUse} token-use
              {' · '}
              0 grade moves
              {' · '}
              {risks} risk{risks === 1 ? '' : 's'}
              {' · '}
              inactive projects: unknown, not assumed quiet
            </>
          ) : (
            'Loading local visit markers…'
          )}
        </p>
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
          Projects checked: {checkedFollowed} of {followed.length} followed
          {' · '}
          core roster {coreCount}
          {' · '}
          last successful check: {lastSuccessfulCheck}
        </p>
        {githubLookupFailed && (
          <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-primary)' }}>
            Coverage gap: at least one live GitHub lookup did not finish. Failed lookups are listed below. They are not described as quiet.
          </p>
        )}
        <ul style={{ margin: '8px 0 0', paddingLeft: '18px', color: 'var(--text-secondary)', fontSize: '13px' }}>
          {coverageGaps.slice(0, 8).map(gap => (
            <li key={`${gap.projectKey}-${gap.message}`}>{gap.message}</li>
          ))}
        </ul>
      </section>

      <section
        style={{
          background: 'var(--surface-1)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-lg)',
          padding: '16px',
          marginBottom: '16px',
        }}
      >
        <div style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
          The Needle
        </div>
        <p style={{ margin: '8px 0 0', fontSize: '16px', lineHeight: 1.5 }}>{needleChanged}</p>
        <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>{needleWhy}</p>
      </section>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
        {([
          ['visit', 'Since last visit'],
          ['24h', '24h'],
          ['7d', '7d'],
          ['30d', '30d'],
        ] as const).map(([key, label]) => (
          <button key={key} type="button" style={filterBtn(period === key)} onClick={() => setPeriod(key)}>
            {label}
          </button>
        ))}
        {([
          ['following', 'Following'],
          ['all', 'All'],
        ] as const).map(([key, label]) => (
          <button key={key} type="button" style={filterBtn(scope === key)} onClick={() => setScope(key)}>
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
          <button key={key} type="button" style={filterBtn(category === key)} onClick={() => setCategory(key)}>
            {label}
          </button>
        ))}
      </div>

      <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '0 0 12px' }}>
        Unread live items in the current view: {unreadVisible.length}. Historical baseline items are labeled and do not count as live alerts.
        Filters never mark hidden items read. The visit cutoff stays {cutoffIso ? cutoffIso.slice(0, 19).replace('T', ' ') : 'frozen'} UTC.
      </p>

      <div style={{ display: 'grid', gap: '12px' }}>
        {visibleMaterial.length === 0 && (
          <div style={{ padding: '16px', border: '1px solid var(--border)', borderRadius: 'var(--radius)', background: 'var(--surface-1)' }}>
            No material records match this filter. That is a filter result, not a claim that every project was quiet.
          </div>
        )}
        {visibleMaterial.map(story => {
          const unread = !story.baseline && !readIds.includes(story.id)
          const open = Boolean(expanded[story.id])
          return (
            <article
              key={story.id}
              style={{
                background: 'var(--surface-1)',
                border: '1px solid var(--border)',
                borderLeft: unread ? '4px solid var(--accent)' : '4px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '14px 16px',
              }}
            >
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'baseline' }}>
                <strong>{story.symbol}</strong>
                <span style={{ color: 'var(--text-muted)', fontSize: '13px' }}>{story.dateLabel}</span>
                <span style={{ fontSize: '12px', fontWeight: 600 }}>{story.status}</span>
                {story.baseline && (
                  <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Baseline / historical</span>
                )}
                {unread && <span style={{ fontSize: '11px', color: 'var(--accent)' }}>Unread</span>}
              </div>
              <p style={{ margin: '8px 0', fontSize: '15px', lineHeight: 1.45 }}>{story.headline}</p>
              <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                Who benefits: {story.whoBenefits} · Token impact: {story.tokenImpact}
              </p>
              <div style={{ display: 'grid', gap: '6px', fontSize: '13px', color: 'var(--text-secondary)' }}>
                <p style={{ margin: 0 }}><strong>What changed?</strong> {story.whatChanged}</p>
                <p style={{ margin: 0 }}><strong>What can users do now?</strong> {story.whatUsersCanDo}</p>
                <p style={{ margin: 0 }}><strong>Why should holders care?</strong> {story.whyHoldersCare}</p>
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
                <button type="button" onClick={() => toggleExpand(story)} style={filterBtn(false)}>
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
                    First publication time used here: {story.occurredAt}. This record is {story.baseline ? 'baseline/historical' : 'live'}.
                    A single commit is evidence of code only.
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
        <button type="button" style={filterBtn(showEverythingElse)} onClick={() => setShowEverythingElse(v => !v)}>
          Everything else ({routine.length})
        </button>
        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '8px 0 0' }}>
          Routine, generated, dependency-only, and automated records stay collapsed here by default.
        </p>
        {showEverythingElse && (
          <div style={{ display: 'grid', gap: '10px', marginTop: '12px' }}>
            {routine.length === 0 && <p style={{ fontSize: '13px' }}>No routine records in this window.</p>}
            {routine.map(story => (
              <article
                key={story.id}
                style={{
                  padding: '12px 14px',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  background: 'var(--surface-2)',
                }}
              >
                <strong>{story.symbol}</strong> · {story.dateLabel} · {story.status}
                {story.baseline ? ' · Baseline / historical' : ''}
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>{story.headline}</p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>What changed?</strong> {story.whatChanged}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>What can users do now?</strong> {story.whatUsersCanDo}
                </p>
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  <strong>Why should holders care?</strong> {story.whyHoldersCare}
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
