import { test, expect } from '@playwright/test';

// A returning player partway through the Story path, with a few cards and Moses as companion.
const PLAYER = {
  onboarded: true, metBarley: true, toured: true, tourDue: false, path: 'events', track: 'jesus',
  cards: { peter: 3, andrew: 1, mary: 3, moses: 3, david: 1, ruth: 4, abraham: 1, isaac: 1, jacob: 1, josephg: 2, magi: 1, samuel: 1, aaron: 2 },
  cardLv: { moses: 3, ruth: 5, peter: 2 }, companion: 'moses', done: [1, 2, 3, 4, 5, 6, 7, 8, 501], fold: { q: true, ev: true }
};

// vibrate needs a real tap; Playwright's bundled Chromium has no AAC decoder for the .mp4 sound effects (phones do)
const NOISE = [/navigator\.vibrate/i, /favicon/i, /Unable to decode audio data/i];

async function boot(page, state = PLAYER, { still = false } = {}) {
  const errors = [];
  // screenshot tests turn on "reduce motion", which keeps Barley's idle rig (blinks, ear twitches, head sway) and the
  // characters' poses perfectly still, so every run captures the same frame
  if (still) await page.emulateMedia({ reducedMotion: 'reduce' });
  page.on('pageerror', e => { if (!NOISE.some(r => r.test(String(e)))) errors.push(String(e)) });
  page.on('console', m => { if (m.type() === 'error' && !NOISE.some(r => r.test(m.text()))) errors.push(m.text()) });
  if (state) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { localStorage.setItem('manna-proto-v1', s); sessionStorage.setItem('seeded', '1') } }, JSON.stringify(state));
  await page.goto('index.html');
  return errors;
}

