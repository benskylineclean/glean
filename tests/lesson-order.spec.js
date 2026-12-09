import { test, expect } from '@playwright/test';

// Lesson running order: the reading always comes first (before warm-up reviews), and the memory-verse
// steps are spread through the lesson instead of arriving back to back. Runs once (Chrome only).
test('every lesson opens with its reading, and verse steps are spread out', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'order is the same everywhere');
  await page.addInitScript(() => { localStorage.setItem('manna-proto-v1', JSON.stringify({ onboarded: true, metBarley: true, toured: true, srsTrim: 2 })) });
  await page.goto('index.html');
  await page.waitForFunction(() => typeof startLesson === 'function' && typeof LEVELS !== 'undefined');
  const bad = await page.evaluate(() => {
    const out = [];
    // a few due review cards, so warm-ups are in play
    const src = LEVELS.find(l => l.items.some(i => i.t === 'mc'));
    src.items.forEach((it, i) => { if (it.t === 'mc') S.srs[`${src.id}-${i}`] = { s: 1, due: now() - 1, last: 0 } });
    for (const l of LEVELS.filter(x => READS[x.id] || (x.verses || []).length)) {
      if (l.id === src.id) continue;
      startLesson({ level: l.id });
      const its = L.items, vs = l.verses || [];
      if (READS[l.id] && its[0].t !== 'read') out.push(`lesson ${l.id}: starts with ${its[0].t}, not the reading`);
      const isV = x => ['blank', 'build', 'type', 'speak', 'letters'].includes(x.t) && vs.includes(x.ref || x.vref);
      const pos = its.map((x, i) => isV(x) ? i : -1).filter(i => i >= 0), others = its.filter(x => !isV(x) && x.t !== 'read' && x.t !== 'respond' && !x.warm).length;
      // back-to-back verse steps only allowed when there aren't enough other steps to go between them
      if (others >= pos.length && pos.some((p, k) => k && p === pos[k - 1] + 1)) out.push(`lesson ${l.id}: verse steps back to back at ${pos.join(',')}`);
      document.querySelector('#lesson')?.remove(); document.body.style.overflow = '';
    }
    return out;
  });
  if (bad.length) console.log('\nLesson order problems:\n  ' + bad.slice(0, 40).join('\n  ') + (bad.length > 40 ? `\n  …and ${bad.length - 40} more` : ''));
  expect(bad).toEqual([]);
});
