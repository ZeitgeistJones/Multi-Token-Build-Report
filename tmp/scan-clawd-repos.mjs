import fs from 'fs'

const repos = []
for (let page = 1; page < 10; page++) {
  const r = await fetch(`https://api.github.com/users/clawdbotatg/repos?per_page=100&page=${page}&sort=created`, {
    headers: { 'User-Agent': 'build-report' },
  })
  const b = await r.json()
  if (!Array.isArray(b) || !b.length) { if (!Array.isArray(b)) console.log(b); break }
  repos.push(...b)
  if (b.length < 100) break
}
console.log('repos', repos.length)

const RE = /\$?clawd\b|clawdviction|\bCV\b|conviction|burn|larv/i
const out = []
let i = 0
async function worker() {
  while (i < repos.length) {
    const r = repos[i++]
    let readme = ''
    for (const f of ['README.md', 'readme.md']) {
      const res = await fetch(`https://raw.githubusercontent.com/clawdbotatg/${r.name}/HEAD/${f}`).catch(() => null)
      if (res?.ok) { readme = await res.text(); break }
    }
    const lines = readme.split('\n').filter(l => /\$clawd|clawd token|burn|clawdviction|conviction|\bCV\b|stake|staking|larv|gate|holder/i.test(l)).slice(0, 8).map(l => l.trim().slice(0, 220))
    out.push({
      name: r.name, created: r.created_at.slice(0, 10), pushed: r.pushed_at.slice(0, 10), fork: r.fork, archived: r.archived,
      desc: r.description, homepage: r.homepage, hits: lines, match: RE.test((r.description ?? '') + ' ' + r.name) || lines.length > 0,
    })
  }
}
await Promise.all(Array.from({ length: 12 }, worker))
out.sort((a, b) => a.created.localeCompare(b.created))
fs.writeFileSync('tmp/clawd-repos.json', JSON.stringify(out, null, 1))
console.log('matched', out.filter(o => o.match && !o.fork).length)
