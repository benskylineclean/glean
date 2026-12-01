// Barley for Glean: run with `npm run barley` after changing art/barley/donkey-with-wheat.png.
// Cuts the donkey PNG into puppet layers that can move on their own, using only the original pixels:
//   body, head, ear-left, ear-right, tail, sprig  -> assets/barley-puppet/*.png (all the same size, stacked)
// Where a moving piece used to cover something, the layer underneath is filled with that spot's own colour,
// so nothing behind shows through when the piece turns. Also writes assets/barley-puppet/puppet.json
// (pivots, eye/brow/mouth positions and sampled colours) for the demo page.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { PNG } from 'pngjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = PNG.sync.read(fs.readFileSync(path.join(ROOT, 'art', 'barley', 'donkey-with-wheat.png')));
const { width: W, height: H, data } = src;
const OUT = path.join(ROOT, 'art', 'barley', 'layers');
fs.mkdirSync(OUT, { recursive: true });

const px = (x, y) => { const i = (y * W + x) * 4; return { r: data[i], g: data[i + 1], b: data[i + 2], a: data[i + 3] } };
const lum = p => 0.299 * p.r + 0.587 * p.g + 0.114 * p.b;
const isDark = p => lum(p) < 85;
const isGold = p => p.r > 170 && p.r - p.b > 70 && p.g > 110;
const nearDark = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = x + dx, yy = y + dy;
  if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const q = px(xx, yy); if (q.a > 200 && lum(q) < 85 && yy < 90) return true } return false };
const touchesBackground = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = x + dx, yy = y + dy;
  if (xx < 0 || yy < 0 || xx >= W || yy >= H || px(xx, yy).a < 40) return true } return false };
const isStem = p => p.r > 200 && p.g > 150 && p.b < 110;   // the sprig's yellow stem (lips' soft orange edge is not this)
const interior = (x, y) => { for (let dy = -2; dy <= 2; dy++) for (let dx = -2; dx <= 2; dx++) { const xx = x + dx, yy = y + dy;
  if (xx < 0 || yy < 0 || xx >= W || yy >= H || px(xx, yy).a < 250) return false } return true };
const isCoat = p => lum(p) > 95 && Math.abs(p.r - p.b) < 25 && p.g < p.r + 5;

// head = big round head + muzzle (measured on the art), ears sit behind it, the sprig sticks out past the muzzle
const inHead = (x, y) => ((x - 83) / 58) ** 2 + ((y - 107) / 52) ** 2 <= 1;
const inMuzzle = (x, y) => ((x - 93) / 35) ** 2 + ((y - 142) / 23) ** 2 <= 1;
const inNeck = (x, y) => ((x - 85) / 40) ** 2 + ((y - 152) / 24) ** 2 <= 1;
const inHeadBig = (x, y) => ((x - 83) / 61) ** 2 + ((y - 107) / 55) ** 2 <= 1;   // ears are whatever sticks out past this
const isPink = p => p.r > 200 && p.r - p.g > 30 && p.b > 140 && p.b < p.r;
// the head comes off along the top of the dark collar under his chin (measured column by column on the art),
// so the joint hides in a line that's already in the drawing
const COLLAR = [[30, 150], [40, 152], [50, 157], [60, 159], [70, 161], [80, 163], [90, 165], [100, 163], [110, 162], [120, 160], [150, 158]];
const collarY = x => { for (let i = 1; i < COLLAR.length; i++) { const [x0, y0] = COLLAR[i - 1], [x1, y1] = COLLAR[i];
  if (x <= x1) return y0 + (y1 - y0) * Math.max(0, (x - x0) / (x1 - x0)) } return COLLAR[COLLAR.length - 1][1] };

function avg(points) { let r = 0, g = 0, b = 0, n = 0; for (const [x, y] of points) { const p = px(x, y); if (p.a < 250) continue; r += p.r; g += p.g; b += p.b; n++ }
  return { r: Math.round(r / n), g: Math.round(g / n), b: Math.round(b / n) } }
const area = (x0, y0, x1, y1) => { const a = []; for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) a.push([x, y]); return a };
const COAT_HEAD = avg(area(36, 120, 42, 126));   // left cheek, plain coat
const COAT_BODY = avg(area(55, 172, 62, 178));   // left shoulder
const MUZZLE = avg(area(112, 136, 118, 142));    // right side of the muzzle, under the sprig's stem
const MUZZLE_MOUTH = avg([...area(84, 142, 108, 144), ...area(86, 159, 106, 161)]); // around the mouth, for covering it
const hex = c => '#' + [c.r, c.g, c.b].map(v => v.toString(16).padStart(2, '0')).join('');

