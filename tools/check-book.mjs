// Checks a book side-quest file (src/app/js/27g*-*.js) without the app.
// Usage: node tools/check-book.mjs src/app/js/27g1-matthew-a.js </dev/null
import fs from 'node:fs';
const file = process.argv[2]; const src = fs.readFileSync(file, 'utf8');
const B = JSON.parse(fs.readFileSync(new URL('../bsb.json', import.meta.url), 'utf8'));
const verseText = ref => { const m = ref.match(/^(.+?) (\d+):(\d+)(?:[-–](\d+))?$/); if (!m) return null; const bk = B.books.find(b => b[0] === m[1]); if (!bk) return null;
  const ch = bk[1][+m[2] - 1] || [], a = +m[3], z = m[4] ? +m[4] : a; const out = []; for (let v = a; v <= z; v++) if (ch[v - 1]) out.push(ch[v - 1]); return out.length ? out.join(' ') : null };
const mc = (q, opts, ex) => ({ t: 'mc', q, opts, ex }), tf = (q, ans, ex) => ({ t: 'tf', q, ans, ex });
const mcN = (q, opts, ex, nots) => ({ ...mc(q, opts, ex), nots }), order = (q, items, ex) => ({ t: 'order', q, items, ex });
const objQ = (obj, q, opts, ex) => ({ ...mc(q, opts, ex), obj }), explainQ = (q, opts, ex) => ({ ...mc(q, opts, ex), kick: 'Explain' });
const whereJesus = (q, opts, ex) => ({ ...mc(q, opts, ex), kick: 'Where is Jesus' });
const mapQ = (q, ans, ex) => ({ t: 'map', q, ans, ex }), step = o => ({ t: 'step', ...o });
const forKids = x => ({ ...x, aud: 'kid' }), forAdults = x => ({ ...x, aud: 'adult' }), forBoth = x => ({ ...x, aud: 'both' });
const deep = (n, x) => ({ ...x, depth: n }), minAge = (n, x) => ({ ...x, minAge: n });
const build = ref => ({ t: 'build', ref }), blank = (ref, words, distract) => ({ t: 'blank', ref, words, distract });
const parts = []; const addBookPart = (book, part) => parts.push({ book, ...part });
new Function('mc', 'tf', 'mcN', 'order', 'objQ', 'explainQ', 'whereJesus', 'mapQ', 'step', 'forKids', 'forAdults', 'forBoth', 'deep', 'minAge', 'build', 'blank', 'addBookPart', src)
  (mc, tf, mcN, order, objQ, explainQ, whereJesus, mapQ, step, forKids, forAdults, forBoth, deep, minAge, build, blank, addBookPart);
