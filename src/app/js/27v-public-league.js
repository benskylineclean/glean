/* ============ Everyone League (phase 4): public rooms of up to 30 learners at the same level ============
   Shown only when the server says it is on (PUBLIC_LEAGUE=on in Catalyst). Opt-in. Strangers see only a
   friend name, a portrait and weekly XP: nothing to tap, no codes, no messages. */
(function () {
  const GSOC = window.GSOC;
  // the levels grow like grain: "first the blade, then the ear, after that the full corn in the ear" (Mark 4:28)
  const TIER = [['Seed', '#B08A5A'], ['Blade', '#6FB04C'], ['Ear', '#C7A23A'], ['Full Grain', '#E0A82E'], ['Sheaf', '#D9822B'], ['Harvest', '#C2562E'], ['Storehouse', '#7A5CC2']];
  const P = { data: null, at: 0, busy: false, err: null };
  const isOn = () => !!((GSOC.data() || {}).public_on);
  const ready = () => onCatalyst() && ACCT.user && S.social && S.social.name;

  async function call(action) {
    P.busy = true; P.err = null; P.at = Date.now();
    try { P.data = await GSOC.soc(action, { wk: GSOC.weekKey() }) } catch (e) { P.err = e.message }
    P.busy = false; if (tab === 'league' && leagueView === 'public') render();
  }

  function seg() {
    return `<div class="seg seg3" role="tablist">${[['league', 'Friends'], ['public', 'Everyone'], ['group', 'My group']].map(([v, n]) => `<button class="${leagueView === v ? 'on' : ''}" data-v="${v}" role="tab">${n}</button>`).join('')}</div>`;
  }
  const badge = t => { const [n, c] = TIER[t] || TIER[0]; return `<span class="pl-badge" style="--tc:${c}">${I.star}<b>${n}</b></span>` };

  function publicHTML() {
    const d = P.data;
    if (!ready()) return `<h1 class="h-sec">Everyone League</h1><p class="sub">Sign in and pick a friend name on the Friends tab first.</p>`;
    if (!d) return `<h1 class="h-sec">Everyone League</h1><div class="panel"><p class="sub" style="margin:0">${P.err ? esc(P.err) : 'Loading…'}</p>${P.err ? '<button class="btn small" id="plRetry" style="margin-top:8px">Try again</button>' : ''}</div>`;
    if (!d.on) return `<h1 class="h-sec">Everyone League</h1><p class="sub">Coming soon.</p>`;
    if (!d.joined) return `<h1 class="h-sec">Everyone League</h1>
      <p class="sub">Learn alongside other Glean learners at your level, Sunday to Saturday.</p>
      <div class="panel list"><div class="pl-ladder">${TIER.map((_, i) => badge(i)).join('')}</div>
        <p class="sub" style="margin:0">You join a room of up to 30 people. The top 7 each week move up a level. “First the blade, then the ear, after that the full corn in the ear” (Mark 4:28).</p>
        <p class="sub" style="margin:0"><b>Others see only your friend name (${esc(S.social.name)}), your character and your weekly XP.</b> No messages, no friend requests, no way to find you.</p>
        <button class="btn block" id="plJoin">Join the Everyone League</button></div>`;
    const t = d.tier, n = d.rows.length, up = t < d.tiers - 1 ? d.up : 0, down = t > 0 ? d.down : 0;
    const moved = d.moved && S.pubSeen !== GSOC.weekKey() ? (d.moved === 'up' ? `You moved up to ${TIER[t][0]}!` : d.moved === 'down' ? `You’re in ${TIER[t][0]} this week. Climb back up!` : `You stayed in ${TIER[t][0]}${d.last_rank ? ` (you finished #${d.last_rank})` : ''}.`) : '';
    const hid = S.pubHidden || [];
    const rows = d.rows.map((r, i) => {
      const line = i === up && up && i < n ? '<div class="pl-zone up">▲ Move-up zone above</div>' : i === n - down && down ? '<div class="pl-zone down">▼ Move-down zone</div>' : '';
      return `${line}<${r.me ? 'div' : 'button'} class="lb-row fr-row ${r.me ? 'me' : ''}" ${r.me ? '' : `data-prep="${esc(r.rid)}"`}><span class="lb-rank">${i + 1}</span><span class="fr-pw">${r.me ? GSOC.myPortrait(36) : GSOC.friendPortrait({ pid: 'pub_' + i, name: r.name, look: r.look }, 36)}</span><b>${esc(r.me ? 'You' : hid.includes(r.rid) ? 'Reported learner' : r.name)}</b><span class="lb-xp">${r.xp} XP</span></${r.me ? 'div' : 'button'}>` }).join('');
    return `<h1 class="h-sec">Everyone League</h1><p class="sub">${badge(t)} Room of ${n}. Top ${up || '—'} move up when the week ends Saturday night.</p>
      ${moved ? `<div class="panel pl-moved ${d.moved}" style="margin-bottom:12px"><b>${moved}</b></div>` : ''}
      ${GSOC.soc$().hide ? '<p class="sub" style="color:var(--coral-d)">You’ve hidden yourself from the League, so your XP shows as 0. Change it on the Friends tab.</p>' : ''}
      <div class="panel" style="padding:8px">${rows}</div>
      <p class="sub" style="margin:10px 4px 0;font-size:13px">See a name that isn’t right? Tap it to report it.</p>
      <button class="btn ghost small" id="plLeave" style="margin-top:14px">Leave the Everyone League</button>`;
  }

  function renderPublic() {
    const m = $('#main'); m.innerHTML = seg() + publicHTML();
    $$('.seg button', m).forEach(b => b.onclick = () => { leagueView = b.dataset.v; render() });
    if (P.data && P.data.moved && P.data.joined && S.pubSeen !== GSOC.weekKey()) { S.pubSeen = GSOC.weekKey(); save() }
    const j = $('#plJoin'); if (j) j.onclick = () => { const go = () => { j.disabled = true; call('pub_join') }; GSOC.isKid() ? GSOC.grownUp(go) : go() };
    const l = $('#plLeave'); if (l) l.onclick = () => sheet(`<h2>Leave the Everyone League?</h2><p class="sub">You leave this week’s room. Your level is kept if you come back.</p><div class="list"><button class="btn coral block" id="pl2">Leave</button><button class="btn ghost block" data-close>Cancel</button></div>`,
      s => { $('#pl2', s).onclick = () => { closeSheet(); call('pub_leave') } });
    $$('[data-prep]', m).forEach(b => b.onclick = () => { const r = P.data.rows.find(x => x.rid === b.dataset.prep); if (!r) return;
      sheet(`<h2>Report ${esc(r.name)}?</h2><p class="sub">If this name or character isn’t right for a Bible app, the Glean team will look at it. You won’t see the name again.</p>
        <label class="label" for="prWhy">What’s wrong? (optional)</label><input class="field" id="prWhy" maxlength="400" autocomplete="off">
        <div class="list" style="margin-top:12px"><button class="btn coral block" id="prGo">Report</button><button class="btn ghost block" data-close>Cancel</button></div>`, s => {
        $('#prGo', s).onclick = async () => { const why = $('#prWhy', s).value; closeSheet();
          try { await GSOC.soc('pub_report', { wk: GSOC.weekKey(), rid: r.rid, why }); S.pubHidden = [...(S.pubHidden || []), r.rid].slice(-50); save(); render(); toast('Reported. Thank you.') } catch (e) { toast(e.message) } } }) });
    const rt = $('#plRetry'); if (rt) rt.onclick = () => call('pub_get');
    if (ready() && !P.busy && (!P.data || Date.now() - P.at > 30000)) call('pub_get');
  }

  { const rl0 = renderLeague; renderLeague = function () {
    if (!isOn()) { if (leagueView === 'public') leagueView = 'league'; return rl0.apply(this, arguments) }
    if (leagueView === 'public') return renderPublic();
    const r = rl0.apply(this, arguments), old = $('#main > .seg');
    if (old) { old.outerHTML = seg(); $$('#main > .seg button').forEach(b => b.onclick = () => { leagueView = b.dataset.v; render() }) }
    return r } }
  // a new week: forget last week's room so the next look picks up the move up or down
  { let wk = 0; setInterval(() => { const k = GSOC.weekKey(); if (wk && k !== wk) P.data = null; wk = k }, 60000) }
})();
