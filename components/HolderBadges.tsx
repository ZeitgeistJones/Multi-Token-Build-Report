import type { HolderEconomicsLabel } from '@/lib/roster'

export default function HolderBadges({ labels }: { labels: HolderEconomicsLabel[] }) {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
      {labels.map(label => (
        <span key={label} className="holder-pill">
          {label}
        </span>
      ))}
    </div>
  )
}