const part = new Array(W * H).fill(null);
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const p = px(x, y); if (!p.a) continue;
  let k;
  const earZone = y < 96 && (isPink(p) || (!inHeadBig(x, y) && lum(p) > 115));
  if (isGold(p) && x >= 112 && y >= 110 && y <= 158) k = 'sprig';
  else if (x < 36 && y > 190 && (lum(p) < 80 || (lum(p) < 125 && touchesBackground(x, y)))) k = 'tail';
  else if (earZone && x < 70) k = 'ear-left';
  else if (earZone && x >= 86) k = 'ear-right';
  else if (y < collarY(x)) k = 'head';
  else k = 'body';
  part[y * W + x] = k;
}
// each ear keeps only its main shape; stray specks of soft outline stay on the head, where the original has them
for (const ear of ['ear-left', 'ear-right']) {
  const seen = new Uint8Array(W * H); let best = [];
  for (let s0 = 0; s0 < W * H; s0++) { if (part[s0] !== ear || seen[s0]) continue;
    const comp = [], st = [s0]; seen[s0] = 1;
    while (st.length) { const k = st.pop(); comp.push(k); const x = k % W, y = (k / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const xx = x + dx, yy = y + dy;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue; const q = yy * W + xx; if (!seen[q] && part[q] === ear) { seen[q] = 1; st.push(q) } } }
    if (comp.length > best.length) { for (const k of best) part[k] = 'head'; best = comp } else for (const k of comp) part[k] = 'head' }
}
const layers = Object.fromEntries(['body', 'head', 'ear-left', 'ear-right', 'tail', 'sprig'].map(n => [n, new PNG({ width: W, height: H })]));
const put = (name, x, y, c, a = 255) => { const o = (y * W + x) * 4, d = layers[name].data; d[o] = c.r; d[o + 1] = c.g; d[o + 2] = c.b; d[o + 3] = a };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
  const k = part[y * W + x]; if (!k) continue;
  put(k, x, y, px(x, y), px(x, y).a);
  // fill what the moving piece used to cover
  if (k === 'head' && inNeck(x, y) && y > 128 && x > 48 && x < 124 && interior(x, y)) put('body', x, y, COAT_BODY);
  if (k === 'sprig' && (inMuzzle(x, y) || inHead(x, y)) && interior(x, y)) put('head', x, y, inMuzzle(x, y) ? MUZZLE : COAT_HEAD);
}
// the tail: the tuft lies ON the haunch in the art, so it is its own piece drawn on top. Behind it the haunch is rebuilt
// (its hidden outline follows the curve of the rump, from where it disappears behind the tuft to where it comes back),
// and the tuft's edge over the haunch is unmixed against that rebuilt haunch: tuft over haunch is exactly the art at rest,
// and when the tail swings it takes only tuft with it and leaves clean haunch behind.
{ const xL = y => y <= 202 ? 20 : y >= 228 ? 32 : 32 - 12 * Math.sqrt(Math.max(0, 1 - ((y - 202) / 26) ** 2));
  const cov = (x, y) => y > 231 ? 0 : Math.max(0, Math.min(1, x + 1 - xL(y)));          // how much of the pixel is haunch
  const zone = []; for (let y = 195; y < H; y++) for (let x = 0; x < 40; x++) { const k = y * W + x;
    if (part[k] === 'tail' || (y >= 200 && ((x - 19) / 17.5) ** 2 + ((y - 216) / 17) ** 2 <= 1)) zone.push(k) }
  const dark = k => { const o = k * 4; return data[o + 3] > 0 && 0.299 * data[o] + 0.587 * data[o + 1] + 0.114 * data[o + 2] < 135 };
  const mask = new Set(zone.filter(k => { const x = k % W, y = (k / W) | 0; if (!cov(x, y)) return false; if (data[k * 4 + 3] < 250) return true;
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (dark((y + dy) * W + x + dx)) return true; return false }));
  const fill = inpaint(mask, data, (r, g, b) => 0.299 * r + 0.587 * g + 0.114 * b > 125 && Math.abs(r - b) < 30);
  const T = avg(area(10, 212, 16, 220)), Tv = [T.r, T.g, T.b];
  const set = (name, k, c, a) => { const o = k * 4, d = layers[name].data; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; d[o + 3] = a };
  let took = 0;
  for (const k of zone) { const x = k % W, y = (k / W) | 0, o = k * 4, O = [data[o], data[o + 1], data[o + 2]], Oa = data[o + 3], c = cov(x, y);
    set('tail', k, [0, 0, 0], 0); set('body', k, [0, 0, 0], 0);
    if (!Oa) continue;
    const L0 = 0.299 * O[0] + 0.587 * O[1] + 0.114 * O[2];
    let nearCore = false; for (let dy = -1; dy <= 1 && !nearCore; dy++) for (let dx = -1; dx <= 1; dx++) { const q = ((y + dy) * W + x + dx) * 4;
      if (data[q + 3] > 200 && 0.299 * data[q] + 0.587 * data[q + 1] + 0.114 * data[q + 2] < 90) { nearCore = true; break } }
    const tuftish = L0 < 110 || nearCore;                                    // the tuft and its own edge, not the rump's shading
    if (!c) { set(tuftish ? 'tail' : 'body', k, O, Oa); if (tuftish) took++; continue }   // off the haunch: tuft (or the rump's faint edge)
    if (!tuftish && c === 1 && Oa >= 250) { set('body', k, O, Oa); continue }
    if (!mask.has(k)) { set('body', k, O, Oa); continue }                  // plain haunch
    const Hc = fill.get(k).map(v => Math.round(v));
    if (c < 1 || Oa < 250) {                                                 // on the rump's outline: whole pixels, so the rest pose stays exact
      if (L0 >= 110) { set('body', k, O, Oa); continue }
      if (Oa >= 250) set('body', k, Hc, Math.round(255 * c)); set('tail', k, O, Oa); took++; continue }
    const d = O.map((v, i) => v - Hc[i]), td = Tv.map((v, i) => v - Hc[i]);
    let a = (d[0] * td[0] + d[1] * td[1] + d[2] * td[2]) / (td[0] ** 2 + td[1] ** 2 + td[2] ** 2);
    if (a < 0.1) { set('body', k, O, 255); continue }                        // haunch with a hint of shade: stays
    for (let i = 0; i < 3; i++) a = Math.max(a, d[i] < 0 ? -d[i] / Math.max(1, Hc[i]) : d[i] / Math.max(1, 255 - Hc[i]));
    const a8 = Math.min(255, Math.ceil(a * 255)), af = a8 / 255;
    set('body', k, Hc, 255); set('tail', k, Hc.map((h, i) => Math.max(0, Math.min(255, Math.round(h + d[i] / af)))), a8); took++ }
  console.log('tail: tuft', took, 'pixels; haunch rebuilt under', mask.size) }
