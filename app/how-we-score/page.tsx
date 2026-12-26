import Link from 'next/link'
import { LETTER_THRESHOLDS, RUBRIC_VERSION } from '@/lib/scoringV1'
import { CORE_PROJECTS, IDENTITY_CAVEAT, REFERENCE_REPORTS, ROSTER_AS_OF } from '@/lib/roster'

export const metadata = {
  title: 'How we score — The Build Report · Multi-token',
  description: 'Rubric, letter thresholds, source coverage, known gaps, exclusions, and correction log.',
}

export default function HowWeScorePage() {
  return (
    <div>
      <p style={{ margin: '0 0 8px', fontSize: '13px' }}>
        <Link href="/">← What’s New</Link>
      </p>
      <h1 style={{ fontSize: '26px', margin: '0 0 16px' }}>How we score</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: '68ch' }}>
        Rubric {RUBRIC_VERSION}. Same rules for every core project. No points for commit counts, stars, repo count, famous names, or market cap.
        Holder Economics is a separate badge and is never mixed into software grades.
      </p>

      <h2 id="rubric" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Rubric</h2>
      <h3 style={{ fontSize: '15px' }}>Builder Activity</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Four complete trailing seven-day blocks ending at the same UTC cutoff. Per block: 25 for a material product release or verified deployment,
        12.5 for substantive merged product work without a release, or 0 for verified inactivity. Count the strongest qualifying stage once per block
        across eligible repos. Repeated copies earn nothing.
      </p>
      <h3 style={{ fontSize: '15px' }}>Product Utility</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Four equal checks: user can access it; core task can be completed; observed external use; repeat use or paid demand.
        Each check is 25 for direct corroborated evidence, 12.5 for partial evidence, and 0 for demonstrated failure.
      </p>
      <h3 style={{ fontSize: '15px' }}>Builder Standards</h3>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        Four equal checks: effective automated tests; visible review and change history; reproducible releases with upgrade instructions;
        documented handling of operational or safety failures.
      </p>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        If any required check or activity block is unknown, the grade is withheld and coverage is shown. A partial score never substitutes for complete coverage.
        Unknown is not scored as zero.
      </p>

      <h2 id="letters" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Letter thresholds</h2>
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

      <h2 id="coverage" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Source coverage</h2>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        v1 starts from the {ROSTER_AS_OF} roster snapshot: GitHub and documentation only. Live GitHub enrichment is optional.
        Pages render from seed data when Redis or GITHUB_TOKEN is missing. A failed lookup is a coverage gap, never a quiet project.
        Current software grades for all six core projects are withheld because required checks are incomplete.
      </p>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        {CORE_PROJECTS.map(project => (
          <li key={project.key}>
            {project.symbol}: {project.repos.map(r => r.full_name).join(', ')}
          </li>
        ))}
      </ul>

      <h2 id="gaps" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Known gaps</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>Roster grades are null. This site does not invent letter grades from thin evidence.</li>
        <li>chain_bindings are empty. Market data is never joined by ticker.</li>
        <li>A dated commit is evidence of code only. It does not prove a release, deployment, or token demand.</li>
        <li>{IDENTITY_CAVEAT}</li>
        <li>NYM subscription-funded purchases are described, not treated as a proven buyback without dated order evidence.</li>
        <li>OLAS protocol fees are noted separately. Burns are not claimed without evidence.</li>
      </ul>

      <h2 id="exclusions" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Exclusions</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>Reference reports ({REFERENCE_REPORTS.map(r => r.symbol).join(', ')}) are excluded from core averages, core What’s New counts, and core compare rankings.</li>
        <li>Aleph buyflow dashboard is evidence only, not a product-activity repo.</li>
        <li>Livepeer’s old go-livepeer repo is excluded; the roster tracks livepeer/node.</li>
        <li>Generated ledger refreshes, dependency-only bumps, and bot version bumps earn no activity credit.</li>
        <li>No wallet, paid rescore, or burn flow on the public site.</li>
      </ul>

      <h2 id="corrections" style={{ fontSize: '18px', margin: '28px 0 10px' }}>Correction log</h2>
      <ul style={{ color: 'var(--text-secondary)', lineHeight: 1.6 }}>
        <li>
          {ROSTER_AS_OF}: Multi-token v1 baseline imported. Historical December examples are labeled baseline and do not fire live alerts or score movements.
        </li>
        <li>No later grade revisions. There are no current letter grades to correct.</li>
      </ul>
    </div>
  )
}
