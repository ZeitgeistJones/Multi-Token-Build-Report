'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import HolderBadges from '@/components/HolderBadges'
import { useNormieMode } from '@/components/NormieModeProvider'
import { pickCopy } from '@/lib/plainCopy'
import type { ProjectRow } from '@/lib/reportData'
import type { HolderEconomicsLabel } from '@/lib/roster'
import { FOLLOW_STORAGE_KEY } from '@/lib/visitStorage'

interface Props {
  core: ProjectRow[]
  references: ProjectRow[]
  defaultFollowedKeys: string[]
}

export default function FollowingClient({ core, references, defaultFollowedKeys }: Props) {
  const { normie } = useNormieMode()
  const [query, setQuery] = useState('')
  const [followed, setFollowed] = useState<string[]>(defaultFollowedKeys)

  useEffect(() => {
    try {
      const raw = localStorage.getItem(FOLLOW_STORAGE_KEY)
      if (!raw) {
        localStorage.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(defaultFollowedKeys))
        return
      }
      const parsed = JSON.parse(raw) as unknown
      if (Array.isArray(parsed) && parsed.every(v => typeof v === 'string')) {
        setFollowed(parsed)
      }
    } catch {
      setFollowed(defaultFollowedKeys)
    }
  }, [defaultFollowedKeys])

  function persist(next: string[]) {
    setFollowed(next)
    localStorage.setItem(FOLLOW_STORAGE_KEY, JSON.stringify(next))
  }

  function toggle(key: string) {
    persist(followed.includes(key) ? followed.filter(k => k !== key) : [...followed, key])
  }

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return core
    return core.filter(
      row =>
        row.symbol.toLowerCase().includes(q) ||
        row.name.toLowerCase().includes(q) ||
        row.key.toLowerCase().includes(q),
    )
  }, [core, query])

  return (
    <div>
      <p className="page-kicker">Following</p>
      <h1 className="page-title">The six core tokens</h1>
      <p className="page-deck">
        {pickCopy(
          normie,
          'Search the roster, follow what you care about on this device, and open a full report from any card.',
          'Local follows, initial software grades, and labeled reference reports kept separate.',
        )}
      </p>
      <input
        value={query}
        onChange={e => setQuery(e.target.value)}
        placeholder="Search projects"
        aria-label="Search projects"
        style={{
          width: '100%',
          maxWidth: '360px',
          padding: '8px 10px',
          marginBottom: '16px',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius)',
          background: 'var(--surface-1)',
          color: 'var(--text-primary)',
        }}
      />

      <div style={{ display: 'grid', gap: '12px' }}>
        {filtered.map(row => (
          <article key={row.key} className="editorial-card editorial-card--strong">
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                <GradeBadge letter={row.overallLetter} size="lg" />
                <div>
                  <strong>
                    {row.symbol} · {row.name}
                  </strong>
                  <p style={{ margin: '4px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>
                    {row.product} · Initial grade · updates on rescore
                  </p>
                </div>
              </div>
              <label style={{ fontSize: '13px', display: 'flex', gap: '6px', alignItems: 'center' }}>
                <input
                  type="checkbox"
                  checked={followed.includes(row.key)}
                  onChange={() => toggle(row.key)}
                />
                Follow
              </label>
            </div>
            <div className="mini-grades" style={{ marginTop: '12px' }}>
              <span className="mini-grades__item">
                Activity <GradeBadge letter={row.builderActivityLetter} size="sm" />
              </span>
              <span className="mini-grades__item">
                Utility <GradeBadge letter={row.productUtilityLetter} size="sm" />
              </span>
              <span className="mini-grades__item">
                Standards <GradeBadge letter={row.builderStandardsLetter} size="sm" />
              </span>
            </div>
            <div style={{ marginTop: '10px' }}>
              <HolderBadges labels={row.holderLabels as HolderEconomicsLabel[]} />
            </div>
            <p style={{ margin: '10px 0 0', fontSize: '14px', lineHeight: 1.5, color: 'var(--text-secondary)' }}>
              {pickCopy(normie, row.plainEnglish, row.plainEnglishPressroom)}
            </p>
            <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
              Latest: {row.lastSubstantiveLabel}
            </p>
            <p style={{ margin: '10px 0 0' }}>
              <Link href={`/tokens/${row.slug}`}>Open {row.symbol} report</Link>
            </p>
          </article>
        ))}
      </div>

      <h2 className="section-title" style={{ marginTop: '28px' }}>Reference reports</h2>
      <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
        Unranked. These stay out of core averages, What’s New counts, and compare rankings.
      </p>
      <div style={{ display: 'grid', gap: '10px' }}>
        {references.map(row => (
          <article
            key={row.key}
            className="editorial-card"
            style={{ background: 'var(--surface-2)', borderStyle: 'dashed' }}
          >
            <strong>{row.symbol}</strong> · Reference Report
            <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              {row.plainEnglish}
            </p>
            <p style={{ margin: '8px 0 0' }}>
              <Link href={`/tokens/${row.slug}`}>Open reference report</Link>
            </p>
          </article>
        ))}
      </div>
    </div>
  )
}
