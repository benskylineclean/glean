/* ============ Sword Drill duels between real friends and group members ============
   The challenger plays a seeded round and sends the score. The other person gets 3 days
   to play the very same questions. Winner gets DUEL_BONUS talents. */
(function () {
  const GSOC = window.GSOC, GGRP = window.GGRP;
  const D = { data: null, at: 0, busy: false };
  const signedIn = () => onCatalyst() && ACCT.user && S.social && S.social.name;
  const left = h => h >= 36 ? `${Math.round(h / 24)} days left` : h > 1 ? `${h} hours left` : 'Ends soon';
  const paid = () => { S.duelPaid = S.duelPaid || []; return S.duelPaid };
  const fresh = () => (D.data ? (D.data.incoming || []).length + (D.data.results || []).length : 0);

  async function load(force) {
    if (!signedIn() || D.busy || (!force && Date.now() - D.at < 20000)) return;
    D.busy = true; D.at = Date.now();
    try { D.data = await GSOC.soc('duel_list') } catch (e) { /* keep what we had */ }
    D.busy = false; GSOC.markTab(); paintPanel();
  }
  window.GDUEL = { count: fresh, load };

  /* ---- who can I challenge: friends plus people in my group ---- */
  function people() {
    const out = new Map();
    for (const f of ((GSOC.data() || {}).friends || [])) out.set(f.pid, f);
    for (const m of (GGRP ? GGRP.members() : [])) if (!m.me && !out.has(m.pid)) out.set(m.pid, m);
    return [...out.values()].sort((a, b) => String(a.name).localeCompare(String(b.name)));
  }
  const findPerson = pid => people().find(p => p.pid === pid);

  duelPicker = function () {
    if (!signedIn()) { toast('Sign in and pick a friend name to duel friends.'); tab = 'league'; leagueView = 'league'; render(); return }
    const ps = people();
    sheet(`<h2>Pick an opponent</h2><p class="sub">You play first. They get 3 days to answer the very same questions. The winner gets +${DUEL_BONUS} talents.</p>
      ${ps.length ? `<div class="list">${ps.map(p => `<div class="lb-row">${GSOC.friendPortrait(p, 36)}<b style="flex:1;min-width:0">${esc(p.name)}</b><button class="btn small" data-duel-pid="${esc(p.pid)}">Duel</button></div>`).join('')}</div>`
        : `<p class="sub">Add a friend with their code, or join your church group, to have someone to duel.</p>`}
      <button class="btn ghost block" data-close style="margin-top:12px">Cancel</button>`);
  };

  // any "Duel" or "Challenge" button for a person, in any sheet
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-duel-pid]'); if (!b) return;
    e.stopPropagation(); const p = findPerson(b.dataset.duelPid); closeSheet();
    if (p) setTimeout(() => challenge(p), 150); else toast('That person isn’t in your friends or group any more.');
  }, true);

  /* ---- playing a real duel ---- */
  let RD = null;   // { to, name, seed, id?, theirs? }
  function challenge(p) { RD = { to: p.pid, name: p.name, seed: Math.floor(Date.now() / 1000) }; open() }
  function answer(c) { RD = { id: c.id, name: c.from.name, seed: c.seed, theirs: c.score }; open() }
  function open() {
    startDrill('free'); DR.mode = 'rduel'; DR.rng = seededRng(RD.seed * 7919);
    const h = $('#drillov h1'), bub = $('#drillov .bubble');
    if (h) h.textContent = `Duel: you vs ${RD.name}`;
    if (bub) bub.innerHTML = RD.id ? `${esc(RD.name)} scored <b>${RD.theirs}</b> on these questions. Beat that in 60 seconds to win +${DUEL_BONUS} talents.`
      : `Play your best 60 seconds. ${esc(RD.name)} then gets the very same questions and 3 days to beat you.`;
    const x = $('#dx'); if (x) x.onclick = () => { RD = null; drillClose() };
  }
  { const de0 = drillEnd; drillEnd = function () {
    if (!DR || DR.done || DR.mode !== 'rduel' || !RD) return de0.apply(this, arguments);
    const ctx = RD, sc = DR.score; RD = null; DR.mode = 'free';
    de0.apply(this, arguments);
    const ov = $('#drillov'); if (!ov) return;
    const again = $('#dagain', ov); if (again) again.remove();
    const h = $('h1', ov), say = (title, msg) => { if (h) h.textContent = title; const b = $('.bubble', ov) || (h && h.insertAdjacentElement('afterend', Object.assign(document.createElement('div'), { className: 'bubble big' }))); if (b) b.innerHTML = msg };
    if (ctx.id) {   // answering a challenge
      say('Sending your score…', `You scored <b>${sc}</b>.`);
      GSOC.soc('duel_answer', { id: ctx.id, score: sc }).then(r => {
        const win = sc > r.theirs, tie = sc === r.theirs;
        if (win && !paid().includes(ctx.id)) { paid().push(ctx.id); S.gems += DUEL_BONUS; save(); SFX.fanfare(); confetti(undefined, { n: 160, spread: 15, up: 14, star: true }) }
        say(win ? 'You win the duel!' : tie ? 'A tie!' : `${ctx.name} wins this time`,
          `<div class="duel-res"><span>${sc}<small>You</small></span>–<span>${r.theirs}<small>${esc(ctx.name)}</small></span></div>${win ? `+${DUEL_BONUS} talents.` : tie ? 'Evenly matched. Challenge them back!' : 'Well played. Challenge them back!'}`);
        if (D.data) D.data.incoming = (D.data.incoming || []).filter(c => c.id !== ctx.id); GSOC.markTab();
      }).catch(e => say('Couldn’t send your score', esc(e.message)));
    } else {        // sending a new challenge
      say('Sending your challenge…', `You scored <b>${sc}</b>.`);
      GSOC.soc('duel_send', { to: ctx.to, seed: ctx.seed, score: sc }).then(() => {
        say('Challenge sent!', `You scored <b>${sc}</b>. ${esc(ctx.name)} has 3 days to beat it. You’ll see the result on the League tab.`); load(true);
      }).catch(e => say('Couldn’t send the challenge', esc(e.message)));
    }
  } }

  /* ---- the challenges panel on the League tab ---- */
  function panelHTML() {
    const d = D.data; if (!d) return '';
    const inc = (d.incoming || []).map(c => `<div class="duel-row">${GSOC.friendPortrait(c.from, 36)}<div><b>${esc(c.from.name)} challenges you</b><small>Score to beat: ${c.score} · ${left(c.hours)}</small></div>
      <button class="btn small" data-dplay="${esc(c.id)}">Play</button><button class="btn small ghost" data-ddec="${esc(c.id)}" aria-label="Decline">✕</button></div>`).join('');
    const res = (d.results || []).map(r => { const win = r.status === 'done' && r.mine > r.theirs, tie = r.status === 'done' && r.mine === r.theirs;
      const line = r.status === 'declined' ? 'said no thanks this time' : r.status === 'expired' ? 'didn’t answer in time' : win ? `You won ${r.mine}–${r.theirs}!` : tie ? `A tie, ${r.mine}–${r.theirs}` : `They won ${r.theirs}–${r.mine}`;
      return `<div class="duel-row">${GSOC.friendPortrait(r.to, 36)}<div><b>${esc(r.to.name)}</b><small>${line}</small></div>
        <button class="btn small ${win ? 'gold' : 'ghost'}" data-dseen="${esc(r.id)}" data-dwin="${win ? 1 : 0}">${win ? `Collect +${DUEL_BONUS}` : 'OK'}</button></div>` }).join('');
    const wait = (d.waiting || []).map(w => `<div class="duel-row">${GSOC.friendPortrait(w.to, 30)}<div><b>${esc(w.to.name)}</b><small>Your ${w.score} to beat · ${left(w.hours)}</small></div></div>`).join('');
    if (!inc && !res && !wait) return '';
    return `<div class="panel list" id="duelPanel" style="margin-bottom:12px"><span class="label">Sword Drill duels</span>${inc}${res}${wait ? `<small style="color:var(--muted);font-weight:800;margin:4px 4px 0">Waiting for</small>${wait}` : ''}</div>`;
  }
  function paintPanel() {
    if (!(tab === 'league' && leagueView === 'league')) return;
    const old = $('#duelPanel'), html = panelHTML();
    if (old) { if (html) old.outerHTML = html; else old.remove() }
    else if (html) { const anchor = $('#main .h-sec + .sub'); if (!anchor) return; anchor.insertAdjacentHTML('afterend', html) }
    bindPanel();
  }
  function bindPanel() {
    $$('[data-dplay]').forEach(b => b.onclick = () => { const c = ((D.data || {}).incoming || []).find(x => x.id === b.dataset.dplay); if (c) { SFX.tap(); answer(c) } });
    $$('[data-ddec]').forEach(b => b.onclick = async () => { b.disabled = true; const id = b.dataset.ddec;
      try { await GSOC.soc('duel_decline', { id }) } catch (e) { toast(e.message) }
      if (D.data) D.data.incoming = (D.data.incoming || []).filter(c => c.id !== id); GSOC.markTab(); paintPanel() });
    $$('[data-dseen]').forEach(b => b.onclick = () => { const id = b.dataset.dseen;
      if (b.dataset.dwin === '1' && !paid().includes(id)) { paid().push(id); S.gems += DUEL_BONUS; SFX.fanfare(); confetti(undefined, { n: 120, star: true }); toast(`+${DUEL_BONUS} talents. Well played!`) }
      S.duelPaid = paid().slice(-60); save();
      if (D.data) D.data.results = (D.data.results || []).filter(r => r.id !== id); GSOC.markTab(); paintPanel();
      GSOC.soc('duel_seen', { ids: [id] }).catch(() => {}) });
  }
  { const rl0 = renderLeagueTable; renderLeagueTable = function () { const r = rl0.apply(this, arguments); try { paintPanel(); load() } catch (e) {} return r } }

  /* ---- the Duel tile in Practice ---- */
  { const bg0 = bindGames; bindGames = function () { const r = bg0.apply(this, arguments);
    const u = $('#gDuel'); if (!u) return r;
    const n = D.data ? (D.data.incoming || []).length : 0, p = u.closest('.game') && $('p', u.closest('.game'));
    if (p) p.innerHTML = signedIn() ? `Challenge a friend or someone in your group. Same questions for both of you. Win for +${DUEL_BONUS} talents.${n ? ` <b>${n} challenge${n === 1 ? '' : 's'} waiting.</b>` : ''}`
      : 'Sign in on the League tab to duel your friends.';
    u.textContent = n ? 'See challenges' : 'Challenge someone';
    u.onclick = () => { if (n) { tab = 'league'; leagueView = 'league'; render() } else duelPicker() };
    return r } }

  // look for new challenges when the app opens, comes back, and every 2 minutes while open
  addEventListener('load', () => setTimeout(() => load(true), 6000));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') load() });
  setInterval(() => { if (document.visibilityState === 'visible') load(true) }, 120000);
})();
