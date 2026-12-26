'use client'

import { gradeColor } from '@/lib/gradeLetters'
import { pickCopy } from '@/lib/plainCopy'
import type { GradeCard } from '@/lib/scoringV1'
import { useNormieMode } from '@/components/NormieModeProvider'

export default function GradeTiles({ cards }: { cards: GradeCard[] }) {
  const { normie } = useNormieMode()

  return (
    <div className="grade-pillar-grid">
      {cards.map(card => {
        const letter = card.letter
        const color = letter ? gradeColor(letter) : 'var(--text-muted)'
        return (
          <article
            key={card.id}
            className="grade-pillar-card"
            style={{ borderColor: letter ? color : 'var(--border-strong)' }}
          >
            <div className="grade-pillar-card__kicker">{card.label}</div>
            <div className="grade-pillar-card__letter" style={{ color }}>
              {letter ?? '—'}
              {card.pct != null ? <span className="grade-pillar-card__pct">{card.pct}%</span> : null}
            </div>
            <p className="grade-pillar-card__copy">
              {pickCopy(normie, card.verdict, card.verdictPressroom)}
            </p>
            {card.working ? (
              <p className="grade-pillar-card__copy">
                <strong>What’s working.</strong> {pickCopy(normie, card.working, card.workingPressroom)}
              </p>
            ) : null}
            {card.holdingBack ? (
              <p className="grade-pillar-card__copy">
                <strong>What’s holding it back.</strong>{' '}
                {pickCopy(normie, card.holdingBack, card.holdingBackPressroom)}
              </p>
            ) : null}
            {card.proofs.length > 0 ? (
              <p className="grade-pillar-card__proofs">
                {card.proofs.map((proof, i) => (
                  <span key={proof.url}>
                    {i > 0 ? ' · ' : ''}
                    <a href={proof.url} target="_blank" rel="noopener noreferrer">
                      {proof.label}
                    </a>
                  </span>
                ))}
              </p>
            ) : null}
          </article>
        )
      })}
    </div>
  )
}
