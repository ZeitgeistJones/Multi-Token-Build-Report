import fs from 'fs'

function loadEnv(path) {
  const out = {}
  if (!fs.existsSync(path)) return out
  for (const line of fs.readFileSync(path, 'utf8').split(/\r?\n/)) {
    if (!line || line.startsWith('#')) continue
    const i = line.indexOf('=')
    if (i < 0) continue
    let v = line.slice(i + 1).trim()
    if (
      (v.startsWith('"') && v.endsWith('"')) ||
      (v.startsWith("'") && v.endsWith("'"))
    ) {
      v = v.slice(1, -1)
    }
    v = v.replace(/\\n/g, '\n').replace(/\\"/g, '"')
    out[line.slice(0, i)] = v
  }
  return out
}

const cron = loadEnv('.env.cron.local').CRON_SECRET
if (!cron) {
  console.error('CRON_SECRET missing')
  process.exit(1)
}

console.log('force regenerating needle…')
const res = await fetch(
  'https://the-build-report.vercel.app/api/cron/needle?force=1',
  { headers: { Authorization: `Bearer ${cron}` } },
)
const text = await res.text()
console.log('status', res.status)
console.log(text.slice(0, 2500))

const home = await fetch('https://the-build-report.vercel.app/').then(r => r.text())
const i = home.indexOf('The Needle')
const slice = home
  .slice(Math.max(0, i), i + 2500)
  .replace(/<[^>]+>/g, ' ')
  .replace(/\s+/g, ' ')
  .trim()
console.log('live:', slice.slice(0, 900))
console.log('clawdviction', /clawdviction/i.test(home))
console.log('just added', /just added/i.test(home))
