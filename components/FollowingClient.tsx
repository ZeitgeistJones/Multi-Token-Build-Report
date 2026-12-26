'use client'

import { useEffect, useMemo, useState } from 'react'
import Link from 'next/link'
import type { ProjectRow } from '@/lib/reportData'
import { FOLLOW_STORAGE_KEY } from '@/lib/visitStorage'

interface Props {
  core: ProjectRow[]
  references: ProjectRow[]
  defaultFollowedKeys: string[]
}

export default function FollowingClient({ core, references, defaultFollowedKeys }: Props) {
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
      <h1 style={{ fontSize: '26px', margin: '0 0 8px' }}>Following</h1>
      <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', maxWidth: '64ch', lineHeight: 1.55 }}>
        Search the six core projects and choose follows on this device. Reference reports stay unranked and separate.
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

      <div style={{ display: 'grid', gap: '10px' }}>
        {filtered.map(row => (
          <article
            key={row.key}
            style={{
              background: 'var(--surface-1)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              padding: '14px 16px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', flexWrap: 'wrap' }}>
              <div>
                <strong>{row.symbol}</strong> · {row.name}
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
            <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Last substantive change: {row.lastSubstantiveLabel}
              <br />
              Evidence age: {row.evidenceAge}
              <br />
              Grade trend: {row.gradeTrend}
              <br />
              Token role: {row.tokenRole}
              <br />
              Coverage: {row.coverage}
            </p>
            {row.lookup !== 'ok' && (
              <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
                Lookup status: {row.lookup}. This is a coverage gap, not a quiet project.
              </p>
            )}
            <p style={{ margin: '8px 0 0' }}>
              <Link href={`/tokens/${row.slug}`}>Open {row.symbol} report</Link>
            </p>
          </article>
        ))}
      </div>

      <h2 style={{ fontSize: '18px', margin: '28px 0 10px' }}>Reference reports</h2>
      <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
        Unranked. These rows are excluded from core averages, core What’s New counts, and core compare rankings.
      </p>
      <div style={{ display: 'grid', gap: '10px' }}>
        {references.map(row => (
          <article
            key={row.key}
            style={{
              background: 'var(--surface-2)',
              border: '1px dashed var(--border-strong)',
              borderRadius: 'var(--radius)',
              padding: '14px 16px',
            }}
          >
            <strong>{row.symbol}</strong> · Reference Report
            <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
              Last substantive change: {row.lastSubstantiveLabel}
              <br />
              Evidence age: {row.evidenceAge}
              <br />
              Grade trend: {row.gradeTrend}
              <br />
              Token role: {row.tokenRole}
              <br />
              Coverage: {row.coverage}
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
