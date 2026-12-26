import fs from 'fs'

const raw = fs.readFileSync('.env.cron.local', 'utf8')
const cron = (raw.match(/^CRON_SECRET=(.*)$/m)?.[1] ?? '').trim().replace(/^["']|["']$/g, '')
const url = 'https://the-build-report.vercel.app/api/cron/holder-benefits'
for (let i = 0; i < 50; i++) {
  const r = await fetch(url, { headers: { Authorization: `Bearer ${cron}` } }).catch(() => null)
  if (r && r.status !== 404) {
    const j = await r.json().catch(() => null)
    console.log('scan', r.status, JSON.stringify(j))
    if (j?.ok && j.complete) break
    if (j?.ok) continue
  }
  await new Promise(res => setTimeout(res, 15000))
}
const b = await fetch('https://the-build-report.vercel.app/benefits', { redirect: 'manual' })
console.log('/benefits →', b.status, b.headers.get('location'))
