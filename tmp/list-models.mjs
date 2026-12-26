import fs from 'fs'

const env = fs.readFileSync('.env.vercel.tmp', 'utf8')
const keys = ['GEMINI_API_KEY', 'GEMINI_API_KEY_2', 'GEMINI_API_KEY_3']
  .map(k => {
    const m = env.match(new RegExp(`^${k}=(.*)$`, 'm'))
    let v = m ? m[1].trim() : ''
    if (v.startsWith('"') && v.endsWith('"')) v = v.slice(1, -1)
    return [k, v]
  })
fs.unlinkSync('.env.vercel.tmp')

for (const [name, key] of keys) {
  console.log(name, 'len', key.length)
}
const key = keys[0][1]
if (key.length < 20) {
  console.log('key redacted')
  process.exit(0)
}
const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?pageSize=200&key=${key}`)
const j = await res.json()
const names = (j.models || [])
  .filter(m => (m.supportedGenerationMethods || []).includes('generateContent'))
  .map(m => m.name.replace('models/', ''))
  .filter(n => /flash|pro|gemma/.test(n))
console.log(names.join('\n'))

// Probe quota on a couple of candidates with a tiny prompt
for (const model of names.filter(n => /flash/.test(n) && !/image|tts|audio|live|preview-tts/.test(n))) {
  const r = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${key}`,
    {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ contents: [{ parts: [{ text: 'Reply with OK' }] }], generationConfig: { maxOutputTokens: 5 } }),
    },
  )
  const body = await r.text()
  const limit = body.match(/quotaValue":"(\d+)"/)?.[1]
  console.log('probe', model, r.status, limit ? `limit=${limit}` : '')
}
