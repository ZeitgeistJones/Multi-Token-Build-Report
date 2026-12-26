import Link from 'next/link'
import ClawdMentionsFeed from '@/components/ClawdMentionsFeed'
import { getClawdMentions } from '@/lib/clawdMentions'

export const metadata = {
  title: '$MATRIOSHKA Mentions — Matrioshka Brain Build Report',
  description: 'Where and when $MATRIOSHKA, Matrioshka Brain, and @MatrioshkaX were mentioned: Farcaster, Bluesky, Hacker News, GitHub, and podcasts.',
}

export const dynamic = 'force-dynamic'

export default async function MentionsPage() {
  const mentions = await getClawdMentions()

  return (
    <>
      <p style={{ margin: '0 0 8px', fontSize: '13px', color: 'var(--text-muted)' }}>
        <Link href="/" style={{ color: 'var(--text-muted)' }}>
          ← Build Report
        </Link>
      </p>

      <h1 style={{ fontSize: '22px', fontWeight: 600, margin: '0 0 8px', letterSpacing: '-0.02em' }}>
        $MATRIOSHKA Mentions
      </h1>
      <p style={{ margin: '0 0 24px', fontSize: '13px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        Where and when $MATRIOSHKA, Matrioshka Brain, or @MatrioshkaX came up: Farcaster, Bluesky, Hacker News, other
        people&apos;s GitHub repos, and podcasts. Updated daily. X/Twitter isn&apos;t included — its search
        API is paid.
      </p>
      <p style={{ margin: '-14px 0 24px', fontSize: '12px', color: 'var(--text-muted)', lineHeight: 1.5 }}>
        Heads up: “Matrioshka” can mean the nested-doll idea in general. Mentions count the cashtag, the project name,
        and the official X handle.
      </p>

      <ClawdMentionsFeed mentions={mentions} />
    </>
  )
}
