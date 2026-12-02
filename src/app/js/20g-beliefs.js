/* ============ WHAT DO YOU THINK? Blind views and a belief profile ============
   On debated topics (not essentials), every view is shown as an equal: its position, its reasons and its Scripture,
   in a shuffled order, with no tradition names. The player picks the one that resonates (or "not sure yet"), and only
   then sees who holds each view. Over time the answers build a private profile of the traditions they are closest to.
   Essentials (e.g. "Is Jesus God?") keep the plain teaching layout and never count as a vote. */
const TRADS = {
  baptist: { n: 'Baptist', d: 'Believer’s baptism, the Bible as final authority, local churches that govern themselves.' },
  nondenom: { n: 'Non-denominational evangelical', d: 'Bible-centered independent churches, often memorial communion and believer’s baptism.' },
  pentecostal: { n: 'Pentecostal', d: 'Emphasis on the Holy Spirit’s gifts today, believer’s baptism, Arminian on salvation.' },
  reformed: { n: 'Presbyterian / Reformed', d: 'God’s sovereignty, covenant theology, infant baptism, Christ spiritually present at the Supper.' },
  methodist: { n: 'Methodist / Wesleyan', d: 'Grace that reaches everyone, free will, holiness, infant baptism.' },
  lutheran: { n: 'Lutheran', d: 'Law and gospel, baptism as a means of grace, Christ truly present in the Supper.' },
  anglican: { n: 'Anglican', d: 'Historic liturgy and creeds, a middle way between Rome and the Reformation.' },
  catholic: { n: 'Roman Catholic', d: 'Scripture and Tradition, seven sacraments, the Mass, the deuterocanonical books.' },
  orthodox: { n: 'Eastern Orthodox', d: 'Ancient liturgy, theosis, the Father as source of the Spirit, holy mystery in the sacraments.' },
};
// For each topic: which traditions typically hold each view (1 = typical, .5 = many, .3 = some). Views are in the lesson's order.
const ALL_PROT = { baptist: 1, nondenom: 1, pentecostal: 1, reformed: 1, methodist: 1, lutheran: 1, anglican: 1 };
const BELIEF_MAP = {
  'Who should be baptized, and how?': { key: 'baptism', w: [{ baptist: 1, nondenom: 1, pentecostal: 1 }, { reformed: 1, methodist: 1, anglican: 1 }, { catholic: 1, orthodox: 1, lutheran: 1, anglican: .5 }] },
  'Who should be baptized?': { key: 'baptism', w: [{ baptist: 1, nondenom: 1, pentecostal: 1 }, { reformed: 1, anglican: 1, lutheran: 1, methodist: 1, catholic: 1, orthodox: 1 }] },
  "What happens at the Lord's Supper?": { key: 'supper', w: [{ baptist: 1, nondenom: 1, pentecostal: 1 }, { reformed: 1, methodist: 1, anglican: 1 }, { lutheran: 1, anglican: .5 }, { catholic: 1, orthodox: 1 }] },
  'What did the cross accomplish?': { key: 'atonement', w: [{ baptist: 1, reformed: 1, nondenom: 1, pentecostal: 1, lutheran: .5, methodist: .5, anglican: .5 }, { orthodox: 1, lutheran: .5, anglican: .5, methodist: .5 }, { catholic: 1, anglican: .5 }, { methodist: .3, anglican: .3 }] },
  'How long were the days of creation?': { key: 'creation', w: [{ baptist: 1, nondenom: 1, pentecostal: 1, reformed: .5 }, { reformed: .5, methodist: .5, anglican: .5, nondenom: .5, catholic: .5 }, { reformed: .5, anglican: .5, lutheran: .5, catholic: .5, orthodox: .5 }] },
  'How old is the earth?': { key: 'creation', w: [{ baptist: 1, nondenom: 1, pentecostal: 1, reformed: .5 }, { reformed: .5, methodist: .5, anglican: .5, nondenom: .5, catholic: .5 }, { reformed: .5, anglican: .5, lutheran: .5, catholic: .5, orthodox: .5 }] },
  'Does the Spirit proceed from the Father “and the Son”?': { key: 'filioque', w: [{ ...ALL_PROT, catholic: 1 }, { orthodox: 1 }] },
  'What happens between death and the resurrection?': { key: 'afterlife', w: [{ ...ALL_PROT, orthodox: .5 }, {}, { catholic: 1, orthodox: .3 }] },
  'Who hardened Pharaoh’s heart?': { key: 'sovereignty', w: [{ reformed: 1, baptist: .5, lutheran: .5 }, { methodist: 1, pentecostal: 1, nondenom: .5, baptist: .5, catholic: .5, orthodox: .5, anglican: .5 }] },
  'How should Christians keep the Sabbath?': { key: 'sabbath', w: [{ baptist: 1, nondenom: 1, pentecostal: 1, methodist: 1, lutheran: 1, anglican: 1, catholic: 1, orthodox: 1 }, { reformed: 1, baptist: .5 }, {}] },
  'How does the law of Moses apply to Christians?': { key: 'law', w: [{ reformed: 1, baptist: 1, anglican: 1, methodist: 1, catholic: .5 }, { nondenom: 1, pentecostal: .5, baptist: .5 }, { lutheran: 1 }] },
  'How do the Ten Commandments apply to Christians?': { key: 'commandments', w: [{ reformed: 1, baptist: 1, methodist: 1, anglican: 1, catholic: 1, orthodox: .5, lutheran: .5 }, { nondenom: 1, baptist: .5, pentecostal: .5 }, {}] },
  'How are faith and works related in justification?': { key: 'justification', w: [{ ...ALL_PROT }, { catholic: 1, orthodox: 1 }] },
  'Can a true believer lose salvation?': { key: 'perseverance', w: [{ baptist: 1, reformed: 1, nondenom: 1 }, { methodist: 1, pentecostal: 1, catholic: 1, orthodox: 1, lutheran: .5, anglican: .5 }] },
  'Which books belong in the Old Testament?': { key: 'canon', w: [{ baptist: 1, reformed: 1, methodist: 1, pentecostal: 1, nondenom: 1, lutheran: 1, anglican: .5 }, { catholic: 1, orthodox: 1, anglican: .5 }] },
  'When will believers be “caught up”?': { key: 'rapture', w: [{ nondenom: 1, pentecostal: 1, baptist: .5 }, { reformed: .5, baptist: .5, methodist: .3, lutheran: .3, anglican: .3, catholic: .3, orthodox: .3 }, { nondenom: .3 }] },
  'What is the thousand years of Revelation 20?': { key: 'millennium', w: [{ baptist: 1, nondenom: 1, pentecostal: 1 }, { reformed: 1, lutheran: 1, catholic: 1, orthodox: 1, anglican: 1, methodist: .5 }, { reformed: .5, methodist: .3 }] },
  // interpretive questions: blind choice and reveal, but they don't move the profile
  'Was the flood global or regional?': { key: 'flood', none: true },
  'Who wrestled with Jacob?': { key: 'jacob', none: true },
};
const BELIEF_MIN = 6;
const beliefs = () => (S.beliefs = S.beliefs || {});
const blindTopic = it => it && it.weight !== 'essential' && BELIEF_MAP[it.title];
function perspItems() { const m = {}; for (const l of LEVELS) for (const i of (l.items || [])) if (i.t === 'persp' && blindTopic(i)) m[i.title] = i; return m }
function beliefProfile() {
  const ans = Object.entries(beliefs()).filter(([k, a]) => a.v >= 0 && BELIEF_MAP[a.t] && !BELIEF_MAP[a.t].none);
  return Object.entries(TRADS).map(([id, t]) => {
    let got = 0, max = 0, diff = [];
    for (const [k, a] of ans) { const w = BELIEF_MAP[a.t].w, best = Math.max(...w.map(x => x[id] || 0)); if (!best) continue;
      max += best; const mine = (w[a.v] || {})[id] || 0; got += mine;
      if (mine < best) { const it = perspItems()[a.t]; if (it) diff.push({ t: a.t, mine: it.views[a.v].name, theirs: it.views[w.findIndex(x => (x[id] || 0) === best)].name }) } }
    return { id, n: t.n, d: t.d, pct: max ? Math.round(got / max * 100) : 0, diff };
  }).sort((a, b) => b.pct - a.pct);
}
const answeredCount = () => Object.values(beliefs()).filter(a => a.v >= 0 && BELIEF_MAP[a.t] && !BELIEF_MAP[a.t].none).length;

