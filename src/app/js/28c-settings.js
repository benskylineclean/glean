/* ============ SETTINGS: one tidy page in sections ============
   Notifications · Learning · Sound and display · Profiles and account · Help and your data.
   The panels are built elsewhere; this file gathers them under headings, adds switches for sound, typo
   forgiveness and speaking memory verses, and puts Reset in its own corner at the bottom. */
(function () {
  const SET_IC = {
    bell: '<path d="M6 8a6 6 0 0112 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 003.4 0"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 016.5 17H20V3H6.5A2.5 2.5 0 004 5.5z"/><path d="M4 19.5A2.5 2.5 0 006.5 22H20v-5"/>',
    sound: '<path d="M11 5L6 9H2v6h4l5 4z"/><path d="M15.5 8.5a5 5 0 010 7M19 5a10 10 0 010 14"/>',
    people: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5.5 6.5-5.5s5.5 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M16.5 14.5c2.5 0 4.3 1.6 5 4"/>',
    help: '<circle cx="12" cy="12" r="9.5"/><path d="M9.5 9a2.5 2.5 0 015 .5c0 1.7-2.5 2.2-2.5 4"/><circle cx="12" cy="17" r=".6" fill="currentColor"/>'
  };
  const ic = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${SET_IC[k]}</svg>`;
  const SECTIONS = [
    ['notify', 'bell', 'Notifications', 'Reminders and news from friends'],
    ['learn', 'book', 'Learning', 'Who’s learning, goals and how lessons work'],
    ['display', 'sound', 'Sound and display', 'Sounds, text size and reading'],
    ['account', 'people', 'Profiles and account', 'Family, sign-in and your title'],
    ['help', 'help', 'Help and your data', 'The tour, moving progress and starting over']];

  // pick up the Sound / Typos / Reset panel too (its heading reads "Settings" for testers, so the old finder missed it)
  const toolsPanel = m => { const b = $('#tReset', m) || $('#tSound', m); return b ? b.closest('.panel') : null };
  { const sp0 = settingsParts; settingsParts = function (m) {
    const out = sp0.apply(this, arguments), add = el => { if (el && !out.includes(el)) out.push(el) };
    const tp = toolsPanel(m); if (tp) { const l = tp.previousElementSibling; if (l && l.classList.contains('label')) add(l); add(tp) }
    return out } }

  const sw = (key, name, desc, on) => `<button class="row lrn-row set-row" data-set="${key}" role="switch" aria-checked="${on}"><span style="flex:1;text-align:left"><b>${name}</b><small>${desc}</small></span><span class="sw ${on ? 'on' : ''}"><i></i></span></button>`;

  function organize() {
    const m = $('#main'); if (!m || $('.set-nav', m)) return;
    const pick = sel => $(sel, m);
    const goalsL = [...m.querySelectorAll(':scope > .label')].find(l => /goals and rest day/i.test(l.textContent));
    const tp = toolsPanel(m), tpL = tp && tp.previousElementSibling && tp.previousElementSibling.classList.contains('label') ? tp.previousElementSibling : null;
    const speakOK = window.GSPEAK && window.GSPEAK.available();

    // the sound and typo buttons become switches; Reset gets its own panel; dev shortcuts stay together for developers
    const learnSw = `<div class="panel set-sw">${sw('typo', 'Forgive keyboard typos', 'A small slip in a typed answer still counts.', S.typoForgive !== false)}
      ${speakOK ? sw('speak', 'Say memory verses out loud', 'Speak each word instead of typing its first letter. You can switch on any verse.', !!S.memSpeak) : ''}</div>`;
    const soundSw = `<div class="panel set-sw">${sw('sound', 'Sound effects', 'Dings, chimes and Barley’s hee-haw.', SFX.isOn())}</div>`;
    let resetBtn = null;
    if (tp) { ['#tSound', '#tTypo'].forEach(id => { const b = $(id, tp); if (b) b.remove() });
      resetBtn = $('#tReset', tp); if (resetBtn) resetBtn.remove();
      if (!$('button', tp)) { tp.remove(); if (tpL) tpL.remove() } else { if (tpL) tpL.textContent = 'Developer tools'; const p = $('p.sub', tp); if (p) p.textContent = 'Only shown in developer mode.' } }

    const groups = {
      notify: [window.GNOTE ? 'notify-card' : null, pick(':scope > .panel.rmd')],
      learn: [pick(':scope > .panel.lrn'), goalsL, goalsL && goalsL.nextElementSibling, 'learn-sw'],
      display: ['sound-sw', pick(':scope > .panel.rdc')],
      account: [pick('.panel.acct'), pick(':scope > .panel.fam'), pick(':scope > .panel.title-pick')],
      help: [pick(':scope > .panel.tour-again'), pick(':scope > .panel.xfer'), resetBtn ? 'reset' : null, tp && tp.isConnected ? tpL : null, tp && tp.isConnected ? tp : null]
    };
    const head = $('.set-sub', m); if (head) head.textContent = 'Everything in one place. Tap a topic to jump to it.';
    const nav = document.createElement('nav'); nav.className = 'set-nav';
    nav.innerHTML = SECTIONS.map(([k, i, n]) => `<button data-jump="${k}">${ic(i)}${n.split(' ')[0]}</button>`).join('');
    (head || $('.set-h', m) || m.firstElementChild).after(nav);
    let after = nav;
    for (const [k, i, n, d] of SECTIONS) {
      const items = groups[k].filter(Boolean); if (!items.length) continue;
      const sec = document.createElement('section'); sec.className = 'set-sec'; sec.id = 'set-' + k;
      sec.innerHTML = `<header class="set-sec-h"><span class="set-ic">${ic(i)}</span><div><h3>${n}</h3><small>${d}</small></div></header>`;
      for (const it of items) {
        if (it === 'notify-card') sec.insertAdjacentHTML('beforeend', window.GNOTE.cardHTML());
        else if (it === 'learn-sw') sec.insertAdjacentHTML('beforeend', learnSw);
        else if (it === 'sound-sw') sec.insertAdjacentHTML('beforeend', soundSw);
        else if (it === 'reset') { sec.insertAdjacentHTML('beforeend', `<div class="panel set-danger"><span class="label" style="margin:0">Start over</span><p class="sub">Clears XP, streak, verses, cards and lessons for this profile on this device.</p></div>`); sec.lastElementChild.appendChild(resetBtn) }
        else sec.appendChild(it);
      }
      after.after(sec); after = sec;
    }
    // the calendar card is the fallback once real notifications exist
    const rmdL = $('#set-notify .panel.rmd .label', m); if (rmdL && window.GNOTE) rmdL.textContent = 'Prefer a calendar alert?';
    if (window.GNOTE) window.GNOTE.bind();

    nav.querySelectorAll('[data-jump]').forEach(b => b.onclick = () => { SFX.tap(); const s = $('#set-' + b.dataset.jump); if (s) s.scrollIntoView({ behavior: 'smooth', block: 'start' }) });
    m.querySelectorAll('[data-set]').forEach(b => b.onclick = () => {
      const k = b.dataset.set;
      if (k === 'sound') { SFX.set(!SFX.isOn()); if (SFX.isOn()) SFX.correct() }
      else if (k === 'typo') { S.typoForgive = S.typoForgive === false; save(); SFX.tap() }
      else if (k === 'speak') { S.memSpeak = !S.memSpeak; save(); SFX.tap(); toast(S.memSpeak ? 'Memory verses will listen for your voice.' : 'Memory verses are back to typing.') }
      const on = k === 'sound' ? SFX.isOn() : k === 'typo' ? S.typoForgive !== false : !!S.memSpeak;
      b.setAttribute('aria-checked', on); $('.sw', b).classList.toggle('on', on) });
  }

  { const r0 = render; render = function () { const r = r0.apply(this, arguments);
    try { if (tab === 'collection' && SUB.collection === 'settings') organize() } catch (e) { console.warn('settings layout', e) }
    return r } }
})();
