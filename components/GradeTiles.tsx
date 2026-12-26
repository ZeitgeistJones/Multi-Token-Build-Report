import { gradeColor } from '@/lib/gradeLetters'
import type { GradeCard } from '@/lib/scoringV1'
import { coverageSummary } from '@/lib/scoringV1'

export default function GradeTiles({ cards }: { cards: GradeCard[] }) {
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
        gap: '12px',
      }}
    >
      {cards.map(card => {
        const letter = card.letter
        const color = letter ? gradeColor(letter) : 'var(--text-muted)'
        return (
          <div
            key={card.id}
            style={{
              background: 'var(--surface-1)',
              border: `2px solid ${letter ? color : 'var(--border-strong)'}`,
              borderRadius: 'var(--radius-lg)',
              padding: '16px',
              minHeight: '148px',
            }}
          >
            <div
              style={{
                fontSize: '11px',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
                marginBottom: '8px',
              }}
            >
              {card.label}
            </div>
            <div
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: '42px',
                lineHeight: 1,
                color,
                fontWeight: 700,
              }}
            >
              {letter ?? '—'}
            </div>
            <p style={{ margin: '10px 0 0', fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.45 }}>
              {card.withheld ? 'Grade withheld' : card.verdict}
            </p>
            <p style={{ margin: '6px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
              {coverageSummary(card)}
            </p>
          </div>
        )
      })}
    </div>
  )
}
