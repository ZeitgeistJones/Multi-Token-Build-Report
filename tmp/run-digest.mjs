import fs from 'fs'

const raw = fs.readFileSync('.env.cron.local', 'utf8')
const m = raw.match(/^CRON_SECRET=(.*)$/m)
let cron = m ? m[1].trim() : ''
if ((cron.startsWith('"') && cron.endsWith('"')) || (cron.startsWith("'") && cron.endsWith("'"))) cron = cron.slice(1, -1)

const path = process.argv[2] || '/api/cron/daily-digest'
const started = Date.now()
const res = await fetch(`https://the-build-report.vercel.app${path}`, {
  headers: { Authorization: `Bearer ${cron}` },
})
const text = await res.text()
fs.writeFileSync('tmp/last-cron-result.json', text)
console.log('status', res.status, 'secs', Math.round((Date.now() - started) / 1000))
try {
  const j = JSON.parse(text)
  const { externalBriefs, dailyLoopHeal, dailyLoopGaps, overnight, ...rest } = j
  console.log(JSON.stringify(rest, null, 1).slice(0, 3000))
  if (overnight) console.log('overnight', JSON.stringify({ attempted: overnight.attempted, scored: overnight.scored, failed: overnight.failed?.map(f => [f.slug, String(f.error).slice(0, 120)]) }))
  if (externalBriefs) console.log('external', JSON.stringify(externalBriefs.map(e => [e.id, e.ok, e.skipped, e.error?.slice?.(0, 100)])))
  if (dailyLoopHeal) console.log('heal', JSON.stringify(dailyLoopHeal).slice(0, 1500))
  if (dailyLoopGaps) console.log('gaps', JSON.stringify(dailyLoopGaps).slice(0, 1500))
} catch {
  console.log(text.slice(0, 3000))
}
