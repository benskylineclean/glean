/* ============ REVIEW LOAD: keep daily reviews small ============
   1. Each finished lesson saves only its key questions as review cards (CARDS_PER_LESSON):
      questions you missed come first, then a spread of the ones you got right. Every question
      still appears in the lesson itself and in extra practice. At most NEW_CARDS_PER_DAY cards are added per day;
      extra lessons that day still count for XP and streaks, they just add no review cards. Each card is reviewed about
      5 times in its first two months, so daily reviews settle near 5 × the new cards per day.
   2. A question you got right on the first try in the lesson skips the next-day review and comes back in about 3 days.
   3. At most DAILY_REVIEWS cards are due each day, oldest first. The rest wait for the next day.
      Intervals also vary by a day or so, so cards from one busy day don't all return on the same day. */
const CARDS_PER_LESSON = 3, NEW_CARDS_PER_DAY = 4, DAILY_REVIEWS = 20;
const newCardsToday = () => { const d = dayNum(now()); return S.newCards && S.newCards.d === d ? S.newCards.n : 0 };

// up or down by about 15% (at least a day once the gap is 3+ days), never shorter than a day
function jitterDays(d) { if (d < 3) return d; const j = Math.max(1, Math.round(d * .15)); return Math.max(1, d + rand(-j, j)) }

function makeCards(lv, res, today) {
  const fresh = Object.entries(res).filter(([id]) => !S.srs[id]).map(([id, ok]) => ({ id, ok, i: +id.split('-')[1] })).sort((a, b) => a.i - b.i);
  const missed = fresh.filter(x => !x.ok), right = fresh.filter(x => x.ok);
  const cap = Math.min(CARDS_PER_LESSON, Math.max(0, NEW_CARDS_PER_DAY - newCardsToday()));
  const room = Math.max(0, cap - missed.length);
  // spread the right answers across the lesson instead of taking the first few
  const spread = right.length <= room ? right : Array.from({ length: room }, (_, k) => right[Math.floor((k + .5) * right.length / room)]);
  const made = [...missed.slice(0, cap), ...spread];
  if (made.length) S.newCards = { d: dayNum(now()), n: newCardsToday() + made.length };
  made.forEach(x => {
    S.srs[x.id] = x.ok ? { s: 1, due: now() + jitterDays(INTS[1]) * DAY, last: today, lapses: 0 }
                       : { s: 0, due: now() + DAY, last: today, lapses: 1 };
  });
}

// mastery counts the lesson's saved cards (plus its verses), not every question in it
mastery = function (lv) {
  const L0 = levelOf(lv), ids = factIds(lv).filter(id => S.srs[id]), vs = (L0 && L0.verses) || [];
  const m = ids.filter(id => (S.srs[id].s || 0) >= MASTER).length + vs.filter(r => (S.verses[r] && S.verses[r].s || 0) >= MASTER).length;
  return { m, n: ids.length + vs.length };
};

// one-time trim for players who built up many cards before this change: keep each lesson's 4 most useful
function trimCards(st) {
  const by = {};
  for (const [id, r] of Object.entries(st.srs || {})) (by[id.split('-')[0]] = by[id.split('-')[0]] || []).push([id, r]);
  for (const list of Object.values(by)) if (list.length > CARDS_PER_LESSON)
    list.sort((a, b) => (b[1].lapses || 0) - (a[1].lapses || 0) || (b[1].s || 0) - (a[1].s || 0) || (+a[0].split('-')[1]) - (+b[0].split('-')[1]))
      .slice(CARDS_PER_LESSON).forEach(([id]) => delete st.srs[id]);
  st.srsTrim = 2;
}
// version 2 = trimmed to 3 cards per lesson
if (S.srsTrim !== 2) { trimCards(S); save() }

// count reviews done today, and vary each new gap a little
const revToday = () => { const d = dayNum(now()); return S.revDay && S.revDay.d === d ? S.revDay.n : 0 };
let SRS_VER = 0, reviewsWaiting = () => 0;
{
  const sched0 = schedule;
  schedule = function (rec, ok) {
    const today = dayNum(now()), counts = rec && rec.due <= now() && rec.last !== today && !Object.values(S.mem || {}).includes(rec);
    const before = rec && rec.s;
    sched0(rec, ok); SRS_VER++;
    if (counts) { S.revDay = { d: today, n: revToday() + 1 } }
    if (rec && ok && rec.last === today && rec.s !== before && rec.s > 0) rec.due = now() + jitterDays(INTS[rec.s]) * DAY;
  };
}

// today's allotment: the oldest due cards, up to what's left of today's limit
{
  const facts0 = dueFactIds, verses0 = dueVerseRefs;
  let key = '', pick = null;
  function allot() {
    const k = [SRS_VER, Object.keys(S.srs).length, Object.keys(S.verses).length, revToday(), Math.floor(now() / 6e4), S.learner, S.ageBand].join('|');
    if (k === key && pick) return pick;
    const all = [...facts0().map(id => ({ id, f: 1, due: S.srs[id].due })), ...verses0().map(r => ({ id: r, f: 0, due: S.verses[r].due }))]
      .sort((a, b) => a.due - b.due).slice(0, Math.max(0, DAILY_REVIEWS - revToday()));
    pick = { f: new Set(all.filter(x => x.f).map(x => x.id)), v: new Set(all.filter(x => !x.f).map(x => x.id)), waiting: 0 };
    pick.waiting = facts0().length + verses0().length - all.length; key = k; return pick;
  }
  dueFactIds = function (lv) { const p = allot(); return lv ? facts0(lv).filter(id => p.f.has(id)) : [...p.f] };
  dueVerseRefs = function (lv) { const p = allot(); return lv ? verses0(lv).filter(r => p.v.has(r)) : [...p.v] };
  // cards past today's limit, shown on the Practice screen so the number isn't a surprise
  reviewsWaiting = () => allot().waiting;
}
