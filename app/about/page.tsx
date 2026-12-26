export const metadata = {
  title: 'About — Matrioshka Brain Build Report',
  description:
    'What this Build Report is, what each nav tab covers, and how to trust (and challenge) the scores.',
}

export default function AboutPage() {
  const sections = [
    {
      heading: 'What this is',
      body: `The Build Report is an independent community project tracking two public GitHub repos — metavert-io/matrioshka-brain and metavert-io/murmuration — and scoring them on a Matrioshka-native system: Brain quality, Public leverage, Evidence standards, and Builder activity.

It is not affiliated with Jon Radoff, Metavert, or the Matrioshka Brain team. It does not track the rest of the metavert-io org.

New here? Start with Start Here for how to read the homepage. Want the detailed “why” behind a letter? Open How we score.`,
    },
    {
      heading: 'What this is not',
      body: `This is not financial advice. Nothing on this site should be used as the basis for any investment decision.

This is not an official source. Scores are interpretive. They reflect one reading of publicly available information — the two GitHub repos, the live sites, and public project posts — and reasonable people could score the same repos differently.

This is not a real-time data feed. Launch baseline grades are a fixed Dec 26 snapshot. GitHub activity refreshes automatically. Live AI scores update when overnight autoscore runs.

This is not a wallet app. v1 is readable with no wallet, no paid rescore, and no burn flow.`,
    },
    {
      heading: 'What’s in the tabs',
      body: `Repos is the main Build Report — ecosystem grades, repo cards, and the overnight digest.

Archives keeps past Build Briefs for about 90 days.

Night Sky is a visual map of the two tracked repos.

Start Here is the plain-English onboarding guide.

Dictionary defines jargon in score blurbs.

How we score is the methodology handbook.

About (this page) is identity, disclaimers, and this tab map.`,
    },
    {
      heading: 'Scores & overnight rescore',
      body: `Repo grades refresh overnight when tracked repos ship (and operators can rescore from Admin). Results are cached and shared. Rubric weights, evidence rules, and context layers live in How we score. No wallet payment is required.`,
    },
    {
      heading: 'Important distinctions',
      body: `$MATRIOSHKA is a community token that appeared on pump.fun. Jon Radoff has said he did not launch the coin. The open-source brain is free, and own-copy mode has no token.

Holder staking and voting live on the community site. This Build Report does not score staking APY or token burns.

Murmuration is a product built on the brain’s public read API. It is not a second copy of the brain.`,
    },
    {
      heading: 'Sources',
      body: `Scores draw on publicly available information: github.com/metavert-io/matrioshka-brain, github.com/metavert-io/murmuration, matrioshka.metavert.io, murmuration.metavert.io, and public project posts. How we score documents how that evidence is used.`,
    },
    {
      heading: 'Corrections and disagreements',
      body: `If you think a score is wrong, that conversation should happen in the open. The live methodology — rubrics, weights, and changelog — is on How we score. Admin notes can be added to cards for context; scores are not changed quietly.

This is a speculative, experimental community project. It will have errors. The goal is to be honest about the limits of what it knows.`,
    },
  ]

  return (
    <>
      <h1 style={{ fontSize: '22px', fontWeight: 600, margin: '0 0 16px', letterSpacing: '-0.02em' }}>
        About
      </h1>
      {sections.map(section => (
        <section key={section.heading} style={{ marginBottom: '22px' }}>
          <h2 style={{ fontSize: '15px', fontWeight: 600, margin: '0 0 8px' }}>{section.heading}</h2>
          <p style={{ margin: 0, fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.7, whiteSpace: 'pre-wrap' }}>
            {section.body}
          </p>
        </section>
      ))}
    </>
  )
}
