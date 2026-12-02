/* ============ MORE STREAKS: golden days, weekly streak, perfect lessons ============
   The daily streak (any lesson or memory verse) stays the one main streak. On top of it:
   · Golden day: a lesson (or review) AND a memory-verse session on the same day. The flame turns gold, the calendar marks it,
     and golden days in a row earn rewards at 7, 30 and 100. A rest day never breaks the golden run.
   · Weekly streak: weeks (Sunday to Saturday) with study on at least 4 days. Gentler: one missed day doesn't reset it.
   · Perfect lessons: lessons in a row with no mistakes (reviews don't count either way). Bonus talents at 3, 5 and 10. */
const GOLD_MILES = [[7, 50], [30, 150], [100, 400]], WEEK_GOAL = 4, PERFECT_MILES = [[3, 15], [5, 30], [10, 75]];
const dayList = k => (S[k] = S[k] || []);
const isGolden = d => (S.lessonDays || []).includes(d) && (S.verseDays || []).includes(d);
const isRestDay = d => S.restDay != null && weekday(d) === S.restDay;
function goldRun(from) { // golden days in a row ending at `from` (today counts once it's golden; otherwise count from yesterday)
  let d = from, n = 0; if (!isGolden(d)) d--;
  while (true) { if (isGolden(d)) { n++; d-- } else if (isRestDay(d) && n) d--; else break }
  return n;
}
function markDay(kind) {
  const today = dayNum(now()), list = dayList(kind === 'lesson' ? 'lessonDays' : 'verseDays'), was = isGolden(today);
  if (!list.includes(today)) list.push(today);
  if (!was && isGolden(today)) {
    const run = goldRun(today); S.goldBest = Math.max(S.goldBest || 0, run); S.goldClaimed = S.goldClaimed || [];
    const mile = GOLD_MILES.find(([n]) => n === run && !S.goldClaimed.includes(n));
    if (mile) { S.goldClaimed.push(mile[0]); S.gems += mile[1] }
    save();
    setTimeout(() => { toast(mile ? `${run} golden days in a row! +${mile[1]} talents` : `Golden day! Lesson and memory verse both done${run > 1 ? ` · ${run} in a row` : ''}.`); SFX.coin && SFX.coin() }, 1400);
  } else save();
}
const weekOf = d => Math.floor((d + 4) / 7);           // weeks run Sunday to Saturday, like the calendar
function weekCount(w) { const act = new Set([...(S.days || []), ...(S.graceDays || [])]); let n = 0; for (let d = w * 7 - 4; d < w * 7 + 3; d++) if (act.has(d)) n++; return n }
function weekStreak() { const w = weekOf(dayNum(now())); let n = weekCount(w) >= WEEK_GOAL ? 1 : 0; for (let k = w - 1; weekCount(k) >= WEEK_GOAL; k--) n++; return n }

// lessons and reviews mark a lesson day; perfect lessons build a run
{ const f0 = finish; finish = function () {
    const lesson = typeof L !== 'undefined' && L && !L.rescue, review = lesson && L.review, perfect = lesson && L.wrongs === 0;
    const out = f0.apply(this, arguments);
    if (!lesson) return out;
    markDay('lesson');
    if (!review) {
      S.perfRun = perfect ? (S.perfRun || 0) + 1 : 0; S.perfBest = Math.max(S.perfBest || 0, S.perfRun);
      const mile = perfect && PERFECT_MILES.find(([n]) => n === S.perfRun); if (mile) S.gems += mile[1]; save();
      const pf = $('#lesson .perfect');
      if (pf && S.perfRun > 1) pf.insertAdjacentHTML('afterend', `<span class="perfect run">${S.perfRun} perfect lessons in a row!${mile ? ` +${mile[1]} talents` : ''}</span>`);
    }
    return out } }
// a finished memory-verse session marks a verse day
{ const m0 = memEnd; memEnd = function () { markDay('verse'); return m0.apply(this, arguments) } }

// gold flame in the top bar on golden days
{ const r0 = render; render = function () { const out = r0.apply(this, arguments); const f = $('#stStreak'); if (f) f.classList.toggle('golden', isGolden(dayNum(now()))); return out } }

// the streak page: a "More streaks" section (golden days are marked on the calendar by streakPage itself)
{ const s0 = streakPage; streakPage = function () {
    s0.apply(this, arguments);
    const ov = $('#streakov'); if (!ov) return;
    const today = dayNum(now()), gRun = goldRun(today), wk = weekStreak(), thisWeek = weekCount(weekOf(today));
    const lessonToday = (S.lessonDays || []).includes(today), verseToday = (S.verseDays || []).includes(today);
    const nextGold = GOLD_MILES.find(([n]) => n > gRun), nextPerf = PERFECT_MILES.find(([n]) => n > (S.perfRun || 0));
    const tiles = $('.st-tiles', ov); if (!tiles) return;
    tiles.insertAdjacentHTML('afterend', `<h3 class="label" style="margin:6px 0 0">More streaks</h3><div class="more-st">
      <div class="ms gold"><span class="ms-ic">${I.flame}</span><div><b>${gRun} golden day${gRun === 1 ? '' : 's'} in a row</b>
        <small>Do a lesson <i>and</i> a memory verse on the same day. Today: lesson ${lessonToday ? '✓' : '·'} · verse ${verseToday ? '✓' : '·'}${nextGold ? ` · ${nextGold[0] - gRun} to go for +${nextGold[1]} talents` : ''}. Best: ${S.goldBest || 0}.</small></div></div>
      <div class="ms week"><span class="ms-ic">${I.star}</span><div><b>${wk} week${wk === 1 ? '' : 's'} in a row</b>
        <small>Study on ${WEEK_GOAL} days in a week (Sunday to Saturday). This week: ${Math.min(thisWeek, 7)} of ${WEEK_GOAL}${thisWeek >= WEEK_GOAL ? ' ✓' : ''}. One missed day won't break it.</small></div></div>
      <div class="ms perf"><span class="ms-ic">${I.check || I.star}</span><div><b>${S.perfRun || 0} perfect lesson${(S.perfRun || 0) === 1 ? '' : 's'} in a row</b>
        <small>Finish lessons with no mistakes.${nextPerf ? ` ${nextPerf[0] - (S.perfRun || 0)} more for +${nextPerf[1]} talents.` : ''} Best: ${S.perfBest || 0}.</small></div></div></div>`);
  } }
