import { NextRequest, NextResponse } from 'next/server'
import { scanHolderRepos } from '@/lib/holderRepoScan'

export const dynamic = 'force-dynamic'
export const maxDuration = 120

/** Daily: rescan the two tracked Matrioshka repos for holder-feature mentions (Admin → Holder Benefits). */
export async function GET(req: NextRequest) {
  const cronSecret = process.env.CRON_SECRET
  if (!cronSecret) {
    return NextResponse.json({ ok: false, error: 'CRON_SECRET not configured' }, { status: 503 })
  }

  const auth = req.headers.get('authorization')
  if (auth !== `Bearer ${cronSecret}`) {
    return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const result = await scanHolderRepos({ deadlineMs: Date.now() + 90_000 })
    return NextResponse.json({ ok: true, ...result })
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Holder repo scan failed'
    console.error('[holder-benefits] cron failed', err)
    return NextResponse.json({ ok: false, error: message }, { status: 500 })
  }
}
