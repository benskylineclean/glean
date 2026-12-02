/* ============ STORY SECTIONS ARE "PARTS", NOT "ACTS" ============
   "Act 7 · The Church" was easy to confuse with the book of Acts, so the 8 Story sections are shown as
   "Part 1 … Part 8". Content files still say "Act N" internally (and look sections up by it while loading),
   so the visible labels are renamed here, once everything has loaded. */
{
  const toPart = s => typeof s === 'string' ? s.replace(/\bAct ([1-8])\b/g, 'Part $1').replace(/\bACT ([1-8])\b/g, 'PART $1') : s;
  for (const t of TRACKS) t.era = toPart(t.era);
  for (const l of LEVELS) { if (l.tier) l.tier = toPart(l.tier); if (l.sub) l.sub = toPart(l.sub) }
  for (const k of Object.keys(TRACK_FINAL)) { const f = TRACK_FINAL[k]; if (f) { f.title = toPart(f.title); f.line = toPart(f.line) } }
  for (const k of Object.keys(TRACK_UNITS)) { const f0 = TRACK_UNITS[k]; TRACK_UNITS[k] = function () { return f0.apply(this, arguments).map(u => ({ ...u, title: toPart(u.title), sub: toPart(u.sub) })) } }
  for (const t of TROPHIES) { t.d = toPart(t.d); t.n = toPart(t.n) }
  // explanations and question text that mention a section by number
  for (const l of LEVELS) for (const it of l.items || []) for (const f of ['q', 'ex']) if (typeof it[f] === 'string' && /\bAct [1-8]\b/.test(it[f])) it[f] = toPart(it[f]);
}
