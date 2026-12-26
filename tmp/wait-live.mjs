import fs from 'fs'

const raw = fs.readFileSync('.env.cron.local', 'utf8')
const cron = (raw.match(/^CRON_SECRET=(.*)$/m)?.[1] ?? '').trim().replace(/^["']|["']$/g, '')
for (let i = 0; i < 40; i++) {
  const html = await fetch('https://the-build-report.vercel.app/mentions?x=' + Date.now()).then(r => r.text()).catch(() => '')
  if (/copycat/i.test(html)) { console.log('live after', i); break }
  await new Promise(res => setTimeout(res, 15000))
}
for (let run = 1; run <= 4; run++) {
  const r = await fetch('https://the-build-report.vercel.app/api/cron/clawd-mentions', {
    headers: { Authorization: `Bearer ${cron}` },
  })
  const j = await r.json().catch(() => null)
  console.log('run', run, r.status, JSON.stringify(j))
  if (j && j.podcastEpisodesScanned >= j.podcastEpisodesTotal && j.podcastEpisodesTotal > 0) break
}
