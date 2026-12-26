import Link from 'next/link'
import GradeBadge from '@/components/GradeBadge'
import { allBaselineGrades } from '@/lib/baselineGrades'
import { LETTER_THRESHOLDS, RUBRIC_VERSION } from '@/lib/scoringV1'
import { CORE_PROJECTS, IDENTITY_CAVEAT, REFERENCE_REPORTS, ROSTER_AS_OF } from '@/lib/roster'

export const metadata = {
  title: 'How we score — The Build Report · Multi-token',
  description: 'Rubric, letter thresholds, initial baseline grades, source coverage, and exclusions.',
}

export default function HowWeScorePage() {
  const grades = allBaselineGrades()

  return (
    <div>
      <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
        <Link href="/">← What’s New</Link>
      </p>
      <p className="page-kicker">How we score</p>
      <h1 className="page-title">Three software grades, plus a separate holder badge</h1>
      <p className="page-deck">
        Rubric {RUBRIC_VERSION}. Same rules for every core project. No points for commit counts, stars, repo count, famous names, or market cap.
        Holder Economics is a separate badge and is never mixed into software grades.
      </p>

      <section className="editorial-card" style={{ marginBottom: '24px' }}>
        <h2 className="section-title">Initial baseline grades</h2>
        <p style={{ margin: '0 0 12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          Every core token now shows an initial letter grade. These starting grades are grounded in the verified roster repos,
          December releases and commits, named public developers, and documented product use. They update on rescore.
        </p>
        <div className="grade-strip">
          {grades.map(grade => (
            <div key={grade.projectKey} className="grade-strip__item">
              <div className="grade-strip__top">
                <span className="grade-strip__symbol">{grade.symbol}</span>
                <GradeBadge letter={grade.overallLetter} size="md" />
              </div>
              <p className="grade-strip__status">
                {grade.builderActivity.letter} · {grade.productUtility.letter} · {grade.builderStandards.letter}
              </p>
            </div>
          ))}
        </div>
        <p style={{ margin: '12px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
          Pillar order: Builder Activity · Product Utility · Builder Standards. Initial grade · updates on rescore.
        </p>
      </section>

      <h2 id="rubric" className="section-title">Rubric</h2>
      <h3 style={{ fontSize: '15px' }}>Builder Activity</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Looks at whether the team is actually shipping. A named product release counts more than a quiet commit.
        Repeated copies of the same change earn nothing.
      </p>
      <h3 style={{ fontSize: '15px' }}>Product Utility</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Asks whether a person can reach the product, finish the core task, and see real outside use.
        Token-price moves are not utility evidence.
      </p>
      <h3 style={{ fontSize: '15px' }}>Builder Standards</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Looks at public repos, reviewable history, named releases, and whether failure handling is documented.
      </p>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Overall is the rounded average of those three software pillars. It is not a token-price score.
      </p>

      <h2 id="letters" className="section-title" style={{ marginTop: '28px' }}>Letter thresholds</h2>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Scores are calculated unrounded, rounded once, then mapped with the existing letter scale.
      </p>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {LETTER_THRESHOLDS.map(row => (
          <li key={row.letter}>
            {row.letter}: {row.min}+
          </li>
        ))}
      </ul>

      <h2 id="coverage" className="section-title" style={{ marginTop: '28px' }}>Source coverage</h2>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        v1 starts from the {ROSTER_AS_OF} roster snapshot: GitHub and documentation only. Live GitHub enrichment is optional.
        Pages render from seed data when Redis or GITHUB_TOKEN is missing. A failed lookup is a coverage gap, never a quiet project.
      </p>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {CORE_PROJECTS.map(project => (
          <li key={project.key}>
            {project.symbol}: {project.repos.map(r => r.full_name).join(', ')}
          </li>
        ))}
      </ul>

      <h2 id="gaps" className="section-title" style={{ marginTop: '28px' }}>Known gaps</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>The roster does not record a chain for these tokens. Market data is never joined by ticker.</li>
        <li>A dated commit proves code changed. It does not by itself prove a release, a deployment, or token demand.</li>
        <li>{IDENTITY_CAVEAT}</li>
        <li>NYM subscription-funded purchases are described, not treated as a proven buyback without dated order evidence.</li>
        <li>OLAS protocol fees are noted separately. Burns are not claimed without evidence.</li>
        <li>A direct ALEPH payment is not proof of a market purchase.</li>
      </ul>

      <h2 id="exclusions" className="section-title" style={{ marginTop: '28px' }}>Exclusions</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>Reference reports ({REFERENCE_REPORTS.map(r => r.symbol).join(', ')}) are excluded from core averages, core What’s New counts, and core compare rankings.</li>
        <li>Aleph buyflow dashboard is evidence only, not a product-activity repo.</li>
        <li>Livepeer’s old go-livepeer repo is excluded; the roster tracks livepeer/node.</li>
        <li>Generated ledger refreshes, dependency-only bumps, and bot version bumps earn no activity credit.</li>
        <li>No wallet, paid rescore, or burn flow on the public site.</li>
      </ul>

      <h2 id="corrections" className="section-title" style={{ marginTop: '28px' }}>Correction log</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>
          {ROSTER_AS_OF}: Multi-token v1 imported from the seeded roster.
        </li>
        <li>
          {ROSTER_AS_OF}: Initial baseline letter grades published for BZZ, NYM, OLAS, ALEPH, HNT, and LPT. They update on rescore.
        </li>
      </ul>
    </div>
  )
}
