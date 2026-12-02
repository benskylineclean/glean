// Checks a Story question-pool file (src/app/js/25p*-act*.js) without the app.
// Usage: node tools/check-pool.mjs src/app/js/25p1-act1.js
import fs from 'node:fs';
const file = process.argv[2]; const src = fs.readFileSync(file, 'utf8');
const pools = {}; const problems = [];
const mc = (q, opts, ex) => ({ t: 'mc', q, opts, ex }), tf = (q, ans, ex) => ({ t: 'tf', q, ans, ex });
const mcN = (q, opts, ex, nots) => ({ ...mc(q, opts, ex), nots }), order = (q, items, ex) => ({ t: 'order', q, items, ex });
const objQ = (obj, q, opts, ex) => ({ ...mc(q, opts, ex), obj }), explainQ = (q, opts, ex) => ({ ...mc(q, opts, ex), kick: 'Explain' });
const whereJesus = (q, opts, ex) => ({ ...mc(q, opts, ex), kick: 'Where is Jesus' });
const forKids = x => ({ ...x, aud: 'kid' }), forAdults = x => ({ ...x, aud: 'adult' }), forBoth = x => ({ ...x, aud: 'both' });
const deep = (n, x) => ({ ...x, depth: n }), minAge = (n, x) => ({ ...x, minAge: n });
const addPool = (id, items) => { (pools[id] = pools[id] || []).push(...items) };
const build = ref => ({ t: 'build', ref }), blank = (ref, words, distract) => ({ t: 'blank', ref, words, distract }), typ = ref => ({ t: 'type', ref });
const lessons = [];
const addStoryLesson = (act, afterId, lesson, more = {}) => {
  lessons.push(lesson.id);
  const w = `lesson ${lesson.id}`;
  if (!/^(creation|promise|rescue|kingdom|exile|jesus|church|newcreation)$/.test(act)) problems.push(`${w}: unknown act ${act}`);
  if (!lesson.title || !lesson.sub) problems.push(`${w}: needs title and sub`);
  const v = (lesson.verses || [])[0]; if (!v) problems.push(`${w}: needs a memory verse`);
  else if (!(more.verses || {})[v]) problems.push(`${w}: give the text of ${v} in more.verses`);
  if (!lesson.items.some(x => x.t === 'build' || x.t === 'blank')) problems.push(`${w}: needs a build or blank step for its verse`);
  if (!more.read || !/^(?:[1-3] )?[A-Z][A-Za-z]+(?: of [A-Z][a-z]+)? \d+:\d+[–-](?:\d+:)?\d+$/.test(more.read.ref || '')) problems.push(`${w}: read.ref must be a range like "Exodus 3:1–15"`);
  if (!more.respond || !more.respond.q || (more.respond.acts || []).length !== 3 || (more.respond.pray || []).length !== 3) problems.push(`${w}: respond needs q, 3 pray and 3 acts`);
  (pools[lesson.id] = pools[lesson.id] || []).push(...lesson.items.filter(x => !['build', 'blank', 'type'].includes(x.t)));
};
new Function('mc', 'tf', 'mcN', 'order', 'objQ', 'explainQ', 'whereJesus', 'forKids', 'forAdults', 'forBoth', 'deep', 'minAge', 'addPool', 'addStoryLesson', 'build', 'blank', 'typ', src)
  (mc, tf, mcN, order, objQ, explainQ, whereJesus, forKids, forAdults, forBoth, deep, minAge, addPool, addStoryLesson, build, blank, typ);
const seen = new Set();
for (const [id, items] of Object.entries(pools)) {
  const c = { kid: 0, adult: 0, both: 0 };
  for (const it of items) {
    c[it.aud || 'both']++;
    const where = `${id}: ${String(it.q || '').slice(0, 60)}`;
    if (!it.q) problems.push(`${where} has no question`);
    if (!it.ex || !/\d+:\d+/.test(it.ex)) problems.push(`${where} needs an explanation with a verse reference`);
    if (it.t === 'mc') { if (!Array.isArray(it.opts) || it.opts.length < 3) problems.push(`${where} needs 3+ options`);
      else if (new Set(it.opts).size !== it.opts.length) problems.push(`${where} has duplicate options`);
      if (it.nots && it.nots.length !== it.opts.length - 1) problems.push(`${where} nots must match wrong options`) }
    if (it.t === 'tf' && typeof it.ans !== 'boolean') problems.push(`${where} true/false answer must be true or false`);
    if (it.t === 'order' && (!Array.isArray(it.items) || it.items.length < 3)) problems.push(`${where} order needs 3+ events`);
    if (seen.has(it.q)) problems.push(`${where} duplicate question`); seen.add(it.q);
    if (it.aud === 'kid' && it.q && it.q.split(/\s+/).length > 16) problems.push(`${where} kids question over 16 words`);
  }
  console.log(`${lessons.includes(+id) ? 'NEW LESSON ' : ''}${id}: ${items.length} new (kids ${c.kid}, both ${c.both}, adults ${c.adult})`);
}
console.log(problems.length ? `\n${problems.length} problem(s):\n` + problems.join('\n') : '\nNo problems found.');
process.exitCode = problems.length ? 1 : 0;
