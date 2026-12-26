import WhatsNewClient from '@/components/WhatsNewClient'
import { buildWhatsNewPayload, loadPublicReport } from '@/lib/reportData'

export const revalidate = 300

export default async function HomePage() {
  const { hints } = await loadPublicReport()
  const payload = buildWhatsNewPayload(hints)

  return (
    <WhatsNewClient
      stories={payload.stories}
      defaultFollowedKeys={payload.defaultFollowedKeys}
      coreCount={payload.coreCount}
      coverageGaps={payload.coverageGaps}
      lastSuccessfulCheck={payload.lastSuccessfulCheck}
      githubLookupFailed={payload.githubLookupFailed}
      needleChanged={payload.needle.changed}
      needleWhy={payload.needle.why}
      asOf={payload.asOf}
    />
  )
}
