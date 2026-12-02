// Cuts every character out of assets/character-sheet.png as its own transparent PNG.
// It does not redraw anything: each output pixel comes from the original sheet.
//
// How it works
//  1. Background: flood-fills from the sheet's edges through the light green background and the soft green ground
//     shadows, plus any fully enclosed pockets of pure background (e.g. between an arm and a staff).
//  2. Soft edges: pixels on the border of a character get partial transparency based on how green-background they are,
//     and the green is "un-mixed" out of their colour, so there is no green fringe on a dark or transparent page.
//  3. Characters: opaque pixels are grouped into connected shapes; nearby pieces (a halo, a star, a staff tip) are joined
//     to their character, so nothing gets cut off. Each character is cropped to its real bounds plus a little padding.
//
// Usage: npm run extract            (writes ../assets/characters/*.png and ../characters.json)
//        npm run extract -- --debug (also writes ../assets/_contact-sheet.png with numbers, for naming)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
// Glean: node art/sheets/cut.mjs sheet-01 [--debug]  reads art/sheets/in/sheet-01.png, names from sheets.json,
// writes art/characters/png/<name>.png and art/sheets/out/sheet-01.json
const ID = process.argv[2]; if (!ID || ID.startsWith('--')) { console.error('usage: node art/sheets/cut.mjs sheet-01'); process.exit(1) }
const ROOT = HERE;
const SHEET = path.join(HERE, 'in', ID + '.png');
const OUT = path.join(HERE, '..', 'characters', 'png');
const slug = s => s.toLowerCase().replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const SPEC = JSON.parse(fs.readFileSync(path.join(HERE, 'sheets.json'), 'utf8')).find(x => x.id === ID);
if (!SPEC) { console.error('no sheet ' + ID + ' in sheets.json'); process.exit(1) }
const DEBUG = process.argv.includes('--debug');

const PAD = 6;            // transparent margin around each character (px)
const JOIN = 7;           // pieces closer than this (px) belong to the same character
const MIN_AREA = 400;     // ignore specks smaller than this (px)

const src = PNG.sync.read(fs.readFileSync(SHEET));
const { width: W, height: H, data } = src;
const at = (x, y) => (y * W + x) * 4;

// --- 1. background colour (median of the border) and ground-shadow colour ---------------------------------
function median(vals) { vals.sort((a, b) => a - b); return vals[vals.length >> 1] }
const border = [];
for (let x = 0; x < W; x += 3) { border.push(at(x, 0), at(x, H - 1)) }
for (let y = 0; y < H; y += 3) { border.push(at(0, y), at(W - 1, y)) }
const BG = [0, 1, 2].map(c => median(border.map(i => data[i + c])));
// Ground shadows are the same green, darker and a little more saturated at their core (measured on this sheet).
// Treat the whole colour segment BG -> SHADOW as "background colour".
const SHADOW = [146, 206, 156];
function bgDist(i) {
  const p = [data[i], data[i + 1], data[i + 2]];
  // distance from p to the segment BG..SHADOW
  const d = SHADOW.map((s, c) => s - BG[c]), w = p.map((v, c) => v - BG[c]);
  const t = Math.max(0, Math.min(1, (w[0] * d[0] + w[1] * d[1] + w[2] * d[2]) / (d[0] ** 2 + d[1] ** 2 + d[2] ** 2)));
  const q = BG.map((b, c) => b + t * d[c]);
  return { dist: Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]), ref: q };
}

const N = W * H, dist = new Float32Array(N), ref = new Float32Array(N * 3);
for (let k = 0; k < N; k++) { const r = bgDist(k * 4); dist[k] = r.dist; ref[k * 3] = r.ref[0]; ref[k * 3 + 1] = r.ref[1]; ref[k * 3 + 2] = r.ref[2] }

const FLOOD = 34, POCKET = 12, EDGE_LO = 10, EDGE_HI = 70;
const bg = new Uint8Array(N);
{ // flood from the edges
  const st = [];
  for (let x = 0; x < W; x++) st.push(x, (H - 1) * W + x);
  for (let y = 0; y < H; y++) st.push(y * W, y * W + W - 1);
  while (st.length) { const k = st.pop(); if (bg[k] || dist[k] > FLOOD) continue; bg[k] = 1;
    const x = k % W, y = (k / W) | 0;
    if (x > 0) st.push(k - 1); if (x < W - 1) st.push(k + 1); if (y > 0) st.push(k - W); if (y < H - 1) st.push(k + W) }
}
{ // enclosed pockets that are clearly pure background
  const seen = new Uint8Array(N);
  for (let s = 0; s < N; s++) { if (bg[s] || seen[s] || dist[s] > POCKET) continue;
    const comp = [], st = [s]; seen[s] = 1;
    while (st.length) { const k = st.pop(); comp.push(k); const x = k % W, y = (k / W) | 0;
      for (const q of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, y > 0 ? k - W : -1, y < H - 1 ? k + W : -1])
        if (q >= 0 && !seen[q] && !bg[q] && dist[q] <= POCKET) { seen[q] = 1; st.push(q) } }
    if (comp.length >= 30) for (const k of comp) bg[k] = 1 }
}