// overlap every cut: each lower layer reaches a few pixels under the piece above it, with the original pixels,
// so the upper piece's soft edge blends into matching art instead of into transparency (no hairline seams)
const UNDERLAP = { 'ear-left': 8, 'ear-right': 8 };   // ears fold at the head line, so they need deeper fur hidden behind it; others 3
const EAR_FUR = avg(area(40, 30, 44, 36).concat(area(114, 20, 118, 26)).filter(([x, y]) => !isPink(px(x, y))));
const TUFT = avg(area(10, 212, 16, 220));
const FILL = { 'ear-left': EAR_FUR, 'ear-right': EAR_FUR, tail: TUFT };   // body and head keep original pixels
for (const [lower, upper] of [['body', 'head'], ['ear-left', 'head'], ['ear-right', 'head'], ['head', 'sprig']]) {
  let edge = new Set(); for (let k = 0; k < W * H; k++) if (part[k] === lower) edge.add(k);
  const taken = new Set(edge);
  for (let step = 0; step < (UNDERLAP[lower] || 3); step++) { const next = new Set();
    for (const k of edge) { const x = k % W, y = (k / W) | 0;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy; if (xx < 0 || yy < 0 || xx >= W || yy >= H) continue;
        const q = yy * W + xx; if (taken.has(q) || part[q] !== upper) continue; taken.add(q); next.add(q);
        if (!interior(xx, yy)) continue;
        const o = q * 4, d = layers[lower].data; if (d[o + 3] < 250) put(lower, xx, yy, FILL[lower] || px(xx, yy), FILL[lower] ? 255 : px(xx, yy).a) } }
    edge = next }
}
// ---------------------------------------------------------------------------------------------------------------
// Face pieces for expressions. Nothing is painted over with flat colour: what has to disappear is rebuilt by
// blending the surrounding fur/muzzle in from every side (a smooth "inpaint"), so the shading carries on naturally.
const head = layers.head.data;
const getH = (x, y) => { const o = (y * W + x) * 4; return [head[o], head[o + 1], head[o + 2], head[o + 3]] };
function inpaint(mask, src, ok = () => true) {  // mask: pixels to rebuild; src: RGBA to read surroundings from; ok(r,g,b): which surroundings count
  const val = new Map(); let sum = [0, 0, 0], n = 0;
  for (const k of mask) { const x = k % W, y = (k / W) | 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (y + dy) * W + x + dx; if (mask.has(q)) continue; const o = q * 4;
      if (src[o + 3] > 200 && ok(src[o], src[o + 1], src[o + 2])) { sum[0] += src[o]; sum[1] += src[o + 1]; sum[2] += src[o + 2]; n++ } } }
  const start = sum.map(v => v / Math.max(1, n));
  for (const k of mask) val.set(k, start.slice());
  for (let it = 0; it < 900; it++) for (const k of mask) { const x = k % W, y = (k / W) | 0; const acc = [0, 0, 0]; let c = 0;
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const q = (y + dy) * W + x + dx;
      if (mask.has(q)) { const v = val.get(q); acc[0] += v[0]; acc[1] += v[1]; acc[2] += v[2]; c++ }
      else { const o = q * 4; if (src[o + 3] > 200 && ok(src[o], src[o + 1], src[o + 2])) { acc[0] += src[o]; acc[1] += src[o + 1]; acc[2] += src[o + 2]; c++ } } }
    if (c) val.set(k, acc.map(v => v / c)) }
  return val;
}
const furLike = (r, g, b) => { const L = 0.299 * r + 0.587 * g + 0.114 * b; return L > 105 && L < 185 && Math.abs(r - b) < 30 };
const muzzleLike = (r, g, b) => Math.hypot(r - MUZZLE_MOUTH.r, g - MUZZLE_MOUTH.g, b - MUZZLE_MOUTH.b) < 34 && r - b > 22;  // warm cream, not the neutral eye whites
const dilate = (set, r) => { let cur = new Set(set); for (let i = 0; i < r; i++) { const nx = new Set(cur);
  for (const k of cur) { const x = k % W, y = (k / W) | 0; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const xx = x + dx, yy = y + dy;
    if (xx >= 0 && yy >= 0 && xx < W && yy < H) nx.add(yy * W + xx) } } cur = nx } return cur };

