/* ============ BARLEY, VECTOR PUPPET: the traced vector art (20b) on joints, moved in code ============
   Replaces the drawn Barley. The parts come from art/barley/vector/barley.svg, traced from art/barley/donkey-with-wheat.png,
   so at rest he matches the approved art and stays sharp at every size. One shared sprite holds the parts; each Barley
   on the page is a few <use> references, moved by one frame loop: breathing, head sway, ears, tail, sprig, blinks,
   the five mood faces, the "ask" head tilt and the tricks.
   Drawing frame: 684 x 964 (4x the original 171 x 241), drawn at scale(.25) inside the same viewBox as before, so the
   shadow, dust, sparkles, hearts and the HEE-HAW sign keep their places.
   Whole-body moves (hop, mini-hop, pop-in, the trot) are still the existing CSS/GSAP on the outer <svg>. */
(() => {
  const V = BARLEY_VEC, NS = 'http://www.w3.org/2000/svg';
  // joints, in the 684 x 964 drawing frame
  const P = { whole: [330, 930], head: [350, 648], earL: [232, 300], earR: [410, 290], tail: [132, 868], sprig: [450, 600],
    eyeL: [258, 430], eyeR: [464, 412], browL: [240, 332], browR: [452, 308], mouth: [384, 588] };
  const INK = '#29242b';

  /* one shared sprite with every part, referenced by every Barley on the page */
  function sprite() {
    if (document.getElementById('gbv-sprite')) return;
    const svg = document.createElementNS(NS, 'svg');
    svg.id = 'gbv-sprite'; svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('style', 'position:absolute;width:0;height:0;overflow:hidden;pointer-events:none');
    svg.innerHTML = '<defs>' + Object.entries(V).map(([k, v]) => `<g id="gbv-${k}">${v}</g>`).join('') + '</defs>';
    document.body.insertBefore(svg, document.body.firstChild);
  }
  sprite();
  const use = id => `<use href="#gbv-${id}"/>`;

  /* the faces: happy is the art as drawn; the others close the eyes, stretch the mouth or swap in an "o" */
  const closedEyes = `<g class="bv-closed" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round">
      <path d="M208 444C232 408 290 408 314 444"/><path d="M418 428C440 394 490 394 510 428"/></g>`;
  const mouthAt = (sx, sy) => `<g transform="translate(${P.mouth[0]} ${P.mouth[1]}) scale(${sx} ${sy}) translate(${-P.mouth[0]} ${-P.mouth[1]})">${use('mouth')}</g>`;
  const FACE = {
    happy: { brows: [[0, 0], [0, 0]], eyes: true, mouth: use('mouth') },
    cheer: { brows: [[-16, 0], [-16, 0]], eyes: false, mouth: mouthAt(1.1, 1.6) },
    proud: { brows: [[-8, 0], [-8, 0]], eyes: false, mouth: use('mouth') },
    wow: { brows: [[-24, 6], [-24, -6]], eyes: true, big: true, mouth: `<ellipse cx="386" cy="608" rx="22" ry="28" fill="#c0523c" stroke="#6b2a22" stroke-width="6"/>` },
    kind: { brows: [[-4, -13], [-4, 13]], eyes: true, mouth: mouthAt(0.82, 0.6) }
  };
  const brow = (s, [dy, rot]) => { const p = s === 'L' ? P.browL : P.browR;
    return `<g transform="translate(0 ${dy}) rotate(${rot} ${p[0]} ${p[1]})">${use(s === 'L' ? 'brow-left' : 'brow-right')}</g>` };
  const eye = (s, big) => { const p = s === 'L' ? P.eyeL : P.eyeR, k = big ? 1.08 : 1;
    const lash = s === 'L' ? 'M206 432C236 446 282 446 312 432' : 'M414 414C442 428 488 428 514 414';
    return `<g transform="translate(${p[0]} ${p[1]}) scale(${k}) translate(${-p[0]} ${-p[1]})"><g class="bv-eye${s}">${use(s === 'L' ? 'eye-left' : 'eye-right')}</g>` +
      `<path class="bv-lash${s}" d="${lash}" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" opacity="0"/></g>` };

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
    if (mood === 'cheer' && (c.includes('pop-in') || c.includes('hop')) && Date.now() - lastBray > 4000) { lastBray = Date.now(); setTimeout(() => SFX.bray ? SFX.bray('happy') : SFX.heehaw(), 350) }
    const f = FACE[mood] || FACE.happy;
    return `<svg class="mascot bp m-${mood} ${cls}" viewBox="-35 0 241 241" aria-hidden="true">
    <ellipse class="d-shadow" cx="85" cy="234" rx="60" ry="7" fill="currentColor" opacity=".13"/>
    <g class="d-dust" fill="#F6E1CB" stroke="#9d919c" stroke-width="1.6"><circle cx="40" cy="234" r="8"/><circle cx="26" cy="226" r="5"/><circle cx="132" cy="234" r="8"/><circle cx="146" cy="226" r="5"/></g>
    <g class="bp-whole"><g transform="scale(.25)"><g class="bv-whole">
      <g class="bv-tail">${use('tail')}</g>
      ${use('body')}
      <g class="bv-head">
        <g class="bv-earL">${use('ear-left')}</g><g class="bv-earR">${use('ear-right')}</g>
        ${use('skull')}${use('head-shade')}${use('mane')}
        ${brow('L', f.brows[0])}${brow('R', f.brows[1])}
        ${f.eyes ? eye('L', f.big) + eye('R', f.big) : closedEyes}
        ${use('muzzle')}${use('cheek')}${use('nostril-left')}${use('nostril-right')}
        ${f.mouth}
        <g class="bv-sprig">${use('sprig')}</g>
      </g>
    </g></g></g>
    ${extras(mood)}
    <g class="d-shout"><rect x="96" y="2" width="106" height="34" rx="17" fill="#F3B12B" stroke="#BF8409" stroke-width="3"/><text x="149" y="25.5" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="19" fill="#5A3A00">HEE-HAW!</text></g>
  </svg>`;
  };

  barleyMini = function () {
    return `<svg class="mascot-mini" width="26" height="26" viewBox="12 4 154 154" aria-hidden="true"><g transform="scale(.25)">${use('ear-left')}${use('ear-right')}${use('skull')}${use('head-shade')}${use('mane')}` +
      `${use('brow-left')}${use('brow-right')}${use('eye-left')}${use('eye-right')}${use('muzzle')}${use('cheek')}${use('nostril-left')}${use('nostril-right')}${use('mouth')}${use('sprig')}</g></svg>`;
  };

  /* ---------- the rig: one loop moves every Barley that is on screen ---------- */
  const RIG = new WeakMap(), live = document.getElementsByClassName('bp');
  const rnd = (a, b) => a + Math.random() * (b - a);
  const rot = (d, p) => `rotate(${d.toFixed(2)} ${p[0]} ${p[1]})`;
  function rigOf(svg) {
    let r = RIG.get(svg); if (r) return r;
    const q = s => svg.querySelector(s), m = (svg.getAttribute('class').match(/\bm-(\w+)/) || [])[1] || 'happy', now = performance.now();
    r = { ph: Math.random() * 20, mood: m, ask: svg.classList.contains('ask-b'), whole: q('.bv-whole'), head: q('.bv-head'), tail: q('.bv-tail'), sprig: q('.bv-sprig'),
      ear: { L: q('.bv-earL'), R: q('.bv-earR') }, eye: { L: q('.bv-eyeL'), R: q('.bv-eyeR') }, lash: { L: q('.bv-lashL'), R: q('.bv-lashR') },
      acts: [], nextBlink: now + rnd(1200, 4000), nextTwitch: now + rnd(1500, 4500) };
    RIG.set(svg, r); return r;
  }
  const env = (p) => Math.sin(Math.min(1, Math.max(0, p)) * Math.PI);           // 0 -> 1 -> 0 over an action
  function setLid(r, s, v) {                                                    // 0 open .. 1 shut: the eye squashes onto a lash line
    const e = r.eye[s], l = r.lash[s]; if (!e) return; v = Math.max(0, Math.min(1, v));
    const p = s === 'L' ? P.eyeL : P.eyeR;
    e.setAttribute('transform', `translate(0 ${p[1]}) scale(1 ${(1 - 0.94 * v).toFixed(3)}) translate(0 ${-p[1]})`);
    if (l) l.setAttribute('opacity', v > 0.55 ? ((v - 0.55) / 0.45).toFixed(2) : 0);
  }
  function pose(svg, now) {
    const r = rigOf(svg); if (!r.whole) return;
    const t = now / 1000 + r.ph, m = r.mood;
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
    const W = P.whole;
    r.whole.setAttribute('transform', `translate(0 ${(wy * 4).toFixed(1)}) ${rot(wr, W)} translate(${W[0]} ${W[1]}) scale(${(1 - breathe / 3).toFixed(4)} ${(1 + breathe).toFixed(4)}) translate(${-W[0]} ${-W[1]})`);
    r.head.setAttribute('transform', `translate(0 ${headY * 4}) ${rot(head, P.head)}`);
    r.tail.setAttribute('transform', rot(tail, P.tail));
    r.sprig.setAttribute('transform', rot(sprig, P.sprig));
    r.ear.L.setAttribute('transform', rot(earL, P.earL)); r.ear.R.setAttribute('transform', rot(earR, P.earR));
    if (!eyesClosed) { setLid(r, 'L', lidL); setLid(r, 'R', lidR) }
  }
  function frame(now) {
    if (!document.hidden) {
      const vh = innerHeight;
      for (let i = 0; i < live.length; i++) { const svg = live[i], b = svg.getBoundingClientRect();
        if (b.width && b.bottom > -50 && b.top < vh + 50) pose(svg, now) }
    }
    requestAnimationFrame(frame);
  }
  if (motionOK()) requestAnimationFrame(frame);

  /* tricks (tap, random antics) also move the puppet; the old class still triggers the HEE-HAW sign */
  const bt0 = barleyTrick;
  barleyTrick = function (m, t) { bt0(m, t); if (m && m.classList && m.classList.contains('bp') && motionOK()) rigOf(m).acts.push({ k: t, s: performance.now(), d: t === 't-wink' ? 800 : 1000 }) };
})();
