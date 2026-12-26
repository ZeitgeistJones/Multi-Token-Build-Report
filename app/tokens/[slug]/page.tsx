import { notFound } from 'next/navigation'
import TokenReportView from '@/components/TokenReportView'
import { ALL_TOKEN_SLUGS, resolveProjectKey } from '@/lib/roster'
import { buildTokenReport, loadPublicReport } from '@/lib/reportData'

export const revalidate = 300

export function generateStaticParams() {
  return ALL_TOKEN_SLUGS.map(slug => ({ slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const key = resolveProjectKey(params.slug)
  if (!key) return { title: 'Token report — The Build Report · Multi-token' }
  return {
    title: `${params.slug.toUpperCase()} — The Build Report · Multi-token`,
  }
}

export default async function TokenReportPage({ params }: { params: { slug: string } }) {
  const key = resolveProjectKey(params.slug)
  if (!key) notFound()
  const { hints } = await loadPublicReport()
  const report = buildTokenReport(key, hints)
  if (!report) notFound()
  return <TokenReportView report={report} />
}
