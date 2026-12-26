import Link from 'next/link'
import GradeTiles from '@/components/GradeTiles'
import HolderBadges from '@/components/HolderBadges'
import type { TokenReportModel } from '@/lib/reportData'

export default function TokenReportView({ report }: { report: TokenReportModel }) {
  const latest = report.latest
  const hintFailed = report.hint && report.hint.lookup !== 'ok'

  return (
    <div>
      <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
        <Link href="/tokens">← Token reports</Link>
      </p>
      {report.classification === 'reference_only' && (
        <p
          style={{
            display: 'inline-block',
            margin: '0 0 10px',
            padding: '4px 8px',
            border: '1px dashed var(--border-strong)',
            fontSize: '12px',
            fontWeight: 600,
          }}
        >
          Reference Report
        </p>
      )}
      <h1 style={{ fontSize: '28px', margin: '0 0 8px' }}>
        {report.symbol} · {report.name}
      </h1>
      <p style={{ margin: '0 0 16px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
        <strong>What it is.</strong> {report.whatItIs}
      </p>
      <p style={{ margin: '0 0 20px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
        <strong>Why holders care.</strong> {report.whyHoldersCare}
      </p>

      {hintFailed && (
        <p style={{ margin: '0 0 16px', fontSize: '13px' }}>
          Coverage gap: live GitHub lookup did not fully succeed. Seeded evidence is shown. This is not a quiet project.
        </p>
      )}

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Latest change</h2>
        {latest ? (
          <div style={{ background: 'var(--surface-1)', border: '1px solid var(--border)', borderRadius: 'var(--radius)', padding: '14px' }}>
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
              {latest.dateLabel} · {latest.status}
              {latest.baseline ? ' · Baseline / historical' : ''}
            </p>
            <p style={{ margin: '8px 0' }}>{latest.headline}</p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}><strong>What changed?</strong> {latest.whatChanged}</p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}><strong>What can users do now?</strong> {latest.whatUsersCanDo}</p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}><strong>Why should holders care?</strong> {latest.whyHoldersCare}</p>
            <p style={{ margin: 0, fontSize: '13px' }}>
              <strong>Proof</strong>{' '}
              {latest.proofs.map(proof => (
                <a key={proof.url} href={proof.url} target="_blank" rel="noopener noreferrer" style={{ marginRight: '8px' }}>
                  {proof.label}
                </a>
              ))}
            </p>
          </div>
        ) : (
          <p>No seeded change is on file.</p>
        )}
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>User benefit</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          {latest?.whatUsersCanDo ?? 'Unknown. Missing user-benefit evidence is not treated as a failed product.'}
        </p>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Token economics</h2>
        <HolderBadges labels={report.economics.labels} />
        <p style={{ margin: '10px 0 0', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{report.economics.summary}</p>
        <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{report.economics.caveat}</p>
        {report.economics.source && (
          <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
            <a href={report.economics.source} target="_blank" rel="noopener noreferrer">
              Token-role source
            </a>
          </p>
        )}
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Named developers</h2>
        <p style={{ margin: 0, lineHeight: 1.55 }}>
          {report.developerName}
          {report.developerLogin ? ` (${report.developerLogin})` : ''}
          {report.developerCredit ? ` · ${report.developerCredit}` : ''}
        </p>
        {report.developerIdentitySource && (
          <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
            <a href={report.developerIdentitySource} target="_blank" rel="noopener noreferrer">
              Identity source
            </a>
          </p>
        )}
        <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>{report.identityCaveat}</p>
      </section>

      {report.scorecard && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Software grades</h2>
          <p style={{ margin: '0 0 12px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            Short verdict: grades withheld until every required check is known. Holder Economics stays separate.
          </p>
          <GradeTiles
            cards={[
              report.scorecard.builderActivity,
              report.scorecard.productUtility,
              report.scorecard.builderStandards,
            ]}
          />
        </section>
      )}

      {report.classification === 'reference_only' && (
        <section style={{ marginBottom: '24px' }}>
          <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Software grades</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
            Unranked reference. No letter grade is shown, and this report is excluded from core averages.
          </p>
        </section>
      )}

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Repo cards</h2>
        <div style={{ display: 'grid', gap: '10px' }}>
          {report.repos.map(repo => {
            const live = report.hint?.repos.find(r => r.fullName === repo.full_name)
            return (
              <article
                key={repo.github_id}
                style={{
                  background: 'var(--surface-1)',
                  border: '2px solid var(--border-strong)',
                  borderRadius: 'var(--radius)',
                  padding: '12px 14px',
                }}
              >
                <strong>{repo.full_name}</strong>
                <p style={{ margin: '6px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                  Role: {repo.role} · default branch {repo.default_branch} · GitHub id {repo.github_id}
                </p>
                {live?.lookup === 'ok' && live.lastCommitAt && (
                  <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                    Latest observed commit: {live.lastCommitAt.slice(0, 10)}
                    {live.lastCommitMessage ? ` · ${live.lastCommitMessage}` : ''}
                  </p>
                )}
                {live && live.lookup !== 'ok' && (
                  <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                    Live lookup {live.lookup}. Seeded repo card still shown.
                  </p>
                )}
                <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
                  <a href={repo.url} target="_blank" rel="noopener noreferrer">
                    GitHub
                  </a>
                  {' · '}
                  <a href={repo.source} target="_blank" rel="noopener noreferrer">
                    Roster source
                  </a>
                  {live?.lastCommitUrl && live.lookup === 'ok' ? (
                    <>
                      {' · '}
                      <a href={live.lastCommitUrl} target="_blank" rel="noopener noreferrer">
                        Latest commit
                      </a>
                    </>
                  ) : null}
                </p>
              </article>
            )
          })}
        </div>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Evidence timeline</h2>
        <ol style={{ margin: 0, paddingLeft: '18px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          {report.stories.map(story => (
            <li key={story.id} style={{ marginBottom: '8px' }}>
              {story.dateLabel} · {story.status} · {story.headline}
              {story.baseline ? ' · Baseline / historical' : ''}
              {' · '}
              <a href={story.proofs[0]?.url} target="_blank" rel="noopener noreferrer">
                Proof
              </a>
            </li>
          ))}
        </ol>
      </section>

      <section style={{ marginBottom: '24px' }}>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>Score history</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)' }}>
          No dated letter-grade history yet. Current grades are withheld, so there is no score movement to chart.
        </p>
      </section>

      <section>
        <h2 style={{ fontSize: '16px', margin: '0 0 8px' }}>What would change our view?</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>{report.question}</p>
        {report.referenceReason && (
          <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)', lineHeight: 1.55 }}>{report.referenceReason}</p>
        )}
        {report.nativeReport && (
          <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
            <a href={report.nativeReport} target="_blank" rel="noopener noreferrer">
              Native reference report
            </a>
          </p>
        )}
      </section>
    </div>
  )
}