// the blind cards and the reveal; used in lessons and from the profile ("Change")
function beliefCardsHTML(it, revealed, chosen) {
  const order = it._order || (it._order = shuffle(it.views.map((_, i) => i)));
  return order.map((vi, n) => { const v = it.views[vi], mine = chosen === vi;
    return `<div class="bv ${revealed ? 'rev' : ''} ${mine ? 'mine' : ''}" data-v="${vi}">
      <div class="bv-top"><span class="bv-l">${'ABCD'[n]}</span><b>${esc(v.name)}</b>${mine ? '<span class="bv-you">Your pick</span>' : ''}</div>
      <p>${esc(v.why)}</p><div class="texts">${esc(v.texts)}</div>
      ${revealed ? `<div class="bv-held"><span>Held by</span> ${esc(v.held)}</div>` : `<button class="btn ghost block bv-pick" type="button" data-v="${vi}">This one resonates with me</button>`}
    </div>` }).join('');
}
function beliefBlock(it, host, onDone) {
  const map = BELIEF_MAP[it.title], prev = beliefs()[map.key], already = prev && prev.t === it.title;
  const draw = (revealed, chosen) => {
    host.innerHTML = `<div class="q">${esc(it.title)}</div>
      <p class="persp-intro">${esc(it.intro)}</p>
      ${revealed ? '' : `<p class="bv-how">Each view below is held by sincere Christians. Read them as equals, then pick the one that resonates with you. You’ll see who holds each view after you choose.</p>`}
      <div class="bvs">${beliefCardsHTML(it, revealed, chosen)}</div>
      ${revealed ? `${chosen === -1 ? '<p class="bv-unsure">You chose “not sure yet.” That’s an honest answer, and it doesn’t count either way.</p>' : ''}
        ${it.note ? `<p class="note">${esc(it.note)}</p>` : ''}
        <div class="bv-prof">${map.none ? 'This one is about interpreting a passage, so it doesn’t change your belief profile.' : `<b>Belief profile:</b> ${Math.min(answeredCount(), BELIEF_MIN)} of ${BELIEF_MIN} answers${answeredCount() >= BELIEF_MIN ? ' · see it on the Me tab' : ' to unlock it on the Me tab'}`}</div>
        <button class="btn ghost small" id="bvChange" type="button">Change my answer</button>`
      : `<button class="btn ghost block" id="bvUnsure" type="button">I’m not sure yet</button>`}`;
    $$('.bv-pick', host).forEach(b => b.onclick = () => choose(+b.dataset.v));
    const u = $('#bvUnsure', host); if (u) u.onclick = () => choose(-1);
    const c = $('#bvChange', host); if (c) c.onclick = () => { it._order = null; draw(false) };
    if (revealed && onDone) onDone();
  };
  const choose = v => { beliefs()[map.key] = { t: it.title, v, at: now() }; save(); SFX.tap(); draw(true, v);
    if (!map.none && answeredCount() === BELIEF_MIN && v >= 0) setTimeout(() => toast('Your belief profile is ready on the Me tab!'), 600) };
  if (already) draw(true, prev.v); else draw(false);
}
// lessons: replace the old "Different views" card on debated topics
function perspBlind(it, body, kicker) {
  if (!blindTopic(it)) return false;
  body.innerHTML = `${kicker('Go deeper · What do you think?')}<div id="bvHost"></div>
    <p class="sub" style="margin:0;font-size:14px">Further reading: <a href="https://www.gotquestions.org" target="_blank" rel="noopener">GotQuestions.org</a></p>`;
  const foot = $('#lf .in');
  const setFoot = done => { foot.innerHTML = `<button class="btn block" id="cont" ${done ? '' : 'disabled'}>${done ? 'Continue' : 'Pick a view to continue'}</button>`; $('#cont').onclick = next };
  setFoot(false);
  beliefBlock(it, $('#bvHost', body), () => setFoot(true));
  return true;
}
// Me tab: the belief profile
function beliefProfileHTML() {
  const n = answeredCount(), items = perspItems(), answered = Object.values(beliefs()).filter(a => items[a.t]);
  if (!answered.length) return `<h3 class="label" style="margin:22px 0 8px">Your belief profile</h3><div class="panel bp-card"><p style="margin:0"><b>Where do you land?</b> In lessons, “What do you think?” questions show views Christians hold as equals. Pick the one that resonates, and after ${BELIEF_MIN} answers you’ll see which traditions you’re closest to.</p></div>`;
  let h = `<h3 class="label" style="margin:22px 0 8px">Your belief profile</h3><div class="panel bp-card">`;
  if (n < BELIEF_MIN) h += `<p style="margin:0 0 8px"><b>${n} of ${BELIEF_MIN} answers.</b> Answer ${BELIEF_MIN - n} more “What do you think?” question${BELIEF_MIN - n > 1 ? 's' : ''} in lessons to see which traditions you’re closest to.</p><div class="xpbar"><i style="width:${n / BELIEF_MIN * 100}%;background:var(--violet)"></i></div>`;
  else { const P = beliefProfile(), top = P[0];
    h += `<p class="bp-lead">You’re closest to <b>${esc(top.n)}</b> Christians.</p><p class="sub" style="margin:0 0 10px;font-size:13.5px">${esc(top.d)}</p>
      <div class="bp-bars">${P.slice(0, 5).map((p, i) => `<div class="bp-row ${i === 0 ? 'top' : ''}"><span>${esc(p.n)}</span><div class="xpbar"><i style="width:${p.pct}%"></i></div><b>${p.pct}%</b></div>`).join('')}</div>
      ${top.diff.length ? `<details class="how"><summary>Where you differ from most ${esc(top.n)} Christians</summary>${top.diff.map(d => `<p><b>${esc(d.t)}</b><br>You chose “${esc(d.mine)}.” Most hold “${esc(d.theirs)}.”</p>`).join('')}</details>` : `<p class="sub" style="font-size:13.5px">You agree with typical ${esc(top.n)} teaching on every topic you’ve answered.</p>`}
      <p class="sub" style="margin:8px 0 0;font-size:12.5px">Based on ${n} answers. These are typical positions; individual churches vary. This shows where you lean, not where you must belong, and it stays private.</p>`; }
  h += `<details class="how"><summary>Your answers (${answered.length})</summary><div class="bp-ans">${answered.map(a => { const it = items[a.t];
      return `<div class="bp-a"><div><b>${esc(a.t)}</b><small>${a.v >= 0 ? esc(it.views[a.v].name) : 'Not sure yet'}</small></div><button class="btn ghost small" data-bchange="${esc(a.t)}" type="button">Change</button></div>` }).join('')}</div></details></div>`;
  return h;
}
function beliefSheet(title) {
  const it = perspItems()[title]; if (!it) return;
  it._order = null;
  sheet(`<div id="bvSheet" class="bv-sheet"></div><button class="btn block" data-close style="margin-top:10px">Done</button>`, s => {
    const host = $('#bvSheet', s); beliefBlock(it, host); const c = $('#bvChange', host); if (c) c.click();
  });
  const sc = $('.scrim'); if (sc) { const obs = new MutationObserver(() => { if (!document.body.contains(sc)) { obs.disconnect(); if (tab === 'collection') render() } }); obs.observe(document.body, { childList: true }) }
}
{ const r0 = renderProfile; renderProfile = function () {
    const out = r0.apply(this, arguments);
    const m = $('#main'); if (m && !$('.bp-card', m)) { m.insertAdjacentHTML('beforeend', beliefProfileHTML());
      $$('[data-bchange]', m).forEach(b => b.onclick = () => beliefSheet(b.dataset.bchange)) }
    return out } }
