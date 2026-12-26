const base = 'https://media.slop.computer/ipfs/'
const r = await fetch(base + 'QmSGygg7npvuqw4x3TG2po1Dk5QU5i99p1GMd9h35M5wiF')
const b = await r.text()
console.log(r.status, b.length)
console.log(b.slice(0, 700))
