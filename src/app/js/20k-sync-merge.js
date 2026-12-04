/* ============ SYNC: combine progress instead of picking one copy ============
   Before, syncing kept whichever copy of a profile was saved last and dropped the other. Any save stamps the copy as
   newest (even an automatic one when the app opens), so an out-of-date phone or browser could replace real progress.
   Now the two copies are merged: finished lessons, XP, cards, verses, review cards, chapters read, journal, beliefs and
   streak history are combined, keeping the best of each. Settings and spendable things (talents, hearts) come from the
   newer copy. A deliberate Reset still wins (mergeBundles already handles that through _reset). */
function mergeState(newer, older) {
  if (!newer || !older) return newer || older;
  const r = { ...newer };
  const uni = (a, b) => [...new Set([...(a || []), ...(b || [])])];
  const maxNum = k => { r[k] = Math.max(+newer[k] || 0, +older[k] || 0) };
  const perKeyMax = k => { const o = { ...(older[k] || {}) }; for (const [id, v] of Object.entries(newer[k] || {})) o[id] = Math.max(+v || 0, +o[id] || 0); r[k] = o };
  const perKeyBest = (k, score) => { const o = { ...(older[k] || {}) }; for (const [id, v] of Object.entries(newer[k] || {})) { const w = o[id]; o[id] = !w || score(v) >= score(w) ? v : w } r[k] = o };
  // lessons and history
  r.done = uni(newer.done, older.done);
  for (const k of ['days', 'graceDays', 'lessonDays', 'verseDays']) r[k] = uni(newer[k], older[k]).sort((a, b) => a - b);
  for (const k of ['setsClaimed', 'goldClaimed', 'starSets']) if (newer[k] || older[k]) r[k] = uni(newer[k], older[k]);
  for (const k of ['xp', 'lessons', 'best', 'goldBest', 'perfBest', 'drillBest']) maxNum(k);
  // collection
  perKeyMax('cards'); perKeyMax('cardLv'); perKeyMax('cardMem');
  // memory: keep the more advanced record of each card/verse
  const rec = v => ((+(v && v.s) || 0) * 1e6) + (+(v && v.last) || 0);
  perKeyBest('srs', rec); perKeyBest('verses', rec); perKeyBest('mem', rec);
  // a copy that already trimmed its review cards to each lesson's key questions keeps them trimmed
  if ((newer.srsTrim || older.srsTrim) && typeof trimCards === 'function') trimCards(r);
  // chapters read
  { const lib = { ...(older.lib || {}) }; for (const [b, ch] of Object.entries(newer.lib || {})) lib[b] = uni(ch, lib[b]).sort((x, y) => x - y); r.lib = lib }
  // journal: everything from both, newest first
  { const seen = new Set(), j = []; for (const e of [...(newer.journal || []), ...(older.journal || [])]) { const id = e && e.t + '|' + (e.lv || ''); if (e && !seen.has(id)) { seen.add(id); j.push(e) } } r.journal = j.sort((a, b) => b.t - a.t) }
  // belief answers: newest answer per topic
  perKeyBest('beliefs', v => +(v && v.at) || 0);
  // seen/unlocked flags and trophies: union
  for (const k of ['seenBook', 'stepsSeen', 'pathOpen', 'tro', 'finals', 'seenMoments']) if (newer[k] || older[k]) r[k] = { ...(older[k] || {}), ...(newer[k] || {}) };
  if (newer.finals || older.finals) { const f = { ...(older.finals || {}) }; for (const [id, v] of Object.entries(newer.finals || {})) f[id] = !f[id] || (+v.best || 0) >= (+f[id].best || 0) ? v : f[id]; r.finals = f }
  // streak: the copy that studied most recently knows the current streak
  if ((+older.lastDay || 0) > (+newer.lastDay || 0)) { r.streak = older.streak; r.lastDay = older.lastDay }
  else if ((+older.lastDay || 0) === (+newer.lastDay || 0)) r.streak = Math.max(+newer.streak || 0, +older.streak || 0);
  r._t = Math.max(+newer._t || 0, +older._t || 0);
  return r;
}
{ const m0 = mergeBundles; mergeBundles = function (local, remote, firstHere) {
    const out = m0.apply(this, arguments);
    for (const k of Object.keys(out.states)) {
      const a = local.states[k], b = remote.states[k]; if (!a || !b) continue;
      const ra = +a._reset || 0, rb = +b._reset || 0;
      if ((rb > ra && rb > (+a._t || 0)) || (ra > rb && ra > (+b._t || 0))) continue;   // a deliberate reset wins, as before
      const newer = (+a._t || 0) >= (+b._t || 0) ? a : b, older = newer === a ? b : a;
      out.states[k] = mergeState(newer, older);
    }
    return out } }
