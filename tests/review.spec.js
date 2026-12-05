import { test, expect } from '@playwright/test';

// Review (spaced repetition) rules, checked in the real app with a throwaway player.
// Runs once (Chrome only): the logic doesn't depend on the phone.
test.beforeEach(async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'logic is the same everywhere');
  await page.addInitScript(() => { localStorage.setItem('manna-proto-v1', JSON.stringify({ onboarded: true, metBarley: true, toured: true, srsTrim: 1 })) });
  await page.goto('index.html');
  await page.waitForFunction(() => typeof makeCards === 'function' && typeof LEVELS !== 'undefined');
  // a clean player for each test, and a repeatable "random"
  await page.evaluate(() => {
    S = Object.assign(fresh(), { onboarded: true, metBarley: true, toured: true, srsTrim: 1 });
    let seed = 7; Math.random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    window.qLessons = LEVELS.filter(l => l.id >= 4000 && l.id < 100000 && l.items.filter(i => (i.t === 'mc' || i.t === 'tf') && i.aud !== 'kid').length >= 6).map(l => l.id);
    window.finish = (lv, rightRate = .85) => {
      const res = {}; levelOf(lv).items.forEach((it, i) => { if ((it.t === 'mc' || it.t === 'tf') && it.aud !== 'kid') res[`${lv}-${i}`] = Math.random() < rightRate });
      if (!S.done.includes(lv)) S.done.push(lv); makeCards(lv, res, dayNum(now()));
    };
  });
});

test('a right answer on a new day moves a card up; same-day repeats and early practice do not', async ({ page }) => {
  const r = await page.evaluate(() => {
    const rec = { s: 1, due: now() - 1, last: dayNum(now()) - 3 };
    schedule(rec, true); const after = { s: rec.s, days: Math.round((rec.due - now()) / DAY) };
    schedule(rec, true); const again = rec.s;
    S.dayOffset = 1; schedule(rec, true); const early = rec.s; S.dayOffset = 0;
    return { after, again, early };
  });
  expect(r.after.s).toBe(2);
  expect(r.after.days).toBeGreaterThanOrEqual(6); expect(r.after.days).toBeLessThanOrEqual(8); // 7 days, give or take one
  expect(r.again).toBe(2);
  expect(r.early).toBe(2);
});

test('a miss drops a card two stages and brings it back tomorrow', async ({ page }) => {
  const r = await page.evaluate(() => { const rec = { s: 4, due: now() - 1, last: 0 }; schedule(rec, false); return { s: rec.s, hours: (rec.due - now()) / 36e5, lapses: rec.lapses } });
  expect(r.s).toBe(2); expect(Math.round(r.hours)).toBe(24); expect(r.lapses).toBe(1);
});

test('a finished lesson saves 3 cards: misses first, right answers skip the next-day review', async ({ page }) => {
  const r = await page.evaluate(() => {
    const lv = qLessons[0], res = {}; let n = 0;
    levelOf(lv).items.forEach((it, i) => { if (it.t === 'mc' || it.t === 'tf') res[`${lv}-${i}`] = n++ !== 1 });
    makeCards(lv, res, dayNum(now()));
    return Object.entries(S.srs).map(([id, c]) => ({ id, right: res[id], s: c.s, days: (c.due - now()) / DAY }));
  });
  expect(r).toHaveLength(3);
  const missed = r.filter(c => !c.right), right = r.filter(c => c.right);
  expect(missed).toHaveLength(1);
  expect(missed[0].s).toBe(0); expect(Math.round(missed[0].days)).toBe(1);
  right.forEach(c => { expect(c.s).toBe(1); expect(c.days).toBeGreaterThanOrEqual(1.9) });
});

