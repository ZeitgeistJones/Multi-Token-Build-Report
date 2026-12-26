const ua = { 'User-Agent': 'TheBuildReport/1.0 (+https://the-build-report.vercel.app)' }

async function probe(name, url, pick, init = {}) {
  try {
    const r = await fetch(url, { headers: { ...ua, ...(init.headers || {}) } })
    const text = await r.text()
    let j = null
    try { j = JSON.parse(text) } catch {}
    const items = j ? pick(j) : []
    console.log(`\n== ${name} status=${r.status} items=${items.length}`)
    for (const it of items.slice(0, 4)) console.log('  ', it)
    if (!j) console.log('  body:', text.slice(0, 200))
  } catch (e) {
    console.log(`\n== ${name} ERROR ${e.message}`)
  }
}

const q = encodeURIComponent('"$CLAWD"')
await probe('HN Algolia', `https://hn.algolia.com/api/v1/search_by_date?query=clawdbotatg&tags=(story,comment)`, j =>
  (j.hits || []).map(h => [h.created_at, (h.title || h.comment_text || '').slice(0, 90), `https://news.ycombinator.com/item?id=${h.objectID}`]))
await probe('HN $CLAWD', `https://hn.algolia.com/api/v1/search_by_date?query=%24CLAWD`, j =>
  (j.hits || []).map(h => [h.created_at, (h.title || h.comment_text || '').replace(/<[^>]+>/g, '').slice(0, 90)]))
await probe('Reddit', `https://www.reddit.com/search.json?q=${q}&sort=new&limit=25`, j =>
  (j.data?.children || []).map(c => [new Date(c.data.created_utc * 1000).toISOString(), c.data.subreddit, c.data.title.slice(0, 80)]))
await probe('Bluesky', `https://public.api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=${encodeURIComponent('$CLAWD')}&limit=25&sort=latest`, j =>
  (j.posts || []).map(p => [p.record?.createdAt, p.author?.handle, (p.record?.text || '').slice(0, 80)]))
await probe('Bluesky api.bsky.app', `https://api.bsky.app/xrpc/app.bsky.feed.searchPosts?q=${encodeURIComponent('$CLAWD')}&limit=25`, j =>
  (j.posts || []).map(p => [p.record?.createdAt, p.author?.handle, (p.record?.text || '').slice(0, 80)]))
await probe('Farcaster warpcast search', `https://client.warpcast.com/v2/search-casts?q=${encodeURIComponent('$CLAWD')}&limit=25`, j =>
  (j.result?.casts || []).map(c => [new Date(c.timestamp).toISOString(), c.author?.username, (c.text || '').slice(0, 80)]))
await probe('Farcaster api.warpcast', `https://api.warpcast.com/v2/search-casts?q=${encodeURIComponent('$CLAWD')}`, j =>
  (j.result?.casts || []).map(c => [c.timestamp, c.author?.username, (c.text || '').slice(0, 80)]))
await probe('GitHub repos (no auth)', `https://api.github.com/search/repositories?q=clawdbotatg&sort=updated&per_page=20`, j =>
  (j.items || []).map(i => [i.updated_at, i.full_name, (i.description || '').slice(0, 60)]))
await probe('GitHub issues (no auth)', `https://api.github.com/search/issues?q=${encodeURIComponent('"$CLAWD"')}&sort=created&per_page=20`, j =>
  (j.items || []).map(i => [i.created_at, i.repository_url?.split('/repos/')[1], i.title.slice(0, 60)]))
await probe('GDELT news', `https://api.gdeltproject.org/api/v2/doc/doc?query=${encodeURIComponent('clawdbotatg')}&mode=artlist&format=json&maxrecords=20`, j =>
  (j.articles || []).map(a => [a.seendate, a.domain, a.title.slice(0, 70)]))
await probe('YouTube no-key', `https://www.youtube.com/results?search_query=%24CLAWD`, () => [])
