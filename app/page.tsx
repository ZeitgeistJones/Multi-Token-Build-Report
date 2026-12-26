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
      lastSuccessfulCheck={payload.lastSuccessfulCheck}
      githubLookupFailed={payload.githubLookupFailed}
      gradeStrip={payload.gradeStrip}
      needleChanged={payload.needle.changed}
      needleChangedPressroom={payload.needle.changedPressroom}
      needleWhy={payload.needle.why}
      needleWhyPressroom={payload.needle.whyPressroom}
      needleProofLabel={payload.needle.proofLabel}
      needleProofUrl={payload.needle.proofUrl}
      asOf={payload.asOf}
    />
  )
}
