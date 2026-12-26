import CompareClient from '@/components/CompareClient'
import { CORE_PROJECTS, ROSTER_AS_OF } from '@/lib/roster'
import { compareProjects, loadPublicReport } from '@/lib/reportData'

export const revalidate = 300

export const metadata = {
  title: 'Compare — The Build Report · Multi-token',
  description: 'Compare up to four core projects with letter grades, token use, and plain-English takeaways.',
}

export default async function ComparePage() {
  const { hints } = await loadPublicReport()
  const keys = CORE_PROJECTS.map(p => p.key)
  const rows = compareProjects(keys, hints)
  return (
    <CompareClient
      options={CORE_PROJECTS.map(p => ({
        key: p.key,
        slug: p.symbol.toLowerCase(),
        symbol: p.symbol,
        name: p.project,
        product: p.product,
      }))}
      rows={rows}
      cutoffLabel={`${ROSTER_AS_OF} UTC roster snapshot`}
    />
  )
}
