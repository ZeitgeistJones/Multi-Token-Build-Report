const RE = /\$clawd\b|clawdbotatg|larv\.ai|clawdviction/i
const queries = [
  'clawdbotatg in:name,description,readme -user:clawdbotatg',
  '"larv.ai" in:readme,description -user:clawdbotatg',
  '"$CLAWD" in:readme,description -user:clawdbotatg',
]
for (const q of queries) {
  const r = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=updated&per_page=100`, {
    headers: { 'User-Agent': 'tbr', Accept: 'application/vnd.github+json' },
  })
  const j = await r.json()
  const items = j.items ?? []
  const textMatch = items.filter(i => RE.test(`${i.full_name} ${i.description ?? ''}`)).length
  console.log('\n==', q, 'total', j.total_count, 'got', items.length, 'name/desc match', textMatch)
  for (const i of items.slice(0, 12)) console.log('  ', i.full_name, '|', (i.description ?? '').slice(0, 70))
}
