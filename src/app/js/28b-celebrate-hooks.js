/* ============ where each celebration plays ============ */
(function () {
  // Part numbers of the main Story (shown as "Part N" with a wax seal); every other finished track is a book
  const PART_NO = { creation: 1, promise: 2, rescue: 3, kingdom: 4, exile: 5, jesus: 6, church: 7, newcreation: 8 };
  const BOOK_KEYS = ['genesis', 'exodus', 'matthew', 'mark', 'luke', 'john'];
  const partName = n => { const t = (typeof TRACKS !== 'undefined' && TRACKS[n - 1]) || {}; return t.name || '' };

  /* ---- level up: the sun rises, then the usual rewards screen ---- */
  { const ls0 = levelScreen; levelScreen = function (lv) {
    celebrate('level', { n: lv + 1, from: lv, name: LEVEL_N[lv], perk: (() => { try { const r = lvReward(lv); return `+${r.t} talents${r.scroll ? ' · a Golden Scroll' : ''}${r.boost ? ` · Double XP ×${r.boost}` : ''}` } catch (e) { return '' } })() });
    return ls0.apply(this, arguments) } }

  /* ---- a finished Part of the Story or a finished book ---- */
  function trackCheck() {
    if (typeof TRACK_UNITS === 'undefined' || typeof trackDone !== 'function') return;
    const seen = S.celebTracks || (S.celebTracks = {}), first = !S.celebInit;
    for (const k of Object.keys(TRACK_UNITS)) {
      let done = false; try { done = trackLevels(k).length > 0 && trackDone(k) } catch (e) {}
      if (!done || seen[k]) continue; seen[k] = dayNum(now());
      if (first) continue;   // finished before this update: no surprise parade
      const F = (TRACK_FINAL || {})[k] || {}, name = TRACK_NAMES[k] || k;
      if (PART_NO[k]) { const n = PART_NO[k], nx = partName(n + 1);
        celebrate('part', { kicker: `Part ${n} complete`, title: partName(n) || name, line: F.line || '', seal: n, next: nx ? `Part ${n + 1} · ${nx}` : '' }) }
      else if (BOOK_KEYS.includes(k)) celebrate('book', { title: name, line: F.line || 'Every lesson finished. Well done, good and faithful learner!' });
      else celebrate('title', { kicker: 'Topic explored', title: name, line: 'You worked through every lesson. “Always be prepared to give an answer” (1 Peter 3:15).' });
    }
    if (first) S.celebInit = 1; save();
  }

  /* ---- a flawless lesson (the first one each day, so it stays special) ---- */
  { const f0 = finish; finish = function () {
    const perfect = L && !L.review && !L.bonus && !L.final && L.wrongs === 0 && (L.items || []).length >= 5;
    const r = f0.apply(this, arguments);
    if (perfect && S.perfectDay !== dayNum(now())) { S.perfectDay = dayNum(now()); save(); setTimeout(() => celebrate('perfect', { line: pick(['Not a single mistake. “Your word is a lamp to my feet” (Psalm 119:105).', 'Every answer right. Barley is doing a happy dance!', 'A perfect lesson. You really know this!']) }), 900) }
    setTimeout(() => trackCheck(), 1400);
    return r } }
  { const r0 = render; let t = 0; render = function () { const r = r0.apply(this, arguments); clearTimeout(t); t = setTimeout(() => { try { if (!$('#lesson')) trackCheck() } catch (e) {} }, 800); return r } }

  /* ---- trophies: the first two get their own moment, any more just a toast ---- */
  trophyTick = function () {
    // a learner who has never had trophies tracked gets their past ones filed quietly, not a parade on opening the app
    const quiet = !S.trophies; S.trophies = S.trophies || {}; const fresh = [];
    for (const t of TROPHIES) { if (!S.trophies[t.id]) { let ok = false; try { ok = t.t() } catch (e) {} if (ok) { S.trophies[t.id] = dayNum(now()); fresh.push(t) } } }
    if (fresh.length && quiet) { save(); return fresh }
    if (fresh.length) { save();
      fresh.forEach((t, i) => setTimeout(() => {
        if (i < 2) celebrate('trophy', { name: t.n, line: t.d, ref: t.ref, c: t.c, icon: (() => { try { return trophySVG ? trophySVG(t, true) : '' } catch (e) { return '' } })() });
        else { toast(`Trophy earned: ${t.n}!`); SFX.coin() } }, 1200 + i * 400)) }
    return fresh };

  /* ---- a character card upgraded ---- */
  { const t0 = toast; toast = function (msg) {
    const m = /^(.+) is now Level (\d+)!$/.exec(String(msg || ''));
    if (m) { const c = (typeof CHARS !== 'undefined' ? CHARS : []).find(x => x.n === m[1]); let art = '';
      try { if (c) art = charMedal(c.id) } catch (e) {}
      celebrate('card', { name: m[1], stars: +m[2], art, title: `${m[1]} is now Level ${m[2]}!`, line: 'A stronger card means a bigger XP bonus.' }); return }
    return t0.apply(this, arguments) } }

  /* ---- verses memorized: each one written out in gold ---- */
  { const me0 = memEnd; memEnd = function () {
    const refs = (MV && MV.memorized) ? MV.memorized.slice() : []; if (MV) MV.memorized = [];
    const r = me0.apply(this, arguments);
    refs.forEach((ref, i) => setTimeout(() => celebrate('verse', { text: memText(ref), ref, btn: `${memorizedCount()} verse${memorizedCount() === 1 ? '' : 's'} memorized` }), 700 + i * 100));
    return r } }

  /* ---- a trial won: trumpets and a banner ---- */
  new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) {
    if (!(n instanceof HTMLElement) || !n.classList.contains('tr-end')) continue;
    const h = $('.tr-end-card h2', n), t = h ? h.textContent.trim() : '';
    if (t && !/^Not this time|^Score/i.test(t) && $('.tr-reward, .mascot', n)) celebrate('victory', { title: t, line: ($('.tr-end-card p', n) || {}).textContent || '' });
  } }).observe(document.body, { childList: true, subtree: true });

  window.GCELEB = { celebrate, trackCheck };
})();
