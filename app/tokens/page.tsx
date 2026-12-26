import Link from 'next/link'
import { CORE_PROJECTS, REFERENCE_REPORTS, tokenSlugForKey } from '@/lib/roster'
import { latestCoreStory } from '@/lib/seedStories'

export const metadata = {
  title: 'Token Reports — The Build Report · Multi-token',
  description: 'Open a core token report or a labeled reference report.',
}

export default function TokensIndexPage() {
  return (
    <div>
      <h1 style={{ fontSize: '26px', margin: '0 0 8px' }}>Token reports</h1>
      <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', maxWidth: '64ch', lineHeight: 1.55 }}>
        Six core projects. Grades stay withheld until coverage is complete. Reference reports are listed separately.
      </p>
      <div style={{ display: 'grid', gap: '10px' }}>
        {CORE_PROJECTS.map(project => {
          const latest = latestCoreStory(project.key)
          return (
            <Link
              key={project.key}
              href={`/tokens/${tokenSlugForKey(project.key)}`}
              style={{
                display: 'block',
                background: 'var(--surface-1)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                padding: '14px 16px',
                color: 'inherit',
                textDecoration: 'none',
              }}
            >
              <strong>
                {project.symbol} · {project.project}
              </strong>
              <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                {latest ? `${latest.dateLabel} · ${latest.headline}` : 'No seeded story'}
              </p>
            </Link>
          )
        })}
      </div>

      <h2 style={{ fontSize: '18px', margin: '28px 0 10px' }}>Reference reports</h2>
      <div style={{ display: 'grid', gap: '10px' }}>
        {REFERENCE_REPORTS.map(report => (
          <Link
            key={report.key}
            href={`/tokens/${tokenSlugForKey(report.key)}`}
            style={{
              display: 'block',
              background: 'var(--surface-2)',
              border: '1px dashed var(--border-strong)',
              borderRadius: 'var(--radius)',
              padding: '14px 16px',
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
