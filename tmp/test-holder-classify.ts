import fs from 'fs'
import { classifyHolderMechanic } from '../lib/holderRepoScan'

const repos: Array<{ name: string; desc: string | null; fork: boolean }> = JSON.parse(fs.readFileSync('tmp/clawd-repos.json', 'utf8'))

async function main() {
  const out: string[] = []
  const counts: Record<string, number> = {}
  let i = 0
  const list = repos.filter(r => !r.fork)
  async function worker() {
    while (i < list.length) {
      const r = list[i++]
      let readme = ''
      const res = await fetch(`https://raw.githubusercontent.com/clawdbotatg/${r.name}/HEAD/README.md`).catch(() => null)
      if (res?.ok) readme = await res.text()
      const hit = classifyHolderMechanic(r.desc, readme)
      if (!hit) continue
      counts[hit.kind] = (counts[hit.kind] ?? 0) + 1
      out.push(`${hit.kind.padEnd(7)} ${r.name} | ${hit.line.slice(0, 150)}`)
    }
  }
  await Promise.all(Array.from({ length: 12 }, worker))
  out.sort()
  fs.writeFileSync('tmp/holder-classify.txt', out.join('\n'))
  console.log(out.length, counts)
}
void main()
