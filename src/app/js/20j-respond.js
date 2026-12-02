/* ============ RESPOND: three calm steps at the end of a lesson ============
   Reflect (a question and an optional note) → This week (pick a step, or write your own) → Pray (three prompts and a
   guided quiet minute: Thank, Be honest, Ask light up in turn). "Amen" can finish at any point. Saved to the journal. */
const PRAY_SECS = 60, PRAY_KEYS = ['Thank Him for', 'Be honest about', 'Ask Him for'];
function respondStep(it, body, kicker) {
  const st = { step: 0, note: '', act: null, own: '', prayed: false };
  const foot = $('#lf .in');
  const steps = ['Reflect', 'This week', 'Pray'];
  let timer = 0;
  const head = () => `${kicker('Respond')}<div class="rs-steps" aria-label="Step ${st.step + 1} of 3">${steps.map((s, i) => `<span class="${i < st.step ? 'done' : i === st.step ? 'on' : ''}">${i < st.step ? I.check : `<b>${i + 1}</b>`}${s}</span>`).join('<i></i>')}</div>`;
  const footer = (label, primary = true, skip) => {
    foot.innerHTML = `${skip ? `<button class="btn ghost" id="rsSkip" type="button">${skip}</button>` : ''}<button class="btn ${primary ? '' : 'ghost'} block" id="cont" type="button">${label}</button>`;
    foot.classList.toggle('rs-two', !!skip);
  };
  function show(step) {
    clearInterval(timer); st.step = step;
    if (step === 0) {
      body.innerHTML = `${head()}<div class="rs-pane"><div class="say-row">${barley('', 'kind')}<div class="bubble">Knowing is good. Living it is better. Take a minute with this.</div></div>
        <p class="rs-q">${esc(it.q)}</p>
        <textarea class="field rs-note" id="jn" rows="4" placeholder="Write a thought (optional). It’s saved to your journal.">${esc(st.note)}</textarea></div>`;
      const ta = $('#jn', body); ta.oninput = () => { st.note = ta.value }; ta.addEventListener('keydown', e => { if (e.key === 'Enter') e.stopPropagation() });
      footer('Next'); $('#cont').onclick = () => { SFX.tap(); show(1) };
    } else if (step === 1) {
      body.innerHTML = `${head()}<div class="rs-pane"><p class="rs-q">This week I will…</p>
        <div class="acts">${it.acts.map((a, i) => `<button class="act ${st.act === i ? 'sel' : ''}" data-a="${i}" type="button">${esc(a)}</button>`).join('')}
        <button class="act own ${st.act === -1 ? 'sel' : ''}" data-a="-1" type="button">Something else…</button></div>
        <input class="field rs-own" id="rsOwn" maxlength="140" placeholder="My own step this week" value="${esc(st.own)}" ${st.act === -1 ? '' : 'hidden'}>
        <p class="sub rs-hint">Pick one small, real step. It goes in your journal so you can look back on it.</p></div>`;
      const own = $('#rsOwn', body);
      $$('.act', body).forEach(b => b.onclick = () => { st.act = +b.dataset.a; $$('.act', body).forEach(x => x.classList.toggle('sel', x === b)); own.hidden = st.act !== -1; if (st.act === -1) own.focus(); SFX.tap() });
      own.oninput = () => { st.own = own.value };
      footer('Next', true, 'Back'); $('#cont').onclick = () => { SFX.tap(); show(2) }; $('#rsSkip').onclick = () => show(0);
    } else {
      body.innerHTML = `${head()}<div class="rs-pane rs-pray"><p class="rs-q">Pray in your own words</p><p class="rs-sub">No script needed. Talk to God about what you just read.</p>
        <div class="pp">${PRAY_KEYS.map((k, i) => `<div class="pp-row" data-i="${i}"><span class="pp-k">${k}</span><span class="pp-chip">${esc(it.pray[i])}</span></div>`).join('')}</div>
        <button class="rs-min" id="rsMin" type="button"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="pt-bg"/><circle cx="18" cy="18" r="15" class="pt-fg" id="rsRing"/></svg><span id="rsMinL">${st.prayed ? 'Amen. Thank you for taking a minute.' : 'Start a quiet minute'}</span></button>
        <div class="rs-barley">${barley('', 'proud')}</div></div>`;
      footer('Amen', true, 'Back'); $('#cont').onclick = finish; $('#rsSkip').onclick = () => show(1);
      const btn = $('#rsMin', body), ring = $('#rsRing', body), lab = $('#rsMinL', body), rows = $$('.pp-row', body), C = 2 * Math.PI * 15;
      ring.style.strokeDasharray = C; ring.style.strokeDashoffset = st.prayed ? 0 : C;
      if (st.prayed) btn.classList.add('done');
      btn.onclick = () => {
        if (btn.classList.contains('run')) return;
        btn.classList.add('run'); btn.classList.remove('done'); SFX.tap(); const t0 = performance.now();
        timer = setInterval(() => {
          if (!btn.isConnected) return clearInterval(timer);
          const s = (performance.now() - t0) / 1000, p = Math.min(1, s / PRAY_SECS), phase = Math.min(2, Math.floor(s / (PRAY_SECS / 3)));
          ring.style.strokeDashoffset = C * (1 - p);
          rows.forEach((r, i) => r.classList.toggle('now', i === phase && p < 1));
          lab.textContent = p < 1 ? `${PRAY_KEYS[phase]}… ${Math.ceil(PRAY_SECS - s)}s` : 'Amen. Thank you for taking a minute.';
          if (p >= 1) { clearInterval(timer); btn.classList.remove('run'); btn.classList.add('done'); st.prayed = true; SFX.tap() }
        }, 250);
      };
    }
    body.scrollTop = 0;
  }
  function finish() {
    clearInterval(timer);
    const act = st.act === -1 ? st.own.trim() : st.act != null ? it.acts[st.act] : '';
    const note = st.note.trim();
    if (note || act || st.prayed) { S.journal.unshift({ t: now(), lv: it.lv, title: levelOf(it.lv).title, note, act, prayed: st.prayed }); save(); toast('Saved to your journal') }
    foot.classList.remove('rs-two'); next();
  }
  show(0);
}