// --- 2. alpha with soft, de-fringed edges ------------------------------------------------------------------
const alpha = new Float32Array(N);
for (let k = 0; k < N; k++) {
  if (bg[k]) { alpha[k] = 0; continue }
  const x = k % W, y = (k / W) | 0;
  let nearBg = false;
  for (let dy = -2; dy <= 2 && !nearBg; dy++) for (let dx = -2; dx <= 2; dx++) {
    const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; if (bg[yy * W + xx]) { nearBg = true; break } }
  alpha[k] = nearBg ? Math.max(0, Math.min(1, (dist[k] - EDGE_LO) / (EDGE_HI - EDGE_LO))) : 1;
}
const rgba = Buffer.alloc(N * 4);
for (let k = 0; k < N; k++) {
  const a = alpha[k], i = k * 4;
  if (a <= 0) continue;
  for (let c = 0; c < 3; c++) { // un-mix the background: observed = a*fg + (1-a)*bg
    const fg = a >= 1 ? data[i + c] : (data[i + c] - (1 - a) * ref[k * 3 + c]) / a;
    rgba[i + c] = Math.max(0, Math.min(255, Math.round(fg)));
  }
  rgba[i + 3] = Math.round(a * 255);
}

// de-fringe: on soft edge pixels, any green left over from the background is pulled back to the hue of the solid art
// just inside (characters whose clothing really is green keep their green, because their inside is green too)
for (let k = 0; k < N; k++) {
  const a = alpha[k]; if (a <= 0 || a >= 0.98) continue;
  const x = k % W, y = (k / W) | 0; let best = -1, bd = 1e9;
  for (let dy = -3; dy <= 3; dy++) for (let dx = -3; dx <= 3; dx++) { const xx = x + dx, yy = y + dy;
    if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const q = yy * W + xx; if (alpha[q] < 0.98) continue; const d = dx * dx + dy * dy; if (d < bd) { bd = d; best = q } }
  if (best < 0) continue;
  const i = k * 4, j = best * 4, inGreen = rgba[j + 1] - Math.max(rgba[j], rgba[j + 2]);
  const limit = Math.max(rgba[i], rgba[i + 2]) + Math.max(0, inGreen) + 3;
  if (rgba[i + 1] > limit) rgba[i + 1] = limit;
}

// --- 3. find characters ----------------------------------------------------------------------------------
const solid = new Uint8Array(N); for (let k = 0; k < N; k++) solid[k] = alpha[k] > 0.35 ? 1 : 0;
// dilate so close pieces join, then label
const grown = new Uint8Array(N);
{ const r = JOIN; // separable square dilation
  const tmp = new Uint8Array(N);
  for (let y = 0; y < H; y++) { let run = -1e9; for (let x = 0; x < W; x++) { if (solid[y * W + x]) run = x; if (x - run <= r) tmp[y * W + x] = 1 }
    run = 1e9; for (let x = W - 1; x >= 0; x--) { if (solid[y * W + x]) run = x; if (run - x <= r) tmp[y * W + x] = 1 } }
  for (let x = 0; x < W; x++) { let run = -1e9; for (let y = 0; y < H; y++) { if (tmp[y * W + x]) run = y; if (y - run <= r) grown[y * W + x] = 1 }
    run = 1e9; for (let y = H - 1; y >= 0; y--) { if (tmp[y * W + x]) run = y; if (run - y <= r) grown[y * W + x] = 1 } }
}
const label = new Int32Array(N).fill(-1), comps = [];
for (let s = 0; s < N; s++) {
  if (!grown[s] || label[s] >= 0) continue;
  const id = comps.length, st = [s]; label[s] = id; let area = 0, x0 = W, y0 = H, x1 = 0, y1 = 0;
  while (st.length) { const k = st.pop(); const x = k % W, y = (k / W) | 0;
    if (solid[k]) { area++; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y }
    for (const q of [x > 0 ? k - 1 : -1, x < W - 1 ? k + 1 : -1, y > 0 ? k - W : -1, y < H - 1 ? k + W : -1])
      if (q >= 0 && grown[q] && label[q] < 0) { label[q] = id; st.push(q) } }
  comps.push({ id, area, x0, y0, x1, y1 });
}
let chars = comps.filter(c => c.area >= MIN_AREA);
// two neighbours that touch (a staff brushing the next character) come out as one extra-wide shape:
// split it at the emptiest column near its middle and give each side its own label
{ const widths = chars.map(c => c.x1 - c.x0).sort((a, b) => a - b), typical = widths[widths.length >> 1];
  for (const c of [...chars]) {
    if (c.x1 - c.x0 < typical * 1.55) continue;
    let best = -1, bestSum = Infinity;
    for (let x = c.x0 + Math.round((c.x1 - c.x0) * .3); x <= c.x0 + Math.round((c.x1 - c.x0) * .7); x++) {
      let sum = 0; for (let y = c.y0; y <= c.y1; y++) { const k = y * W + x; if (label[k] === c.id && solid[k]) sum++ }
      if (sum < bestSum) { bestSum = sum; best = x } }
    if (bestSum > (c.y1 - c.y0) * 0.15) continue; // a solid body runs through the middle: it is one wide character (e.g. the donkey and his tail)
    const right = { id: comps.length, area: 0, x0: W, y0: H, x1: 0, y1: 0 }; comps.push(right);
    const left = { id: c.id, area: 0, x0: W, y0: H, x1: 0, y1: 0 };
    for (let y = c.y0 - JOIN; y <= c.y1 + JOIN; y++) for (let x = c.x0 - JOIN; x <= c.x1 + JOIN; x++) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue; const k = y * W + x; if (label[k] !== c.id) continue;
      const side = x > best ? right : left; label[k] = side.id;
      if (solid[k]) { side.area++; side.x0 = Math.min(side.x0, x); side.x1 = Math.max(side.x1, x); side.y0 = Math.min(side.y0, y); side.y1 = Math.max(side.y1, y) } }
    chars.splice(chars.indexOf(c), 1, left, right);
    console.log(`split a double-wide shape at x=${best} (${bestSum} touching pixels)`);
  } }
