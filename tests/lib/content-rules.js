// Content rules for every lesson, checked inside the running app (window globals: LEVELS, VERSES, TRACK_UNITS).
// Returns a list of problems as readable strings; an empty list means the content is good.
// Used by tests/content.spec.js. Keep each rule small and explain why it exists.
export function checkContent() {
  const out = [], seenIds = new Set(), chests = new Map();
  const str = v => typeof v === 'string' && v.trim().length > 0;
  const where = (l, i) => `lesson ${l.id} “${l.title}”${i == null ? '' : ` item ${i + 1}`}`;
  // curly quotes must open and close in pairs
  const quotesOk = s => (s.match(/“/g) || []).length === (s.match(/”/g) || []).length;
  // question and answer text we wrote ourselves (scripture quotes live in VERSES and are exempt)
  const prose = it => [it.q, it.ex, ...(Array.isArray(it.opts) ? it.opts : []), ...(Array.isArray(it.nots) ? it.nots : [])].filter(str);

  for (const l of LEVELS) {
    if (seenIds.has(l.id)) out.push(`duplicate lesson id ${l.id}`); seenIds.add(l.id);
    if (!str(l.title)) out.push(`${where(l)}: no title`);
    if (!Array.isArray(l.items) || !l.items.length) { out.push(`${where(l)}: no items`); continue }
    for (const r of l.verses || []) if (!VERSES[r]) out.push(`${where(l)}: memory verse “${r}” has no text`);
    l.items.forEach((it, i) => {
      const w = where(l, i);
      if (it.t === 'mc') {
        if (!str(it.q)) out.push(`${w}: question has no text`);
        if (!Array.isArray(it.opts) || it.opts.length < 2) out.push(`${w}: needs at least 2 answer choices`);
        else {
          if (!it.opts.every(str)) out.push(`${w}: an answer choice is empty`);
          if (new Set(it.opts.map(o => String(o).trim().toLowerCase())).size !== it.opts.length) out.push(`${w}: two answer choices are the same`);
          it.opts.forEach(o => { if (/[,;:—]\s*$/.test(o)) out.push(`${w}: answer “${o}” ends in a stray , ; : or —`) });
        }
      }
      if (it.t === 'tf') {
        if (!str(it.q)) out.push(`${w}: statement has no text`);
        if (typeof it.ans !== 'boolean') out.push(`${w}: true/false answer must be true or false`);
      }
      if (it.t === 'order' && (!Array.isArray(it.items) || it.items.length < 2)) out.push(`${w}: timeline needs at least 2 events`);
      if (['blank', 'build', 'type', 'speak'].includes(it.t) && it.ref && !VERSES[it.ref]) out.push(`${w}: verse “${it.ref}” has no text`);
      if (it.t === 'blank' && Array.isArray(it.words) && VERSES[it.ref]) {
        const text = VERSES[it.ref].toLowerCase();
        it.words.forEach(x => { if (!text.includes(String(x).toLowerCase())) out.push(`${w}: blank word “${x}” is not in ${it.ref}`) });
      }
      if (str(it.q) && /^[a-z]/.test(it.q.trim())) out.push(`${w}: question starts with a lowercase letter`);
      prose(it).forEach(s => { if (!quotesOk(s)) out.push(`${w}: unbalanced “quotes” in “${s.slice(0, 60)}…”`) });
    });
  }
  // every unit's chest needs its own id, or two chests share one "opened" flag
  for (const [k, f] of Object.entries(TRACK_UNITS)) {
    let units = []; try { units = f() || [] } catch (e) { out.push(`track ${k}: units failed to load (${e.message})`) }
    for (const u of units) {
      for (const id of u.levels || []) if (!seenIds.has(id)) out.push(`track ${k}: unit “${u.title}” lists missing lesson ${id}`);
      if (u.chest && u.chest.id) { if (chests.has(u.chest.id) && chests.get(u.chest.id) !== k + u.n) out.push(`chest id ${u.chest.id} is used twice (${chests.get(u.chest.id)} and ${k} unit ${u.n})`); chests.set(u.chest.id, k + u.n) }
    }
  }
  return out;
}
// Book side quests (lesson ids 4000 and up) follow the newer house style: no em dashes in our own text.
export function checkBookStyle() {
  const out = [];
  for (const l of LEVELS.filter(x => x.id >= 4000 && x.id < 100000)) l.items.forEach((it, i) => {
    [it.q, it.ex, ...(it.opts || [])].filter(s => typeof s === 'string').forEach(s => {
      // em dashes inside a quoted scripture “…” are allowed
      if (s.replace(/“[^”]*”/g, '').includes('—')) out.push(`lesson ${l.id} item ${i + 1}: em dash in “${s.slice(0, 60)}…”`);
    });
  });
  return out;
}
