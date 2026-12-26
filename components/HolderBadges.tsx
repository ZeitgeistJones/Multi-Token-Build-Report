import type { HolderEconomicsLabel } from '@/lib/roster'

export default function HolderBadges({ labels }: { labels: HolderEconomicsLabel[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {labels.map(label => (
        <span
          key={label}
          style={{
            fontSize: '12px',
            fontWeight: 600,
            padding: '3px 8px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--accent-border)',
            background: 'var(--accent-dim)',
            color: 'var(--text-primary)',
          }}
        >
          {label}
        </span>
      ))}
    </div>
  )
}
