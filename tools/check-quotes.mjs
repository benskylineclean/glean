// Flags curly-quoted phrases (4+ words) in a pool file that don't appear anywhere in the BSB.
// Usage: node tools/check-quotes.mjs src/app/js/25q1-genesis.js [more files]
// Many hits are fine (wrong-answer options, paraphrased scholars); read each one.
import fs from 'node:fs';
const B = JSON.parse(fs.readFileSync(new URL('../bsb.json', import.meta.url), 'utf8'));
const norm = s => s.toLowerCase().replace(/[’‘'`]/g, '').replace(/[^a-z ]+/g, ' ').replace(/\s+/g, ' ').trim();
const bible = ' ' + B.books.flatMap(b => b[1].flat()).map(norm).join(' ') + ' ';
let n = 0;
for (const f of process.argv.slice(2)) {
  const src = fs.readFileSync(f, 'utf8');
  for (const m of src.matchAll(/“([^”]{12,})”/g)) {
    const parts = m[1].split(/…|\.\.\./).map(norm).filter(p => p.split(' ').length >= 4);
    for (const p of parts) if (!bible.includes(' ' + p + ' ')) { n++; console.log(`${f.split('/').pop()}:${src.slice(0, m.index).split('\n').length}  “${m[1].slice(0, 90)}”`) }
  }
}
console.log(n ? `\n${n} phrase(s) not found word for word in the BSB` : 'All quoted phrases found in the BSB.');
