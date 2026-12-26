const ua = { 'User-Agent': 'TheBuildReport/1.0 (+https://the-build-report.vercel.app)' }
const RE = /\$clawd\b|clawdbotatg|larv\.ai|clawdviction/i

async function fc(q) {
  let cursor = null
  let total = 0
  let matched = 0
  let oldest = null
  for (let page = 0; page < 6; page++) {
    const url = `https://api.warpcast.com/v2/search-casts?q=${encodeURIComponent(q)}&limit=100${cursor ? `&cursor=${cursor}` : ''}`
    const r = await fetch(url, { headers: ua })
    const j = await r.json()
    const casts = j.result?.casts ?? []
    total += casts.length
    for (const c of casts) {
      if (RE.test(c.text || '')) {
        matched++
        const t = new Date(c.timestamp).toISOString()
        if (!oldest || t < oldest) oldest = t
      }
    }
    cursor = j.next?.cursor
    if (!cursor || !casts.length) break
  }
  console.log('farcaster', q, { total, matched, oldest, sampleKeys: null })
}
await fc('$CLAWD')
await fc('clawdbotatg')

const r = await fetch('https://api.warpcast.com/v2/search-casts?q=%24CLAWD&limit=2', { headers: ua })
const j = await r.json()
console.log(JSON.stringify(j.result?.casts?.[0], null, 1).slice(0, 1200))
console.log('next', j.next)

let bsTotal = 0, bsMatch = 0
for (const q of ['$CLAWD', 'clawdbotatg', 'larv.ai']) {
  const r2 = await fetch(`https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=${encodeURIComponent(q)}&limit=100`, { headers: ua })
  const j2 = await r2.json()
  for (const p of j2.posts ?? []) { bsTotal++; if (RE.test(p.record?.text || '')) bsMatch++ }
}
console.log('bluesky', { bsTotal, bsMatch })

await new Promise(r => setTimeout(r, 6000))
const g = await fetch(`https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent('clawdbotatg OR "$CLAWD"')}&mode=artlist&format=json&maxrecords=50&timespan=1y`, { headers: ua })
console.log('gdelt', g.status, (await g.text()).slice(0, 600))

let hnMatch = 0
for (const q of ['clawdbotatg', '$CLAWD', 'larv.ai']) {
  const h = await fetch(`https://hn.algolia.com/api/v1/search?query=${encodeURIComponent(q)}&hitsPerPage=100`)
  const hj = await h.json()
  for (const hit of hj.hits ?? []) {
    const text = `${hit.title ?? ''} ${hit.comment_text ?? ''} ${hit.story_text ?? ''} ${hit.url ?? ''}`
    if (RE.test(text)) { hnMatch++; console.log('hn', hit.created_at, text.replace(/<[^>]+>/g, '').slice(0, 100)) }
  }
}
console.log('hn matched', hnMatch)
