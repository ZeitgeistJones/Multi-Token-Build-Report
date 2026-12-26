import Link from 'next/link'
import { CHANGELOG } from '@/lib/scores'
import { TAG_TOOLTIPS, LIFECYCLE_TOOLTIPS } from '@/lib/badgeTooltips'
import { neutralBadgeStyle, TAG_LABELS } from '@/lib/repoVisualStyles'
import type { Tag } from '@/lib/scores'
import type { ChronicleBannerData } from '@/lib/chronicle'
import CollapsibleSection from '@/components/CollapsibleSection'
import HowWeScoreRubrics from '@/components/HowWeScoreRubrics'
import ChronicleSection from '@/components/ChronicleSection'
import ScoringContextSection from '@/components/ScoringContextSection'

const CARD_STYLE = {
  background: 'var(--surface-1)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius)',
  padding: '14px 16px',
} as const

const H2_STYLE = {
  fontSize: '15px',
  fontWeight: 600,
  color: 'var(--text-primary)',
  margin: '28px 0 12px',
  letterSpacing: '-0.01em',
} as const

type TocLink = { href: string; label: string }

function buildTocLinks(chronicle: ChronicleBannerData | null, communityContextEnabled: boolean): TocLink[] {
  const links: TocLink[] = [
    { href: '#hw-score-rubrics', label: 'Rubrics' },
    { href: '#hw-score-grades', label: 'Ecosystem Grades' },
  ]
  if (communityContextEnabled) {
    links.push({ href: '#hw-score-community', label: 'Community context' })
  }
  if (chronicle?.lastUpdated || chronicle?.summary) {
    links.push({ href: '#chronicle', label: 'Latest brain update' })
  }
  links.push(
    { href: '#hw-score-layers', label: 'Context layers' },
    { href: '#context', label: 'Scoring context' },
    { href: '#hw-score-brief', label: 'Build brief' },
    { href: '#hw-score-activity', label: 'Activity' },
    { href: '#hw-score-scale', label: 'Letter scale' },
    { href: '#hw-score-tags', label: 'Tags' },
    { href: '#hw-score-changelog', label: 'Changelog' },
  )
  return links
}

function TocNav({
  chronicle,
  communityContextEnabled,
}: {
  chronicle: ChronicleBannerData | null
  communityContextEnabled: boolean
}) {
  const links = buildTocLinks(chronicle, communityContextEnabled)
  return (
    <nav
      aria-label="How we score sections"
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: '6px 12px',
        marginBottom: '20px',
        fontSize: '12px',
      }}
    >
      {links.map(link => (
        <a
          key={link.href}
          href={link.href}
          style={{ color: 'var(--accent)', textDecoration: 'none' }}
        >
          {link.label}
        </a>
      ))}
    </nav>
  )
}

const TAG_PILLS: { tag: Tag; label: string }[] = [
  { tag: 'brain', label: TAG_LABELS.brain },
  { tag: 'product', label: TAG_LABELS.product },
]

interface Props {
  chronicle: ChronicleBannerData | null
  scoringContextText: string
  scoringContextOverride: boolean
  communityContextEnabled?: boolean
}

