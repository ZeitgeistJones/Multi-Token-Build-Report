'use client'

import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import GradeTiles from '@/components/GradeTiles'
import HolderBadges from '@/components/HolderBadges'
import { useNormieMode } from '@/components/NormieModeProvider'
import { pickCopy } from '@/lib/plainCopy'
import type { TokenReportModel } from '@/lib/reportData'

export default function TokenReportView({ report }: { report: TokenReportModel }) {
  const { normie } = useNormieMode()
  const latest = report.latest
  const hintFailed = report.hint && report.hint.lookup !== 'ok'
  const scorecard = report.scorecard

  return (
    <div>
      <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
        <Link href="/tokens">← Token reports</Link>
      </p>
      {report.classification === 'reference_only' && (
        <p className="holder-pill" style={{ marginBottom: '12px' }}>
          Reference Report
        </p>
      )}

      <section className="token-hero">
        <div>
          <p className="page-kicker">
            {report.classification === 'reference_only' ? 'Reference report' : 'Token report'}
          </p>
          <h1 className="page-title" style={{ marginBottom: '8px' }}>
            {report.name} · {report.symbol}
          </h1>
          <p className="token-hero__meta">
            <span>{report.product}</span>
            {report.chainLabel ? <span>· {report.chainLabel}</span> : null}
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '12px' }}>
            <HolderBadges labels={report.economics.labels} />
          </div>
          <p className="page-deck" style={{ marginBottom: 0 }}>
            {pickCopy(normie, report.verdict, report.verdictPressroom)}
          </p>
          {scorecard?.overallLetter ? (
            <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
              Initial grade · updates on rescore. Holder Economics is separate.
            </p>
          ) : (
            <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
              Unranked reference. Excluded from core averages.
            </p>
          )}
        </div>
        {scorecard?.overallLetter ? (
          <GradeBadge letter={scorecard.overallLetter} size="hero" label="Overall" />
        ) : (
          <GradeBadge letter={null} size="hero" label="Unranked" />
        )}
      </section>

      {hintFailed && (
        <p style={{ margin: '0 0 16px', fontSize: '13px', color: 'var(--text-muted)' }}>
          Live GitHub did not finish in time. Seeded repo cards are shown below.
        </p>
      )}

      {scorecard && (
        <section style={{ marginBottom: '28px' }}>
          <h2 className="section-title">Software grades</h2>
          <p style={{ margin: '0 0 12px', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {pickCopy(normie, scorecard.overallRationale, scorecard.overallRationalePressroom)}
          </p>
          <GradeTiles
            cards={[scorecard.builderActivity, scorecard.productUtility, scorecard.builderStandards]}
          />
        </section>
      )}

      {report.classification === 'reference_only' && (
        <section className="editorial-card" style={{ marginBottom: '28px' }}>
          <h2 className="section-title">Software grades</h2>
          <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            This is a labeled reference report. It does not receive a core letter grade and stays out of averages.
          </p>
        </section>
      )}

      <section style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Latest change</h2>
        {latest ? (
          <div className="editorial-card">
            <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
              {latest.dateLabel} · {latest.status}
            </p>
            <p style={{ margin: '8px 0', fontFamily: 'var(--font-display)', fontSize: '18px' }}>
              {pickCopy(normie, latest.headline, latest.headlinePressroom)}
            </p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
              <strong>What changed?</strong> {pickCopy(normie, latest.whatChanged, latest.whatChangedPressroom)}
            </p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
              <strong>What can users do now?</strong>{' '}
              {pickCopy(normie, latest.whatUsersCanDo, latest.whatUsersCanDoPressroom)}
            </p>
            <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
              <strong>Why should holders care?</strong>{' '}
              {pickCopy(normie, latest.whyHoldersCare, latest.whyHoldersCarePressroom)}
            </p>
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

      <section style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Named builders</h2>
        <div className="editorial-card">
          <p style={{ margin: 0, lineHeight: 1.55 }}>
            <strong>{report.developerName}</strong>
            {report.developerLogin ? ` (${report.developerLogin})` : ''}
            {report.developerRole ? ` · ${report.developerRole}` : ''}
          </p>
          {report.developerIdentitySource && (
            <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
              <a href={report.developerIdentitySource} target="_blank" rel="noopener noreferrer">
                Public credit
              </a>
            </p>
          )}
          <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-muted)' }}>{report.identityCaveat}</p>
        </div>
      </section>

      <section style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Tracked repositories</h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {report.repos.map(repo => (
            <article key={repo.github_id} className="editorial-card editorial-card--strong">
              <strong>{repo.full_name}</strong>
              <p style={{ margin: '8px 0 0', fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                {pickCopy(normie, repo.description, repo.descriptionPressroom)}
              </p>
              <p style={{ margin: '8px 0 0', fontSize: '13px', color: 'var(--text-secondary)' }}>
                Role: {repo.role}
                {repo.language ? ` · ${repo.language}` : ''}
                {repo.stars != null ? ` · ${repo.stars} stars` : ''}
                {` · default branch ${repo.default_branch}`}
              </p>
              {repo.lastCommitAt && (
                <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                  Latest observed commit: {repo.lastCommitAt.slice(0, 10)}
                  {repo.lastCommitMessage ? ` · ${repo.lastCommitMessage}` : ''}
                </p>
              )}
              <p style={{ margin: '6px 0 0', fontSize: '13px' }}>
                Notable: {repo.notableDate ? `${repo.notableDate} · ` : ''}
                <a href={repo.notableUrl} target="_blank" rel="noopener noreferrer">
                  {repo.notableLabel}
                </a>
              </p>
              <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
                <a href={repo.url} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                {' · '}
                <a href={repo.source} target="_blank" rel="noopener noreferrer">
                  Roster source
                </a>
                {repo.lastCommitUrl && repo.lookup === 'ok' ? (
                  <>
                    {' · '}
                    <a href={repo.lastCommitUrl} target="_blank" rel="noopener noreferrer">
                      Latest commit
                    </a>
                  </>
                ) : null}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Token utility and holder economics</h2>
        <div className="editorial-card">
          <HolderBadges labels={report.economics.labels} />
          <p style={{ margin: '10px 0 0', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {report.economics.summary}
          </p>
          <p style={{ margin: '8px 0 0', color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            {report.economics.caveat}
          </p>
          {report.economics.source && (
            <p style={{ margin: '8px 0 0', fontSize: '13px' }}>
              <a href={report.economics.source} target="_blank" rel="noopener noreferrer">
                Token-role source
              </a>
            </p>
          )}
        </div>
      </section>

      <section style={{ marginBottom: '28px' }}>
        <h2 className="section-title">Evidence timeline</h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {report.stories.map(story => (
            <article key={story.id} className="editorial-card">
              <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-muted)' }}>
                {story.dateLabel} · {story.status}
              </p>
              <p style={{ margin: '8px 0', fontFamily: 'var(--font-display)', fontSize: '17px' }}>
                {pickCopy(normie, story.headline, story.headlinePressroom)}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
                <strong>What changed?</strong> {pickCopy(normie, story.whatChanged, story.whatChangedPressroom)}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
                <strong>What can users do now?</strong>{' '}
                {pickCopy(normie, story.whatUsersCanDo, story.whatUsersCanDoPressroom)}
              </p>
              <p style={{ margin: '0 0 6px', fontSize: '13px' }}>
                <strong>Why should holders care?</strong>{' '}
                {pickCopy(normie, story.whyHoldersCare, story.whyHoldersCarePressroom)}
              </p>
              <p style={{ margin: 0, fontSize: '13px' }}>
                <strong>Proof</strong>{' '}
                {story.proofs.map(proof => (
                  <a key={proof.url} href={proof.url} target="_blank" rel="noopener noreferrer" style={{ marginRight: '8px' }}>
                    {proof.label}
                  </a>
                ))}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="editorial-card">
        <h2 className="section-title">What would change our view?</h2>
        <p style={{ margin: 0, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
          {pickCopy(normie, report.questionPlain, report.question)}
        </p>
        {report.referenceReason && report.referenceReason !== report.question && (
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
