import fs from 'fs'
const p = 'lib/holderBenefits.ts'
let s = fs.readFileSync(p, 'utf8')
const m = {
  'clawd-vesting': 'clawd-vesting',
  'clawd-pfp-market': 'clawd-pfp-market',
  'clawd-fomo3d-v2': 'clawd-fomo3d-v2',
  'clawd-incinerator': 'clawd-incinerator',
  'clawd-meme-arena': 'clawd-meme-contest',
  '1024x': 'clawd-1024x',
  'leftclaw-services': 'leftclaw-services',
  'liquidity-vesting': 'liquidity-vesting',
  'clawdviction (larv.ai)': 'clawdviction',
  'denar.ai (talk-to-your-wallet)': 'clawd-talk-to-your-wallet',
  'zkllmapi-v2': 'zkllmapi-v2',
}
let n = 0
for (const [k, v] of Object.entries(m)) {
  const eol = s.includes('\r\n') ? '\r\n' : '\n'
  const line = `    project: '${k}',${eol}`
  if (s.includes(line)) { s = s.replace(line, `${line}    slug: '${v}',${eol}`); n++ }
}
fs.writeFileSync(p, s)
console.log(n)
