// Prints Berean Standard Bible text. Usage: node tools/verse.mjs "Genesis 3:1-6" "Psalm 51:10"
import fs from 'node:fs';
const B = JSON.parse(fs.readFileSync(new URL('../bsb.json', import.meta.url), 'utf8'));
for (const ref of process.argv.slice(2)) {
  const m = ref.match(/^(.+?) (\d+)(?::(\d+)(?:[-–](\d+))?)?$/); if (!m) { console.log('?? ' + ref); continue }
  const name = m[1] === 'Psalms' ? 'Psalm' : m[1], bk = B.books.find(b => b[0] === name); if (!bk) { console.log('No book: ' + name); continue }
  const ch = bk[1][+m[2] - 1] || [], a = m[3] ? +m[3] : 1, z = m[4] ? +m[4] : m[3] ? a : ch.length;
  console.log(`${ref}:`); for (let v = a; v <= z; v++) if (ch[v - 1]) console.log(`  ${v} ${ch[v - 1]}`);
}