export default function HowWeScoreContent({
  chronicle,
  scoringContextText,
  scoringContextOverride,
  communityContextEnabled = false,
}: Props) {
  return (
    <>
      <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, marginBottom: '12px' }}>
        Four Ecosystem Grades at the top, plus Repo Grades on each card. Together they answer: is the builder
        shipping, is the two-speed brain real and evidence-backed, does the first product actually run on the
        public read API, and do both repos meet the project&apos;s honesty and safety rules?
      </p>

      <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.55, marginBottom: '16px' }}>
        Grades come from{' '}
        <strong style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>launch baseline</strong>{' '}
        (fixed Dec 26 snapshot) or{' '}
        <strong style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>live AI</strong>{' '}
        (overnight autoscore). Live AI reads{' '}
        <a href="#context" style={{ color: 'var(--accent)' }}>scoring context</a> — rules, repo cheat sheet, and the
        public milestone timeline — plus each repo&apos;s GitHub files. Plain-English grade tour:{' '}
        <Link href="/start#sh-scores" style={{ color: 'var(--accent)' }}>Start Here → The grades</Link>.
        Affiliation and disclaimers:{' '}
        <Link href="/about" style={{ color: 'var(--accent)' }}>About</Link>.
        This site does not use a wallet.
      </p>

      <TocNav chronicle={chronicle} communityContextEnabled={communityContextEnabled} />

      <h2 style={{ ...H2_STYLE, marginTop: 0 }}>Scoring methodology</h2>
      <p style={{ fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.65, marginBottom: '16px' }}>
        This is a Matrioshka-native system. It scores what these two repos actually are: an open-source two-speed
        market brain, and the first product built on its read API. It does not score token burns, supply locks,
        or CLAWD-style holder economics. $MATRIOSHKA is a community token; the open-source brain is free, and
        own-copy mode has no token.
      </p>
      <HowWeScoreRubrics />

      <section id="hw-score-grades" style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Ecosystem Grades
        </h3>
        <div className="how-we-score-card" style={{ ...CARD_STYLE, fontSize: '13px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
          <ul style={{ margin: 0, paddingLeft: '18px' }}>
            <li>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Builder activity</strong> — GitHub velocity across the two tracked repos (
              <a href="#hw-score-rubrics" style={{ color: 'var(--accent)' }}>see rubric</a>
              ). Not on repo cards.
              <span style={{ display: 'block', marginTop: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>
                Targets are tuned to squash-heavy history on matrioshka-brain and murmuration — not a 150-repo org.
              </span>
            </li>
            <li style={{ marginTop: '6px' }}>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Brain quality</strong> — the core brain repo, scored on two-speed architecture, evidence for every number, and paper-first safety (
              <a href="#hw-score-rubrics" style={{ color: 'var(--accent)' }}>see rubric</a>
              ).
            </li>
            <li style={{ marginTop: '6px' }}>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Public leverage</strong> — the product repo, scored on whether it is a real client of the brain read API and keeps evidence checkable (
              <a href="#hw-score-rubrics" style={{ color: 'var(--accent)' }}>see rubric</a>
              ).
            </li>
            <li style={{ marginTop: '6px' }}>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Evidence standards</strong> — commit-weighted honesty, safety, transparency, architecture alignment, and tests across both repos (
              <a href="#hw-score-rubrics" style={{ color: 'var(--accent)' }}>see rubric</a>
              ).
            </li>
          </ul>
          <p style={{ margin: '10px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
            Use the period toggle (7d / 30d / 60d) on the Ecosystem Grades panel. Repos with more commits in the window weigh more.
          </p>
        </div>
      </section>

      <h2 style={H2_STYLE}>Context and grounding</h2>

      <section id="hw-score-layers" style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          How scoring context layers work
        </h3>
        <div
          className="how-we-score-card"
          style={{
            ...CARD_STYLE,
            fontSize: '13px',
            color: 'var(--text-secondary)',
            lineHeight: 1.6,
            borderColor: 'var(--accent-border)',
            background: 'var(--surface-2)',
          }}
        >
          <ol style={{ margin: 0, paddingLeft: '18px' }}>
            <li style={{ marginBottom: '6px' }}>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Repo files</strong> — README, crates, docs, tests, CI.
            </li>
            <li style={{ marginBottom: '6px' }}>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Scoring handbook</strong> — rules, the two-repo cheat sheet, and the public milestone timeline.
            </li>
            <li>
              <strong style={{ fontWeight: 500, color: 'var(--text-primary)' }}>Live sites</strong> — matrioshka.metavert.io and murmuration.metavert.io as public evidence the software is running.
            </li>
          </ol>
          <p style={{ margin: '10px 0 0', fontSize: '12px', color: 'var(--text-muted)' }}>
            <strong style={{ fontWeight: 500, color: 'var(--text-secondary)' }}>When they disagree:</strong> repo files
            win on architecture, tests, and safety claims. The handbook wins on what this project is for.
            Scores must not invent missing docs when Root files and the README already list them.
            Do not penalize a repo for omitting token-burn language.
          </p>
        </div>
      </section>

      <ChronicleSection chronicle={chronicle} />
      <ScoringContextSection activeText={scoringContextText} usingOverride={scoringContextOverride} />

      <h2 style={H2_STYLE}>Reference</h2>
      <section
        id="hw-score-brief"
        className="how-we-score-card"
        style={{
          marginBottom: '16px',
          ...CARD_STYLE,
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
        }}
      >
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
          Build brief
        </h3>
        <p style={{ margin: 0 }}>
          Daily AI summary above Grades — what the two tracked repos moved in the last 24h. Generated after the autoscore cron from commit messages.
        </p>
      </section>

      <section
        id="hw-score-activity"
        style={{
          marginBottom: '20px',
          padding: '12px 14px',
          background: 'var(--surface-2)',
          border: '1px dashed var(--border-strong)',
          borderRadius: 'var(--radius)',
          fontSize: '13px',
          color: 'var(--text-secondary)',
          lineHeight: 1.6,
        }}
      >
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '4px' }}>
          Activity counts
        </h3>
        <p style={{ margin: 0, fontSize: '12px' }}>
          <strong style={{ fontWeight: 500 }}>Activity ·</strong> next to Grades — counts repos that are{' '}
          {LIFECYCLE_TOOLTIPS.shipping.split('.')[0].toLowerCase()}, stable, or done. Context only, not a letter grade.
        </p>
      </section>

      <section id="hw-score-scale" style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Letter grade scale
        </h3>
        <div className="how-we-score-card" style={CARD_STYLE}>
          <div className="letter-grade-scale" style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
            A+ 97–100 · A 93–96 · A- 90–92 · B+ 87–89 · B 83–86 · B- 80–82 · C+ 77–79 · C 73–76 · C- 70–72 · D+ 67–69 · D 63–66 · D- 60–62 · F+ 50–59 · F 40–49 · F- below 40
          </div>
        </div>
      </section>

      <section id="hw-score-tags" style={{ marginBottom: '20px' }}>
        <h3 style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '8px' }}>
          Repo tags
        </h3>
        <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '8px', lineHeight: 1.5 }}>
          Tag picks which quality grade applies — brain gets Brain quality; product gets Public leverage. Every repo gets Evidence standards.{' '}
          <a href="#hw-score-rubrics" style={{ color: 'var(--accent)' }}>Row definitions →</a>
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {TAG_PILLS.map(t => (
            <span
              key={t.tag}
              title={TAG_TOOLTIPS[t.tag]}
              style={neutralBadgeStyle()}
            >
              {t.label}
            </span>
          ))}
        </div>
      </section>

      <CollapsibleSection id="hw-score-changelog" title="Score changelog" subtitle="Historical methodology and score updates">
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingTop: '12px' }}>
          {CHANGELOG.map((entry, i) => (
            <div key={i} className="changelog-row" style={{ display: 'flex', gap: '12px', fontSize: '13px' }}>
              <span
                style={{
                  color: 'var(--text-muted)',
                  whiteSpace: 'nowrap',
                  minWidth: '80px',
                  fontFamily: 'var(--font-mono)',
                  fontSize: '12px',
                }}
              >
                {entry.date}
              </span>
              <span style={{ color: 'var(--text-secondary)', lineHeight: 1.5 }}>{entry.note}</span>
            </div>
          ))}
        </div>
      </CollapsibleSection>

      <p style={{ marginTop: '20px', fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.6 }}>
        Scores are interpretive — launch baseline grades are a fixed snapshot; live AI scores update overnight.
        This is an independent community project, not an official builder source. No wallet is required to read the site.
      </p>
    </>
  )
}
