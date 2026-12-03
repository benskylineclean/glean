/* ============ Speak the verse: memorize by saying each word instead of typing its first letter ============
   Words still disappear round by round. In Speak mode the microphone listens and every word you say moves you
   along. A word you skip counts as a slip, just like a wrong letter. Words it can't match are ignored, since
   phones mishear. Turn it on with the microphone button on the memorize screen (remembered) or in Settings. */
(function () {
  const SR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
  const MIC = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v4M8 21h8"/></svg>';
  const KEYS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>';
  const NUM = { zero: 0, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, seven: 7, eight: 8, nine: 9, ten: 10, eleven: 11, twelve: 12, thirteen: 13, fourteen: 14, fifteen: 15, sixteen: 16, seventeen: 17, eighteen: 18, nineteen: 19, twenty: 20, thirty: 30, forty: 40, fifty: 50, sixty: 60, seventy: 70, eighty: 80, ninety: 90, first: 1, second: 2, third: 3, won: 1, to: 2, too: 2, for: 4, ate: 8 };
  const norm = w => String(w).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '');
  // "three sixteen" → 3 16, "twenty one" → 21, "3:16" → 3 16
  function heardWords(text) {
    const raw = String(text).toLowerCase().replace(/(\d)[:.](\d)/g, '$1 $2').split(/[\s-]+/).map(norm).filter(Boolean), out = [];
    for (let i = 0; i < raw.length; i++) {
      const w = raw[i], n = NUM[w];
      if (n >= 20 && n % 10 === 0 && NUM[raw[i + 1]] > 0 && NUM[raw[i + 1]] < 10) { out.push({ w, n: String(n + NUM[raw[i + 1]]), two: raw[i + 1] }); i++ }
      else out.push({ w, n: n != null ? String(n) : null });
    }
    return out;
  }
  const same = (a, b) => { if (a === b) return true; if (a.length < 4 || b.length < 4) return false;
    // small slips: "lords"/"lord", "shepherds"/"shepherd", "whosoever"/"whoever"
    if (a.startsWith(b) || b.startsWith(a)) return Math.abs(a.length - b.length) <= 2;
    let d = 0; const L = Math.max(a.length, b.length); for (let i = 0; i < L; i++) if (a[i] !== b[i]) d++; return d <= 1 };
  function matches(h, want, isRef) {
    const t = norm(want); if (!t) return true;
    if (/^\d+$/.test(t)) return h.n === t || h.w === t;
    return same(h.w, t) || (isRef && h.n && t === h.n);
  }

  const SP = { rec: null, on: false, done: 0, restarts: 0 };
  const speakMode = () => !!SR() && !!S.memSpeak;
  function stop() { const r = SP.rec; SP.on = false; SP.rec = null; if (r) { try { r.stop() } catch (e) {} setTimeout(() => { try { r.abort() } catch (e) {} }, 1000) } paintMic() }
  function paintMic() {
    const b = $('#mspk'); if (!b) return;
    const ov = $('#memov'); if (ov) ov.classList.toggle('speaking', speakMode());
    b.classList.toggle('on', SP.on); b.innerHTML = speakMode() ? `${KEYS}<span>Type instead</span>` : `${MIC}<span>Speak</span>`;
    const tip = $('#mtip'); if (tip) tip.textContent = speakMode() ? (SP.on ? 'Listening… say each word, then the reference.' : 'Tap “Listen” and say each word, then the reference.') : '';
    const go = $('#mlisten'); if (go) { go.hidden = !speakMode(); go.classList.toggle('on', SP.on); go.innerHTML = `${MIC}<span>${SP.on ? 'Listening' : 'Listen'}</span>` }
    const lab = $('#memov label[for="mk"]'); if (lab) lab.textContent = speakMode() ? 'Say each word out loud, then the reference' : 'Type the first letter of each word, then the reference (numbers in full)';
  }
  function hear(text) {
    const v = MV && MV.v; if (!v || v.pos >= v.words.length) return;
    const hw = heardWords(text); if (hw.length < SP.done) SP.done = hw.length;
    for (; SP.done < hw.length; SP.done++) {
      const h = hw[SP.done];
      for (let k = 0; k < 3 && v.pos + k < v.words.length; k++) {
        if (matches(h, v.words[v.pos + k], v.pos + k >= v.nBody)) {
          for (let s = 0; s < k; s++) memAdvance(false);   // skipped words are slips
          memAdvance(true); break;
        }
      }
      if (!MV || !MV.v || MV.v.pos >= MV.v.words.length) { stop(); return }
    }
  }
  function start() {
    const C = SR(); if (!C) return toast('Speaking isn’t available on this device.');
    let r; try { r = new C() } catch (e) { return toast('Speaking isn’t available on this device.') }
    SP.rec = r; SP.done = 0; r.lang = 'en-US'; r.interimResults = true; r.continuous = true;
    r.onresult = e => { if (SP.rec !== r) return; hear([...e.results].map(x => x[0].transcript).join(' ')) };
    r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { SP.on = false; toast('The microphone is blocked. Allow it in your browser settings, or type instead.') } };
    // phones stop listening after a pause: pick it back up while the round is still going
    r.onend = () => { if (SP.rec !== r) return; SP.rec = null;
      if (SP.on && $('#mk') && !$('#mk').disabled && SP.restarts++ < 20) setTimeout(() => { if (SP.on && !SP.rec) start() }, 150); else { SP.on = false; paintMic() } };
    try { r.start(); SP.on = true; SFX.tap() } catch (e) { SP.rec = null; SP.on = false }
    paintMic();
  }

  { const mr0 = memRound; memRound = function () {
    stop(); const r = mr0.apply(this, arguments);
    if (!SR()) return r;
    const row = $('#mhint') && $('#mhint').parentElement, inp = $('#mk');
    if (row) { row.insertAdjacentHTML('beforebegin', `<div class="msp-row"><button class="btn small msp-go" id="mlisten" type="button" hidden></button><p class="sub msp-tip" id="mtip"></p></div>`);
      $('#mhint').insertAdjacentHTML('beforebegin', `<button class="btn ghost small msp-btn" id="mspk" type="button"></button>`) }
    const apply = () => { if (speakMode()) { inp.setAttribute('inputmode', 'none'); inp.blur() } else { inp.removeAttribute('inputmode') } paintMic() };
    apply(); if (speakMode()) setTimeout(() => { inp.blur(); SP.restarts = 0; start() }, 120);
    $('#mspk').onclick = () => { S.memSpeak = !S.memSpeak; save(); stop(); apply(); if (speakMode()) { SP.restarts = 0; start() } else inp.focus() };
    $('#mlisten').onclick = () => { if (SP.on) stop(); else { SP.restarts = 0; start() } };
    const h = $('#mhint'); if (h) { const h0 = h.onclick; h.onclick = () => { h0(); if (speakMode()) inp.blur() } }
    return r } }
  { const mm0 = memMsg; memMsg = function (mood, h, p) { stop();
    if (speakMode() && typeof p === 'string') arguments[2] = p.replace('Keep typing first letters.', 'Keep saying each word.');
    return mm0.apply(this, arguments) } }
  // leaving the memorize screen any other way
  new MutationObserver(() => { if (SP.on && !$('#mk')) stop() }).observe(document.body, { childList: true });
  window.GSPEAK = { available: () => !!SR() };
})();
