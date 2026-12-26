export const metadata = {
  title: 'About — The Build Report · Multi-token',
  description: 'What this multi-token Build Report is, and what it is not.',
}

export default function AboutPage() {
  return (
    <div>
      <p className="page-kicker">About</p>
      <h1 className="page-title">A plain-English report across six tokens</h1>
      <p className="page-deck">
        The Build Report · Multi-token is an independent community project. It follows Swarm, Nym, Olas, Aleph Cloud, Helium, and Livepeer.
        CLAWD and MATRIOSHKA stay labeled reference reports. The site is readable with no wallet. Scores are interpretive. This is not financial advice.
      </p>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '68ch' }}>
        What’s New is the daily cross-token check. Following, Compare, Token Reports, and How we score sit one click away.
        Core tokens show initial letter grades that update on rescore.
      </p>
    </div>
  )
}