// brows: cut his real brows out (with their soft edge) so they can tilt and lift; the fur underneath is rebuilt
const FUR_L = lum(COAT_HEAD);
const brows = {};
let mouthBox = null;
for (const [name, [x0, y0, x1, y1]] of Object.entries({ 'brow-left': [46, 72, 77, 95], 'brow-right': [103, 66, 129, 87] })) {
  const core = []; const seen = new Set();
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) { const k = y * W + x; if (seen.has(k) || part[k] !== 'head' || lum(px(x, y)) >= 85) continue;
    const comp = [], st = [k]; seen.add(k);
    while (st.length) { const q = st.pop(); comp.push(q); const qx = q % W, qy = (q / W) | 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = qx + dx, yy = qy + dy; if (xx < x0 || yy < y0 || xx > x1 || yy > y1) continue;
        const r = yy * W + xx; if (!seen.has(r) && lum(px(xx, yy)) < 85) { seen.add(r); st.push(r) } } }
    if (comp.length > core.length) core.splice(0, core.length, ...comp) }
  const ink = avg(core.map(k => [k % W, (k / W) | 0]));
  const mask = new Set(); for (const k of dilate(new Set(core), 2)) { const x = k % W, y = (k / W) | 0; if (lum(px(x, y)) < FUR_L - 8 && px(x, y).a >= 250 && part[k] === 'head') mask.add(k) }
  const png = new PNG({ width: W, height: H });
  layers[name] = png;
  const fill = inpaint(mask, head, furLike);
  for (const k of mask) { const x = k % W, y = (k / W) | 0, O = px(x, y), F = fill.get(k), I = [ink.r, ink.g, ink.b], Oc = [O.r, O.g, O.b];
    // smallest alpha that can turn the fur F into the original O using ink-like colour, then the exact colour for that alpha
    let a = 0; for (let c = 0; c < 3; c++) { const span = I[c] - F[c]; if (Math.abs(span) > 4) a = Math.max(a, (Oc[c] - F[c]) / span) }
    a = Math.max(0, Math.min(1, a)); const o = k * 4;
    if (a < 0.02) { head[o] = O.r; head[o + 1] = O.g; head[o + 2] = O.b; head[o + 3] = 255; continue }  // practically fur: keep the original pixel
    for (let c = 0; c < 3; c++) png.data[o + c] = Math.max(0, Math.min(255, Math.round(F[c] + (Oc[c] - F[c]) / a)));
    png.data[o + 3] = Math.round(a * 255);
    head[o] = Math.round(F[0]); head[o + 1] = Math.round(F[1]); head[o + 2] = Math.round(F[2]); head[o + 3] = 255 }
  let bx0 = W, by0 = H, bx1 = 0, by1 = 0; for (const k of core) { const x = k % W, y = (k / W) | 0; bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y) }
  brows[name] = { x0: bx0, y0: by0, x1: bx1, y1: by1 };
}

