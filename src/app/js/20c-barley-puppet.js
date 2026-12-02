/* ============ BARLEY, FROM HIS ILLUSTRATION: layers of the original art on joints ============
   Replaces the drawn Barley. Every piece is cut from art/barley/donkey-with-wheat.png (see tools/barley-puppet.mjs):
   body, head, ears, tail, sprig, brows and mouth. At rest he is the original art pixel for pixel. Expressions only
   use his own pixels (brows become closed eyes and a smile, his real mouth stretches into a laugh); the one drawn
   shape is the surprised "o", coloured with the three reds of his own mouth.
   The ears bend at the head line: a fixed base and four segments, most of the bend right at the head.
   Whole-body moves (hop, mini-hop, pop-in, the trot) are still the existing CSS/GSAP on the outer <svg>. */
(() => {
  const A = BARLEY_ART, NS = 'http://www.w3.org/2000/svg';
  const EAR = { L: A.earChain['ear-left'], R: A.earChain['ear-right'] };
  const ART = { browL: [60, 83], browR: [113, 77], slantL: 21, slantR: -14, eyeL: [65, 108], eyeR: [116.5, 106.5], mouthTop: [96, 146] };
  const LIDS = { L: { x: 45, y: 86, w: 40, h: 43, cx: 65, lashW: 1.45 }, R: { x: 98, y: 84.5, w: 37, h: 43, cx: 116.5, lashW: 1.3 } };
  const place = (src, dst, sx = 1, sy = 1, rot = 0) => `translate(${dst[0]} ${dst[1]}) rotate(${rot}) scale(${sx} ${sy}) translate(${-src[0]} ${-src[1]})`;

  /* one shared sprite: the art layers, clip shapes and the "o" gradient, referenced by every Barley on the page */
  function sprite() {
    if (document.getElementById('gbp-sprite')) return;
    const imgs = Object.entries(A.img).map(([k, v]) => `<image id="gbp-${k}" href="${v}" width="${A.w}" height="${A.h}"/>`).join('');
    const clips = '';
    const svg = document.createElementNS(NS, 'svg');
    svg.id = 'gbp-sprite'; svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
    svg.innerHTML = `<defs>${imgs}${clips}
      <clipPath id="gbp-eyeL"><ellipse cx="65" cy="107.5" rx="17.5" ry="21"/></clipPath>
      <clipPath id="gbp-eyeR"><ellipse cx="116.5" cy="106" rx="16" ry="21"/></clipPath>
      <linearGradient id="gbp-oFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a0412f"/><stop offset=".55" stop-color="#c0523c"/><stop offset="1" stop-color="#e3674b"/></linearGradient>
      <filter id="gbp-soft" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.4"/></filter></defs>`;
    document.body.insertBefore(svg, document.body.firstChild);
  }
  sprite();

  const use = id => `<use href="#gbp-${id}"/>`;
  function earMarkup(s) {          // the base stays on the head; each segment turns on its joint, carrying the ones above it
    const id = s === 'L' ? 'ear-left' : 'ear-right', c = EAR[s];
    let inner = '';
    // each segment carries a cover for its joint (hidden at rest, shown while bent) under its own piece
    for (let i = c.joints.length - 1; i >= 0; i--) inner = `<g class="bp-e${s}${i}"><g class="bp-c${s}${i}" opacity="0">${use(id + '-cap' + i)}</g>${use(id + '-' + i)}${inner}</g>`;
    return `<g class="bp-ear${s}">${use(id + '-base')}${inner}</g>`;
  }
  const lidMarkup = s => { const L = LIDS[s];
    return `<g clip-path="url(#gbp-eye${s})"><svg class="bp-lid${s}" x="${L.x}" y="${L.y}" width="${L.w}" height="0" overflow="hidden"><use href="#gbp-eyes-patch" x="${-L.x}" y="${-L.y}"/></svg><g class="bp-lash${s}" opacity="0">${use('brow-right')}</g></g>` };

  /* each mood's face, built from his own pieces */
  const happyEyes = () => `<g transform="${place(ART.browL, [ART.eyeL[0], ART.eyeL[1] + 1], 1.2, 1.05, ART.slantL)}">${use('brow-left')}</g>` +
    `<g transform="${place(ART.browR, [ART.eyeR[0], ART.eyeR[1] + 1], 1.25, 1.3, ART.slantR)}">${use('brow-right')}</g>`;
  const FACE = {
    happy: { brows: [[0, 0], [0, 0]], art: '' },
    cheer: { brows: [[-4, 0], [-4, 0]], art: use('eyes-patch') + use('mouth-patch') + happyEyes() + `<g transform="${place(ART.mouthTop, ART.mouthTop, 1.1, 1.6)}">${use('mouth')}</g>` },
    proud: { brows: [[-2, 0], [-2, 0]], art: use('eyes-patch') + happyEyes() },
    wow: { brows: [[-6, 4], [-6, -4]], art: use('mouth-patch') + `<g filter="url(#gbp-soft)"><ellipse cx="96" cy="153" rx="5" ry="6.4" fill="url(#gbp-oFill)" stroke="#8e3828" stroke-width="1.1"/></g>` },
    kind: { brows: [[-1, -13], [-1, 13]], art: use('mouth-patch') + `<g transform="${place(ART.browR, [96.5, 152.5], 0.62, -0.75, ART.slantR)}">${use('brow-right')}</g>` }
  };
  const browMarkup = (s, [dy, rot]) => { const piv = s === 'L' ? [50, 87] : [125, 79];
    return `<g class="bp-brow${s}" transform="translate(0 ${dy}) rotate(${rot} ${piv[0]} ${piv[1]})">${use(s === 'L' ? 'brow-left' : 'brow-right')}</g>` };

  /* sparkles, hearts and pops around him for the moods (same classes and animations as before) */
  function extras(m) {
    const heart = (x, y, d) => `<path class="d-heart" style="animation-delay:${d}s" d="M${x} ${y + 9}c-11-8-14-12-14-17a7 7 0 0 1 14-2a7 7 0 0 1 14 2c0 5-3 9-14 17z" fill="#EE5D57"/>`;
    const pop = (x1, y1, x2, y2) => `<path class="d-pop" d="M${x1} ${y1}L${x2} ${y2}" stroke="#F3B12B" stroke-width="5" stroke-linecap="round"/>`;
    if (m === 'cheer') return dSpark(-14, 66, 11) + dSpark(186, 80, 9, .4) + dSpark(176, 196, 8, .8) + dSpark(-6, 186, 6, .2);
    if (m === 'wow') return pop(-6, 52, 8, 64) + pop(-12, 84, 4, 86) + pop(176, 52, 162, 64) + pop(182, 84, 166, 86) + dSpark(14, 22, 8) + dSpark(160, 14, 9, .3);
    if (m === 'kind') return heart(176, 62, 0) + heart(-8, 84, 1);
    if (m === 'proud') return dSpark(182, 44, 12) + dSpark(-10, 64, 8, .5) + dSpark(186, 172, 6, .9);
    return '';
  }

  barley = function (cls = '', mood = 'happy') {
    const c = cls.split(' ');
    if (mood === 'cheer' && (c.includes('pop-in') || c.includes('hop')) && Date.now() - lastBray > 4000) { lastBray = Date.now(); setTimeout(() => SFX.heehaw(), 350) }
    const f = FACE[mood] || FACE.happy;
    return `<svg class="mascot bp m-${mood} ${cls}" viewBox="-35 0 241 241" aria-hidden="true">
    <ellipse class="d-shadow" cx="85" cy="234" rx="60" ry="7" fill="currentColor" opacity=".13"/>
    <g class="d-dust" fill="#F6E1CB" stroke="#9d919c" stroke-width="1.6"><circle cx="40" cy="234" r="8"/><circle cx="26" cy="226" r="5"/><circle cx="132" cy="234" r="8"/><circle cx="146" cy="226" r="5"/></g>
    <g class="bp-whole">
      ${use('body')}
      <g class="bp-tail">${use('tail')}</g>
      <g class="bp-head">
        ${earMarkup('L')}${earMarkup('R')}
        ${use('head')}
        <g class="bp-face">${f.art}</g>
        ${lidMarkup('L')}${lidMarkup('R')}
        ${browMarkup('L', f.brows[0])}${browMarkup('R', f.brows[1])}
        <g class="bp-sprig">${use('sprig')}</g>
      </g>
    </g>
    ${extras(mood)}
    <g class="d-shout"><rect x="96" y="2" width="106" height="34" rx="17" fill="#F3B12B" stroke="#BF8409" stroke-width="3"/><text x="149" y="25.5" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="19" fill="#5A3A00">HEE-HAW!</text></g>
  </svg>`;
  };

  barleyMini = function () {
    return `<svg class="mascot-mini" width="26" height="26" viewBox="12 4 154 154" aria-hidden="true">${use('ear-left')}${use('ear-right')}${use('head')}${use('brow-left')}${use('brow-right')}${use('sprig')}</svg>`;
  };

  /* ---------- the rig: one loop moves every Barley that is on screen ---------- */
  const RIG = new WeakMap(), live = document.getElementsByClassName('bp');
  const rnd = (a, b) => a + Math.random() * (b - a);
  function rigOf(svg) {
    let r = RIG.get(svg); if (r) return r;
    const q = s => svg.querySelector(s), m = (svg.getAttribute('class').match(/\bm-(\w+)/) || [])[1] || 'happy', now = performance.now();
    r = { ph: Math.random() * 20, mood: m, ask: svg.classList.contains('ask-b'), whole: q('.bp-whole'), head: q('.bp-head'), tail: q('.bp-tail'), sprig: q('.bp-sprig'),
      ear: { L: [0, 1, 2, 3].map(i => q('.bp-eL' + i)), R: [0, 1, 2, 3].map(i => q('.bp-eR' + i)) },
      cap: { L: [0, 1, 2, 3].map(i => q('.bp-cL' + i)), R: [0, 1, 2, 3].map(i => q('.bp-cR' + i)) },
      lid: { L: q('.bp-lidL'), R: q('.bp-lidR') }, lash: { L: q('.bp-lashL'), R: q('.bp-lashR') },
      acts: [], nextBlink: now + rnd(1200, 4000), nextTwitch: now + rnd(1500, 4500) };
    RIG.set(svg, r); return r;
  }
  const env = (p) => Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);           // 0 -> 1 -> 0 over an action
  function setEar(r, s, deg) {
    const c = EAR[s];
    r.ear[s].forEach((g, i) => { const d = deg * c.weights[i]; if (g) g.setAttribute('transform', `rotate(${d.toFixed(2)} ${c.joints[i][0]} ${c.joints[i][1]})`);
      const cap = r.cap[s][i]; if (cap) cap.setAttribute('opacity', Math.min(1, Math.abs(d) / 0.8).toFixed(2)) });
  }
  function setLid(r, s, v) {
    const L = LIDS[s], h = L.h * Math.max(0, Math.min(1, v)), lash = r.lash[s];
    if (r.lid[s]) r.lid[s].setAttribute('height', h.toFixed(2));
    if (lash) { lash.setAttribute('opacity', v > 0.08 ? Math.min(1, v * 3).toFixed(2) : 0); if (v > 0.08) lash.setAttribute('transform', place(ART.browR, [L.cx, L.y + h - 1], L.lashW, -0.85, ART.slantR)) }
  }
  function pose(svg, now) {
    const r = rigOf(svg), t = now / 1000 + r.ph, m = r.mood;
    let head = 2 * Math.sin(t * 0.92), headY = 0, tail = 1 + 8 * Math.sin(t * 2.4), sprig = 4 * Math.sin(t * 2.9);
    let earL = 0, earR = 0, lidL = 0, lidR = 0, wy = 0, wr = 0, breathe = 0.012 * Math.sin(t * 1.96);
    if (m === 'cheer') { const f = Math.abs(Math.sin(t * 11)); earL = -10 - 10 * f; earR = 10 + 10 * f; tail = 16 * Math.sin(t * 14) }
    else if (m === 'kind') { earL = -14; earR = 14; head = -6 + Math.sin(t * 0.8) }
    else if (m === 'wow') { earL = 8; earR = -8 }
    else if (m === 'proud') { head = 3 * Math.sin(t * 1.4); headY = -1 }
    if (r.ask) { head = 6 * Math.sin(t * 1.6); earL += -6 - 3 * Math.sin(t * 2.6); earR += 6 + 3 * Math.sin(t * 2.6 + 1) }
    // random life: blinks (not while his eyes are already closed) and ear twitches
    const eyesClosed = m === 'cheer' || m === 'proud';
    if (now > r.nextBlink) { if (!eyesClosed) r.acts.push({ k: 'blink', s: now, d: 260 }); if (Math.random() < 0.2 && !eyesClosed) r.acts.push({ k: 'blink', s: now + 340, d: 240 }); r.nextBlink = now + rnd(2200, 5500) }
    if (now > r.nextTwitch) { r.acts.push({ k: Math.random() < 0.5 ? 'twitchL' : 'twitchR', s: now, d: 450 }); r.nextTwitch = now + rnd(1800, 5000) }
    // actions: blinks, twitches and the tricks (tap, random antics)
    r.acts = r.acts.filter(a => now < a.s + a.d);
    for (const a of r.acts) { const p = (now - a.s) / a.d; if (p < 0) continue; const e = env(p);
      if (a.k === 'blink') { lidL = Math.max(lidL, e); lidR = Math.max(lidR, e) }
      else if (a.k === 'twitchL') earL += -11 * e;
      else if (a.k === 'twitchR') earR += 11 * e;
      else if (a.k === 't-wink') lidR = Math.max(lidR, Math.min(1, e * 1.6));
      else if (a.k === 't-ears') { const w = 18 * Math.sin(p * Math.PI * 6) * e; earL -= Math.abs(w); earR += Math.abs(w) }
      else if (a.k === 't-kick') { tail += 22 * Math.sin(p * Math.PI * 6) * e; wy -= 8 * env(Math.min(1, p * 2)) }
      else if (a.k === 't-heehaw') { head += 4 * Math.sin(p * Math.PI * 4) * e; earL -= 16 * e; earR += 16 * e }
      else if (a.k === 't-tickle') { const w = Math.sin(p * Math.PI * 8) * e; earL -= 18 * Math.abs(w); earR += 18 * Math.abs(w); wr += 4 * w }
      else if (a.k === 'hop') { wy -= 10 * env(p) }
    }
    if (eyesClosed) { lidL = 0; lidR = 0 }
    r.whole.setAttribute('transform', `translate(0 ${wy.toFixed(2)}) rotate(${wr.toFixed(2)} 85 236) translate(85 236) scale(${(1 - breathe / 3).toFixed(4)} ${(1 + breathe).toFixed(4)}) translate(-85 -236)`);
    r.head.setAttribute('transform', `translate(0 ${headY}) rotate(${head.toFixed(2)} 85 162)`);
    r.tail.setAttribute('transform', `rotate(${tail.toFixed(2)} 31 207)`);
    r.sprig.setAttribute('transform', `rotate(${sprig.toFixed(2)} 124 141)`);
    setEar(r, 'L', earL); setEar(r, 'R', earR); setLid(r, 'L', lidL); setLid(r, 'R', lidR);
  }
  function frame(now) {
    if (!document.hidden) {
      const vh = innerHeight;
      for (let i = 0; i < live.length; i++) { const svg = live[i], b = svg.getBoundingClientRect();
        if (b.width && b.bottom > -50 && b.top < vh + 50 && !svg.classList.contains("rive-on")) pose(svg, now) }
    }
    requestAnimationFrame(frame);
  }
  if (motionOK()) requestAnimationFrame(frame);

  /* tricks (tap, random antics) also move the puppet; the old class still triggers the HEE-HAW sign */
  const bt0 = barleyTrick;
  barleyTrick = function (m, t) { bt0(m, t); if (m && m.classList && m.classList.contains('bp') && motionOK()) rigOf(m).acts.push({ k: t, s: performance.now(), d: t === 't-wink' ? 800 : 1000 }) };
})();
