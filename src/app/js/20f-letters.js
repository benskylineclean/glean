/* ============ FIRST-LETTER TYPING IN LESSONS ============
   A short version of the Memory verses method inside each lesson: type the first letter of every word of the lesson's
   verse, then its reference (book by first letter, numbers in full), in three rounds (all words showing, half hidden, none showing). Each round needs PASS% (90%).
   Under PASS% means "try that round again". Only the third time under PASS% costs a heart, then the lesson moves on. */
const LETTER_STAGES = [[0, 'All words showing'], [.5, 'Half the words hidden'], [1, 'No words showing']], LETTER_TRIES = 3;
function lettersStep(it, body, kicker, enable) {
  // the reference is part of the verse: book words by first letter, chapter and verse numbers typed in full
  const ref = it.ref, body0 = (VERSES[ref] || '').split(/\s+/).filter(Boolean), nBody = body0.length;
  const words = body0.concat(ref.replace(/([:–-])/g, '$1 ').split(/\s+/).filter(Boolean)), n = words.length;
  const order = shuffle(body0.map((_, i) => i));
  it.fails = it.fails || 0; it.passed = false;
  let stage = 0, v;
  const foot = $('#lf .in'); if (foot) foot.innerHTML = `<button class="btn block" id="check" disabled hidden>Check</button>`;
  function round() {
    const [hide, label] = LETTER_STAGES[stage];
    v = { pos: 0, buf: '', mist: 0, typos: 0, hidden: new Set(order.slice(0, Math.round(nBody * hide))), state: words.map(() => '') };
    if (hide >= 1) for (let i = nBody; i < n; i++) v.hidden.add(i);   // last round: the reference from memory too
    body.innerHTML = `${kicker(`Type the first letters · Round ${stage + 1} of 3`)}
      <div class="q">${hide >= 1 ? 'Type the verse and its reference' : esc(ref)}</div>
      <div class="lt-stages">${LETTER_STAGES.map((s, i) => `<i class="${i < stage ? 'done' : i === stage ? 'on' : ''}" title="${s[1]}"></i>`).join('')}<span>${label}</span></div>
      <div class="mem-verse" id="ltv"></div>
      <label class="label" for="ltk">Type the first letter of each word, then the reference (numbers in full)</label>
      <textarea id="ltk" class="mem-input" rows="1" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Type the first letter of each word"></textarea>
      <div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="sub mscore" id="ltm" style="margin:0;font-weight:700"></span><button class="btn ghost small" id="lth" type="button">Show next word</button></div>
      <div id="ltmsg"></div>`;
    paint(); const inp = $('#ltk', body); setTimeout(() => inp.focus(), 60);
    inp.addEventListener('input', () => { const val = inp.value; inp.value = ''; for (const ch of val) key(ch) });
    $('#ltv', body).onclick = () => inp.focus();
    $('#lth', body).onclick = () => { advance(false); inp.focus() };
  }
  const score = () => Math.round((n - v.mist) / n * 100);
  function paint() {
    const tok = (w, i) => { const st = v.state[i], shown = st || !v.hidden.has(i), typing = i === v.pos && v.buf && !shown;
      return `<span class="mw ${st} ${i === v.pos ? 'cur' : ''} ${shown || typing ? '' : 'hid'}">${esc(typing ? v.buf : w)}</span>` };
    const refHtml = words.slice(nBody).map((w, j) => tok(w, nBody + j) + (/[:–-]$/.test(w) || j === n - nBody - 1 ? '' : ' ')).join('');
    $('#ltv', body).innerHTML = words.slice(0, nBody).map(tok).join(' ') + `<span class="mem-refline">— ${refHtml}</span>`;
    const el = $('#ltm', body), sc = score();
    el.textContent = `${sc}% correct · need ${PASS}%${v.typos ? ` · ${v.typos} typo${v.typos > 1 ? 's' : ''} forgiven` : ''}`; el.classList.toggle('below', sc < PASS);
  }
  function key(ch) {
    if (v.pos >= n || !/[a-z0-9]/i.test(ch)) return;
    const w = words[v.pos], digits = v.pos >= nBody && /^\d/.test(w) ? w.replace(/\D/g, '') : null;
    if (digits) { if (ch === digits[v.buf.length]) { v.buf += ch; if (v.buf === digits) advance(true); else { SFX.tap(); paint() } } else advance(false); return }
    const c = ch.toLowerCase(), want = firstChar(w);
    if (c === want) advance(true); else if (S.typoForgive !== false && nearKey(c, want)) advance(true, true); else advance(false);
  }
  function advance(ok, typo) {
    if (v.pos >= n) return; v.buf = ''; v.state[v.pos] = typo ? 'typo' : ok ? 'ok' : 'bad'; if (typo) v.typos++;
    if (ok) SFX.tap(); else { v.mist++; SFX.thunk(0) } v.pos++; paint();
    if (v.pos >= n) { $('#ltk', body).disabled = true; $('#lth', body).disabled = true; setTimeout(roundDone, 350) }
  }
  function msg(html, btn, fn) {
    const m = $('#ltmsg', body); m.innerHTML = `<div class="lt-msg">${html}${btn ? `<button class="btn block" id="ltgo" type="button">${btn}</button>` : ''}</div>`;
    const b = $('#ltgo', body); if (b) { b.onclick = fn; b.focus() }
  }
  function roundDone() {
    const sc = score();
    if (sc < PASS) {
      it.fails++;
      if (it.fails >= LETTER_TRIES) return finish(false);
      const left = LETTER_TRIES - it.fails;
      return msg(`<b>${sc}% correct.</b> You need ${PASS}% to move on. Try that round again. ${left === 1 ? 'Last try before it costs a heart.' : `${left} tries before it costs a heart.`}`, 'Try again', round);
    }
    if (stage < LETTER_STAGES.length - 1) {
      SFX.correct && SFX.correct();
      return msg(`<b>${sc}% correct!</b> ${stage === 0 ? 'Now half the words disappear.' : 'Now every word is hidden. You’ve got this!'}`, 'Next round', () => { stage++; round() });
    }
    finish(true);
  }
  function finish(ok) {
    it.passed = ok;
    it.check = () => ({ ok, ans: VERSES[ref], note: ok ? 'All three rounds done. This verse is on its way to your heart.' : `Under ${PASS}% three times, so this one cost a heart. It will come back in your reviews.` });
    const c = $('#check'); if (c) { c.hidden = false; enable(true); c.click() }
  }
  it.check = () => ({ ok: false, ans: VERSES[ref] });
  round();
}
