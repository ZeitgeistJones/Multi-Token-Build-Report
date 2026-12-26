'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'

export interface CompareOption {
  key: string
  slug: string
  symbol: string
  name: string
  product: string
}

export interface CompareRow {
  key: string
  slug: string
  symbol: string
  name: string
  product: string
  latestHeadline: string
  latestDate: string
  shipping: string
  users: string
  requiredTokenUse: string
  unresolvedRisks: string
  gradesWithheld: boolean
  coverage: string
  tokenLabels: string[]
}

interface Props {
  options: CompareOption[]
  rows: CompareRow[]
  cutoffLabel: string
}

export default function CompareClient({ options, rows, cutoffLabel }: Props) {
  const [selected, setSelected] = useState<string[]>(options.slice(0, 2).map(o => o.key))
  const [sector, setSector] = useState('all')

  const sectors = useMemo(() => ['all', ...Array.from(new Set(options.map(o => o.product)))], [options])

  const visibleOptions = options.filter(o => sector === 'all' || o.product === sector)

  function toggle(key: string) {
    setSelected(prev => {
      if (prev.includes(key)) return prev.filter(k => k !== key)
      if (prev.length >= 4) return prev
      return [...prev, key]
    })
  }

  const chosen = rows.filter(r => selected.includes(r.key))

  return (
    <div>
      <h1 style={{ fontSize: '26px', margin: '0 0 8px' }}>Compare</h1>
      <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', maxWidth: '68ch', lineHeight: 1.55 }}>
        Choose up to four core projects. Cutoff, coverage, and rubric stay aligned. Missing information stays unknown.
        Code churn does not win a rank. Token evidence is not added to a software quality score.
      </p>
      <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--text-muted)' }}>
        Shared cutoff: {cutoffLabel}. Rubric: proposal v1. Reference reports are excluded.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        {sectors.map(item => (
          <button
            key={item}
            type="button"
            onClick={() => setSector(item)}
            style={{
              fontSize: '12px',
              padding: '6px 10px',
              borderRadius: 'var(--radius)',
              border: `1px solid ${sector === item ? 'var(--accent)' : 'var(--border)'}`,
              background: sector === item ? 'var(--accent-dim)' : 'var(--surface-1)',
            }}
          >
            {item === 'all' ? 'All sectors' : item}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        {visibleOptions.map(option => (
          <label
            key={option.key}
            style={{
              display: 'flex',
              gap: '6px',
              alignItems: 'center',
              fontSize: '13px',
              padding: '6px 10px',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius)',
              background: selected.includes(option.key) ? 'var(--accent-dim)' : 'var(--surface-1)',
            }}
          >
            <input
              type="checkbox"
              checked={selected.includes(option.key)}
              onChange={() => toggle(option.key)}
            />
            {option.symbol} · {option.name}
          </label>
        ))}
      </div>

      {chosen.length < 2 && (
        <p style={{ fontSize: '14px' }}>Select at least two projects to compare.</p>
      )}

      {chosen.length >= 2 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${chosen.length}, minmax(180px, 1fr))`,
            gap: '12px',
            overflowX: 'auto',
          }}
        >
          {chosen.map(row => (
            <article
              key={row.key}
              style={{
                background: 'var(--surface-1)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '14px',
              }}
            >
              <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>
                {row.symbol} · {row.name}
              </h2>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>Sector: {row.product}</p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                Latest change: {row.latestDate} · {row.latestHeadline}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Shipping:</strong> {row.shipping}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Users:</strong> {row.users}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Required token use:</strong> {row.requiredTokenUse}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Unresolved risks:</strong> {row.unresolvedRisks}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                Software grades: {row.gradesWithheld ? 'withheld / unknown coverage' : 'complete'}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>Holder labels: {row.tokenLabels.join(', ')}</p>
              <p style={{ margin: '0 0 8px', fontSize: '12px', color: 'var(--text-muted)' }}>{row.coverage}</p>
              <Link href={`/tokens/${row.slug}`}>Open report</Link>
            </article>
          ))}
        </div>
      )}

      {chosen.length >= 2 && (
        <section style={{ marginTop: '20px' }}>
          <h2 style={{ fontSize: '16px' }}>Differences to notice</h2>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
            <li>
              Shipping: all selected projects currently have Builder Activity withheld, so none is ranked above another for code volume.
            </li>
            <li>
              Users: Product Utility is withheld for incomplete corroboration. Missing user evidence is not scored as zero.
            </li>
            <li>
              Required token use:{' '}
              {chosen
                .map(row => `${row.symbol} (${row.tokenLabels.includes('Required') ? 'Required' : 'not Required'})`)
                .join(' · ')}
            </li>
            <li>
              Unresolved risks stay attached to each project question. They are not collapsed into a single winner.
            </li>
          </ul>
        </section>
      )}
    </div>
  )
}