// patches that hide a feature for a mood: rebuilt fur/muzzle inside, and a ring of the untouched art fading out, so the edge is invisible
function patch(name, mask, ok) {
  const fill = inpaint(mask, head, ok), png = new PNG({ width: W, height: H }), ring = dilate(mask, 3);
  for (const k of ring) { const o = k * 4, x = k % W, y = (k / W) | 0;
    if (fill.has(k)) { const v = fill.get(k); png.data[o] = v[0]; png.data[o + 1] = v[1]; png.data[o + 2] = v[2]; png.data[o + 3] = 255; continue }
    if (head[o + 3] < 200) continue;
    let d = 3; for (let r = 1; r <= 3 && d === 3; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (mask.has((y + dy) * W + x + dx)) d = Math.min(d, r);
    png.data[o] = head[o]; png.data[o + 1] = head[o + 1]; png.data[o + 2] = head[o + 2]; png.data[o + 3] = Math.round(255 * (1 - d / 4)) }
  layers[name] = png;
  return fill;
}
{ // mouth: everything on the muzzle that isn't muzzle (lips, tongue), but never the sprig's stem
  const m = new Set();
  for (let y = 143; y <= 163; y++) for (let x = 80; x <= 114; x++) { const p = px(x, y), k = y * W + x;
    if (part[k] !== 'head' || isStem(p)) continue; const d = Math.hypot(p.r - MUZZLE_MOUTH.r, p.g - MUZZLE_MOUTH.g, p.b - MUZZLE_MOUTH.b); if (d > 9) m.add(k) }
  for (let y = 140; y <= 164; y++) for (let x = 78; x <= 114; x++) if (((x - 96) / 17) ** 2 + ((y - 152) / 10) ** 2 <= 1) m.add(y * W + x);  // the whole smile, soft edge included
  const grown = new Set([...dilate(m, 2)].filter(k => { const x = k % W, y = (k / W) | 0; return part[k] === 'head' && !isStem(px(x, y)) && inMuzzle(x, y) && !(lum(px(x, y)) < 90 && y < 138) }));
  const fill = patch('mouth-patch', grown, muzzleLike);
  // his real mouth as its own piece: colour + alpha solved so that mouth over the rebuilt muzzle is exactly the original
  const png = new PNG({ width: W, height: H }); let bx0 = W, by0 = H, bx1 = 0, by1 = 0;
  for (const [k, F] of fill) { const x = k % W, y = (k / W) | 0, O = px(x, y), Oc = [O.r, O.g, O.b];
    const dist = Math.hypot(O.r - F[0], O.g - F[1], O.b - F[2]); if (dist < 3) continue;
    const a = Math.min(1, dist / 120), o = k * 4;
    for (let c = 0; c < 3; c++) png.data[o + c] = Math.max(0, Math.min(255, Math.round(F[c] + (Oc[c] - F[c]) / a)));
    png.data[o + 3] = Math.round(a * 255);
    if (a > 0.5) { bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y) } }
  { // keep only the mouth itself (its largest solid shape) and its 2px soft edge; drop faint shading haze around it
    const solid = new Set(); for (let k = 0; k < W * H; k++) if (png.data[k * 4 + 3] > 140) solid.add(k);
    let core = new Set(), seen = new Set();
    for (const s0 of solid) { if (seen.has(s0)) continue; const comp = new Set([s0]), st = [s0]; seen.add(s0);
      while (st.length) { const k = st.pop(), x = k % W, y = (k / W) | 0;
        for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]]) { const q = (y + dy) * W + x + dx; if (solid.has(q) && !seen.has(q)) { seen.add(q); comp.add(q); st.push(q) } } }
      if (comp.size > core.size) core = comp }
    const keep = dilate(core, 2);
    bx0 = W; by0 = H; bx1 = 0; by1 = 0;
    for (let k = 0; k < W * H; k++) { if (!keep.has(k)) { png.data[k * 4 + 3] = 0; continue } if (core.has(k)) { const x = k % W, y = (k / W) | 0; bx0 = Math.min(bx0, x); bx1 = Math.max(bx1, x); by0 = Math.min(by0, y); by1 = Math.max(by1, y) } } }
  layers.mouth = png; mouthBox = { x0: bx0, y0: by0, x1: bx1, y1: by1 };
}
{ // eyes (for happy closed eyes): the whites and pupils, rebuilt from the fur around them
  const m = new Set();
  for (const [cx, cy, rx, ry] of [[65, 107.5, 19, 22], [116.5, 106, 17, 22]])
    for (let y = Math.floor(cy - ry); y <= cy + ry; y++) for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 > 1 || part[y * W + x] !== 'head') continue; const o = (y * W + x) * 4;
      const r = head[o], g = head[o + 1], b = head[o + 2], L = 0.299 * r + 0.587 * g + 0.114 * b;
      if ((L > 195 && r - b < 14) || L < 70) m.add(y * W + x) }   // eye whites (neutral, unlike the cream muzzle) and pupils
  const eyeArea = new Set([...dilate(m, 4)].filter(k => { const o = k * 4; return part[k] === 'head' && !muzzleLike(head[o], head[o + 1], head[o + 2]) }));
  patch('eyes-patch', eyeArea, furLike);
}

