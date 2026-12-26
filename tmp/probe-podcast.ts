import { fetchAllEpisodes } from '@/lib/web3/slopComputer'
import { extractTranscriptUri, fetchJsonFromIpfs, fetchTranscriptLines } from '@/lib/podcastMentions'

async function main() {
  const t0 = Date.now()
  const eps = await fetchAllEpisodes()
  console.log('episodes', eps.length, 'secs', (Date.now() - t0) / 1000)
  for (const ep of eps.slice(-3)) {
    const t1 = Date.now()
    const manifest = ep.manifest ? await fetchJsonFromIpfs<Record<string, unknown>>(ep.manifest) : null
    console.log(ep.name, '| manifest uri', ep.manifest?.slice(0, 60), '| got', Boolean(manifest), 'keys', manifest ? Object.keys(manifest).join(',') : '-', (Date.now() - t1) / 1000)
    const uri = manifest ? extractTranscriptUri(manifest) : null
    if (!uri) continue
    const t2 = Date.now()
    const lines = await fetchTranscriptLines(uri)
    console.log('  transcript', uri.slice(0, 40), 'lines', lines.length, (Date.now() - t2) / 1000)
    const hits = lines.filter(l => /\$clawd\b|clawdbotatg|larv\.ai|clawdviction|clawd/i.test(l.text))
    console.log('  clawd-ish lines', hits.length, hits.slice(0, 2).map(h => h.text.slice(0, 100)))
  }
}
main().catch(e => { console.error(e); process.exit(1) })