test('no more than 20 reviews a day, oldest first', async ({ page }) => {
  const r = await page.evaluate(() => {
    qLessons.slice(0, 12).forEach((lv, k) => levelOf(lv).items.forEach((it, i) => { if ((it.t === 'mc' || it.t === 'tf') && it.aud !== 'kid') S.srs[`${lv}-${i}`] = { s: 0, due: now() - (k * 50 + i) * 6e4, last: 0 } }));
    const total = Object.keys(S.srs).length, picked = dueFactIds();
    const oldestFirst = Math.max(...picked.map(id => S.srs[id].due)) <= Math.min(...Object.keys(S.srs).filter(id => !picked.includes(id)).map(id => S.srs[id].due));
    picked.slice(0, 15).forEach(id => schedule(S.srs[id], true));
    return { total, due: picked.length, oldestFirst, left: dueCount(), waiting: reviewsWaiting() };
  });
  expect(r.total).toBeGreaterThan(20);
  expect(r.due).toBe(20);
  expect(r.oldestFirst).toBe(true);
  expect(r.left).toBe(5);
});

test('review sessions never drop due cards, even for young children', async ({ page }) => {
  for (const band of ['adult', 'k4', 'k7']) {
    const r = await page.evaluate(band => {
      S.learner = band === 'adult' ? 'adult' : 'kid'; S.ageBand = band; S.srs = {}; S.revDay = null;
      qLessons.slice(0, 6).forEach(lv => levelOf(lv).items.forEach((it, i) => { if ((it.t === 'mc' || it.t === 'tf') && it.aud !== 'adult') S.srs[`${lv}-${i}`] = { s: 0, due: now() - 1, last: 0 } }));
      const due = dueFactIds().length; startReview();
      const shown = L.items.filter(i => i.srsId).length; document.querySelector('#lesson')?.remove();
      return { due, shown };
    }, band);
    expect(r.shown, `${band}: cards shown`).toBe(Math.min(9, r.due));
  }
});

test('no more than 4 new cards a day, however many lessons you finish', async ({ page }) => {
  const n = await page.evaluate(() => { qLessons.slice(0, 5).forEach(lv => finish(lv)); return Object.keys(S.srs).length });
  expect(n).toBe(4);
});

test('trimming keeps each lesson’s 3 most useful cards', async ({ page }) => {
  const kept = await page.evaluate(() => {
    const st = { srs: {} }; for (let i = 0; i < 10; i++) st.srs[`4201-${i}`] = { s: i % 4, due: 0, last: 0, lapses: i === 9 ? 2 : 0 };
    trimCards(st); return Object.keys(st.srs).sort();
  });
  expect(kept).toEqual(['4201-3', '4201-7', '4201-9']);
});

// Plays 90 days as two kinds of player and checks the daily review load stays small.
test('90-day simulation: daily reviews stay manageable', async ({ page }) => {
  const sim = await page.evaluate(() => {
    const run = (perDay, days = 90) => {
      S.srs = {}; S.revDay = null; S.done = []; let next = 0; const load = [];
      for (let d = 0; d < days; d++) {
        S.dayOffset = d; S.newCards = null;
        load.push(dueCount());
        // review everything due today (90% right); the daily limit stops it at 20
        let guard = 0; while (dueCount() && guard++ < 50) for (const id of dueFactIds()) schedule(S.srs[id], Math.random() < .9);
        for (let k = 0; k < perDay; k++) finish(qLessons[next++ % qLessons.length]);
      }
      S.dayOffset = 0;
      const late = load.slice(30), avg = late.reduce((a, b) => a + b, 0) / late.length;
      return { max: Math.max(...load), avgAfterMonth: Math.round(avg * 10) / 10, waitingAtEnd: (S.dayOffset = days, reviewsWaiting()), weekly: load.filter((_, i) => i % 7 === 0) };
    };
    return { casual: run(1), heavy: run(4) };
  });
  console.log(`\nReview load over 90 days (cards due each day, sampled weekly):\n  1 lesson/day:  ${sim.casual.weekly.join(' ')}  (avg after day 30: ${sim.casual.avgAfterMonth})\n  4 lessons/day: ${sim.heavy.weekly.join(' ')}  (avg after day 30: ${sim.heavy.avgAfterMonth}, waiting at end: ${sim.heavy.waitingAtEnd})`);
  expect(sim.casual.max).toBeLessThanOrEqual(20);
  expect(sim.heavy.max).toBeLessThanOrEqual(20);
  expect(sim.casual.avgAfterMonth).toBeLessThanOrEqual(16);
  // heavy players must not build an endless backlog: no more than about 3 days' worth waiting
  expect(sim.heavy.waitingAtEnd).toBeLessThanOrEqual(60);
});
