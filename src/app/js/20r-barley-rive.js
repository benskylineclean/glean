/* ============ BARLEY IN RIVE (pilot) ============
   When art/rive/barley.riv exists and the pilot is switched on (?rive=1, off again with ?rive=0), every puppet
   Barley (svg.bp) gets a Rive canvas inside the same <svg>. The SVG keeps everything around him: size, the hop and
   pop-in moves, shadow, dust, sparkles, hearts and the HEE-HAW sign. Only his body (.bp-whole) is swapped.
   If the runtime, the wasm or the .riv file fails to load, nothing changes: the SVG Barley stays.
   The runtime (lib/rive, @rive-app/canvas 2.50.0, MIT) loads only when the pilot is on.
   The file contract (artboard, state machine, inputs) is in art/rive/BARLEY-RIVE-SPEC.md. */
const RIVE_BARLEY = { src: 'art/rive/barley.riv', runtime: 'lib/rive/rive.js', wasm: 'lib/rive/rive.wasm', artboard: 'Barley', machine: 'Barley' };
const RIVE_MOODS = { happy: 0, cheer: 1, kind: 2, proud: 3, wow: 4 };
const RIVE_TRICKS = { 't-wink': 'wink', 't-kick': 'kick', 't-ears': 'ears', 't-heehaw': 'heehaw', 't-tickle': 'tickle', hop: 'hop' };
const riveBarley = (() => {
  const NS = 'http://www.w3.org/2000/svg';
  let state = 'off', buf = null;
  const live = new Map();           // svg -> Rive instance
  const wanted = () => {
    try {
      const q = new URLSearchParams(location.search).get('rive');
      if (q === '1') localStorage.setItem('glean-rive', '1'); else if (q === '0') localStorage.removeItem('glean-rive');
      return localStorage.getItem('glean-rive') === '1';
    } catch (e) { return false }
  };
  const loadScript = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = no; document.head.appendChild(s) });
  async function start() {
    if (state !== 'off' || !wanted() || !motionOK()) return;
    state = 'loading';
    try {
      const res = await fetch(RIVE_BARLEY.src, { cache: 'no-cache' }); if (!res.ok) throw new Error('no barley.riv yet');
      buf = await res.arrayBuffer();
      if (!window.rive) await loadScript(RIVE_BARLEY.runtime);
      window.rive.RuntimeLoader.setWasmUrl(RIVE_BARLEY.wasm);
      state = 'ready'; scan();
      new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
    } catch (e) { state = 'failed'; console.info('Barley Rive pilot: using the SVG Barley (' + e.message + ')') }
  }
  function moodOf(svg) { return ((svg.getAttribute('class') || '').match(/\bm-(\w+)/) || [])[1] || 'happy' }
  function upgrade(svg) {
    if (live.has(svg) || svg.dataset.rive) return; svg.dataset.rive = 'pending';
    const vb = (svg.getAttribute('viewBox') || '-35 0 241 241').split(/\s+/).map(Number);
    const fo = document.createElementNS(NS, 'foreignObject');
    ['x', 'y', 'width', 'height'].forEach((k, i) => fo.setAttribute(k, vb[i]));
    fo.setAttribute('class', 'bp-rive');
    const cv = document.createElement('canvas'); cv.width = cv.height = 512; fo.appendChild(cv);
    svg.querySelector('.bp-whole').after(fo);
    const r = new window.rive.Rive({
      buffer: buf.slice(0), canvas: cv, artboard: RIVE_BARLEY.artboard, stateMachines: RIVE_BARLEY.machine, autoplay: true,
      layout: new window.rive.Layout({ fit: window.rive.Fit.Contain, alignment: window.rive.Alignment.BottomCenter }),
      onLoad: () => { r.resizeDrawingSurfaceToCanvas(); setInputs(svg, r); svg.dataset.rive = 'on'; svg.classList.add('rive-on') },
      onLoadError: () => { fo.remove(); live.delete(svg); svg.dataset.rive = 'failed' },
    });
    live.set(svg, r);
  }
  function inputs(r) { try { return r.stateMachineInputs(RIVE_BARLEY.machine) || [] } catch (e) { return [] } }
  function setInputs(svg, r) {
    for (const i of inputs(r)) {
      if (i.name === 'mood') i.value = RIVE_MOODS[moodOf(svg)] ?? 0;
      if (i.name === 'ask') i.value = svg.classList.contains('ask-b');
    }
  }
  function scan() {
    if (state !== 'ready') return;
    for (const [svg, r] of live) if (!svg.isConnected) { try { r.cleanup() } catch (e) {} live.delete(svg) }
    document.querySelectorAll('svg.bp:not([data-rive])').forEach(upgrade);
  }
  function trick(svg, t) {
    const r = live.get(svg), name = RIVE_TRICKS[t]; if (!r || !name) return;
    const i = inputs(r).find(x => x.name === name); if (i && i.fire) i.fire();
  }
  return { start: force => { if (force) state = "off"; return start() }, trick, status: () => state, count: () => live.size };
})();
// tricks (tap, random antics) also fire the matching Rive trigger
{ const bt1 = barleyTrick; barleyTrick = function (m, t) { bt1(m, t); if (m && m.classList && m.classList.contains('rive-on')) riveBarley.trick(m, t) } }
setTimeout(() => riveBarley.start(), 1200);
