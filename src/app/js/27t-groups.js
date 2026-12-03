/* ============ CHURCH + FAMILY GROUPS (phase 2) ============
   Real groups replace the sample "My group". A leader starts a group and shares its private 6-letter code; anyone
   with the code joins (kids need a grown-up). Everyone sees the verse of the week and a shared memory goal, who has
   memorized it, and can cheer each other on or gift a Mercy Day. The leader sets the series and verses, and can
   remove people. One group per learner for now. Needs a Glean account, like friends. */
{
  const GSOC = window.GSOC;   // helpers shared by the friends file (27s-social.js)
  const G = { data: undefined, loading: false, err: null, at: 0, pending: null, sent: '' };
  const okRef = r => typeof r === 'string' && r.length <= 40 && /^[1-3]?\s?[A-Za-z][A-Za-z ]{1,24} \d{1,3}:\d{1,3}([–-]\d{1,3})?$/.test(r);
  const verseOpts = () => Object.keys({ ...MEM_VERSES, ...VERSES }).filter(okRef).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  // a verse you have learned to the end counts as memorized even when it is due for review
  const myStatus = ref => { const r = ref && S.mem[ref]; return !r ? 'new' : r.s >= MEM_DONE ? 'memorized' : 'learning' };
  const ST_LABEL = { memorized: 'Memorized', learning: 'Learning', due: 'Learning', new: 'Not started' };
  /* ---- the group's shared weekly goal: 100 XP for each member, together ---- */
  const PER = 100, GOAL_PRIZE = 50;
  const xpIn = (m, k) => m.week_key === k ? m.week_xp : m.prev_key === k ? m.prev_xp : 0;
  function teamWeek(g, k) {
    const cur = k === GSOC.weekKey(), last = S.lastWeek && S.lastWeek.key === k ? S.lastWeek.xp : 0;
    const parts = g.members.map(m => ({ name: m.me ? 'You' : m.name, me: m.me, x: m.me ? (GSOC.soc$().hide ? 0 : cur ? (S.weekXp || 0) : last) : xpIn(m, k) }));
    const total = parts.reduce((t, p) => t + p.x, 0), target = Math.max(PER, PER * g.members.length);
    return { parts, total, target, done: total >= target };
  }
  const paidKey = (g, k) => `${g.id}:${k}`;
  function teamHTML(g) {
    const wk = GSOC.weekKey(), T = teamWeek(g, wk), L = teamWeek(g, wk - 7), paid = S.grpPaid || {};
    const lastOwed = L.done && !paid[paidKey(g, wk - 7)], nowOwed = T.done && !paid[paidKey(g, wk)];
    const top = T.parts.filter(p => p.x > 0).sort((a, b) => b.x - a.x).slice(0, 3);
    const left = 7 - (dayNum(now()) - wk);
    return `<div class="panel team ${T.done ? 'done' : ''}" style="margin-bottom:12px"><span class="label">This week together</span>
      <div class="row" style="justify-content:space-between;align-items:baseline;gap:8px;margin-top:4px"><b class="team-n">${T.total} <small>/ ${T.target} XP</small></b><small style="color:var(--muted);font-weight:700">${T.done ? 'Goal reached!' : left <= 1 ? 'Ends tonight' : `${left} days left`}</small></div>
      <div class="xpbar" style="margin:8px 0"><i style="width:${Math.min(100, T.total / T.target * 100)}%;background:var(--primary)"></i></div>
      <small style="color:var(--muted);font-weight:700">${T.done ? `Everyone gets ${GOAL_PRIZE} talents.` : `${PER} XP for each member. Reach it together and everyone gets ${GOAL_PRIZE} talents.`}</small>
      ${top.length ? `<p class="sub" style="margin:8px 0 0;font-size:13px">Leading the way: ${top.map(p => `${esc(p.name)} (${p.x})`).join(', ')}</p>` : ''}
      ${nowOwed ? `<button class="btn gold block" data-claim-team="${wk}" style="margin-top:10px">Claim ${GOAL_PRIZE} talents</button>` : ''}
      ${lastOwed ? `<button class="btn gold block" data-claim-team="${wk - 7}" style="margin-top:10px">Last week you reached your goal! Claim ${GOAL_PRIZE} talents</button>` : ''}</div>`;
  }
  const myStats = g => ({ week: myStatus(g.week), goal: myStatus(g.goal) });

  async function load(quiet) {
    if (!ACCT.user || !GSOC.soc$().name || G.loading) return;
    G.loading = true; G.err = null; G.at = Date.now(); if (!quiet) paint();
    try { let r = await GSOC.soc('group_get', { st: G.data ? myStats(G.data) : undefined });
      // tell the group how I'm doing on its verses when that has changed
      if (r.group) { const st = myStats(r.group), me = r.group.members.find(m => m.me), key = JSON.stringify(st);
        if (me && (me.week_st !== st.week || me.goal_st !== st.goal) && G.sent !== key) { G.sent = key; r = await GSOC.soc('group_get', { st }) } }
      G.data = r.group }
    catch (e) { G.err = e.message }
    G.loading = false; paint();
  }
  let onGroup = false;
  function paint() { if (onGroup && tab === 'league' && leagueView === 'group') render() }

  renderGroup = function () {
    onGroup = true; const m = $('#main');
    if (!onCatalyst() || !ACCT.user) { m.innerHTML = `<h1 class="h-sec">My group</h1><p class="sub">Memorize together with your church, small group or family.</p>${GSOC.gateHTML()}`;
      const si = $('#frSignIn'); if (si) si.onclick = () => openSignIn('in'); return }
    if (!GSOC.soc$().name) { m.innerHTML = `<h1 class="h-sec">My group</h1>${GSOC.nameHTML()}`; GSOC.bindName(); return }
    if (G.data === undefined && !G.err) { m.innerHTML = `<h1 class="h-sec">My group</h1><div class="panel"><p class="sub" style="margin:0">Loading your group…</p></div>`; load(true); return }
    if (G.err && !G.data) { m.innerHTML = `<h1 class="h-sec">My group</h1><div class="panel"><p class="sub" style="margin:0;color:var(--coral-d)">${esc(G.err)}</p><button class="btn small" id="gRetry" style="margin-top:8px">Try again</button></div>`;
      $('#gRetry').onclick = () => { G.err = null; G.data = undefined; render() }; return }
    if (!G.loading && Date.now() - G.at > 20000) load(true);
    if (!G.data) { noGroup(m); return }
    groupScreen(m, G.data);
    if (G.pending && G.pending !== G.data.code) { const c = G.pending; G.pending = null; toast(`You’re already in ${G.data.name}. Leave it first to join another group.`); void c }
    else G.pending = null;
  };

  /* ---- not in a group yet ---- */
  function noGroup(m) {
    m.innerHTML = `<h1 class="h-sec">My group</h1><div class="say-row" style="margin:6px 0 14px">${barley('', 'happy')}<div class="bubble">Learning together sticks better. Join your church, small group or family to share a weekly verse and a memory goal.</div></div>
      <div class="panel list"><label class="label" for="gcode">Group code</label><input class="field" id="gcode" maxlength="7" placeholder="6 letters and numbers" autocapitalize="characters" autocomplete="off">
        <p class="sub" id="gErr" style="margin:0;color:var(--coral-d)" hidden></p><button class="btn block" id="gjoin">Join group</button></div>
      ${GSOC.isKid() ? '' : `<button class="btn ghost block" id="gstart" style="margin-top:14px">Start a group for my church or family</button>`}`;
    const join = () => { const c = GSOC.cleanCode($('#gcode').value), e = $('#gErr');
      if (c.length !== 6) { e.hidden = false; e.textContent = 'Group codes have 6 letters and numbers.'; return }
      GSOC.grownUp(async () => { try { const r = await GSOC.soc('group_join', { code: c }); G.data = r.group; SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 90 }); render(); toast(`Welcome to ${r.group.name}!`) }
        catch (err) { const el = $('#gErr'); if (el) { el.hidden = false; el.textContent = err.message } else toast(err.message) } }) };
    $('#gjoin').onclick = join; $('#gcode').onkeydown = e => { if (e.key === 'Enter') join() };
    if (G.pending) { $('#gcode').value = G.pending; G.pending = null; setTimeout(join, 200) }
    const gs = $('#gstart'); if (gs) gs.onclick = startSheet;
  }
  /* ---- picking a verse: search by reference, book or words, or tap a suggestion ---- */
  const SUGGEST = { week: ['Psalm 46:1', 'Joshua 1:9', 'Philippians 4:13', 'Isaiah 41:10', 'Matthew 11:28', 'Romans 8:28', 'Proverbs 3:5', 'John 14:27'],
    goal: ['Psalm 23:1', 'John 3:16', 'Romans 3:23', 'Romans 6:23', 'Ephesians 2:8', 'Psalm 119:105', 'Romans 12:2', 'Galatians 5:22'] };
  const bookOf = r => r.replace(/ \d+:.*$/, '');
  const bookIdx = b => { const n = { Psalm: 'Psalms', 'Song of Solomon': 'Song of Songs' }[b] || b; const i = (typeof BOOKS !== 'undefined' ? BOOKS : []).indexOf(n); return i < 0 ? 99 : i };
  const refKey = r => { const m = r.match(/ (\d+):(\d+)/); return bookIdx(bookOf(r)) * 1e6 + (m ? +m[1] * 1000 + +m[2] : 0) };
  const bibleOrder = list => list.slice().sort((a, b) => refKey(a) - refKey(b));
  function pickVerse({ title, sub, current, which, extra, onPick }) {
    const all = bibleOrder(verseOpts()), sug = SUGGEST[which].filter(r => all.includes(r) && r !== current);
    const row = r => `<button class="vp-row ${r === current ? 'on' : ''}" data-ref="${esc(r)}"><b>${esc(r)}</b><span>${esc(memText(r))}</span></button>`;
    const list = q => { q = q.trim().toLowerCase();
      const hits = q ? all.filter(r => r.toLowerCase().includes(q) || memText(r).toLowerCase().includes(q)) : all;
      if (!hits.length) return `<p class="sub" style="margin:12px 4px">No verses match “${esc(q)}”. Try a book name like “Psalm” or a word like “peace”.</p>`;
      if (q) return hits.map(row).join('');
      let last = '', out = ''; for (const r of hits) { const b = bookOf(r); if (b !== last) { out += `<span class="vp-book">${esc(b)}</span>`; last = b } out += row(r) } return out };
    sheet(`<h2 style="margin:0">${esc(title)}</h2>${sub ? `<p class="sub" style="margin:4px 0 0">${sub}</p>` : ''}
      ${current ? `<p class="sub" style="margin:8px 0 0">Now: <b>${esc(current)}</b></p>` : ''}
      <input class="field vp-q" id="vpQ" type="search" placeholder="Search a book, verse or word (e.g. peace)" autocomplete="off" enterkeyhint="search">
      ${sug.length ? `<div class="vp-sug" id="vpSug"><span class="label" style="width:100%;margin:0">Suggested</span>${sug.map(r => `<button class="fr-pre" data-ref="${esc(r)}">${esc(r)}</button>`).join('')}</div>` : ''}
      ${extra || ''}<div class="vp-list" id="vpList">${list('')}</div>
      <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close>${current ? 'Keep the current verse' : 'Choose later'}</button></div>`, s => {
      s.querySelector('.sheet') && s.querySelector('.sheet').classList.add('vp-sheet');
      const bind = () => $$('[data-ref]', s).forEach(b => b.onclick = () => { SFX.tap(); onPick(b.dataset.ref) });
      $('#vpQ', s).oninput = e => { const q = e.target.value; $('#vpList', s).innerHTML = list(q); const sg = $('#vpSug', s); if (sg) sg.hidden = !!q.trim(); bind() };
      bind(); const x = $('[data-extra]', s); if (x) x.onclick = () => onPick(x.dataset.extra);
    });
  }
  // the leader picks the verse of the week, and right after creating a group, the shared memory goal too
  function chooseVerse(which, setup) {
    const g = G.data; if (!g || !g.leader) return;
    const week = which === 'week';
    pickVerse({ which, current: week ? g.week : g.goal,
      title: setup ? (week ? 'Pick the verse of the week' : 'Pick a verse to memorize together') : (week ? 'Verse of the week' : 'Group memory goal'),
      sub: week ? 'Everyone sees it at the top of the group this week.' : 'Everyone works on it, and the group sees who has memorized it.',
      extra: !week && g.week ? `<button class="btn small ghost" data-extra="${esc(g.week)}" style="margin:8px 0 0">Same as the verse of the week (${esc(g.week)})</button>` : '',
      onPick: async ref => { closeSheet();
        try { const r = await GSOC.soc('group_update', week ? { week: ref } : { goal: ref }); G.data = r.group; SFX.correct(); render();
          if (setup && week && !G.data.goal) setTimeout(() => chooseVerse('goal', true), 350);
          else toast(setup ? 'All set! Now share the code with your group.' : `${ref} is set for everyone.`) }
        catch (e) { toast(e.message) } } });
  }
  function startSheet() {
    sheet(`<h2>Start a group</h2>
      <div class="seg" role="tablist" style="margin:10px 0"><button class="on" data-k="church">Church or small group</button><button data-k="family">Family</button></div>
      <label class="label" for="sgName">Group name</label><input class="field" id="sgName" maxlength="100" placeholder="Grace Church · Tuesday Group" autocomplete="off">
      <label class="label" for="sgSeries">Sermon series or theme (optional)</label><input class="field" id="sgSeries" maxlength="150" autocomplete="off">
      <p class="sub" style="margin:8px 0 0">Next you’ll pick the verse of the week and a verse for everyone to memorize.</p>
      <p class="sub" id="sgErr" style="color:var(--coral-d);margin:6px 0 0" hidden></p>
      <div class="list" style="margin-top:12px"><button class="btn block" id="sgGo">Start group</button><button class="btn ghost block" data-close>Cancel</button></div>`, s => {
      let kind = 'church';
      $$('.seg button', s).forEach(b => b.onclick = () => { kind = b.dataset.k; $$('.seg button', s).forEach(x => x.classList.toggle('on', x === b));
        const n = $('#sgName', s); n.placeholder = kind === 'family' ? 'The Smith Family' : 'Grace Church · Tuesday Group' });
      $('#sgGo', s).onclick = async () => { const name = $('#sgName', s).value.trim(), er = $('#sgErr', s);
        if (name.length < 3) { er.hidden = false; er.textContent = 'Give your group a name.'; return }
        $('#sgGo', s).disabled = true;
        try { const r = await GSOC.soc('group_create', { name, kind, series: $('#sgSeries', s).value });
          G.data = r.group; closeSheet(); SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 110, star: true }); render();
          setTimeout(() => chooseVerse('week', true), 500) }
        catch (e) { $('#sgGo', s).disabled = false; er.hidden = false; er.textContent = e.message } };
    });
  }

  /* ---- the group ---- */
  function groupScreen(m, g) {
    const rows = g.members, memd = rows.filter(r => r.goal_st === 'memorized').length, mine = myStatus(g.goal), wk = g.week;
    m.innerHTML = `<h1 class="h-sec">${esc(g.name)}</h1><p class="sub">${g.kind === 'family' ? 'Family' : 'Group'} code <b>${esc(g.code)}</b> · ${rows.length} member${rows.length === 1 ? '' : 's'}</p>
      ${wk ? `<div class="panel" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px"><span class="label" style="margin:0">This week${g.series ? ' · ' + esc(g.series) : ''}</span>${g.leader ? '<button class="btn small ghost" data-pick="week">Change</button>' : ''}</div><div class="mref2" style="margin-top:4px">${esc(wk)}</div>
        <p style="margin:4px 0 10px;color:var(--muted)">${esc(memText(wk))}</p><button class="btn block" id="gweek">${S.mem[wk] ? 'In your verses · open' : 'Add to my verses'}</button></div>`
        : `<div class="panel" style="margin-bottom:12px"><span class="label">This week${g.series ? ' · ' + esc(g.series) : ''}</span>${g.leader ? `<p class="sub" style="margin:4px 0 10px">Pick a verse for everyone to read and learn this week.</p><button class="btn block" data-pick="week">Choose the verse of the week</button>` : `<p class="sub" style="margin:4px 0 0">Your leader hasn’t picked this week’s verse yet.</p>`}</div>`}
      ${g.goal ? `<div class="panel" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;gap:8px"><span class="label" style="margin:0">Group goal: memorize together</span>${g.leader ? '<button class="btn small ghost" data-pick="goal">Change</button>' : ''}</div><div class="mref2" style="margin-top:4px">${esc(g.goal)}</div>
        <div class="xpbar" style="margin:8px 0"><i style="width:${rows.length ? memd / rows.length * 100 : 0}%;background:var(--gold)"></i></div><small style="color:var(--muted);font-weight:700">${memd} of ${rows.length} have memorized it</small>
        ${mine === 'new' ? `<button class="btn gold block" id="ggoal" style="margin-top:10px">Start memorizing ${esc(g.goal)}</button>` : ''}</div>`
        : `<div class="panel" style="margin-bottom:12px"><span class="label">Group goal: memorize together</span>${g.leader ? `<p class="sub" style="margin:4px 0 10px">Pick one verse the whole group memorizes. You’ll see who has it down.</p><button class="btn gold block" data-pick="goal">Choose the memory goal</button>` : `<p class="sub" style="margin:4px 0 0">Your leader hasn’t picked a memory goal yet.</p>`}</div>`}
      ${teamHTML(g)}
      <div class="panel" style="margin-bottom:12px;padding:8px"><span class="label" style="display:block;margin:6px 8px 4px">Members · tap to cheer someone on</span>
        ${rows.map(r => `<button class="lb-row fr-row ${r.me ? 'me' : ''}" ${r.me ? '' : `data-gm="${esc(r.pid)}"`}>${r.me ? GSOC.myPortrait(36) : GSOC.friendPortrait(r, 36)}
          <b>${esc(r.me ? 'You' : r.name)}${r.role === 'leader' ? ' <small class="chip-s">Leader</small>' : ''}</b><span class="chip-s st-${r.goal_st}">${ST_LABEL[r.goal_st] || 'Not started'}</span></button>`).join('')}</div>
      <div class="panel list" style="margin-bottom:12px"><span class="label">Invite people</span><p class="sub" style="margin:0">Share the code with people in your ${g.kind === 'family' ? 'family' : 'church or group'}. Only people with the code can join.</p>
        <div class="fr-code"><b>${esc(g.code)}</b><button class="btn small" id="gShare">Share link</button></div></div>
      ${g.leader ? `<div class="panel list" style="margin-bottom:12px"><span class="label">Leader tools</span>
        <label class="label" for="lName">Group name</label><input class="field" id="lName" value="${esc(g.name)}" maxlength="100">
        <label class="label" for="lSeries">Sermon series or theme</label><input class="field" id="lSeries" value="${esc(g.series)}" maxlength="150">
        <button class="btn block" id="lSave">Save name and theme</button>
        <p class="sub" style="margin:0;font-size:13px">Change the verses with the Change buttons on their cards above.</p></div>` : ''}
      <button class="btn ghost block" id="gLeave">Leave ${g.kind === 'family' ? 'family group' : 'group'}</button>`;
    const gw = $('#gweek'); if (gw) gw.onclick = () => addChurchVerse(wk);
    const gg = $('#ggoal'); if (gg) gg.onclick = () => addChurchVerse(g.goal);
    $$('[data-gm]').forEach(b => b.onclick = () => memberSheet(b.dataset.gm));
    $$('[data-pick]').forEach(b => b.onclick = () => { SFX.tap(); chooseVerse(b.dataset.pick) });
    $$('[data-claim-team]').forEach(b => b.onclick = () => { const k = +b.dataset.claimTeam, key = paidKey(g, k);
      S.grpPaid = S.grpPaid || {}; if (S.grpPaid[key] || !teamWeek(g, k).done) return;
      S.grpPaid[key] = Date.now(); S.gems += GOAL_PRIZE;
      // keep only the last few weeks of claims
      S.grpPaid = Object.fromEntries(Object.entries(S.grpPaid).filter(([x]) => +x.split(':')[1] >= GSOC.weekKey() - 28));
      save(); SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 120, star: true }); render(); toast(`+${GOAL_PRIZE} talents. Well done, ${g.kind === 'family' ? 'family' : 'everyone'}!`) });
    $('#gShare').onclick = () => share(g);
    const ls = $('#lSave'); if (ls) ls.onclick = async () => { ls.disabled = true;
      try { const r = await GSOC.soc('group_update', { name: $('#lName').value, series: $('#lSeries').value });
        G.data = r.group; SFX.correct(); render(); toast('Saved. Everyone in the group sees it now.') } catch (e) { ls.disabled = false; toast(e.message) } };
    $('#gLeave').onclick = () => sheet(`<h2>Leave ${esc(g.name)}?</h2><p class="sub">Your verses and progress stay. You can rejoin with the code.${g.leader && rows.length > 1 ? ' The next longest member becomes the leader.' : ''}</p>
      <div class="list"><button class="btn coral block" id="gl2">Leave</button><button class="btn ghost block" data-close>Cancel</button></div>`, s => {
      $('#gl2', s).onclick = async () => { try { await GSOC.soc('group_leave'); G.data = null; closeSheet(); render(); toast('You left the group.') } catch (e) { toast(e.message) } } });
  }
  async function share(g) {
    const url = `${HOME_URL}?group=${g.code}`, text = `Join ${g.name} on Glean and memorize Scripture with us! Group code: ${g.code}.`;
    try { if (navigator.share) { await navigator.share({ title: 'Glean', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Link copied. Paste it in a message or your church chat.') }
    catch (e) { sheet(`<h2>Group link</h2><p class="sub">Copy this and send it to your group.</p><input class="field" readonly value="${esc(url)}" onclick="this.select()"><div class="list" style="margin-top:12px"><button class="btn ghost block" data-close>Done</button></div>`) }
  }
  function memberSheet(pid) {
    const g = G.data, f = g && g.members.find(x => x.pid === pid); if (!f) return;
    sheet(`<div class="center" style="gap:6px">${GSOC.friendPortrait(f, 84)}<h2 style="margin:0">${esc(f.name)}</h2>
        <p class="sub" style="margin:0">${f.role === 'leader' ? 'Group leader · ' : ''}${f.streak}-day streak · ${f.verses} verse${f.verses === 1 ? '' : 's'} memorized</p></div>
      <div class="grid2 fr-stats"><div class="tile"><div><b>${ST_LABEL[f.week_st] || 'Not started'}</b><small>Verse of the week</small></div></div>
        <div class="tile"><div><b>${ST_LABEL[f.goal_st] || 'Not started'}</b><small>Group goal</small></div></div></div>
      ${GSOC.together(f) ? `<p class="fr-walk">${I.flame}<b>Walking together: ${GSOC.together(f)} day${GSOC.together(f) === 1 ? '' : 's'} in a row</b><small>Both of you play each day to keep it going.</small></p>` : ''}
      <button class="btn block" data-duel-pid="${esc(f.pid)}" style="margin:12px 0">Challenge to a Sword Drill duel</button>
      <span class="label">Send encouragement</span>
      <div class="fr-chips">${['pray', 'keepgoing', 'proud'].map(k => `<button class="btn small" data-nk="${k}">${GSOC.NUDGES[k].t}</button>`).join('')}</div>
      <div class="list" style="margin-top:12px"><button class="btn gold block" id="gmGift">Gift a Mercy Day · 1,000 talents</button>
        ${g.leader ? `<button class="btn ghost block" id="gmRemove" style="color:var(--coral-d)">Remove from group</button>` : ''}
        <button class="btn ghost block" id="gmBlock">Block or report</button></div>`, s => {
      $$('[data-nk]', s).forEach(b => b.onclick = async () => { b.disabled = true;
        try { await GSOC.soc('nudge', { to: pid, kind: b.dataset.nk }); SFX.correct(); closeSheet(); toast(`Sent “${GSOC.NUDGES[b.dataset.nk].t}” to ${f.name}.`) } catch (e) { b.disabled = false; toast(e.message) } });
      $('#gmGift', s).onclick = () => GSOC.giftSheet(f);
      const bk = $('#gmBlock', s); if (bk) bk.onclick = () => GSOC.grownUp(() => GSOC.blockSheet(f, true));
      const rm = $('#gmRemove', s); if (rm) rm.onclick = () => sheet(`<h2>Remove ${esc(f.name)}?</h2><p class="sub">They can rejoin with the code unless you start a new group.</p>
        <div class="list"><button class="btn coral block" id="rmGo">Remove</button><button class="btn ghost block" data-close>Cancel</button></div>`, s2 => {
        $('#rmGo', s2).onclick = async () => { try { const r = await GSOC.soc('group_remove', { other: pid }); G.data = r.group; closeSheet(); render(); toast(`${f.name} was removed.`) } catch (e) { toast(e.message) } } });
    });
  }

  if (S.group && !S.group.real) { S.group = null; save() }
  { const r0 = render; render = function () {
    if (G.data !== undefined) { const g = G.data, want = g && g.week ? { real: true, week: g.week, series: g.series || g.name } : null;
      if (JSON.stringify(want) !== JSON.stringify(S.group || null)) { S.group = want; save() } }
    return r0.apply(this, arguments) } }
  window.GGRP = { members: () => (G.data && G.data.members) || [] };
  /* ---- arriving from a group link: …/app/index.html?group=CODE ---- */
  try { const u = new URL(location.href), c = GSOC.cleanCode(u.searchParams.get('group'));
    if (c) { u.searchParams.delete('group'); history.replaceState(null, '', u.toString()); if (c.length === 6) { G.pending = c; tab = 'league'; leagueView = 'group' } } } catch (e) {}
  // coming back to the app on the group view: look for changes
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible' && onGroup && tab === 'league' && leagueView === 'group' && Date.now() - G.at > 20000) load(true) });
  { const fs0 = famSwitch; famSwitch = function () { G.data = undefined; G.err = null; G.sent = ''; return fs0.apply(this, arguments) } }
}
