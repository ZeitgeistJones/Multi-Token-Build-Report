'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import HolderBadges from '@/components/HolderBadges'
import { useNormieMode } from '@/components/NormieModeProvider'
import { pickCopy } from '@/lib/plainCopy'
import type { HolderEconomicsLabel } from '@/lib/roster'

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
  latestHeadlinePressroom: string
  latestDate: string
  shipping: string
  shippingPressroom: string
  users: string
  usersPressroom: string
  requiredTokenUse: string
  unresolvedRisks: string
  unresolvedRisksPlain: string
  overallLetter: string | null
  builderActivityLetter: string | null
  productUtilityLetter: string | null
  builderStandardsLetter: string | null
  plainEnglish: string
  plainEnglishPressroom: string
  coverage: string
  tokenLabels: string[]
}

interface Props {
  options: CompareOption[]
  rows: CompareRow[]
  cutoffLabel: string
}

export default function CompareClient({ options, rows, cutoffLabel }: Props) {
  const { normie } = useNormieMode()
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
      <p className="page-kicker">Compare</p>
      <h1 className="page-title">Side-by-side grades</h1>
      <p className="page-deck">
        {pickCopy(
          normie,
          'Pick up to four core projects. Same cutoff, same rubric, letter grades on every card.',
          'Aligned cutoff and rubric. Software grades stay separate from Holder Economics.',
        )}
      </p>
      <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--text-muted)' }}>
        Shared cutoff: {cutoffLabel}. Initial grades · updates on rescore. Reference reports are excluded.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
        {sectors.map(item => (
          <button
            key={item}
            type="button"
            onClick={() => setSector(item)}
            className={sector === item ? 'filter-chip is-active' : 'filter-chip'}
          >
            {item === 'all' ? 'All sectors' : item}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '18px' }}>
        {visibleOptions.map(option => (
          <label
            key={option.key}
            className={selected.includes(option.key) ? 'filter-chip is-active' : 'filter-chip'}
            style={{ display: 'flex', gap: '6px', alignItems: 'center' }}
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

      {chosen.length < 2 && <p style={{ fontSize: '14px' }}>Select at least two projects to compare.</p>}

      {chosen.length >= 2 && (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${chosen.length}, minmax(200px, 1fr))`,
            gap: '12px',
            overflowX: 'auto',
          }}
        >
          {chosen.map(row => (
            <article key={row.key} className="editorial-card editorial-card--strong">
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'start' }}>
                <h2 style={{ fontSize: '16px', margin: 0 }}>
                  {row.symbol} · {row.name}
                </h2>
                <GradeBadge letter={row.overallLetter} size="lg" label="Overall" />
              </div>
              <p style={{ margin: '10px 0 8px', fontSize: '13px' }}>Sector: {row.product}</p>
              <div className="mini-grades" style={{ marginBottom: '10px' }}>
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
              <HolderBadges labels={row.tokenLabels as HolderEconomicsLabel[]} />
              <p style={{ margin: '10px 0 8px', fontSize: '14px', lineHeight: 1.5 }}>
                {pickCopy(normie, row.plainEnglish, row.plainEnglishPressroom)}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                Latest: {row.latestDate} · {pickCopy(normie, row.latestHeadline, row.latestHeadlinePressroom)}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Shipping:</strong> {pickCopy(normie, row.shipping, row.shippingPressroom)}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Users:</strong> {pickCopy(normie, row.users, row.usersPressroom)}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Token use:</strong> {row.requiredTokenUse}
              </p>
              <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
                <strong>Open question:</strong> {pickCopy(normie, row.unresolvedRisksPlain, row.unresolvedRisks)}
              </p>
              <Link href={`/tokens/${row.slug}`}>Open report</Link>
            </article>
          ))}
        </div>
      )}

      {chosen.length >= 2 && (
        <section className="editorial-card" style={{ marginTop: '20px' }}>
          <h2 className="section-title">What stands out</h2>
          <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6, margin: 0, paddingLeft: '18px' }}>
            <li>
              Overall grades:{' '}
              {chosen.map(row => `${row.symbol} ${row.overallLetter ?? '—'}`).join(' · ')}
            </li>
            <li>
              Token use:{' '}
              {chosen.map(row => `${row.symbol} (${row.tokenLabels.join(', ')})`).join(' · ')}
            </li>
            <li>Holder Economics stays beside the software grade. It is never mixed into Overall.</li>
          </ul>
        </section>
      )}
    </div>
  )
}
