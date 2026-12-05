import { test, expect } from '@playwright/test';
import { readFileSync } from 'node:fs';

// Checks every lesson against the content rules in lib/content-rules.js, inside the real app.
// The content is the same on every phone, so this runs once (Chrome only).
const RULES = readFileSync(new URL('./lib/content-rules.js', import.meta.url), 'utf8').replace(/^export function/gm, 'function');

test('every lesson follows the content rules', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'content is the same everywhere');
  await page.addInitScript(() => { localStorage.setItem('manna-proto-v1', JSON.stringify({ onboarded: true, metBarley: true, toured: true })) });
  await page.goto('index.html');
  await page.waitForFunction(() => typeof LEVELS !== 'undefined' && typeof TRACK_UNITS !== 'undefined');
  const problems = await page.evaluate(`(() => { ${RULES}; return [...checkContent(), ...checkBookStyle()] })()`);
  // print every problem so one run shows the whole list
  if (problems.length) console.log('\nContent problems:\n  ' + problems.join('\n  '));
  expect(problems, `${problems.length} content problem(s), listed above`).toEqual([]);
});
