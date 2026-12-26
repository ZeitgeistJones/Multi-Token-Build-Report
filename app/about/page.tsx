export const metadata = {
  title: 'About — The Build Report · Multi-token',
  description: 'What this multi-token Build Report is, and what it is not.',
}

export default function AboutPage() {
  return (
    <div>
      <h1 style={{ fontSize: '26px', margin: '0 0 16px' }}>About</h1>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '68ch' }}>
        The Build Report · Multi-token is an independent community project. It follows six core tokens and keeps two labeled reference reports.
        It is readable with no wallet. Scores are interpretive. This is not financial advice.
      </p>
      <p style={{ color: 'var(--text-secondary)', lineHeight: 1.65, maxWidth: '68ch' }}>
        What’s New is the daily cross-token check. Following, Compare, Token Reports, and How we score sit one click away.
        Historical December examples are baseline records. They do not fire live alerts on import.
      </p>
    </div>
  )
}
