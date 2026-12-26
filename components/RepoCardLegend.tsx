'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'

const STORAGE_KEY = 'matrioshka-build-report-card-legend-open'

const LEGEND_ITEMS = [
  {
    label: 'Tag',
    text: 'Repo type — brain gets Brain quality; product gets Public leverage.',
  },
  {
    label: 'Brain quality',
    text: 'Repo Grade for the two-speed brain: architecture, evidence, and paper-first safety. Rolls up into the Brain quality Ecosystem Grade at the top.',
  },
  {
    label: 'Public leverage',
    text: 'Repo Grade for a product built on the brain read API. Rolls up into the Public leverage Ecosystem Grade at the top.',
  },
  {
    label: 'Evidence standards',
    text: 'Honesty of claims, safety, transparency, architecture alignment, and tests — scored on every repo.',
  },
  {
    label: 'Shipping / Stable / Done',
    text: 'Activity context for this time window — not a letter grade.',
  },
  {
    label: 'Letter grades',
    text: 'Each card shows Evidence standards plus either Brain quality or Public leverage (by tag). Builder activity is Ecosystem-only at the top.',
  },
] as const

export default function RepoCardLegend() {
  const [open, setOpen] = useState(true)

  useEffect(() => {
    try {
      if (localStorage.getItem(STORAGE_KEY) === '0') setOpen(false)
    } catch {
      /* ignore */
    }
  }, [])

  function toggle() {
    setOpen(prev => {
      const next = !prev
      try {
        localStorage.setItem(STORAGE_KEY, next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
  }

  return (
    <div
      style={{
        marginBottom: '10px',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        background: 'var(--surface-2)',
        overflow: 'hidden',
      }}
    >
      <button
        type="button"
        onClick={toggle}
        aria-expanded={open}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 12px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-secondary)',
          fontSize: '12px',
        }}
      >
        <span>How to read a repo card</span>
        <span>{open ? 'Hide' : 'Show'}</span>
      </button>
      {open && (
        <div style={{ padding: '0 12px 12px', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          <ul style={{ margin: 0, paddingLeft: '18px' }}>
            {LEGEND_ITEMS.map(item => (
              <li key={item.label} style={{ marginBottom: '6px' }}>
                <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>{item.label}</strong>
                {' — '}
                {item.text}
              </li>
            ))}
          </ul>
          <p style={{ margin: '8px 0 0' }}>
            Full methodology:{' '}
            <Link href="/how-we-score" style={{ color: 'var(--accent)' }}>
              How we score
            </Link>
          </p>
        </div>
      )}
    </div>
  )
}
