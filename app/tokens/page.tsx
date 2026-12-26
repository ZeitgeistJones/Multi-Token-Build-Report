import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import HolderBadges from '@/components/HolderBadges'
import { baselineGradeFor } from '@/lib/baselineGrades'
import { CORE_PROJECTS, REFERENCE_REPORTS, holderEconomicsFor, tokenSlugForKey } from '@/lib/roster'
import { latestCoreStory } from '@/lib/seedStories'

export const metadata = {
  title: 'Token Reports — The Build Report · Multi-token',
  description: 'Open a core token report or a labeled reference report.',
}

export default function TokensIndexPage() {
  return (
    <div>
      <p className="page-kicker">Token reports</p>
      <h1 className="page-title">Six core Build Reports</h1>
      <p className="page-deck">
        Each core token has an initial overall grade, three software pillars, and a full report. Reference reports stay labeled and separate.
      </p>
      <div style={{ display: 'grid', gap: '12px' }}>
        {CORE_PROJECTS.map(project => {
          const latest = latestCoreStory(project.key)
          const grade = baselineGradeFor(project.key)
          const econ = holderEconomicsFor(project.key)
          return (
            <Link
              key={project.key}
              href={`/tokens/${tokenSlugForKey(project.key)}`}
              className="editorial-card editorial-card--strong"
              style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', alignItems: 'center' }}>
                <div>
                  <strong>
                    {project.symbol} · {project.project}
                  </strong>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                    {project.product}
                    {latest ? ` · ${latest.dateLabel} · ${latest.headline}` : ''}
                  </p>
                </div>
                <GradeBadge letter={grade?.overallLetter ?? null} size="lg" />
              </div>
              <div style={{ marginTop: '10px' }}>
                <HolderBadges labels={econ.labels} />
              </div>
            </Link>
          )
        })}
      </div>

      <h2 className="section-title" style={{ marginTop: '28px' }}>Reference reports</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {REFERENCE_REPORTS.map(report => (
          <Link
            key={report.key}
            href={`/tokens/${tokenSlugForKey(report.key)}`}
            className="editorial-card"
            style={{
              display: 'block',
              background: 'var(--surface-2)',
              borderStyle: 'dashed',
              color: 'inherit',
              textDecoration: 'none',
            }}
          >
            <strong>{report.symbol}</strong> · Reference Report
            <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>{report.reason}</p>
          </Link>
        ))}
      </div>
    </div>
  )
}
