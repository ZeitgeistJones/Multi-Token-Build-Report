'use client'

import { useIsMobile } from '@/hooks/useIsMobile'

interface Props {
  rescoreBurns?: {
    count: number
    ethPendingInReceiver: number
    clawdBurnedOnChain: number
    lastBurnAt: string | null
  } | null
  latestCommitLabel?: string | null
  dataAsOfLabel?: string | null
  dataStale?: boolean
}

export default function HomeHeader({ latestCommitLabel, dataAsOfLabel, dataStale }: Props) {
  const isMobile = useIsMobile()

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        justifyContent: 'space-between',
        alignItems: isMobile ? 'stretch' : 'flex-start',
        gap: isMobile ? '12px' : '24px',
        marginBottom: '8px',
      }}
    >
      <div style={{ flex: 1, minWidth: 0 }}>
        <p
          className="site-tagline"
          style={{
            fontSize: isMobile ? '15px' : '16px',
            color: 'var(--text-secondary)',
            lineHeight: 1.55,
            margin: 0,
            maxWidth: '56ch',
          }}
        >
          A plain English look at Matrioshka Brain and Murmuration, scored and sourced. Rescored overnight when repos ship.
        </p>
        <p className="site-deck" style={{ marginTop: '8px', lineHeight: 1.5 }}>
          Independent community project · Interpretive scores · No wallet required ·{' '}
          <a href="/about">Disclaimer</a>
          {latestCommitLabel && (
            <>
              {' '}
              · {latestCommitLabel}
            </>
          )}
          {dataAsOfLabel && (
            <>
              {' '}
              · Updated {dataAsOfLabel}
              {dataStale && (
                <span style={{ color: 'var(--text-muted)' }}> (refresh delayed)</span>
              )}
            </>
          )}
        </p>
      </div>
    </div>
  )
}
