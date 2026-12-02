import fs from 'node:fs'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url); const R = require('./render.js');
const file = process.argv[2]; const specs = JSON.parse(fs.readFileSync(file, 'utf8'));
const names = new Set(JSON.parse(fs.readFileSync(new URL('../cast-plan/cast.json', import.meta.url), 'utf8')).map(c => c.n));
const ok = { skin: [...Object.keys(R.SKIN)], hair: [...Object.keys(R.HAIR)], hairStyle: ['short','curly','long','wavy','curlylong','wild','bald','bun','receding'], beard: ['short','full','long','goatee','stubble'], age: ['child','adult','old'], head: ['hood','scarf','veil','headcloth','turban','mitre','cap','helmet','feathers','nemes'], pose: ['up','down','front','side'] };
const known = new Set(['skin','hair','hairStyle','beard','beardC','age','head','headC','band','band2','jewel','crown','crownStyle','halo','wings','glow','flowers','plume','robe','trim','stripes','mantle','cape','toga','togaStripe','coat','ephod','armor','collar','sash','belt','buckle','fur','satchel','firewood','short','legs','shoes','prop','prop2','pose','big','note','basketOf','shieldC','clothC','hemTrim','brows']);
let bad = 0;
for (const [n, s] of Object.entries(specs)) {
  const err = [];
  if (!names.has(n)) err.push('name not in cast.json');
  for (const k of Object.keys(s)) if (!known.has(k)) err.push('unknown field ' + k);
  for (const [k, list] of Object.entries(ok)) if (s[k] && !list.includes(s[k]) && !(k === 'skin' || k === 'hair') ) err.push(`${k}=${s[k]}`);
  for (const k of ['skin', 'hair']) if (s[k] && !ok[k].includes(s[k]) && !/^#[0-9a-f]{6}$/i.test(s[k])) err.push(`${k}=${s[k]}`);
  for (const k of ['prop', 'prop2']) if (s[k] && !R.PROPS.includes(s[k])) err.push(`${k}=${s[k]}`);
  if (!s.robe) err.push('no robe'); if (!s.note) err.push('no note');
  try { R.draw(s) } catch (e) { err.push('render error ' + e.message) }
  if (err.length) { bad++; console.log(n + ': ' + err.join('; ')) }
}
console.log(Object.keys(specs).length + ' specs, ' + bad + ' with problems');