test('the path loads with Barley, the cast and your companion', async ({ page }) => {
  const errors = await boot(page);
  await expect(page.locator('.is-cur')).toBeVisible();
  await expect(page.locator('#main .buddy')).toHaveCount(1);
  await expect(page.locator('#main .comp svg.cf')).toHaveCount(1);
  expect(await page.locator('#main .wm-ch svg.cf').count()).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('a brand-new player can open the app without errors', async ({ page }) => {
  const errors = await boot(page, null);
  await page.waitForTimeout(2500);
  expect(await page.locator('button:visible').count()).toBeGreaterThan(0);
  expect(errors).toEqual([]);
});

test('a lesson starts, and answering gives feedback', async ({ page }) => {
  const errors = await boot(page);
  await page.locator('.is-cur').click();
  await page.locator('#jgo').click();
  await expect(page.locator('#lb')).toBeVisible();
  // answer whatever kind of question comes first: pick an option if there is one, then Check
  const opt = page.locator('#lb .opt:not([disabled])').first();
  if (await opt.count()) {
    await opt.click();
    await page.locator('#check').click();
    await expect(page.locator('#lb')).toHaveClass(/is-(right|wrong)/);
  }
  expect(errors).toEqual([]);
});

test('an opened chest shows its whole lid', async ({ page }) => {
  await boot(page);
  await expect(page.locator('.is-cur')).toBeVisible();
  const overflow = await page.evaluate(() => {
    const d = document.createElement('div'); d.innerHTML = chestSVG('legendary', true); document.body.appendChild(d);
    return getComputedStyle(d.querySelector('.chest-svg')).overflow;
  });
  expect(overflow).toBe('visible');
});

test('every character turns its arms and head on real joints, and reactions clean up', async ({ page }) => {
  await boot(page);
  await expect(page.locator('.is-cur')).toBeVisible();
  const bad = await page.evaluate(async () => {
    const out = [], box = document.createElement('div'); document.body.appendChild(box);
    box.innerHTML = CHARS.map(c => charFull(c.id)).join('');
    for (const svg of box.querySelectorAll('svg.cf')) {
      const id = svg.dataset.cid, r = getComputedStyle(svg.querySelector('.cf-arm.r')), l = getComputedStyle(svg.querySelector('.cf-arm.l'));
      if (r.transformBox !== 'view-box' || !r.transformOrigin.startsWith('61px 75.5px')) out.push(id + ' right arm ' + r.transformOrigin);
      if (l.transformBox !== 'view-box' || !l.transformOrigin.startsWith('39px 75.5px')) out.push(id + ' left arm ' + l.transformOrigin);
    }
    // a wave on a posed path character restores its pose and leaves no stray transforms
    const w = document.querySelector('#main .wm-ch[data-ch]');
    if (w) {
      const v = w.querySelector('svg.cf'), before = w.className.split(/\s+/).filter(c => /^act-/.test(c));
      const tl = RIG.react(v, 'wave'); if (tl) tl.progress(1);
      const after = w.className.split(/\s+/).filter(c => /^act-/.test(c));
      if (before.join() !== after.join()) out.push('pose not restored: ' + before + ' -> ' + after);
      if ([...v.querySelectorAll('.rg-body,.rg-head,.rg-arm')].some(g => g.getAttribute('transform'))) out.push('transform left behind');
    }
    box.remove(); return out;
  });
  expect(bad).toEqual([]);
});

test('the companion follows Barley when he trots to the next lesson', async ({ page }) => {
  await boot(page);
  await expect(page.locator('#main .comp')).toHaveCount(1);
  const seen = await page.evaluate(async () => {
    const last = S.done[S.done.length - 1]; justDone = last; render();
    let following = false, start = Date.now();
    while (Date.now() - start < 3000) { if (document.querySelector('#main .comp.following')) following = true; await new Promise(r => setTimeout(r, 50)) }
    await new Promise(r => setTimeout(r, 2500));
    return { following, settled: !document.querySelector('#main .comp.following') };
  });
  expect(seen).toEqual({ following: true, settled: true });
});

test('the cast and Barley look right', async ({ page }) => {
  await boot(page, PLAYER, { still: true });
  await expect(page.locator('.is-cur')).toBeVisible();
  await page.evaluate(() => {
    const g = document.createElement('div'); g.id = 'gallery';
    g.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#CFE8C9;display:flex;flex-wrap:wrap;align-content:flex-start;padding:4px';
    g.innerHTML = `<div style="width:96px">${barley('', 'happy')}</div>` + CHARS.map(c => `<div style="width:46px">${charFull(c.id)}</div>`).join('');
    g.querySelectorAll('svg').forEach(s => { s.style.width = '100%'; s.style.height = 'auto' });
    document.body.appendChild(g);
  });
  await expect(page.locator('#gallery')).toHaveScreenshot('cast.png');
});

test('Barley looks right in every mood', async ({ page }) => {
  await boot(page, PLAYER, { still: true });
  await expect(page.locator('.is-cur')).toBeVisible();
  await page.evaluate(() => {
    const g = document.createElement('div'); g.id = 'barleys';
    g.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#CFE8C9;display:flex;flex-wrap:wrap;align-content:flex-start;padding:6px';
    g.innerHTML = ['happy', 'cheer', 'wow', 'kind', 'proud'].map(m => `<div style="width:120px">${barley('', m)}</div>`).join('');
    g.querySelectorAll('svg').forEach(s => { s.style.width = '100%'; s.style.height = 'auto' });
    document.body.appendChild(g);
  });
  await expect(page.locator('#barleys')).toHaveScreenshot('barley.png');
});

test('works offline after one visit, and clears the old hand-versioned caches', async ({ page, context, browserName }) => {
  test.skip(browserName === 'webkit', 'Playwright WebKit does not run service workers');
  await boot(page);
  await expect(page.locator('.is-cur')).toBeVisible();
  // the app only registers offline support on its real hosts, so register it here by hand
  await page.evaluate(async () => {
    await caches.open('barley-v59');
    const reg = await navigator.serviceWorker.register('sw.js');
    await new Promise(r => { const w = reg.installing || reg.waiting || reg.active; if (w.state === 'activated') return r(); w.addEventListener('statechange', () => w.state === 'activated' && r()) });
  });
  await page.reload();
  await expect(page.locator('.is-cur')).toBeVisible();
  const keys = await page.evaluate(() => caches.keys());
  expect(keys.some(k => /^barley-v/.test(k))).toBe(false);
  await context.setOffline(true);
  await page.reload();
  await expect(page.locator('.is-cur')).toBeVisible();
  await context.setOffline(false);
});
