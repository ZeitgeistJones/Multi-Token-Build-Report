import FollowingClient from '@/components/FollowingClient'
import { DEFAULT_FOLLOWED_KEYS } from '@/lib/roster'
import { buildFollowingRows, loadPublicReport } from '@/lib/reportData'

export const revalidate = 300

export const metadata = {
  title: 'Following — The Build Report · Multi-token',
  description: 'Search core projects, choose follows locally, and keep reference reports in their own section.',
}

export default async function FollowingPage() {
  const { hints } = await loadPublicReport()
  const rows = buildFollowingRows(hints)
  return (
    <FollowingClient
      core={rows.core}
      references={rows.references}
      defaultFollowedKeys={DEFAULT_FOLLOWED_KEYS}
    />
  )
}
