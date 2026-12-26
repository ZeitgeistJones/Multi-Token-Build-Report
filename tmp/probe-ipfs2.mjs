const base = 'https://media.slop.computer/ipfs/'
const cid = 'Qme6qpkqj6P13a5aYzpWGxtE69ANYp3KJCh185LM8uJhjt'
const t = Date.now()
const r = await fetch(base + cid, { signal: AbortSignal.timeout(20000) })
const body = await r.text()
console.log(r.status, (Date.now() - t) / 1000, body.slice(0, 600))
let manifest = null
try { manifest = JSON.parse(body) } catch {}
const tr = manifest?.transcript
const trCid = typeof tr === 'string' ? tr : tr?.cid
if (trCid) {
  const t2 = Date.now()
  const r2 = await fetch(base + trCid.replace(/^ipfs:\/\//, ''), { signal: AbortSignal.timeout(30000) })
  const b2 = await r2.text()
  console.log('transcript', r2.status, (Date.now() - t2) / 1000, b2.length, b2.slice(0, 300))
}