const SCENES = 'nativity river lake storm village tomb upper courtyard egypt garden flood light hills desert redsea tabernacle prophecy star palace mount temple pentecost newcreation exile creation passover sinai tent'.split(' ');
const PLACES = 'cphilippi bethsaida capernaum sea cana nazareth sychar jericho jordan jerusalem bethlehem'.split(' ');
const CAST = 'shep andrew martha zacc simon bart joseph matthew thomas nico magi jbapt magd japost lazarus peter mary moses'.split(' ');
const problems = []; const seen = new Set(); let mcs = 0, longest = 0, tfs = 0, tfTrue = 0;
if (!parts.length) problems.push('no addBookPart call');
for (const p of parts) {
  if (!['Matthew', 'Mark', 'Luke', 'John'].includes(p.book)) problems.push(`unknown book ${p.book}`);
  for (const k of Object.keys(p.cast || {})) if (!CAST.includes(k)) problems.push(`cast: unknown character id ${k}`);
  for (const L of p.lessons || []) {
    const w = `lesson ${L.id}`, c = { kid: 0, adult: 0, both: 0 }, d = { 1: 0, 2: 0, 3: 0 };
    if (!L.title || !L.sub || !L.tier || !L.chapters) problems.push(`${w}: needs title, sub, tier and chapters`);
    const v = (L.verses || [])[0], vt = v && (p.verses || {})[v];
    if (!v) problems.push(`${w}: needs a memory verse`);
    else if (!vt) problems.push(`${w}: give the text of ${v} in verses`);
    else { const real = verseText(v); if (!real) problems.push(`${w}: cannot find ${v} in the BSB`); else if (real.replace(/[“”‘’"]/g, '') !== vt.replace(/[“”‘’"]/g, '')) problems.push(`${w}: verses["${v}"] does not match the BSB text`) }
    if (v && !(p.verseNotes || {})[v]) problems.push(`${w}: needs verseNotes["${v}"]`);
    const r = (p.reads || {})[L.id]; if (!r || !/^(?:[1-3] )?[A-Z][a-z]+ \d+:\d+[–-](?:\d+:)?\d+$/.test(r.ref || '') || !r.book || !r.why) problems.push(`${w}: reads needs ref like "Matthew 5:1–16", book and why`);
    const rs = (p.responds || {})[L.id]; if (!rs || !rs.q || (rs.pray || []).length !== 3 || (rs.acts || []).length !== 3) problems.push(`${w}: responds needs q, 3 pray and 3 acts`);
    if (!SCENES.includes((p.scenes || {})[L.id])) problems.push(`${w}: scenes[${L.id}] must be one of ${SCENES.join(' ')}`);
    const qs = L.items.filter(x => !['build', 'blank', 'step'].includes(x.t));
    if (qs.length < 21 || qs.length > 25) problems.push(`${w}: has ${qs.length} questions, aim for 22–24`);
    if (!L.items.some(x => x.t === 'build' && x.ref === v)) problems.push(`${w}: needs build("${v}")`);
    for (const b of L.items.filter(x => x.t === 'blank')) { const t = ((p.verses || {})[b.ref] || '').toLowerCase(); let at = 0;
      for (const word of b.words) { const i = t.indexOf(word.toLowerCase(), at); if (i < 0) problems.push(`${w}: blank word “${word}” not found in order in ${b.ref}`); else at = i + word.length } }
    for (const it of qs) {
      c[it.aud || 'both']++; d[it.depth || (it.kick ? 3 : it.t === 'order' ? 2 : 1)]++;
      const where = `${L.id}: ${String(it.q || '').slice(0, 60)}`;
      if (!it.q) problems.push(`${where} has no question`);
      if (!it.ex || !/\d+:\d+/.test(it.ex)) problems.push(`${where} needs an explanation with a verse reference`);
      if (it.t === 'mc') { mcs++;
        if (!Array.isArray(it.opts) || it.opts.length < 3) problems.push(`${where} needs 3+ options`);
        else { if (new Set(it.opts).size !== it.opts.length) problems.push(`${where} has duplicate options`);
          const l = it.opts.map(o => o.length), rest = Math.max(...l.slice(1)); if (l[0] > rest * 1.3 && l[0] - rest > 12) { longest++; problems.push(`${where} correct answer is clearly the longest`) }
          if (it.aud === 'kid' && it.opts.length > 3) problems.push(`${where} kids question should have 3 options`) }
        if (it.nots && it.nots.length !== it.opts.length - 1) problems.push(`${where} nots must match wrong options`) }
      if (it.t === 'tf') { tfs++; if (it.ans) tfTrue++; if (typeof it.ans !== 'boolean') problems.push(`${where} true/false answer must be true or false`) }
      if (it.t === 'order' && (!Array.isArray(it.items) || it.items.length < 3)) problems.push(`${where} order needs 3+ events`);
      if (it.t === 'map' && !PLACES.includes(it.ans)) problems.push(`${where} map answer must be one of ${PLACES.join(' ')}`);
      if (seen.has(it.q + (it.obj || ''))) problems.push(`${where} duplicate question`); seen.add(it.q + (it.obj || ''));
      if (it.aud === 'kid' && it.q && it.q.split(/\s+/).length > 16) problems.push(`${where} kids question over 16 words`);
    }
    if (c.kid < 7) problems.push(`${w}: only ${c.kid} kids questions, aim for 8–10`);
    if (c.adult < 7) problems.push(`${w}: only ${c.adult} adult questions, aim for 8–10`);
    console.log(`${L.id} ${L.title}: ${qs.length} questions (kids ${c.kid}, both ${c.both}, adults ${c.adult}; depth 1/2/3 = ${d[1]}/${d[2]}/${d[3]})`);
  }
}
console.log(`\nmc ${mcs}, correct clearly longest ${longest} · true/false ${tfTrue} true of ${tfs}${tfs && (tfTrue / tfs > .65 || tfTrue / tfs < .35) ? ' (aim for about half true)' : ''}`);
console.log(problems.length ? `\n${problems.length} problem(s):\n` + problems.join('\n') : '\nNo problems found.');
process.exitCode = problems.length ? 1 : 0;
