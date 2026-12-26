const home = await fetch('https://the-build-report.vercel.app/').then(r => r.text())
const plain = home.replace(/<script[\s\S]*?<\/script>/g, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ')
for (const label of ["Yesterday", 'The Needle']) {
  const i = plain.indexOf(label)
  console.log('==', label, i)
  if (i >= 0) console.log(plain.slice(i, i + 900))
}
