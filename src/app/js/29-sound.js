/* ============ SOUND: Glean's own instruments ============
   Everything is made right here in code, so there are no sound files to download or license.
   The palette comes from the Bible's world: David's lyre (a plucked string), handbells, a wooden marimba,
   Miriam's timbrel (frame drum and jingles), clinking talents, parchment, the shofar, and Barley's bray.
   Rules from game sound design that this follows:
   - one key for everything (D major pentatonic), so sounds that overlap still harmonize
   - struck and plucked tones that ring and fade, played in a small stone-chapel reverb, never raw beeps
   - rewards rise and "lock into place"; a mistake is a soft, low knock, never a buzzer
   - the sounds you hear most (taps, right answers) are short and vary a little each time so they don't grate
   It replaces the old beeps by filling in SFX, SND and CELEB_SND with the same names, so every caller stays put. */
(function () {
  const D4 = 293.66, PENTA = [0, 2, 4, 7, 9];
  const st = n => D4 * Math.pow(2, n / 12);                       // n semitones above D4
  const pent = i => { const o = Math.floor(i / 5), s = PENTA[((i % 5) + 5) % 5]; return st(o * 12 + s) }; // i-th note of the pentatonic from D4
  const hum = (a = .03) => 1 + (Math.random() - .5) * a;         // a touch of variation
  let ctx = null, bus = null, rev = null, lastSound = 0;
  const stamp = () => { lastSound = performance.now() };
  const cache = new Map();

  function A() {
    if (!ctx) { const C = window.AudioContext || window.webkitAudioContext; if (!C) return null; ctx = new C();
      const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -16; comp.knee.value = 14; comp.ratio.value = 3; comp.attack.value = .003; comp.release.value = .25;
      const out = ctx.createGain(); out.gain.value = .95; comp.connect(out).connect(ctx.destination); bus = comp;
      rev = ctx.createConvolver(); rev.buffer = impulse(2.1); rev.connect(bus) }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx }
  // a small stone chapel: a short pre-delay, then a soft, darkening tail
  function impulse(sec) {
    const r = ctx.sampleRate, n = Math.floor(r * sec), b = ctx.createBuffer(2, n, r), pre = Math.floor(r * .018);
    for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let lp = 0;
      for (let i = pre; i < n; i++) { const t = (i - pre) / (n - pre); lp += ((Math.random() * 2 - 1) - lp) * (.62 - .5 * t); d[i] = lp * Math.pow(1 - t, 3.4) * .5 } }
    return b }
  // build a sound once as samples, keep it, and scale it so its loudest point is 1
  function make(key, sec, fill) {
    if (cache.has(key)) return cache.get(key); if (!A()) return null;
    const r = ctx.sampleRate, n = Math.max(32, Math.floor(r * sec)), b = ctx.createBuffer(1, n, r), d = b.getChannelData(0);
    fill(d, r, n); let pk = 0; for (let i = 0; i < n; i++) { const v = Math.abs(d[i]); if (v > pk) pk = v }
    if (pk > 0) for (let i = 0; i < n; i++) d[i] /= pk;
    cache.set(key, b); return b }
  const env = (i, r, att, dec) => Math.min(1, i / (att * r)) * Math.exp(-i / (dec * r));

  /* ---------- the instruments ---------- */
  const I = {
    // David's lyre: a plucked string (Karplus-Strong), soft pick, rings about a second and a half
    lyre: f => make('ly' + f.toFixed(1), 1.6, (d, r, n) => {
      const P = r / f - .5, ip = Math.floor(P), fr = P - ip, g = Math.pow(.001, 1 / (f * 1.1));
      let lp = 0; for (let i = 0; i < ip + 2 && i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * .5; d[i] = lp }
      for (let i = ip + 2; i < n; i++) { const a = d[i - ip] * (1 - fr) + d[i - ip - 1] * fr, b = d[i - ip - 1] * (1 - fr) + d[i - ip - 2] * fr; d[i] = (a + b) * .5 * g }
      for (let i = 0; i < n; i++) d[i] *= Math.min(1, i / (r * .002)) }),
    // a handbell / celesta: bright bar partials over a sweet fundamental
    bell: f => make('bl' + f.toFixed(1), 1.4, (d, r, n) => {
      for (const [m, a, t] of [[1, 1, .45], [2, .35, .25], [3, .12, .15], [4.16, .08, .09], [5.43, .05, .06], [8.93, .02, .03]]) {
        const w = 2 * Math.PI * f * m / r, ph = Math.random() * 6.3; if (f * m > r / 2.2) continue;
        for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i + ph) * env(i, r, .0015, t) } }),
    // a wooden marimba bar: warm fundamental, a quick woody overtone and a mallet click
    mallet: f => make('ml' + f.toFixed(1), 1.1, (d, r, n) => {
      for (const [m, a, t] of [[1, 1, .28], [3.93, .32, .045], [9.2, .1, .012]]) { const w = 2 * Math.PI * f * m / r; if (f * m > r / 2.2) continue;
        for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i) * env(i, r, .0008, t) }
      for (let i = 0; i < r * .004; i++) d[i] += (Math.random() * 2 - 1) * .25 * (1 - i / (r * .004)) }),
    // a short marimba note for right answers: same wood, but it stops ringing sooner
    pip: f => make('pq' + f.toFixed(1), .4, (d, r, n) => {
      for (const [m, a, t] of [[1, 1, .08], [3.93, .3, .025], [9.2, .08, .008]]) { const w = 2 * Math.PI * f * m / r; if (f * m > r / 2.2) continue;
        for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i) * env(i, r, .0008, t) }
      for (let i = 0; i < r * .003; i++) d[i] += (Math.random() * 2 - 1) * .2 * (1 - i / (r * .003)) }),
    // a little wooden "tok" for taps: very short, soft, a bead on a table
    tok: f => make('tk' + f.toFixed(1), .09, (d, r, n) => {
      const w = 2 * Math.PI * f / r; let lp = 0;
      for (let i = 0; i < n; i++) { lp += ((Math.random() * 2 - 1) - lp) * .35; d[i] = Math.sin(w * i) * env(i, r, .0006, .018) + .5 * Math.sin(w * 2.7 * i) * env(i, r, .0004, .006) + lp * .3 * env(i, r, .0002, .003) } }),
    // talents: two thin coins touching
    coin: f => make('cn' + f.toFixed(1), .7, (d, r, n) => {
      for (const [m, a, t] of [[1, 1, .16], [1.53, .6, .12], [2.41, .4, .08], [3.9, .2, .05]]) { const w = 2 * Math.PI * f * m / r; if (f * m > r / 2.2) continue;
        for (let i = 0; i < n; i++) d[i] += a * Math.sin(w * i + m) * env(i, r, .0004, t) } }),
    // Miriam's timbrel: the frame drum's skin
    drum: f => make('dr' + f.toFixed(1), .7, (d, r, n) => {
      let ph = 0, lp = 0; for (let i = 0; i < n; i++) { const fi = f * (1 + .6 * Math.exp(-i / (r * .03))); ph += 2 * Math.PI * fi / r; lp += ((Math.random() * 2 - 1) - lp) * .08;
        d[i] = Math.sin(ph) * env(i, r, .001, .16) + lp * 2.2 * env(i, r, .0005, .035) } }),
    // ...and its jingles
    jingle: () => make('jg', .5, (d, r, n) => {
      for (let k = 0; k < 5; k++) { const f = 3900 + k * 830 + Math.random() * 300, o = Math.floor(Math.random() * r * .025), w = 2 * Math.PI * f / r;
        for (let i = o; i < n; i++) d[i] += Math.sin(w * (i - o)) * env(i - o, r, .0003, .07 + Math.random() * .05) * (Math.random() * .6 + .7) } }),
    noise: () => make('nz', 2, d => { for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1 })
  };

  /* ---------- playing ---------- */
  function play(b, { t = 0, vol = .5, rate = 1, wet = .18, pan = 0, lp } = {}) {
    const c = A(); if (!c || !b) return; stamp(); const s = c.createBufferSource(); s.buffer = b; s.playbackRate.value = rate;
    const g = c.createGain(); g.gain.value = vol; let node = s;
    if (lp) { const f = c.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = lp; node.connect(f); node = f }
    node.connect(g); node = g;
    if (pan && c.createStereoPanner) { const p = c.createStereoPanner(); p.pan.value = pan; node.connect(p); node = p }
    node.connect(bus); if (wet > 0) { const w = c.createGain(); w.gain.value = wet; node.connect(w).connect(rev) }
    s.start(c.currentTime + Math.max(0, t)) }
  // filtered breath of noise: parchment, whooshes, quill scratches
  function air({ t = 0, dur = .3, vol = .2, type = 'bandpass', f = 1200, f2, q = 1, wet = .12, att = .01 } = {}) {
    const c = A(); if (!c) return; stamp(); const T = c.currentTime + t, s = c.createBufferSource(); s.buffer = I.noise(); s.loop = true;
    const fl = c.createBiquadFilter(); fl.type = type; fl.Q.value = q; fl.frequency.setValueAtTime(f, T); if (f2) fl.frequency.exponentialRampToValueAtTime(f2, T + dur);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(vol, T + att); g.gain.exponentialRampToValueAtTime(.0001, T + dur);
    s.connect(fl).connect(g).connect(bus); if (wet) { const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(rev) }
    s.start(T, Math.random() * 1.5); s.stop(T + dur + .05) }
  // shaped oscillator voices: the shofar and Barley
  function voice({ t = 0, notes, type = 'sawtooth', vol = .2, formants = [], vib = 0, breath = 0, wet = .2, lp = 3000 }) {
    const c = A(); if (!c) return; stamp(); const T = c.currentTime + t, o = c.createOscillator(); o.type = type;
    const end = T + notes[notes.length - 1][0]; o.frequency.setValueAtTime(notes[0][1], T); notes.slice(1).forEach(([s, f]) => o.frequency.exponentialRampToValueAtTime(f, T + s));
    let src = o; if (vib) { const l = c.createOscillator(), lg = c.createGain(); l.frequency.value = 5.2; lg.gain.value = vib; l.connect(lg).connect(o.frequency); l.start(T); l.stop(end + .1) }
    const low = c.createBiquadFilter(); low.type = 'lowpass'; low.frequency.value = lp; src.connect(low);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, T); g.gain.exponentialRampToValueAtTime(vol, T + .05); g.gain.setValueAtTime(vol, end - .09); g.gain.exponentialRampToValueAtTime(.0001, end);
    if (formants.length) formants.forEach(([f, q, a]) => { const bp = c.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = f; bp.Q.value = q; const fg = c.createGain(); fg.gain.value = a; low.connect(bp).connect(fg).connect(g) });
    else low.connect(g);
    g.connect(bus); const w = c.createGain(); w.gain.value = wet; g.connect(w).connect(rev);
    o.start(T); o.stop(end + .05);
    if (breath) air({ t, dur: notes[notes.length - 1][0], vol: breath, f: 1800, q: .7, wet: .05, att: .04 }) }

  /* ---------- the phrases ---------- */
  const chord = (notes, t, gap, vol, inst = 'lyre', wet = .16) => notes.forEach((n, i) => play(I[inst](st(n)), { t: t + i * gap, vol: vol * hum(.1), rate: hum(.004), wet, pan: (i / Math.max(1, notes.length - 1) - .5) * .5 }));
  const timbrel = (t, vol = .35) => { play(I.drum(98), { t, vol, wet: .15 }); [0, .07, .13].forEach((o, k) => play(I.jingle(), { t: t + o, vol: vol * (.55 - k * .12), rate: hum(.08), wet: .2, pan: (k - 1) * .3 })) };
  const shofar = (t, calls, vol = .14) => { let s = t; calls.forEach(([len, top]) => { voice({ t: s, notes: [[0, st(top - 7)], [.09, st(top)], [len, st(top) * 1.015]], type: 'sawtooth', vol, vib: 3, breath: .02, lp: 2400, formants: [[520, 3, 1], [1150, 4, .6], [2400, 5, .25]], wet: .28 }); s += len + .06 }) };

  const HEE = [[900, 6, 1], [2400, 8, .7], [3300, 9, .3]], HAW = [[650, 5, 1], [1080, 6, .8], [2500, 8, .2]];
  const hee = (t, a, b, len, vol = .12) => voice({ t, notes: [[0, a], [len * .65, b], [len, b * .9]], vol, lp: 4200, breath: .05, formants: HEE, wet: .12 });
  const haw = (t, a, b, len, vol = .22, vib = 9) => voice({ t, notes: [[0, a], [len * .3, a * .92], [len, b]], vol, lp: 2600, vib, breath: .02, formants: HAW, wet: .12 });
  const P = {
    tap: () => play(I.tok(st(19) * hum(.06)), { vol: .16, wet: .04, rate: hum(.03) }),
    switch: on => { play(I.tok(st(on ? 14 : 19)), { vol: .14, wet: .04 }); play(I.tok(st(on ? 19 : 14)), { t: .05, vol: .12, wet: .04 }) },
    sheetOpen: () => { air({ dur: .22, vol: .045, f: 700, f2: 2600, q: .8, wet: .06 }); play(I.mallet(st(-5)), { t: .02, vol: .12, wet: .1, lp: 1400 }) },
    sheetClose: () => air({ dur: .18, vol: .035, f: 2400, f2: 600, q: .8, wet: .04 }),
    drop: () => { play(I.tok(st(2)), { vol: .2, wet: .06 }); play(I.drum(130), { vol: .12, wet: .04 }) },
    // right answer: two marimba notes a fifth apart, a bell sparkle on top
    correct: () => { const up = Math.random() < .5 ? 0 : 2; play(I.pip(st(7 + up)), { vol: .46, wet: .07 }); play(I.pip(st(12 + up)), { t: .06, vol: .5, wet: .07 }) },
    // wrong answer: a soft, low, muted knock down a minor third; gentle, not a buzzer
    wrong: () => { play(I.mallet(st(2)), { vol: .22, wet: .08, lp: 900 }); play(I.mallet(st(-1)), { t: .13, vol: .24, wet: .1, lp: 800 }) },
    // a streak of right answers climbs the scale a step with each one (it stops climbing before it gets shrill)
    combo: n => { const b = 4 + Math.min(n || 0, 4); [0, 1, 2].forEach(k => play(I.pip(pent(b + k)), { t: k * .065, vol: .32, wet: .08 })) },
    // talents: a couple of coins chinking together
    coin: () => { play(I.coin(2093 * hum(.03)), { vol: .22, wet: .12, pan: -.15 }); play(I.coin(2637 * hum(.03)), { t: .07, vol: .2, wet: .14, pan: .15 }) },
    // a chest knock: the frame drum, deeper knocks ring higher as it's about to open
    thunk: n => { play(I.drum(80 + (n || 0) * 18), { vol: .55, wet: .1 }); play(I.tok(st(-2 + (n || 0) * 2)), { vol: .1, wet: .04 }) },
    // the chest lid: a deep wooden thump, the hinge, a quick run up the marimba and the talents inside
    open: () => { play(I.drum(66), { vol: .62, wet: .1 }); air({ t: .03, dur: .26, vol: .035, f: 280, f2: 1100, q: 3, wet: .04 });
      [0, 1, 2, 3, 4, 5].forEach(k => play(I.pip(pent(k)), { t: .14 + k * .05, vol: .3, wet: .08 }));
      play(I.coin(1568 * hum(.03)), { t: .46, vol: .16, wet: .08, pan: -.15 }); play(I.coin(1976 * hum(.03)), { t: .52, vol: .14, wet: .08, pan: .15 }) },
    reveal: r => { const lv = { common: 0, rare: 1, epic: 2, legendary: 3 }[r] || 0;
      play(I.bell(st(12)), { vol: .22, wet: .14 }); if (lv >= 1) play(I.bell(st(19)), { t: .1, vol: .16, wet: .14 });
      if (lv >= 2) [0, 1, 2, 3].forEach(k => play(I.pip(pent(5 + k)), { t: .25 + k * .07, vol: .28, wet: .08 }));
      if (lv >= 3) { timbrel(.2, .3); chord([-12, 0, 4, 7, 12], .25, .03, .2) } },
    // the all-purpose "well done!": the timbrel shakes and the lyre strums a D major chord
    fanfare: () => { timbrel(0, .32); chord([-12, 0, 4, 7, 12], .03, .035, .26) },
    // Barley: a real bray, a nasal "hee" breathed in and a buzzy "haw" breathed out, twice
    heehaw: () => [0, .78].forEach((s, k) => {
      voice({ t: s, notes: [[0, 820 - k * 40], [.2, 1020 - k * 40], [.3, 900]], type: 'sawtooth', vol: .12, lp: 4200, breath: .05, formants: [[900, 6, 1], [2400, 8, .7], [3300, 9, .3]], wet: .12 });
      voice({ t: s + .32, notes: [[0, 330 - k * 20], [.12, 300], [.42, 235 - k * 10]], type: 'sawtooth', vol: .22, lp: 2600, vib: 9, breath: .02, formants: [[650, 5, 1], [1080, 6, .8], [2500, 8, .2]], wet: .12 }) }),
    // four more moods for Barley
    // a quick, happy "hee-haw!": one bright cycle
    brayHappy: () => { hee(0, 900, 1120, .2, .14); haw(.22, 360, 270, .3, .26, 7) },
    // a curious "haw... hee?": low first, then up at the end like a question
    brayCurious: () => { haw(0, 300, 250, .28, .24, 6); hee(.32, 760, 1000, .22, .14) },
    // a donkey giggle: four little "heh" puffs tumbling down, then a snort
    brayGiggle: () => { [0, 1, 2, 3].forEach(k => hee(k * .13, 1000 - k * 70, 1060 - k * 70, .09, .14)); air({ t: .56, dur: .14, vol: .09, type: 'lowpass', f: 700, q: 1.5, wet: .04, att: .005 }) },
    // a sleepy, contented sigh: a soft low "hawww" with a breath on the way out
    braySleepy: () => { haw(0, 260, 200, .55, .2, 4); air({ t: .45, dur: .35, vol: .025, f: 900, f2: 500, q: .6, wet: .08, att: .06 }) }
  };
  // the special-event scenes (celebrate.js): timed to land with what you see
  const C = {
    rise: () => { [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].forEach(k => play(I.lyre(pent(k)), { t: k * .055, vol: .2, wet: .18, pan: (k / 9 - .5) * .6 })); timbrel(.58, .32); chord([-12, 0, 7, 12], .6, .02, .22) },
    seal: () => { air({ dur: .6, vol: .03, f: 500, f2: 1800, q: .7 }); play(I.drum(70), { t: .55, vol: .7, wet: .12 }); play(I.tok(st(-7)), { t: .56, vol: .25, wet: .06 }); chord([-12, 0, 4, 7], .85, .08, .26) },
    book: () => { air({ dur: .45, vol: .05, f: 600, f2: 2400, q: .6, wet: .08 }); chord([-12, -5, 0, 4], .3, .0, .2); chord([0, 4, 7], .85, .09, .2) },
    spin: () => { air({ dur: .5, vol: .05, f: 400, f2: 2400, q: 1.2 }); [0, 1, 2, 3, 4, 5].forEach(k => play(I.pip(pent(4 + k)), { t: .1 + k * .065, vol: .28, wet: .08 })) },
    ding: i => play(I.pip(pent(5 + Math.min(i || 0, 4))), { vol: .32, wet: .08 }),
    flame: () => { air({ dur: .7, vol: .07, type: 'lowpass', f: 300, f2: 2000, q: .5, att: .2 }); [0, 1, 2, 3].forEach(k => play(I.pip(pent(5 + k)), { t: .45 + k * .08, vol: .32, wet: .08 })) },
    drop: () => { play(I.drum(90), { t: .45, vol: .6, wet: .12 }); timbrel(.47, .28); chord([-12, 0, 7], .55, .05, .2) },
    horn: () => { shofar(0, [[.22, 7], [.22, 7], [.6, 12]]); timbrel(.55, .32); chord([-12, 0, 4, 7], 1.0, .03, .22) },
    write: () => { for (let k = 0; k < 9; k++) air({ t: k * .1 + Math.random() * .03, dur: .06, vol: .025, type: 'highpass', f: 3500, q: .5, wet: .02 }); chord([0, 4, 7], 1.1, .1, .22) }
  };

  /* ---------- plug into the app: same names as before ---------- */
  const on = () => SFX.isOn();
  const guard = fn => (...a) => { if (!on()) return; try { fn(...a) } catch (e) {} };
  Object.keys(P).filter(k => k in SFX || k === 'switch').forEach(k => { if (k !== 'switch') SFX[k] = guard(P[k]) });
  // taps keep the original recorded click (the user preferred it); the wooden tok only plays if the click hasn't loaded yet
  const sndPlay0 = typeof SND !== 'undefined' ? SND.play : null;
  const sample = (n, v) => { const ok = !!(sndPlay0 && sndPlay0(n, v)); if (ok) stamp(); return ok };
  const click = () => { if (!sample('click', .5)) P.tap() };
  SFX.tap = guard(click);
  // Barley's moods. 'tap' picks a different one each time; late at night he's sleepy
  const BRAYS = { classic: P.heehaw, happy: P.brayHappy, curious: P.brayCurious, giggle: P.brayGiggle, sleepy: P.braySleepy };
  let lastBray = '';
  SFX.bray = guard(mood => {
    let m = mood;
    if (mood === 'tap') { const h = new Date().getHours(); if (h >= 21 || h < 6) m = 'sleepy';
      else { const pool = ['classic', 'giggle', 'curious', 'happy'].filter(k => k !== lastBray); m = pool[Math.floor(Math.random() * pool.length)] } }
    lastBray = m; (BRAYS[m] || P.heehaw)() });
  // a little buzz with the sounds, as before (the vibration setting lives with Read aloud)
  if (typeof HAP !== 'undefined') Object.entries({ tap: 'tap', correct: 'success', wrong: 'error', coin: 'coin', fanfare: 'fanfare', reveal: 'heavy', thunk: 'heavy', combo: 'combo', heehaw: 'bray', bray: 'bray', open: 'open' })
    .forEach(([fn, k]) => { const f0 = SFX[fn]; if (typeof f0 === 'function') SFX[fn] = function () { try { HAP.play(k) } catch (e) {} return f0.apply(this, arguments) } });
  if (typeof SND !== 'undefined') SND.play = (n) => { if (!on()) return true; try { ({ click, select: click, open: P.sheetOpen, close: P.sheetClose, switch: () => P.switch(true), drop: P.drop }[n] || P.tap)() } catch (e) {} return true };
  if (typeof CELEB_SND !== 'undefined') Object.keys(C).forEach(k => { CELEB_SND[k] = guard(C[k]) });
  // warm up the instruments heard most, so the first tap and first right answer play instantly
  addEventListener('pointerdown', () => { try { if (!A()) return; [I.tok(st(19)), I.tok(st(14)), I.pip(st(7)), I.pip(st(12)), I.pip(st(9)), I.pip(st(14)), I.mallet(st(2)), I.mallet(st(-1))] } catch (e) {} }, { once: true, capture: true });

  /* ---------- a sound board in Settings, to hear them all ---------- */
  const BOARD = [['Tap', () => TAPS.tap()], ['Choose an option', () => TAPS.choose()], ['Go back or close', () => TAPS.back()], ['Switch tabs', () => TAPS.tab()], ['Switch', () => P.switch(true)], ['Open a card', () => P.sheetOpen()], ['Right answer', () => P.correct()], ['Wrong answer', () => P.wrong()],
    ['Streak of right answers', () => [1, 3, 5, 7].forEach((n, i) => setTimeout(() => P.combo(n), i * 450))], ['Talents', () => P.coin()], ['Well done!', () => P.fanfare()],
    ['Chest knocks', () => [0, 1, 2].forEach(n => setTimeout(() => P.thunk(n), n * 380))], ['Chest opens', () => P.open()], ['Legendary card', () => P.reveal('legendary')],
    ['Level up', () => C.rise()], ['Part complete', () => C.seal()], ['Book complete', () => C.book()], ['Card upgraded', () => C.spin()], ['Streak flame', () => C.flame()],
    ['Trophy', () => C.drop()], ['Trial won', () => C.horn()], ['Verse memorized', () => C.write()], ['Barley', () => P.heehaw()], ['Barley: happy', () => P.brayHappy()], ['Barley: curious', () => P.brayCurious()], ['Barley: giggle', () => P.brayGiggle()], ['Barley: sleepy', () => P.braySleepy()]];
  function board() {
    sheet(`<span class="label">Sound and display</span><h2 style="margin:2px 0 4px">Glean’s sounds</h2><p class="sub" style="margin:0 0 12px">A lyre, handbells, a wooden marimba, a timbrel, talents, a shofar and Barley. Tap to hear each one.</p>
      <div class="snd-board">${BOARD.map(([n], i) => `<button class="snd-b" data-snd="${i}"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>${n}</button>`).join('')}</div>
      <button class="btn ghost block" id="sndDone" style="margin-top:12px">Done</button>`);
    $$('[data-snd]').forEach(b => b.onclick = () => { if (!on()) return toast('Sound effects are off. Turn them on first.'); const s = BOARD[+b.dataset.snd]; b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); s[1]() });
    $('#sndDone').onclick = closeSheet }
  { const r0 = render; render = function () { const r = r0.apply(this, arguments);
    try { const p = $('#set-display .set-sw'); if (p && !$('#sndBoard', p)) { p.insertAdjacentHTML('beforeend', '<button class="btn ghost block" id="sndBoard">Hear all the sounds</button>'); $('#sndBoard').onclick = board } } catch (e) {}
    return r } }
  /* ---------- every button makes a sound: four quiet kinds of tap ----------
     A button that already plays its own sound (a right answer, coins, Barley) is left alone; only silent ones get these. */
  const TAPS = {
    tap: () => { if (!sample('click', .5)) P.tap() },                                   // doing something
    choose: () => { if (!sample('select', .4)) play(I.tok(st(21)), { vol: .14, wet: .03 }) },  // picking an option
    back: () => { if (!sample('close', .32)) play(I.tok(st(9)), { vol: .13, wet: .03 }) },     // going back or closing
    tab: () => { if (!sample('click', .26)) play(I.tok(st(24)), { vol: .09, wet: .02 }) }      // moving between tabs
  };
  const BACK_RX = /^(back|close|done|cancel|not now|later|maybe later|skip|no|no thanks|keep my progress|keep going|got it|ok|okay|dismiss|[✕×x←‹])$/i;
  function tapKind(el) {
    if (el.matches('nav button, nav a, [role="tab"], .subtabs button, .tabs button')) return 'tab';
    const label = ((el.getAttribute('aria-label') || el.title || el.textContent || '') + '').trim().replace(/\s+/g, ' ');
    if (/^(close|back|go back|dismiss|cancel)\b/i.test(el.getAttribute('aria-label') || '') || BACK_RX.test(label) || /(^|[-_ ])(close|back|x)$/i.test(el.id || '')) return 'back';
    if (el.matches('.opt, .opts button, .tile, .chip, [role="radio"], [role="option"], [aria-pressed], .pick-row button, .seg button, select, option')) return 'choose';
    return 'tap' }
  let lastTapAt = 0;
  document.addEventListener('click', e => {
    const t = e.target; if (!t || !t.closest) return;
    const el = t.closest('button, [role="button"], a.btn, .btn, [role="tab"], [role="radio"], [role="option"], .opt, .tile, .chip, summary');
    if (!el || el.disabled || el.closest('svg.mascot') || el.matches('[role="switch"], .sw')) return;
    const kind = tapKind(el), before = lastSound, at = performance.now();
    // wait until the button's own handlers have run; play only if none of them made a sound
    setTimeout(() => { if (!on() || lastSound > before || lastSound > at - 30) return; const n = performance.now(); if (n - lastTapAt < 70) return; lastTapAt = n; window.GSOUND.lastTap = kind; try { TAPS[kind]() } catch (er) {} }, 0);
  }, true);
  window.GSOUND = { P, C, I, A, board, TAPS, tapKind, lastTap: '' };
})();