for (const [n, png] of Object.entries(layers)) fs.writeFileSync(path.join(OUT, n + '.png'), PNG.sync.write(png));

// each ear's hinge: the middle of the line where it goes in behind the head (solid ear pixels touching the head's outline)
const earHinge = {};
for (const e of ['ear-left', 'ear-right']) { let sx = 0, sy = 0, n = 0;
  for (let k = 0; k < W * H; k++) { if (part[k] !== e) continue; const x = k % W, y = (k / W) | 0;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => part[(y + dy) * W + x + dx] === 'head')) { sx += x; sy += y; n++ } }
  earHinge[e] = [+(sx / n).toFixed(1), +(sy / n).toFixed(1)] }
// ear chains: each ear bends at the head line. The join line (seam) is fitted from the art; the ear's axis runs from the
// middle of that line to its tip. The base (everything below the line, plus 6px above it) stays planted on the head;
// four segments above it each turn a little more, and the first joint sits exactly on the head line.
const earChain = {};
for (const e of ['ear-left', 'ear-right']) {
  const seam = [], earPx = [];
  for (let k = 0; k < W * H; k++) { if (part[k] !== e) continue; const x = k % W, y = (k / W) | 0; earPx.push([x, y]);
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => part[(y + dy) * W + x + dx] === 'head')) seam.push([x, y]) }
  const [hx, hy] = earHinge[e];
  // seam direction by principal axis
  let sxx = 0, syy = 0, sxy = 0; for (const [x, y] of seam) { sxx += (x - hx) ** 2; syy += (y - hy) ** 2; sxy += (x - hx) * (y - hy) }
  const ang = 0.5 * Math.atan2(2 * sxy, sxx - syy); let s = [Math.cos(ang), Math.sin(ang)];
  let tip = earPx[0], best = -1; for (const p of earPx) { const d = (p[0] - hx) ** 2 + (p[1] - hy) ** 2; if (d > best) { best = d; tip = p } }
  const L = Math.hypot(tip[0] - hx, tip[1] - hy), a = [(tip[0] - hx) / L, (tip[1] - hy) / L];   // the ear's real lean, head line to tip
  const pt = (t, u) => [+(hx + a[0] * t + s[0] * u).toFixed(2), +(hy + a[1] * t + s[1] * u).toFixed(2)];
  const band = (t0, t1) => [pt(t0, -45), pt(t0, 45), pt(t1, 45), pt(t1, -45)];
  const N = 4, joints = [], clips = [];
  for (let i = 0; i < N; i++) { const t0 = (L * i) / N, t1 = i === N - 1 ? L + 20 : (L * (i + 1)) / N; joints.push(pt(t0, 0)); clips.push(band(t0 - 0.75, t1)) }
  earChain[e] = { hinge: [hx, hy], axis: a.map(v => +v.toFixed(4)), seam: s.map(v => +v.toFixed(4)), length: +L.toFixed(1), weights: [0.55, 0.2, 0.15, 0.1],
    base: band(-30, 6), joints, clips };
  // pre-cut the ear into its base and segments, so every ear pixel belongs to exactly one piece (exact at rest);
  // each piece also reaches 1.5px into the next one with solid pixels only, so a bend never opens a gap
  const src = layers[e].data, cross = (x1, y1, x2, y2) => x1 * y2 - y1 * x2, den = cross(a[0], a[1], s[0], s[1]);
  const bounds = [6, ...[1, 2, 3].map(i => (L * i) / N), Infinity];        // base: t < 6, then segments 0..3
  const pieces = Array.from({ length: N + 1 }, () => new PNG({ width: W, height: H }));
  // joint covers: the ear 3px either side of each cut, carried by the piece above it. They show only while that
  // joint is bent (the rig fades them in), filling the hairline the outline would otherwise open on the outside of the bend
  const caps = Array.from({ length: N }, () => new PNG({ width: W, height: H }));
  const solid = (x, y) => { for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) if (src[((y + dy) * W + x + dx) * 4 + 3] < 255) return false; return true };
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) { const o = (y * W + x) * 4; if (!src[o + 3]) continue;
    const t = cross(x - hx, y - hy, s[0], s[1]) / den;
    let i = 0; while (t >= bounds[i]) i++;                                 // piece index: 0 = base, 1..4 = segments
    const put = j => { const d = pieces[j].data; d[o] = src[o]; d[o + 1] = src[o + 1]; d[o + 2] = src[o + 2]; d[o + 3] = src[o + 3] };
    put(i);
    if (i > 0 && t < bounds[i - 1] + 1.5 && solid(x, y)) put(i - 1);
    for (let j = 0; j < N; j++) if (Math.abs(t - bounds[j]) < 3) { const d = caps[j].data; d[o] = src[o]; d[o + 1] = src[o + 1]; d[o + 2] = src[o + 2]; d[o + 3] = src[o + 3] } }
  pieces.forEach((png, j) => fs.writeFileSync(path.join(OUT, `${e}-${j === 0 ? 'base' : j - 1}.png`), PNG.sync.write(png)));
  caps.forEach((png, j) => fs.writeFileSync(path.join(OUT, `${e}-cap${j}.png`), PNG.sync.write(png)));
}
const puppet = {
  width: W, height: H,
  colors: { coatHead: hex(COAT_HEAD), coatBody: hex(COAT_BODY), muzzle: hex(MUZZLE), muzzleMouth: hex(MUZZLE_MOUTH), tuft: '#2e2b35', dark: '#2f2a31', mouth: '#c0563f', tongue: '#e17359' },
  pivots: { body: [85, 236], head: [85, 162], earLeft: earHinge['ear-left'], earRight: earHinge['ear-right'], tail: [31, 207], sprig: [124, 141] },
  eyes: { left: { cx: 65, cy: 107.5, rx: 14, ry: 17.5 }, right: { cx: 116.5, cy: 106, rx: 12.5, ry: 17.5 } },
  brows: { left: 'M50 88Q59 77 72 80', right: 'M104 75Q115 71 124 80' },
  mouth: { cx: 96, cy: 152, rx: 13, ry: 6 },
  earChain,
  browBoxes: brows,
  mouthBox
};
fs.writeFileSync(path.join(OUT, 'puppet.json'), JSON.stringify(puppet, null, 2) + '\n');
const counts = {}; part.forEach(k => k && (counts[k] = (counts[k] || 0) + 1));
console.log('layers written', counts, puppet.colors);