// order row by row: characters whose vertical centres are within 60px share a row
chars.sort((a, b) => (a.y0 + a.y1) / 2 - (b.y0 + b.y1) / 2);
const rows = [];
for (const c of chars) { const cy = (c.y0 + c.y1) / 2, row = rows.find(r => Math.abs(r.cy - cy) < 60); if (row) row.items.push(c); else rows.push({ cy, items: [c] }) }
chars = rows.flatMap(r => r.items.sort((a, b) => a.x0 - b.x0));

// --- write --------------------------------------------------------------------------------------------------
const names = SPEC.names.map(n => ({ file: slug(n), name: n }));
if (names.length !== chars.length) console.warn(`WARNING: ${ID} should have ${names.length} characters but ${chars.length} were found, so the names may be shifted. Check the contact sheet (--debug).`);
fs.mkdirSync(OUT, { recursive: true });
const manifest = [];
chars.forEach((c, n) => {
  const x0 = Math.max(0, c.x0 - PAD), y0 = Math.max(0, c.y0 - PAD), x1 = Math.min(W - 1, c.x1 + PAD), y1 = Math.min(H - 1, c.y1 + PAD);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, png = new PNG({ width: w, height: h });
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const k = (y0 + y) * W + (x0 + x), o = (y * w + x) * 4;
    // keep only this character's pixels (a neighbour's edge that strays into the box stays out)
    if (label[k] !== c.id) { png.data[o + 3] = 0; continue }
    rgba.copy(png.data, o, k * 4, k * 4 + 4);
  }
  const meta = names[n] || { file: `character-${String(n + 1).padStart(2, '0')}`, name: `Character ${n + 1}` };
  fs.writeFileSync(path.join(OUT, meta.file + '.png'), PNG.sync.write(png));
  manifest.push({ ...meta, file: meta.file + '.png', width: w, height: h, source: { x: x0, y: y0, width: w, height: h } });
});
fs.mkdirSync(path.join(HERE, 'out'), { recursive: true });
fs.writeFileSync(path.join(HERE, 'out', ID + '.json'), JSON.stringify(manifest, null, 2) + '\n');
console.log(`background ${BG.join(',')} · ${chars.length} characters in ${rows.length} rows (${rows.map(r => r.items.length).join(' + ')}) -> art/characters/png/`);

if (DEBUG) { // numbered contact sheet on a dark checkerboard, to spot fringes and name the characters
  const cw = 180, ch = 230, cols = 8, sheet = new PNG({ width: cw * cols, height: ch * Math.ceil(chars.length / cols) });
  for (let y = 0; y < sheet.height; y++) for (let x = 0; x < sheet.width; x++) { const o = (y * sheet.width + x) * 4, dark = ((x >> 4) + (y >> 4)) & 1 ? 60 : 40; sheet.data[o] = sheet.data[o + 1] = dark; sheet.data[o + 2] = dark + 8; sheet.data[o + 3] = 255 }
  manifest.forEach((m, n) => {
    const img = PNG.sync.read(fs.readFileSync(path.join(OUT, m.file))), s = Math.min(1, (cw - 10) / img.width, (ch - 10) / img.height);
    const ox = (n % cols) * cw + 5, oy = Math.floor(n / cols) * ch + 5;
    for (let y = 0; y < img.height * s; y++) for (let x = 0; x < img.width * s; x++) {
      const i = (Math.floor(y / s) * img.width + Math.floor(x / s)) * 4, a = img.data[i + 3] / 255, o = ((oy + y | 0) * sheet.width + (ox + x | 0)) * 4;
      for (let c = 0; c < 3; c++) sheet.data[o + c] = Math.round(img.data[i + c] * a + sheet.data[o + c] * (1 - a)) }
  });
  fs.writeFileSync(path.join(HERE, 'out', ID + '-contact.png'), PNG.sync.write(sheet));
  console.log('contact sheet: art/sheets/out/' + ID + '-contact.png');
}
