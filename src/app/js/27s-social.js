/* ============ FRIENDS + FRIENDS LEAGUE (phase 1) ============
   Real friends, added only by a private 6-letter friend code or share link; the other side must accept.
   Friend cards show streak, this week's XP, verses memorized and portrait. Encouragements are fixed messages (no chat).
   A Mercy Day gift costs 1,000 talents. The Friends League is you plus your friends, no sample players; the week
   starts on Sunday (it resets Saturday night). Kid profiles need a grown-up to add or accept friends, names are a
   first name plus last initial or a preset, and grown-ups can block and report. Needs a Glean account (Catalyst host). */
{
  const SOC_URL = '/server/social/';
  const NUDGES = {
    pray: { t: 'Praying for you', s: 'is praying for you' },
    keepgoing: { t: 'Keep going!', s: 'says keep going!' },
    proud: { t: 'Proud of you', s: 'is proud of you' },
    thanks: { t: 'Thank you', s: 'says thank you' },
    mercy: { t: 'A Mercy Day', s: 'gave you a Mercy Day' },
  };
  const PRESETS = ['Mustard Seed', 'Joyful Sparrow', 'Brave Lion', 'Bright Lamp', 'Little Lamb', 'Olive Branch'];

  /* ---- the week: Sunday to Saturday, by this device's calendar ---- */
  const FAITH_XP = 50, PRIZE = [300, 150, 75], SHOW_UP = 25;
  const weekKey = () => { const dn = dayNum(now()); return dn - ((dn + 4) % 7) };   // day 3 (4 Jan 1970) was a Sunday
  function weekRoll() {
    const wk = weekKey(); if (S.weekKey === wk) return;
    // first time here: weekXp had never reset, so keep only today's XP for this week
    if (S.weekKey == null) S.weekXp = S.dayXpDay === dayNum(now()) ? (S.dayXp || 0) : 0;
    else { const k = S.weekKey, x = S.weekXp || 0;
      S.lastWeek = { key: k, xp: x };
      // Faithful: weeks in a row with at least 50 XP (a skipped week breaks it)
      if (x >= FAITH_XP) { S.faithful = (S.faithLast === k - 7 ? (S.faithful || 0) : 0) + 1; S.faithLast = k; S.faithBest = Math.max(S.faithBest || 0, S.faithful) } else S.faithful = 0;
      if (wk - k === 7) S.review = { key: k, xp: x };   // the Week in review shows once friends' scores load
      S.weekXp = 0 }
    S.weekKey = wk;
  }
  { const f0 = finish; finish = function () { weekRoll(); return f0.apply(this, arguments) } }
  { const a0 = awardActivity; awardActivity = function () { weekRoll(); return a0.apply(this, arguments) } }
  { const r0 = render; render = function () { try { weekRoll() } catch (e) {} const r = r0.apply(this, arguments); try { markTab() } catch (e) {} return r } }
  // a number on the League tab when friend requests or notes are waiting
  function markTab() { const b = $('.tab[data-tab="league"]'), d = SOC.data; if (!b || !d) return;
    const n = (d.incoming || []).length + (d.nudges || []).length + ((window.GDUEL && window.GDUEL.count()) || 0), old = $('.dot', b);
    if (!n) { if (old) old.remove(); return } if (old) old.textContent = n; else b.insertAdjacentHTML('beforeend', `<span class="dot">${n}</span>`) }

  TROPHIES.push(
    { sh: 'Faithfulness', id: 'champ1', n: 'Champion', d: 'Win a week in your Friends League', ref: '1 Corinthians 9:24', c: 'b', ic: 'crown', t: () => (S.won || 0) >= 1 },
    { sh: 'Faithfulness', id: 'champ5', n: 'Run to Win', d: 'Win 5 weeks in your Friends League', ref: 'Hebrews 12:1', c: 's', ic: 'crown', t: () => (S.won || 0) >= 5 },
    { sh: 'Faithfulness', id: 'champ25', n: 'Crown of Life', d: 'Win 25 weeks in your Friends League', ref: 'James 1:12', c: 'g', ic: 'crown', t: () => (S.won || 0) >= 25 },
    { sh: 'Faithfulness', id: 'faith4', n: 'Faithful Month', d: 'Earn 50 XP four weeks in a row', ref: 'Lamentations 3:23', c: 'b', ic: 'flame', t: () => (S.faithBest || 0) >= 4 });

  /* ---- talking to the server ---- */
  const SOC = { data: null, loading: false, err: null, pending: null, pushT: 0, at: 0 };
  const soc$ = () => { S.social = S.social || {}; return S.social };
  const myPid = () => ACCT.user && ACCT.user.id ? `${ACCT.user.id}:${famMe().id}` : null;
  const isKid = () => S.learner === 'kid';
  const csrf = () => { const m = document.cookie.match(/(?:^|;\s*)ZD_CSRF_TOKEN=([^;]+)/); return m ? { 'X-ZCSRF-TOKEN': 'zd_csrparam=' + m[1] } : {} };
  async function soc(action, body = {}) {
    const pid = myPid(); if (!pid) throw new Error('Sign in to use friends.');
    // keepalive lets a last update finish even while the app is being closed
    let r; try { r = await fetch(SOC_URL, { method: 'POST', credentials: 'same-origin', keepalive: !!body._keep, headers: { 'Content-Type': 'text/plain', ...csrf() }, body: JSON.stringify({ action, pid, ...body, _keep: undefined }) }) }
    catch (e) { throw new Error('You look offline. Try again in a moment.') }
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.ok) throw new Error(j.error || 'Something went wrong. Try again.');
    return j;
  }
  // the Faithful streak still counts while this week is under way
  const liveFaith = () => S.faithLast === weekKey() - 7 || (S.weekXp || 0) >= FAITH_XP ? (S.faithful || 0) : 0;
  const CROWN = '<svg viewBox="0 0 24 24"><path d="M3 8l4.5 4L12 5l4.5 7L21 8l-2 11H5z" fill="currentColor" stroke="#7A5200" stroke-width="1.4" stroke-linejoin="round"/><circle cx="12" cy="15" r="1.6" fill="#fff"/></svg>';
  const lastWk = () => weekKey() - 7;
  const crowned = p => p && p.champ_key === lastWk();
  const crown = on => on ? `<span class="fr-crown" title="Champion last week">${CROWN}</span>` : '';
  // the last 60 days I played, as "today:hexmask" (bit i = played i days ago)
  function dayMask() { const t = dayNum(now()), set = new Set(S.days || []); let m = 0n;
    for (let i = 0; i < 60; i++) if (set.has(t - i)) m |= 1n << BigInt(i);
    return `${t}:${m.toString(16)}` }
  function daysOf(code) { const out = new Set(), mm = /^(\d+):([0-9a-f]+)$/.exec(code || ''); if (!mm) return out;
    const t = +mm[1]; let m = BigInt('0x' + mm[2]); for (let i = 0; m; i++, m >>= 1n) if (m & 1n) out.add(t - i); return out }
  // days in a row we both played, counting back from today (or yesterday, if today isn't done by both yet)
  function together(p) { const a = new Set(S.days || []), b = daysOf(p && p.days), t = dayNum(now()), both = d => a.has(d) && b.has(d);
    let d = both(t) ? t : t - 1, n = 0; while (both(d)) { n++; d-- } return n }
  const togetherChip = p => { const n = together(p); return n >= 2 ? `<span class="fr-tog" title="Days in a row you both played">${I.flame}${n}</span>` : '' };
  const myStats = () => { const hide = soc$().hide;
    return { week_key: hide ? 0 : weekKey(), week_xp: hide ? 0 : (S.weekXp || 0), streak: S.streak || 0, xp: S.xp || 0, verses: memorizedCount(), lessons: (S.done || []).length, last_day: S.lastDay || 0, days: dayMask(),
      won: S.won || 0, top3: S.top3 || 0, faithful: liveFaith(), champ_key: S.champKey || 0 } };
  const meBody = () => ({ name: soc$().name, look: avOf(famMe()), kid: isKid(), stats: myStats() });
  async function refresh(quiet) {
    if (!myPid() || !soc$().name) return;
    SOC.loading = true; SOC.err = null; SOC.at = Date.now(); if (!quiet) paint();
    try { await soc('me', meBody()); SOC.data = await soc('list'); soc$().code = SOC.data.me && SOC.data.me.code; save(); setTimeout(weekReview, 300) }
    catch (e) { SOC.err = e.message }
    SOC.loading = false; paint(); markTab();
  }
  // keep my card fresh: a quiet update a little after progress is saved.
  // The server's streak reminder trusts this card's last_day, so the first activity of a day is sent within a second,
  // and anything still waiting is sent as the app closes (phones often close the app right after a lesson).
  { const sv0 = save, ready = () => ACCT.user && S.social && S.social.name;
    // skip the write when nothing on the card changed (Catalyst's free tier counts every write)
    const send = keep => { clearTimeout(SOC.pushT); SOC.pushT = 0; const body = meBody(), sig = JSON.stringify(body);
      if (sig === SOC.sentSig) return; SOC.sentDay = S.lastDay; SOC.sentSig = sig;
      soc('me', { ...body, _keep: keep }).catch(() => { SOC.sentDay = null; SOC.sentSig = null }) };
    save = function () { const r = sv0.apply(this, arguments);
      if (ready()) {
        if (S.lastDay != null && S.lastDay !== SOC.sentDay) { clearTimeout(SOC.pushT); SOC.pushT = setTimeout(() => send(false), 1000) }
        else if (!SOC.pushT) SOC.pushT = setTimeout(() => send(false), 120000);
      }
      return r };
    const flush = () => { if (SOC.pushT && ready()) send(true) };
    addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush() });
  }

  /* ---- portraits: a friend's look is checked before it is drawn ---- */
  function friendPortrait(p, size = 40) {
    const id = 'fr_' + String(p.pid).replace(/\W/g, '_'), o = {};
    for (const [k, v] of Object.entries(p.look || {})) if (/^[A-Za-z]{1,16}$/.test(k) && (typeof v === 'boolean' || typeof v === 'number' || (typeof v === 'string' && /^[#A-Za-z0-9_.-]{0,24}$/.test(v)))) o[k] = v;
    try { LOOK[id] = avToLook(Object.assign(avDefault('peter'), o)); return `<span class="fr-av" style="width:${size}px;height:${size}px">${portrait(id)}</span>` }
    catch (e) { return `<span class="lb-av" style="background:var(--primary)">${esc((p.name || '?')[0])}</span>` }
  }
  const myPortrait = (size = 40) => { try { return `<span class="fr-av" style="width:${size}px;height:${size}px">${portrait(lookIdFor(famMe()))}</span>` } catch (e) { return '' } };

  /* ---- a grown-up check for kid profiles ---- */
  function grownUp(then) {
    if (!isKid()) return then();
    const a = rand(6, 9), b = rand(6, 9);
    sheet(`<h2>Grown-ups only</h2><p class="sub">Friends are added with a grown-up. Please answer to continue.</p>
      <label class="label" for="guA">What is ${a} × ${b}?</label><input class="field" id="guA" inputmode="numeric" autocomplete="off">
      <p class="sub" id="guE" style="color:var(--coral-d);margin:6px 0 0" hidden>That isn’t right. Ask a grown-up to help.</p>
      <div class="list" style="margin-top:12px"><button class="btn block" id="guGo">Continue</button><button class="btn ghost block" data-close>Cancel</button></div>`, s => {
      const go = () => { if (+$('#guA', s).value.trim() === a * b) { closeSheet(); then() } else $('#guE', s).hidden = false };
      $('#guGo', s).onclick = go; $('#guA', s).onkeydown = e => { if (e.key === 'Enter') go() }; setTimeout(() => $('#guA', s).focus(), 50) });
  }

  /* ---- screens ---- */
  const days = n => `${n} day${n === 1 ? '' : 's'}`;
  function resetLine() { const left = 7 - (dayNum(now()) - weekKey()); return left <= 1 ? 'Resets at 4am tonight' : `Resets Sunday at 4am · ${days(left)} left` }
  function gateHTML() {
    if (!onCatalyst()) return `<div class="panel list"><div class="say-row">${barley('', 'happy')}<div class="bubble">Friends and the Friends League live in the Glean app, where you can sign in.</div></div>
      <a class="btn block" href="${HOME_URL}" target="_blank" rel="noopener">Open Glean</a></div>`;
    if (!ACCT.ready) return `<div class="panel"><p class="sub" style="margin:0">Checking your account…</p></div>`;
    return `<div class="panel list"><div class="say-row">${barley('', 'happy')}<div class="bubble">Sign in to add friends, cheer each other on and race in your own Friends League.</div></div>
      <button class="btn block" id="frSignIn">Sign in or create an account</button></div>`;
  }
  function nameHTML() {
    const me = famMe(), first = me.name && me.name !== 'Me' ? me.name.split(' ')[0] : '';
    return `<div class="panel list"><h2 style="margin:0">Your friend name</h2><p class="sub" style="margin:0">Friends see this name, your portrait, your streak and your XP. Never your email.</p>
      <div class="fr-name"><label class="label" for="frF">First name<input class="field" id="frF" maxlength="24" value="${esc(first)}" autocomplete="off"></label>
      <label class="label" for="frL">Last initial<input class="field" id="frL" maxlength="1" autocomplete="off" autocapitalize="characters"></label></div>
      <span class="label">${isKid() ? 'Or pick a name' : 'Or use a nickname'}</span><div class="fr-chips">${PRESETS.map(p => `<button class="fr-pre" data-pre="${esc(p)}">${esc(p)}</button>`).join('')}</div>
      <p class="sub" id="frNE" style="color:var(--coral-d);margin:0" hidden></p>
      <button class="btn block" id="frNGo">Save my friend name</button></div>`;
  }
  function nudgeCards(d) {
    const claimed = soc$().claimed || [];
    return (d.nudges || []).map(n => { const k = NUDGES[n.kind] || NUDGES.keepgoing, mercy = n.kind === 'mercy';
      return `<div class="gift-in fr-note">${friendPortrait(n.from, 36)}<div style="flex:1;min-width:0"><b>${esc(n.from.name)} ${k.s}</b>${mercy ? '<small>It protects your streak on a missed day.</small>' : ''}</div>
        ${mercy && !claimed.includes(String(n.id)) ? `<button class="btn small gold" data-claim="${esc(n.id)}">Accept</button>` : `<button class="btn small" data-thank="${esc(n.id)}" data-to="${esc(n.from.pid)}">${n.kind === 'thanks' ? 'OK' : 'Thank'}</button>`}</div>` }).join('');
  }
  function leagueHTML(d) {
    const wk = weekKey(), hide = soc$().hide;
    const rows = (d.friends || []).filter(f => f.week_key === wk).map(f => ({ ...f, x: f.week_xp }));
    if (!hide) rows.push({ me: true, name: soc$().name, x: S.weekXp || 0 });
    rows.sort((a, b) => b.x - a.x || (a.me ? -1 : 1));
    return `<div class="panel" style="padding:8px">${rows.length ? rows.map((r, i) => `<button class="lb-row fr-row ${r.me ? 'me' : ''}" ${r.me ? '' : `data-fr="${esc(r.pid)}"`}>
      <span class="lb-rank">${i + 1}</span><span class="fr-pw">${r.me ? myPortrait(36) : friendPortrait(r, 36)}${crown(r.me ? S.champKey === lastWk() : crowned(r))}</span><b>${esc(r.me ? 'You' : r.name)}</b>${r.me ? '' : togetherChip(r)}<span class="lb-xp">${r.x} XP</span></button>`).join('')
      : `<p class="sub" style="margin:8px">No one has played this week yet. Finish a lesson to take the lead!</p>`}</div>`;
  }
  function friendsHTML() {
    const d = SOC.data || {}, code = soc$().code, n = (d.friends || []).length;
    const req = (d.incoming || []).map(p => `<div class="lb-row">${friendPortrait(p, 36)}<div style="flex:1;min-width:0"><b>${esc(p.name)}</b><small class="gift-s">wants to be friends</small></div>
      <button class="btn small" data-acc="${esc(p.pid)}">Accept</button><button class="btn small ghost" data-dec="${esc(p.pid)}" aria-label="Decline">✕</button></div>`).join('');
    const out = (d.outgoing || []).map(p => `<div class="lb-row">${friendPortrait(p, 36)}<div style="flex:1;min-width:0"><b>${esc(p.name)}</b><small class="gift-s">request sent</small></div><button class="btn small ghost" data-cancel="${esc(p.pid)}">Cancel</button></div>`).join('');
    return `<h1 class="h-sec">Friends League</h1><p class="sub">You and your friends, Sunday to Saturday. ${resetLine()}.</p>
      ${SOC.err ? `<div class="panel" style="margin-bottom:12px"><p class="sub" style="margin:0;color:var(--coral-d)">${esc(SOC.err)}</p><button class="btn small" id="frRetry" style="margin-top:8px">Try again</button></div>` : ''}
      ${nudgeCards(d)}
      ${req ? `<div class="panel list" style="margin-bottom:12px"><span class="label">Friend requests</span>${req}</div>` : ''}
      ${SOC.data ? leagueHTML(d) : `<div class="panel"><p class="sub" style="margin:0">${SOC.loading ? 'Loading your friends…' : ''}</p></div>`}
      ${recordHTML({ won: S.won || 0, top3: S.top3 || 0, faithful: liveFaith() }, 'Your record')}
      <div class="panel list" style="margin-top:12px"><span class="label">Add a friend</span>
        <p class="sub" style="margin:0">Share your code with someone you know. They type it in, or open your link.</p>
        <div class="fr-code"><b>${code ? esc(code) : '······'}</b><button class="btn small" id="frShare" ${code ? '' : 'disabled'}>Share link</button></div>
        <div class="fr-add"><input class="field" id="frCode" maxlength="7" placeholder="Their 6-letter code" autocapitalize="characters" autocomplete="off"><button class="btn" id="frAdd">Add</button></div>
        <p class="sub" id="frAE" style="margin:0" hidden></p>${out}</div>
      <p class="sub" style="margin:14px 4px 4px">${n ? `${n} friend${n === 1 ? '' : 's'} · tap a friend to cheer them on` : 'No friends yet. Your code is the only way to find you.'}</p>
      <div class="panel list" style="margin-top:8px"><label class="row fr-opt"><input type="checkbox" id="frHide" ${soc$().hide ? 'checked' : ''}><span>Hide me from the League<small>Friends still see your streak, not your weekly XP.</small></span></label>
        <button class="btn ghost small" id="frRename">Change my friend name (${esc(soc$().name)})</button></div>`;
  }

  /* ---- Week in review: last week's final standings, prizes and the crown ---- */
  function recordHTML(r, label) {
    return `<div class="fr-rec"><span class="label" style="margin:0 0 6px">${label}</span><div class="fr-rec-row">
      <div><b>${r.won || 0}</b><small>Weeks won</small></div><div><b>${r.top3 || 0}</b><small>Top 3</small></div><div><b>${r.faithful || 0}</b><small>Faithful weeks</small></div></div></div>` }
  const lastXpOf = (f, k) => f.week_key === k ? f.week_xp : f.prev_key === k ? f.prev_xp : 0;
  function standings(k, myXp) {
    const hide = soc$().hide;
    const rows = ((SOC.data || {}).friends || []).filter(f => f.week_key !== 0).map(f => ({ ...f, x: lastXpOf(f, k) })).filter(f => f.x > 0);
    if (!hide && myXp > 0) rows.push({ me: true, name: 'You', x: myXp });
    rows.sort((a, b) => b.x - a.x);
    let place = 0, prev = null; rows.forEach((r, i) => { if (r.x !== prev) { place = i + 1; prev = r.x } r.place = place });   // ties share a place
    return rows;
  }
  function weekReview() {
    const R = S.review; if (!R || !SOC.data) return;
    // wait for any open popup or lesson to close first
    if ($('.scrim') || $('#lesson') || $('.overlay')) { clearTimeout(SOC.revT); SOC.revT = setTimeout(weekReview, 2000); return }
    S.reviewDone = S.reviewDone || {};
    if (R.key !== lastWk() || S.reviewDone[R.key]) { S.review = null; save(); return }
    const rows = standings(R.key, R.xp), me = rows.find(r => r.me), real = rows.length >= 2, champ = real && rows[0].x >= FAITH_XP;
    const iWon = !!(me && champ && me.place === 1), podium = !!(me && real && me.place <= 3 && me.x >= FAITH_XP);
    const prize = (podium ? PRIZE[me.place - 1] : 0) + (R.xp >= FAITH_XP ? SHOW_UP : 0);
    S.reviewDone[R.key] = true; S.review = null;
    if (iWon) { S.won = (S.won || 0) + 1; S.champKey = R.key }
    if (podium) S.top3 = (S.top3 || 0) + 1;
    if (prize) S.gems += prize;
    save(); soc('me', meBody()).catch(() => {});
    if (!rows.length && !prize) return;   // a quiet week with no one playing: nothing to show
    const top = rows.slice(0, 5), gap = me && me.place > 1 ? rows[0].x - me.x : 0;
    const line = iWon ? 'You’re the champion of the week! Your crown shows in the League all week.'
      : me && podium ? `You finished ${['', '1st', '2nd', '3rd'][me.place]}${gap ? `, ${gap} XP behind ${esc(rows[0].name.replace(/\.$/, ''))}` : ''}. Well done!`
      : me ? `You finished ${me.place}${['th', 'st', 'nd', 'rd'][me.place % 10 > 3 || [11, 12, 13].includes(me.place % 100) ? 0 : me.place % 10]} with ${me.x} XP. A new week starts today.`
      : soc$().hide ? 'You were hidden from the League last week.' : 'A new week starts today. Every lesson counts!';
    if (iWon || podium) { SFX.fanfare(); confetti(['#F3B12B', '#FFFFFF', '#4AAEF0'], { n: iWon ? 160 : 90, star: iWon }) }
    sheet(`<div class="center" style="gap:6px">${iWon ? `<span class="fr-pw big">${myPortrait(84)}${crown(true)}</span>` : barley('', 'happy')}<h2 style="margin:0">Week in review</h2><p class="sub" style="margin:0">${line}</p></div>
      ${top.length ? `<div class="panel" style="padding:6px;margin-top:12px">${top.map(r => `<div class="lb-row ${r.me ? 'me' : ''}"><span class="lb-rank">${r.place}</span><span class="fr-pw">${r.me ? myPortrait(32) : friendPortrait(r, 32)}${crown(champ && r.place === 1)}</span><b>${esc(r.name)}</b><span class="lb-xp">${r.x} XP</span></div>`).join('')}</div>` : ''}
      ${!champ && rows.length ? `<p class="sub" style="margin:10px 2px 0;font-size:13px">No champion this week: it takes at least 2 players and ${FAITH_XP} XP to win.</p>` : ''}
      ${prize ? `<div class="fr-prize">${I.gem || ''}<b>+${prize} talents</b><small>${[podium ? `${['', '1st', '2nd', '3rd'][me.place]} place ${PRIZE[me.place - 1]}` : '', R.xp >= FAITH_XP ? `showing up ${SHOW_UP}` : ''].filter(Boolean).join(' · ')}</small></div>` : ''}
      ${liveFaith() > 1 ? `<p class="sub" style="margin:10px 2px 0">${I.flame || ''} ${liveFaith()} faithful weeks in a row.</p>` : ''}
      <div class="list" style="margin-top:14px"><button class="btn block" data-close>Start the new week</button></div>`);
    paint();
  }

  /* ---- drawing the League tab ---- */
  let onTab = false;
  function paint() { if (onTab && tab === 'league' && leagueView === 'league') render() }
  renderLeagueTable = function () {
    onTab = true; const m = $('#main');
    if (!onCatalyst() || !ACCT.user) { m.innerHTML = `<h1 class="h-sec">Friends League</h1><p class="sub">Learn alongside people you know. No strangers, no chat.</p>${gateHTML()}`;
      const si = $('#frSignIn'); if (si) si.onclick = () => openSignIn('in'); return }
    if (!soc$().name) { m.innerHTML = `<h1 class="h-sec">Friends League</h1>${nameHTML()}`; bindName(); return }
    m.innerHTML = friendsHTML(); bindFriends();
    if (S.review && SOC.data) { clearTimeout(SOC.revT); SOC.revT = setTimeout(weekReview, 400) }
    // check for new requests and notes each time the tab opens (at most every 20 seconds)
    if (!SOC.loading && (!SOC.data && !SOC.err || Date.now() - SOC.at > 20000)) refresh(true);
    if (SOC.pending && soc$().code) { const c = SOC.pending; SOC.pending = null; setTimeout(() => offerAdd(c), 200) }
  };

  function bindName() {
    $$('[data-pre]').forEach(b => b.onclick = () => { SFX.tap(); $('#frF').value = b.dataset.pre; $('#frL').value = '' });
    $('#frNGo').onclick = async () => {
      const f = $('#frF').value.trim().replace(/[^\p{L}\p{M} '’-]/gu, '').replace(/\s+/g, ' ').slice(0, 24), l = $('#frL').value.trim().replace(/[^\p{L}]/gu, '').slice(0, 1).toUpperCase();
      const preset = PRESETS.includes(f), e = $('#frNE');
      if (f.length < 2) { e.hidden = false; e.textContent = 'Type a first name, or pick one of the names.'; return }
      if (!preset && f.includes(' ')) { e.hidden = false; e.textContent = 'Just your first name, please. No full names.'; return }
      soc$().name = preset || !l ? f : `${f} ${l}.`; save(); SOC.data = null; SFX.correct(); render();
    };
  }
  function bindFriends() {
    const rt = $('#frRetry'); if (rt) rt.onclick = () => { SOC.err = null; refresh() };
    $('#frShare').onclick = shareCode;
    $('#frAdd').onclick = () => addCode($('#frCode').value);
    $('#frCode').onkeydown = e => { if (e.key === 'Enter') addCode($('#frCode').value) };
    $('#frHide').onchange = e => { soc$().hide = e.target.checked; save(); refresh(true); toast(e.target.checked ? 'You’re hidden from the League.' : 'You’re back in the League.') };
    $('#frRename').onclick = () => { soc$().name = ''; save(); render() };
    $$('[data-fr]').forEach(b => b.onclick = () => friendSheet(b.dataset.fr));
    $$('[data-acc]').forEach(b => b.onclick = () => grownUp(() => act(() => soc('respond', { other: b.dataset.acc, accept: true }), 'You’re friends now!', true)));
    $$('[data-dec]').forEach(b => b.onclick = () => act(() => soc('respond', { other: b.dataset.dec, accept: false }), 'Request declined.'));
    $$('[data-cancel]').forEach(b => b.onclick = () => act(() => soc('remove', { other: b.dataset.cancel }), 'Request cancelled.'));
    $$('[data-claim]').forEach(b => b.onclick = () => { const id = b.dataset.claim, c = soc$().claimed = soc$().claimed || [];
      if (c.includes(id)) return; c.push(id); S.freezes = (S.freezes || 0) + 1; save(); SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 90 });
      toast(`Mercy Day added. You have ${S.freezes}.`); seen([id]) });
    $$('[data-thank]').forEach(b => b.onclick = () => { const n = (SOC.data.nudges || []).find(x => String(x.id) === b.dataset.thank);
      if (n && n.kind !== 'thanks') soc('nudge', { to: b.dataset.to, kind: 'thanks' }).catch(() => {}); SFX.tap(); seen([b.dataset.thank]) });
  }
  async function act(fn, msg, party) {
    try { await fn(); if (party) { SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 80 }) } toast(msg); await refresh(true) }
    catch (e) { toast(e.message) }
  }
  function seen(ids) { if (SOC.data) SOC.data.nudges = (SOC.data.nudges || []).filter(n => !ids.includes(String(n.id))); paint(); markTab(); soc('seen', { ids }).catch(() => {}) }

  const cleanCode = c => String(c || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  function addCode(raw) {
    const code = cleanCode(raw), e = $('#frAE');
    if (code.length !== 6) { if (e) { e.hidden = false; e.style.color = 'var(--coral-d)'; e.textContent = 'Friend codes have 6 letters and numbers.' } return }
    if (code === soc$().code) { if (e) { e.hidden = false; e.style.color = 'var(--coral-d)'; e.textContent = 'That’s your own code. Share it with a friend!' } return }
    grownUp(async () => {
      try { const r = await soc('add', { code }); SFX.correct();
        toast(r.status === 'friends' ? `You and ${r.name} are friends!` : `Request sent to ${r.name}. They need to accept.`);
        if (r.status === 'friends') confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 80 }); await refresh(true) }
      catch (err) { const el = $('#frAE'); if (el) { el.hidden = false; el.style.color = 'var(--coral-d)'; el.textContent = err.message } else toast(err.message) }
    });
  }
  function offerAdd(code) {
    if (code === soc$().code) return;
    sheet(`<h2>Add a friend?</h2><p class="sub">You opened a friend link with the code <b>${esc(code)}</b>. Send them a friend request?</p>
      <div class="list"><button class="btn block" id="oaGo">Send request</button><button class="btn ghost block" data-close>Not now</button></div>`, s => { $('#oaGo', s).onclick = () => { closeSheet(); addCode(code) } });
  }
  async function shareCode() {
    const code = soc$().code; if (!code) return;
    const url = `${HOME_URL}?friend=${code}`, text = `Learn Bible verses with me on Glean! My friend code is ${code}.`;
    try { if (navigator.share) { await navigator.share({ title: 'Glean', text, url }); return } } catch (e) { if (e && e.name === 'AbortError') return }
    try { await navigator.clipboard.writeText(`${text} ${url}`); toast('Link copied. Paste it in a message to a friend.') }
    catch (e) { sheet(`<h2>Your friend link</h2><p class="sub">Copy this and send it to someone you know.</p><input class="field" readonly value="${esc(url)}" onclick="this.select()"><div class="list" style="margin-top:12px"><button class="btn ghost block" data-close>Done</button></div>`) }
  }

  function friendSheet(pid) {
    const f = ((SOC.data || {}).friends || []).find(x => x.pid === pid); if (!f) return;
    const active = f.last_day && dayNum(now()) - f.last_day <= 1, wk = f.week_key === weekKey();
    sheet(`<div class="center" style="gap:6px"><span class="fr-pw big">${friendPortrait(f, 84)}${crown(crowned(f))}</span><h2 style="margin:0">${esc(f.name)}</h2>${crowned(f) ? '<p class="sub" style="margin:0;color:var(--gold-d,#B8860B);font-weight:800">Champion last week</p>' : ''}
        <p class="sub" style="margin:0">${active ? 'Played today or yesterday' : f.last_day ? `Last played ${days(dayNum(now()) - f.last_day)} ago` : 'Just getting started'}</p></div>
      <div class="grid2 fr-stats"><div class="tile"><span class="c-flame">${I.flame}</span><div><b>${f.streak}</b><small>Day streak</small></div></div>
        <div class="tile"><span class="c-gold">${I.bolt}</span><div><b>${wk ? f.week_xp : 0}</b><small>XP this week</small></div></div>
        <div class="tile"><span style="color:var(--primary)">${I.book}</span><div><b>${f.verses}</b><small>Verses memorized</small></div></div>
        <div class="tile"><span class="c-gem">${I.cards || I.book}</span><div><b>${f.lessons}</b><small>Lessons</small></div></div></div>
      ${together(f) ? `<p class="fr-walk">${I.flame}<b>Walking together: ${together(f)} day${together(f) === 1 ? '' : 's'} in a row</b><small>Both of you play each day to keep it going.</small></p>` : ''}
      ${recordHTML(f, 'Their record')}
      <button class="btn block" data-duel-pid="${esc(f.pid)}" style="margin:12px 0">Challenge to a Sword Drill duel</button>
      <span class="label">Send encouragement</span>
      <div class="fr-chips">${['pray', 'keepgoing', 'proud'].map(k => `<button class="btn small" data-nk="${k}">${NUDGES[k].t}</button>`).join('')}</div>
      <div class="list" style="margin-top:12px"><button class="btn gold block" id="fsGift">${I.dove ? `<span class="gd-ico" style="width:22px;display:inline-block;vertical-align:middle">${I.dove}</span> ` : ''}Gift a Mercy Day · 1,000 talents</button>
        <button class="btn ghost block" id="fsRemove">Remove friend</button>${isKid() ? '' : `<button class="btn ghost block" id="fsBlock" style="color:var(--coral-d)">Block or report</button>`}</div>`, s => {
      $$('[data-nk]', s).forEach(b => b.onclick = async () => { b.disabled = true;
        try { await soc('nudge', { to: pid, kind: b.dataset.nk }); SFX.correct(); closeSheet(); toast(`Sent “${NUDGES[b.dataset.nk].t}” to ${f.name}.`) } catch (e) { b.disabled = false; toast(e.message) } });
      $('#fsGift', s).onclick = () => giftSheet(f);
      $('#fsRemove', s).onclick = () => sheet(`<h2>Remove ${esc(f.name)}?</h2><p class="sub">You’ll leave each other’s League. You can add each other again with a code.</p>
        <div class="list"><button class="btn coral block" id="rmGo">Remove</button><button class="btn ghost block" data-close>Cancel</button></div>`, s2 => {
        $('#rmGo', s2).onclick = () => { closeSheet(); act(() => soc('remove', { other: pid }), `${f.name} removed.`) } });
      const bl = $('#fsBlock', s); if (bl) bl.onclick = () => blockSheet(f);
    });
  }
  function giftSheet(f) {
    sheet(`<div class="center" style="gap:8px"><span class="gd-ico" style="width:56px;display:block">${I.dove}</span><h2 style="margin:0">Gift ${esc(f.name)} a Mercy Day?</h2>
      <p class="sub" style="margin:0">It covers a missed day so their streak lives. It costs 1,000 talents. “Carry one another’s burdens” (Galatians 6:2).</p></div>
      <div class="list" style="margin-top:14px"><button class="btn gold block" id="gfGo">Gift for 1,000 talents</button><button class="btn ghost block" data-close>Not now</button></div>`, s => {
      $('#gfGo', s).onclick = async () => {
        if (S.gems < 1000) { closeSheet(); return toast(`You have ${S.gems} talents. Gifts cost 1,000.`) }
        $('#gfGo', s).disabled = true;
        try { await soc('nudge', { to: f.pid, kind: 'mercy' }); S.gems -= 1000; save(); closeSheet(); SFX.fanfare(); confetti(['#4AAEF0', '#FFFFFF', '#F3B12B'], { n: 120, star: true }); paint(); toast(`Sent! ${f.name} has a Mercy Day from you.`) }
        catch (e) { $('#gfGo', s).disabled = false; toast(e.message) }
      } });
  }
  function blockSheet(f, inGroup) {
    sheet(`<h2>Block ${esc(f.name)}?</h2><p class="sub">${inGroup ? 'They won’t be able to send you encouragement or duel challenges. They stay in the group unless the leader removes them.' : 'They’ll be removed and can’t add you again.'} If something they did worried you, report them too and the Glean team will look into it.</p>
      <label class="label" for="bkWhy">What happened? (optional)</label><input class="field" id="bkWhy" maxlength="400" autocomplete="off">
      <div class="list" style="margin-top:12px"><button class="btn coral block" id="bkRep">Block and report</button><button class="btn ghost block" id="bkGo">Just block</button><button class="btn ghost block" data-close>Cancel</button></div>`, s => {
      $('#bkGo', s).onclick = () => { closeSheet(); act(() => soc('block', { other: f.pid }), `${f.name} is blocked.`) };
      $('#bkRep', s).onclick = () => { const why = $('#bkWhy', s).value; closeSheet(); act(() => soc('report', { other: f.pid, why }), `${f.name} is blocked and reported. Thank you.`) };
    });
  }

  /* ---- arriving from a friend link: …/app/index.html?friend=CODE ---- */
  try { const u = new URL(location.href), c = cleanCode(u.searchParams.get('friend'));
    if (c) { u.searchParams.delete('friend'); history.replaceState(null, '', u.toString());
      if (c.length === 6) { SOC.pending = c; tab = 'league'; leagueView = 'league' } } } catch (e) {}

  /* ---- after sign-in: let them know about new requests and encouragement ---- */
  addEventListener('load', () => setTimeout(async () => {
    if (!ACCT.user || !soc$().name || ACCT.reloading) return;
    try { await soc('me', meBody()); SOC.data = await soc('list'); soc$().code = SOC.data.me && SOC.data.me.code;
      setTimeout(weekReview, 300);
      const n = (SOC.data.nudges || []).length + (SOC.data.incoming || []).length;
      if (n && !(tab === 'league' && leagueView === 'league')) toast(`You have ${n} new note${n === 1 ? '' : 's'} from friends. See the League tab.`); paint(); markTab() } catch (e) {}
  }, 4000));
  // the account check finishes after the first paint: redraw the League once we know who is signed in
  { const ra0 = refreshAcctCard; let was = null; refreshAcctCard = function () { const r = ra0.apply(this, arguments);
    const now1 = ACCT.ready + ':' + !!ACCT.user; if (now1 !== was) { was = now1; paint() } return r } }
  // coming back to the app: look for anything new
  const liveCheck = gap => { if (document.visibilityState === 'visible' && ACCT.user && soc$().name && !SOC.loading && !ACCT.reloading && Date.now() - SOC.at > gap) refresh(true) };
  document.addEventListener('visibilitychange', () => liveCheck(20000));
  setInterval(() => liveCheck(110000), 120000);   // while the app stays open, look every 2 minutes
  // shared with church and family groups (27t-groups.js)
  window.GSOC = { blockSheet, markTab, together, data: () => SOC.data, weekKey, soc, friendPortrait, myPortrait, grownUp, NUDGES, isKid, soc$, giftSheet, nameHTML, bindName, gateHTML, cleanCode, days };
  // switching to another family member on this device means a different friend list
  { const fs0 = famSwitch; famSwitch = function () { SOC.data = null; SOC.err = null; return fs0.apply(this, arguments) } }
}
