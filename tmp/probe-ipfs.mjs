const cid = 'Qme6qpkqj6P13a5aYzpWGxtE69ANYp3KJCh185LM8uJhjt'
const gateways = [
  'https://dweb.link/ipfs/',
  'https://gateway.pinata.cloud/ipfs/',
  'https://ipfs.io/ipfs/',
  'https://w3s.link/ipfs/',
  'https://4everland.io/ipfs/',
  'https://nftstorage.link/ipfs/',
  'https://ipfs.filebase.io/ipfs/',
  'https://gateway.lighthouse.storage/ipfs/',
  'https://flk-ipfs.xyz/ipfs/',
  'https://trustless-gateway.link/ipfs/',
  `https://${cid}.ipfs.dweb.link/`,
]
await Promise.all(gateways.map(async g => {
  const url = g.includes(cid) ? g : `${g}${cid}`
  const t = Date.now()
  try {
    const r = await fetch(url, { signal: AbortSignal.timeout(20000), headers: g.includes('trustless') ? { Accept: 'application/vnd.ipld.raw' } : {} })
    const body = await r.text()
    console.log(r.status, ((Date.now() - t) / 1000).toFixed(1), url.slice(0, 50), body.slice(0, 120).replace(/\s+/g, ' '))
  } catch (e) {
    console.log('ERR', ((Date.now() - t) / 1000).toFixed(1), url.slice(0, 50), e.name)
  }
}))
for (const u of ['https://slop.computer/fucory', 'https://slop.computer/api/episodes', 'https://slop.computer/api/episode/fucory']) {
  try {
    const r = await fetch(u, { signal: AbortSignal.timeout(15000) })
    const b = await r.text()
    const cids = [...new Set(b.match(/Qm[1-9A-HJ-NP-Za-km-z]{44}|bafy[a-z2-7]{50,}/g) ?? [])]
    const hosts = [...new Set(b.match(/https?:\/\/[a-z0-9.-]+\/ipfs\//gi) ?? [])]
    console.log('\n', u, r.status, b.length, 'cids', cids.slice(0, 5), 'ipfs hosts', hosts, /transcript/i.test(b) ? 'mentions transcript' : '')
  } catch (e) {
    console.log(u, 'ERR', e.name)
  }
}
