'use client'

// Admin → Holder Benefits. Loads curated highlights + the daily two-repo GitHub scan,
// with a manual "Rescan GitHub" for when a new repo ships.
import { useCallback, useEffect, useState } from 'react'
import HolderBenefitsTimeline from './HolderBenefitsTimeline'
import type { HolderBenefit } from '@/lib/holderBenefits'

interface HolderBenefitsResponse {
  ok: boolean
  error?: string
  benefits?: HolderBenefit[]
  updatedAt?: string | null
  scannedCount?: number
  scan?: { listed: number; readmesFetched: number; matched: number; complete: boolean } | null
}

export default function AdminHolderBenefits({ password }: { password: string }) {
  const [benefits, setBenefits] = useState<HolderBenefit[]>([])
  const [updatedAt, setUpdatedAt] = useState<string | null>(null)
  const [scannedCount, setScannedCount] = useState(0)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState<string | null>(null)

  const load = useCallback(
    async (rescan: boolean) => {
      setLoading(true)
      setStatus(rescan ? 'Scanning the two tracked repos…' : null)
      try {
        const res = await fetch('/api/admin', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ action: rescan ? 'holderBenefitsRescan' : 'holderBenefits', password }),
        })
        const data = (await res.json()) as HolderBenefitsResponse
        if (!data.ok) {
          setStatus(data.error ?? `Failed (${res.status})`)
          return
        }
        setBenefits(Array.isArray(data.benefits) ? data.benefits : [])
        setUpdatedAt(data.updatedAt ?? null)
        setScannedCount(data.scannedCount ?? 0)
        if (data.scan) {
          setStatus(
            `Scanned ${data.scan.listed} repos, re-read ${data.scan.readmesFetched} READMEs, ${data.scan.matched} with a holder feature.` +
              (data.scan.complete ? '' : ' Ran out of time — press Rescan again to finish.'),
          )
        }
      } catch (err) {
        console.error('[admin] holder benefits load failed', err)
        setStatus('Request failed — check the network tab.')
      } finally {
        setLoading(false)
      }
    },
    [password],
  )

  useEffect(() => {
    void load(false)
  }, [load])

  return (
    <div>
      <div style={{ marginBottom: '16px', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '16px', flexWrap: 'wrap' }}>
        <div>
          <h2 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '6px' }}>Holder Benefits</h2>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)', maxWidth: '560px', lineHeight: 1.5 }}>
            Holder staking, voting, and research questions from the community site, plus a daily scan of the two
            tracked repos. This Build Report does not score burns or staking yield. A repo existing doesn&apos;t
            prove a feature is live or used.
          </p>
          <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '6px' }}>
            {scannedCount > 0 ? `${scannedCount} repos scanned` : 'Not scanned yet'}
            {updatedAt ? ` · last scan ${new Date(updatedAt).toLocaleString()}` : ''}
          </p>
        </div>
        <button
          type="button"
          onClick={() => void load(true)}
          disabled={loading}
          style={{
            fontSize: '12px',
            padding: '8px 16px',
            borderRadius: 'var(--radius)',
            background: 'var(--surface-3)',
            color: 'var(--text-primary)',
            border: '1px solid var(--border-strong)',
            flexShrink: 0,
          }}
        >
          {loading ? 'Working…' : 'Rescan GitHub'}
        </button>
      </div>
      {status && <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: '0 0 12px' }}>{status}</p>}
      {benefits.length > 0 && <HolderBenefitsTimeline benefits={benefits} />}
    </div>
  )
}
