/* ============ CELEBRATIONS: every special moment gets its own full-screen scene ============
   celebrate(kind, opts) queues a scene and resolves when the learner taps on. Each kind has its own look,
   motion and sound: a sunrise for a new level, a scroll and wax seal for a finished Part, a book that opens
   with light for a finished book, a spinning card for an upgrade, a flame for a streak, and more.
   Scenes are drawn with CSS and SVG only. With reduced motion they appear at their final frame. */
const CELEB = { q: [], busy: false };
const celebMotion = () => !matchMedia('(prefers-reduced-motion: reduce)').matches;
const celebTone = (() => { let c; return (f, t0, d, type = 'triangle', v = .12) => { try { if (!SFX.isOn()) return; c = c || new (window.AudioContext || window.webkitAudioContext)(); if (c.state === 'suspended') c.resume();
  const t = c.currentTime + t0, o = c.createOscillator(), g = c.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .05) } catch (e) {} } })();
const CELEB_SND = {
  rise: () => [392, 494, 587, 784, 988, 1175].forEach((f, i) => celebTone(f, i * .07, .5)),
  seal: () => { celebTone(90, .55, .35, 'sine', .4); celebTone(180, .55, .12, 'square', .05); [523, 659, 784].forEach((f, i) => celebTone(f, .8 + i * .1, .5)) },
  book: () => { [262, 330, 392, 523].forEach((f, i) => celebTone(f, .3 + i * .12, .9, 'sine', .1)); [1047, 1319, 1568].forEach((f, i) => celebTone(f, .9 + i * .08, .6, 'triangle', .06)) },
  spin: () => { for (let i = 0; i < 8; i++) celebTone(500 + i * 90, i * .07, .08, 'square', .03) },
  ding: i => celebTone(1047 * Math.pow(1.122, i), 0, .45, 'triangle', .12),
  flame: () => { celebTone(150, 0, .8, 'sawtooth', .03); [587, 740, 880, 1175].forEach((f, i) => celebTone(f, .45 + i * .09, .5)) },
  drop: () => { celebTone(120, .45, .25, 'sine', .35); celebTone(1568, .55, .9, 'sine', .07); celebTone(2093, .62, .9, 'sine', .05) },
  horn: () => [[392, 0, .25], [392, .25, .12], [523, .38, .6], [659, .9, .25], [784, 1.1, .9]].forEach(([f, s, d]) => { celebTone(f, s, d, 'sawtooth', .04); celebTone(f * 2, s, d, 'triangle', .05) }),
  write: () => { for (let i = 0; i < 10; i++) celebTone(2000 + Math.random() * 1500, i * .09, .03, 'square', .012); [659, 784, 1047].forEach((f, i) => celebTone(f, 1.1 + i * .12, .6)) },
};
const CW = (n, g) => Array.from({ length: n }, (_, i) => g(i)).join('');
const CELEB_SCENES = {
  // a new level: the sun rises over the field and the number rolls up
  level: o => ({ tone: 'gold', snd: 'rise', burst: ['#F3B12B', '#FFE38A', '#FFFFFF', '#E8A13A'],
    html: `<div class="cb-sun"></div><div class="cb-rays"></div>
      <div class="cb-medal"><small>LEVEL</small><div class="cb-roll"><b>${o.from != null ? o.from : o.n - 1}</b><b>${o.n}</b></div></div>
      <h1 class="cb-title">Level up!</h1>${o.name ? `<p class="cb-sub">You are now a <b>${esc(o.name)}</b></p>` : ''}${o.perk ? `<p class="cb-perk">${o.perk}</p>` : ''}` }),
  // a finished Part of the Story: a scroll unrolls and a wax seal stamps it
  part: o => ({ tone: 'parch', snd: 'seal', burst: ['#C8962F', '#8B1E1E', '#F6E7C1'],
    html: `<div class="cb-scroll"><div class="cb-rod"></div><div class="cb-sheet"><small>${esc(o.kicker || 'Part complete')}</small><h2>${esc(o.title || '')}</h2>${o.line ? `<p>${esc(o.line)}</p>` : ''}</div><div class="cb-rod b"></div>
      <div class="cb-seal"><svg viewBox="0 0 80 80"><path d="M40 4l7 8 10-3 3 10 10 3-3 10 8 7-8 7 3 10-10 3-3 10-10-3-7 8-7-8-10 3-3-10-10-3 3-10-8-7 8-7-3-10 10-3 3-10 10 3z" fill="#9E2424"/><circle cx="40" cy="40" r="22" fill="none" stroke="#6E1414" stroke-width="2"/><text x="40" y="47" text-anchor="middle" font-size="20" font-weight="900" fill="#F6D9C8">${(o.seal ? esc(String(o.seal)) : '&#10003;')}</text></svg></div></div>
      ${o.next ? `<p class="cb-sub">Next: <b>${esc(o.next)}</b></p>` : ''}` }),
  // a finished book of the Bible: the book opens and light pours out
  book: o => ({ tone: 'night', snd: 'book', burst: ['#FFE9A8', '#FFFFFF', '#9FD8FF'],
    html: `<div class="cb-beams">${CW(7, i => `<i style="--r:${-45 + i * 15}deg;--d:${i * .06}s"></i>`)}</div>
      <div class="cb-book"><div class="cb-page l"></div><div class="cb-page r"></div><div class="cb-cover l"><span>${esc(o.title || '')}</span></div><div class="cb-cover r"></div></div>
      <h1 class="cb-title">${esc(o.title || 'Book')} complete!</h1>${o.line ? `<p class="cb-sub">${esc(o.line)}</p>` : ''}` }),
  // a character card upgraded: the card spins, flashes, and its stars ring in one by one
  card: o => ({ tone: 'violet', snd: 'spin', burst: ['#B69CFF', '#FFE38A', '#FFFFFF', '#7B5CEF'],
    html: `<div class="cb-card3d"><div class="cb-card"><div class="cb-art">${o.art || ''}</div><b>${esc(o.name || '')}</b><span class="cb-stars">${CW(Math.max(1, o.stars || 1), i => `<i style="--d:${1.25 + i * .22}s">&#9733;</i>`)}</span><div class="cb-holo"></div></div></div>
      <h1 class="cb-title">${esc(o.title || 'Card upgraded!')}</h1>${o.line ? `<p class="cb-sub">${esc(o.line)}</p>` : ''}`,
    after: () => { for (let i = 0; i < Math.max(1, o.stars || 1); i++) setTimeout(() => CELEB_SND.ding(i), 1250 + i * 220) } }),
  // a streak milestone: an ember catches and grows into a flame around the number
  streak: o => ({ tone: 'ember', snd: 'flame', burst: ['#FF8A3D', '#FFD166', '#EE5D57', '#FFFFFF'],
    html: `<div class="cb-flame"><svg viewBox="0 0 120 150"><defs><radialGradient id="cbf" cx=".5" cy=".75" r=".7"><stop offset="0" stop-color="#FFF3B0"/><stop offset=".45" stop-color="#FFB13D"/><stop offset="1" stop-color="#E8462B"/></radialGradient></defs>
      <path class="cb-fl1" d="M60 6C70 40 104 56 100 98c-3 30-22 46-40 46S20 128 20 98C20 72 38 62 40 40c10 12 12 22 12 22S56 30 60 6z" fill="url(#cbf)"/><path class="cb-fl2" d="M60 60c6 18 22 26 20 46-2 16-10 24-20 24s-20-8-20-24c0-14 10-18 12-30 4 8 6 12 6 12s0-16 2-28z" fill="#FFF1A8" opacity=".85"/></svg>
      <b class="cb-num">${o.n}</b></div><h1 class="cb-title">${o.n}-day streak!</h1><p class="cb-sub">${esc(o.line || 'Day after day, you keep showing up.')}</p>` }),
  // a trophy: it drops in, a shine sweeps across, and a laurel wreath draws itself around it
  trophy: o => ({ tone: o.c === 'g' ? 'gold' : o.c === 's' ? 'silver' : 'bronze', snd: 'drop', burst: o.c === 'g' ? ['#F3B12B', '#FFE38A', '#FFFFFF'] : o.c === 's' ? ['#D7DEE6', '#FFFFFF', '#9FB2C4'] : ['#D08A4E', '#F3C18F', '#FFFFFF'],
    html: `<div class="cb-trophy"><svg class="cb-laurel" viewBox="0 0 200 200">${CW(9, i => `<ellipse cx="${100 - 72 * Math.cos((i + 2) * .3)}" cy="${150 - 72 * Math.sin((i + 2) * .3)}" rx="11" ry="5" transform="rotate(${-60 + i * 17} ${100 - 72 * Math.cos((i + 2) * .3)} ${150 - 72 * Math.sin((i + 2) * .3)})" style="--d:${.6 + i * .06}s"/><ellipse cx="${100 + 72 * Math.cos((i + 2) * .3)}" cy="${150 - 72 * Math.sin((i + 2) * .3)}" rx="11" ry="5" transform="rotate(${60 - i * 17} ${100 + 72 * Math.cos((i + 2) * .3)} ${150 - 72 * Math.sin((i + 2) * .3)})" style="--d:${.6 + i * .06}s"/>`)}</svg>
      <div class="cb-cup">${o.icon || '<svg viewBox="0 0 64 64"><path d="M18 8h28v12c0 10-6 18-14 18S18 30 18 20z" fill="currentColor"/><path d="M18 12H8c0 10 6 14 12 14M46 12h10c0 10-6 14-12 14" fill="none" stroke="currentColor" stroke-width="4"/><rect x="28" y="38" width="8" height="10" fill="currentColor"/><rect x="18" y="48" width="28" height="8" rx="2" fill="currentColor"/></svg>'}<i class="cb-shine"></i></div></div>
      <small class="cb-kick">Trophy earned</small><h1 class="cb-title">${esc(o.name || 'Trophy')}</h1>${o.line ? `<p class="cb-sub">${esc(o.line)}</p>` : ''}${o.ref ? `<p class="cb-ref">${esc(o.ref)}</p>` : ''}` }),
  // a verse memorized: the words are written in gold, then a seal says it's yours
  verse: o => ({ tone: 'parch', snd: 'write', burst: ['#F3B12B', '#FFE38A', '#13A398', '#FFFFFF'],
    html: `<small class="cb-kick">Memorized</small><div class="cb-writ">${String(o.text || '').split(' ').map((w, i) => `<span style="--d:${(.15 + i * Math.min(.09, 2.2 / Math.max(1, String(o.text || '').split(' ').length))).toFixed(2)}s">${esc(w)}</span>`).join(' ')}<b>${esc(o.ref || '')}</b></div>
      <div class="cb-vstamp">Hidden in my heart</div><p class="cb-ref">Psalm 119:11</p>` }),
  // a flawless lesson: three stars stamp in and a little crown lands on top
  perfect: o => ({ tone: 'teal', snd: 'rise', burst: ['#13A398', '#7BE0D2', '#F3B12B', '#FFFFFF'],
    html: `<div class="cb-3stars">${CW(3, i => `<i style="--d:${.25 + i * .25}s">&#9733;</i>`)}</div><h1 class="cb-title">Flawless!</h1><p class="cb-sub">${esc(o.line || 'Not a single mistake.')}</p>`,
    after: () => [0, 1, 2].forEach(i => setTimeout(() => CELEB_SND.ding(i * 2), 250 + i * 250)) }),
  // a trial won: trumpets and a banner unfurls
  victory: o => ({ tone: 'royal', snd: 'horn', burst: ['#F3B12B', '#4C8BE0', '#FFFFFF', '#EE5D57'],
    html: `<div class="cb-banner"><span>${esc(o.title || 'Victory!')}</span></div><div class="cb-horns"><i></i><i></i></div>${o.line ? `<p class="cb-sub">${esc(o.line)}</p>` : ''}${o.ref ? `<p class="cb-ref">${esc(o.ref)}</p>` : ''}` }),
  // a new title or anything else worth marking: a name plate engraved in light
  title: o => ({ tone: 'gold', snd: 'seal', burst: ['#F3B12B', '#FFFFFF'],
    html: `<small class="cb-kick">${esc(o.kicker || 'New title')}</small><div class="cb-plate"><span>${esc(o.title || '')}</span></div>${o.line ? `<p class="cb-sub">${esc(o.line)}</p>` : ''}` }),
};
function celebrate(kind, o = {}) {
  return new Promise(done => { CELEB.q.push({ kind, o, done }); if (!CELEB.busy) celebNext() });
}
function celebNext() {
  const it = CELEB.q.shift(); if (!it) { CELEB.busy = false; return } CELEB.busy = true;
  const sc = (CELEB_SCENES[it.kind] || CELEB_SCENES.title)(it.o), mo = celebMotion();
  const ov = document.createElement('div'); ov.className = `cb-ov cbk-${it.kind} t-${sc.tone} ${mo ? '' : 'still'}`; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-label', 'Celebration');
  ov.innerHTML = `<div class="cb-stage">${sc.html}<button class="btn block cb-go" type="button">${esc(it.o.btn || 'Continue')}</button></div>`;
  document.body.appendChild(ov);
  if (navigator.vibrate) try { navigator.vibrate([18, 40, 30]) } catch (e) {}
  (CELEB_SND[sc.snd] || SFX.fanfare)(); if (sc.after) sc.after();
  if (mo) setTimeout(() => confetti(sc.burst, { y: innerHeight * .34, n: 150, spread: 15, up: 14, star: true }), it.kind === 'part' || it.kind === 'trophy' ? 700 : 450);
  const go = $('.cb-go', ov); let ready = false; setTimeout(() => { ready = true; go.classList.add('in'); go.focus({ preventScroll: true }) }, mo ? 1100 : 0);
  const close = () => { if (!ready) return; ready = false; ov.classList.add('out'); setTimeout(() => { ov.remove(); it.done(); celebNext() }, mo ? 260 : 0) };
  ov.addEventListener('click', e => { if (e.target === go || e.target.closest('.cb-stage') || e.target === ov) close() });
  ov.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') close() });
}
