'use client'

// Holder Benefits timeline (Admin) — curated highlights + the two tracked repos from the daily
// GitHub scan, newest first.
import { useMemo, useState } from 'react'
import { useNormieMode } from './NormieModeProvider'
import { HOLDER_BENEFIT_KIND_LABELS, type HolderBenefit, type HolderBenefitKind } from '@/lib/holderBenefits'

interface Props {
  benefits: HolderBenefit[]
}

const KIND_COLORS: Record<HolderBenefitKind, string> = {
  burn: 'var(--red)',
  lock: 'var(--accent)',
  utility: 'var(--green)',
  access: 'var(--text-secondary)',
  cv: 'var(--accent)',
}

type Filter = 'all' | HolderBenefitKind

const FILTERS: Filter[] = ['all', 'burn', 'lock', 'cv', 'utility', 'access']
const PAGE_SIZE = 60

const tagStyle: React.CSSProperties = {
  fontSize: '10px',
  color: 'var(--text-muted)',
  textTransform: 'uppercase',
  letterSpacing: '0.06em',
}

function pillStyle(active: boolean): React.CSSProperties {
  return {
    fontSize: '12px',
    padding: '5px 10px',
    borderRadius: '999px',
    cursor: 'pointer',
    border: `1px solid ${active ? 'var(--accent-border)' : 'var(--border)'}`,
    background: active ? 'var(--surface-2)' : 'transparent',
    color: active ? 'var(--text-primary)' : 'var(--text-secondary)',
  }
}

export default function HolderBenefitsTimeline({ benefits }: Props) {
  const { normie } = useNormieMode()
  const [filter, setFilter] = useState<Filter>('all')
  const [showJobs, setShowJobs] = useState(true)
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)

  const base = useMemo(() => (showJobs ? benefits : benefits.filter(b => !b.leftclawJob)), [benefits, showJobs])
  const counts = useMemo(() => {
    const c: Record<Filter, number> = { all: base.length, burn: 0, lock: 0, cv: 0, utility: 0, access: 0 }
    for (const b of base) c[b.kind]++
    return c
  }, [base])
  const shown = useMemo(() => {
    const q = query.trim().toLowerCase()
    return base.filter(
      b =>
        (filter === 'all' || b.kind === filter) &&
        (!q || `${b.title} ${b.project} ${b.detail}`.toLowerCase().includes(q)),
    )
  }, [base, filter, query])

  return (
    <section>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '10px' }}>
        {FILTERS.map(f => (
          <button
            key={f}
            type="button"
            onClick={() => {
              setFilter(f)
              setLimit(PAGE_SIZE)
            }}
            aria-pressed={filter === f}
            style={pillStyle(filter === f)}
          >
            {f === 'all' ? 'All' : HOLDER_BENEFIT_KIND_LABELS[f]} ({counts[f]})
          </button>
        ))}
        <button type="button" onClick={() => setShowJobs(v => !v)} aria-pressed={!showJobs} style={pillStyle(!showJobs)}>
          {showJobs ? 'Hide extra scan rows' : 'Showing tracked repos only'}
        </button>
      </div>
      <input
        type="search"
        value={query}
        onChange={e => {
          setQuery(e.target.value)
          setLimit(PAGE_SIZE)
        }}
        placeholder="Search repos and mechanics…"
        style={{
          width: '100%',
          maxWidth: '360px',
          marginBottom: '14px',
          padding: '7px 10px',
          fontSize: '13px',
          borderRadius: 'var(--radius)',
          border: '1px solid var(--border)',
          background: 'var(--surface-1)',
          color: 'var(--text-primary)',
        }}
      />

      {shown.length === 0 ? (
        <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>Nothing matches.</p>
      ) : (
        <ol style={{ listStyle: 'none', margin: 0, padding: 0, borderLeft: '2px solid var(--border)' }}>
          {shown.slice(0, limit).map(b => (
            <li key={`${b.sortDate}-${b.slug ?? b.project}`} style={{ position: 'relative', padding: '0 0 18px 18px' }}>
              <span
                aria-hidden
                style={{
                  position: 'absolute',
                  left: '-6px',
                  top: '5px',
                  width: '10px',
                  height: '10px',
                  borderRadius: '50%',
                  background: KIND_COLORS[b.kind],
                }}
              />
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 10px', alignItems: 'baseline', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                  {b.dateLabel}
                </span>
                <span
                  style={{
                    fontSize: '10px',
                    fontWeight: 600,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: KIND_COLORS[b.kind],
                  }}
                >
                  {HOLDER_BENEFIT_KIND_LABELS[b.kind]}
                </span>
                {!b.auto && <span style={tagStyle}>highlight</span>}
                {b.leftclawJob && <span style={tagStyle}>LeftClaw job</span>}
                {b.ended && <span style={tagStyle}>ran its course</span>}
              </div>
              <div style={{ fontSize: '14px', fontWeight: 600, marginBottom: '2px' }}>{b.title}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '4px' }}>{b.project}</div>
              <p style={{ margin: '0 0 4px', fontSize: '13px', lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                {normie ? b.detailNormie : b.detail}
              </p>
              <div style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', flexWrap: 'wrap', gap: '4px 12px' }}>
                <span>Source: {b.source}</span>
                {(b.url || b.slug) && (
                  <a
                    href={b.url ?? `https://github.com/metavert-io/${b.slug}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    Open ↗
                  </a>
                )}
              </div>
            </li>
          ))}
        </ol>
      )}
      {shown.length > limit && (
        <button type="button" onClick={() => setLimit(l => l + PAGE_SIZE)} style={pillStyle(false)}>
          Show more ({shown.length - limit} left)
        </button>
      )}
    </section>
  )
}
