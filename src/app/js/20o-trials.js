/* ============ TRIALS (prototype): your cards face a challenge from the story ============
   Pick 3 character cards. Each turn a quick question appears. A right answer lets the hero on turn strike and charges
   their power; a wrong answer lets the trial hit your courage. Right answers also fill the Faith meter, which unleashes
   a verse move. Heroes never fight each other: they face the trials of the story, and win by knowing God's Word.
   First trial: Goliath. David joins as a guest with a story bonus. */
const TRIAL_RAR_DMG = { common: 8, rare: 10, epic: 12, legendary: 14 };
const TRIAL_DEFAULT_POWER = {
  common: { name: 'Encourage', kind: 'heal', v: 22, desc: 'Restores 22 courage to the team.' },
  rare: { name: 'Discernment', kind: 'seer', v: 2, desc: 'Clears away wrong answers on the next 2 questions.' },
  epic: { name: 'Bold Witness', kind: 'hit', v: 30, desc: 'Strikes for 30.' },
  legendary: { name: 'Mighty Faith', kind: 'hit', v: 36, desc: 'Strikes for 36.' },
};
const TRIAL_POWERS = {
  david: { name: 'Sling Stone', kind: 'hit', v: 40, desc: 'One smooth stone. Strikes for 40.' },
  peter: { name: 'Step Out', kind: 'hit', v: 32, desc: 'Steps out in faith. Strikes for 32.' },
  mary: { name: 'Servant Heart', kind: 'heal', v: 35, desc: 'Restores 35 courage.' },
  moses: { name: 'Staff Raised', kind: 'shield', v: 2, desc: 'Blocks the next 2 attacks.' },
  aaron: { name: 'Held Up Arms', kind: 'shield', v: 1, desc: 'Blocks the next attack.' },
  joshua: { name: 'Trumpet Shout', kind: 'hit', v: 34, desc: 'The walls shake. Strikes for 34.' },
  elijah: { name: 'Fire from Heaven', kind: 'hit', v: 38, desc: 'Strikes for 38.' },
  daniel: { name: 'Lion’s Calm', kind: 'shield', v: 2, desc: 'Blocks the next 2 attacks.' },
  samuel: { name: 'The Seer', kind: 'seer', v: 2, desc: 'Clears away wrong answers on the next 2 questions.' },
  josephg: { name: 'Dream Reader', kind: 'seer', v: 2, desc: 'Clears away wrong answers on the next 2 questions.' },
  isaiah: { name: 'Vision', kind: 'seer', v: 3, desc: 'Clears away wrong answers on the next 3 questions.' },
  jbapt: { name: 'Prepare the Way', kind: 'charge', v: 1, desc: 'Charges every other hero’s power.' },
  ruth: { name: 'Loyal Love', kind: 'heal', v: 30, desc: 'Restores 30 courage.' },
  nehemiah: { name: 'Rebuild the Wall', kind: 'shield', v: 2, desc: 'Blocks the next 2 attacks.' },
  paul: { name: 'Armor of God', kind: 'shield', v: 2, desc: 'Blocks the next 2 attacks.' },
  andrew: { name: 'Bring a Friend', kind: 'charge', v: 1, desc: 'Charges every other hero’s power.' },
  martha: { name: 'Hospitality', kind: 'heal', v: 25, desc: 'Restores 25 courage.' },
  japost: { name: 'Beloved', kind: 'heal', v: 30, desc: 'Restores 30 courage.' },
  magi: { name: 'Gifts', kind: 'heal', v: 25, desc: 'Restores 25 courage.' },
};
const TRIALS = {
  goliath: {
    id: 'goliath', name: 'Goliath', place: 'The Valley of Elah', ref: '1 Samuel 17', hp: 220, hit: 20, hero: 'david', bonus: 1.5,
    verse: { ref: '1 Samuel 17:47', text: 'For the battle is the LORD’s.' },
    taunts: ['Am I a dog, that you come at me with sticks?', 'Choose a man and send him down to me!', 'I defy the armies of Israel today!', 'Is that the best you have?', 'Come here and I will feed you to the birds!'],
    hurt: ['Ugh! Lucky shot.', 'Hmph. That stung.', 'Who taught you that?', 'My armor is bronze! Bronze!', 'Stop that!'],
  },
};
const TRIAL_ROLES = {
  hit: { n: 'Striker', c: '#EE5D57', tip: 'Deals big damage' },
  heal: { n: 'Shepherd', c: '#2FA36B', tip: 'Restores courage' },
  shield: { n: 'Shield', c: '#2F9BE6', tip: 'Blocks attacks' },
  charge: { n: 'Herald', c: '#F08A24', tip: 'Charges your team' },
  seer: { n: 'Seer', c: '#7B5CEF', tip: 'Clears wrong answers' },
};
const trialRole = p => TRIAL_ROLES[p.kind] || TRIAL_ROLES.hit;
const roleTag = p => { const r = trialRole(p); return `<i class="tr-role" style="--rc:${r.c}" title="${r.tip}">${r.n}</i>` };
// hero knowledge: a question about this hero's own story hits twice as hard
const HERO_WORDS = { shep: 'shepherds?', magi: 'magi|wise men', japost: 'John', jbapt: 'John the Baptist|the Baptist', magd: 'Magdalene', josephg: 'Joseph', zacc: 'Zacchaeus', bart: 'Bartimaeus', nico: 'Nicodemus' };
function heroKnows(id, it) {
  const c = CHARS.find(x => x.id === id); if (!c || !it) return false;
  const w = HERO_WORDS[id] || c.n.replace(/^The /, '').split(/[ ,]/)[0];
  return new RegExp(`\\b(${w})\\b`, 'i').test([it.q, it.ex, ...(it.opts || [])].join(' '));
}
const trName = h => h.c.n.replace(/^The /, '').split(',')[0];
const trialPower = id => { const c = CHARS.find(x => x.id === id); return TRIAL_POWERS[id] || TRIAL_DEFAULT_POWER[c ? c.r : 'common'] };
function goliathSVG() {
  return `<svg class="tr-giant" viewBox="0 0 160 210" aria-hidden="true">
    <ellipse cx="80" cy="204" rx="52" ry="6" fill="rgba(0,0,0,.25)"/>
    <path d="M128 18 L136 200" stroke="#6b4a2b" stroke-width="6" stroke-linecap="round"/><path d="M128 4 l8 22 h-14z" fill="#b8c2c8" stroke="#55616a" stroke-width="2"/>
    <rect x="56" y="150" width="20" height="50" rx="8" fill="#c98f63"/><rect x="84" y="150" width="20" height="50" rx="8" fill="#c98f63"/>
    <rect x="54" y="168" width="24" height="26" rx="6" fill="#c9963a" stroke="#7a5a1e" stroke-width="2"/><rect x="82" y="168" width="24" height="26" rx="6" fill="#c9963a" stroke="#7a5a1e" stroke-width="2"/>
    <path d="M44 86 q36-18 72 0 l6 70 h-84z" fill="#7a5a3a"/>
    <path d="M46 84 q34-16 68 0 l4 56 q-38 12-76 0z" fill="#d1a24a" stroke="#7a5a1e" stroke-width="2.5"/>
    ${[96, 108, 120, 132].map(y => `<path d="M50 ${y} q30 6 60 0" fill="none" stroke="#9c7430" stroke-width="2"/>`).join('')}
    <rect x="30" y="88" width="18" height="44" rx="9" fill="#c98f63"/><rect x="112" y="88" width="18" height="44" rx="9" fill="#c98f63" transform="rotate(-18 121 110)"/>
    <circle cx="36" cy="128" r="30" fill="#c9963a" stroke="#7a5a1e" stroke-width="3"/><circle cx="36" cy="128" r="20" fill="none" stroke="#e8c26a" stroke-width="3"/><circle cx="36" cy="128" r="6" fill="#7a5a1e"/>
    <circle cx="80" cy="58" r="24" fill="#c98f63"/>
    <path d="M60 64 q20 24 40 0 q-4 22-20 24 q-16-2-20-24z" fill="#3a2418"/>
    <path d="M70 54 l6 3 M90 54 l-6 3" stroke="#3a2418" stroke-width="3" stroke-linecap="round"/>
    <circle cx="72" cy="58" r="2.6" fill="#1d1410"/><circle cx="88" cy="58" r="2.6" fill="#1d1410"/>
    <path d="M54 52 q26-40 52 0 v-6 q-26-30-52 0z" fill="#c9963a" stroke="#7a5a1e" stroke-width="2.5"/><path d="M80 10 q14 4 10 26" fill="none" stroke="#b8322e" stroke-width="7" stroke-linecap="round"/>
    <path d="M76 44 v22" stroke="#c9963a" stroke-width="5"/>
  </svg>`;
}
/* ---- three story trials, three different ways to win ----
   strike: bring the foe's strength to zero (Goliath)
   escape: reach the far shore before the chariots close the gap (the Red Sea)
   survive: keep your courage through the night; dawn comes no matter what (the Lions' Den) */
Object.assign(TRIALS.goliath, { mode: 'strike', lessons: [543], act: 'kingdom', story: /1 Samuel 1[67]|Goliath|David/, short: 'Defeat the giant', art: () => goliathSVG(),
  winTitle: 'The giant falls!', winLine: '“The battle is the LORD’s.”', loseLine: 'Even David practiced on lions and bears first (1 Samuel 17:34–37).' });
TRIALS.sea = { id: 'sea', mode: 'escape', name: 'The Red Sea', place: 'The Red Sea', ref: 'Exodus 14', hp: 200, hit: 18, drift: 3, hero: 'moses', bonus: 1.5, lessons: [533, 806], act: 'rescue',
  story: /Exodus 1[2-5]|Red Sea|Pharaoh|Moses/, short: 'Escape the chariots', art: () => seaSVG(),
  verse: { ref: 'Exodus 14:14', text: 'The LORD will fight for you; you need only to be still.' },
  taunts: ['After them! Chariots, forward!', 'They are trapped by the sea!', 'Faster! Do not let them reach the far side!', 'Pharaoh will have his slaves back!'],
  hurt: ['The wheels are stuck in the mud!', 'The pillar of cloud blocks the way!', 'Our chariots are slipping!', 'Turn back! The LORD fights for them!'],
  winTitle: 'Safe on the far shore!', winLine: '“The LORD will fight for you.”', loseLine: 'Israel was afraid at the sea too (Exodus 14:10). God made a way anyway. Try again.' };
TRIALS.lions = { id: 'lions', mode: 'survive', name: 'The Lions’ Den', place: 'The Lions’ Den, Babylon', ref: 'Daniel 6', hp: 10, hit: 22, hero: 'daniel', bonus: 1.5, lessons: [553], act: 'exile',
  story: /Daniel|Babylon|Darius|lions?/i, short: 'Survive until dawn', art: () => lionsSVG(),
  verse: { ref: 'Daniel 6:22', text: 'My God sent His angel and shut the mouths of the lions.' },
  taunts: ['Grrrr…', 'The lions are pacing.', 'A low growl in the dark.', 'Eyes glint in the shadows.'],
  hurt: ['The lions settle down.', 'A lion yawns and lies down.', 'Quiet in the den.', 'The growling stops.'],
  winTitle: 'Dawn breaks!', winLine: '“My God sent His angel and shut the mouths of the lions.”', loseLine: 'Daniel prayed three times a day, every day (Daniel 6:10). Faithfulness grows with practice. Try again.' };
const TRIAL_ORDER = ['sea', 'goliath', 'lions'];
// replays pay a little, three times a day, so trials never become a talent farm
function trialRewardOK() { const d = dayNum(now()); if (!S.trialDay || S.trialDay.d !== d) S.trialDay = { d, n: 0 }; if (S.trialDay.n >= 3) return false; S.trialDay.n++; return true }
const trialOpen = tid => TRIALS[tid].lessons.some(id => (S.done || []).includes(id)) || (typeof S !== 'undefined' && S.unlockAll);
const trialRec = tid => (S.trials || {})[tid];

function seaSVG() {
  return `<svg class="tr-sea" viewBox="0 0 220 140" aria-hidden="true">
    <rect width="220" height="140" fill="#E9D9A8"/>
    <path d="M0 0 h60 q-8 40 4 70 q-10 40 0 70 H0z" fill="#2F7FC4"/><path d="M220 0 h-60 q8 40-4 70 q10 40 0 70 H220z" fill="#2F7FC4"/>
    <path d="M58 10 q-6 30 4 60 q-8 30 0 60" fill="none" stroke="#9FD3FF" stroke-width="4" stroke-linecap="round"/><path d="M162 10 q6 30-4 60 q8 30 0 60" fill="none" stroke="#9FD3FF" stroke-width="4" stroke-linecap="round"/>
    ${[20, 46, 80, 110].map(y => `<path d="M8 ${y} q10-6 20 0 t20 0" fill="none" stroke="#7CC0F2" stroke-width="2.5"/><path d="M174 ${y + 8} q10-6 20 0 t20 0" fill="none" stroke="#7CC0F2" stroke-width="2.5"/>`).join('')}
    <rect x="100" y="0" width="20" height="10" fill="#C9B98A" opacity=".6"/>
    <g id="trChar" class="tr-chariot"><rect x="92" y="122" width="34" height="12" rx="3" fill="#7A5A3A"/><circle cx="98" cy="136" r="5" fill="#3A2834"/><circle cx="120" cy="136" r="5" fill="#3A2834"/></g>
    <g id="trWalk" class="tr-walk">${[0, 1, 2, 3, 4].map(i => `<circle cx="${96 + i * 7}" cy="${86 + (i % 2) * 6}" r="4.5" fill="${['#A8436B', '#24508F', '#5F6F2E', '#9A4A2C', '#E0C27A'][i]}"/>`).join('')}</g>
    <path d="M110 8 l-6 -6 h12z" fill="#2FA36B"/>
  </svg>`;
}
function lionsSVG() {
  const lion = (x, y, s, f) => `<g transform="translate(${x} ${y}) scale(${s}) ${f ? 'scale(-1 1)' : ''}"><ellipse cx="0" cy="10" rx="22" ry="11" fill="#C98A3A"/><circle cx="-18" cy="-2" r="14" fill="#8A4F1E"/><circle cx="-18" cy="-2" r="9" fill="#D9A050"/><circle cx="-21" cy="-4" r="1.6" fill="#2A1A10"/><circle cx="-15" cy="-4" r="1.6" fill="#2A1A10"/><path d="M-18 1 l-2 2 h4z" fill="#2A1A10"/><path d="M20 8 q12-2 10 -12" fill="none" stroke="#C98A3A" stroke-width="3"/></g>`;
  return `<svg class="tr-den" viewBox="0 0 220 140" aria-hidden="true">
    <rect width="220" height="140" fill="#2A2238"/><path d="M0 0 h220 v30 q-110 30 -220 0z" fill="#3A3150"/>
    <circle cx="110" cy="-6" r="34" fill="#3A3150"/><circle id="trSky" cx="110" cy="12" r="14" fill="#E8E6F2" opacity=".85"/>
    <path d="M0 140 v-30 q110 -20 220 0 v30z" fill="#4A3B2E"/>
    <g id="trLions">${lion(50, 108, 1, false)}${lion(170, 110, 1, true)}${lion(112, 122, .8, false)}</g>
  </svg>`;
}
function trialsCard() {
  const won = TRIAL_ORDER.filter(t => trialRec(t)).length;
  return `<div class="panel tr-entry"><div class="tr-e-art">${goliathSVG()}</div><div class="tr-e-txt"><span class="tr-new">New · Prototype</span><b>Story Trials</b><p class="sub">Your cards face the great tests of the story, from Eden to the New Jerusalem. ${won ? `${won} of ${TRIAL_ORDER.length} won.` : 'Each one plays differently.'}</p><button class="btn small" id="trGo" type="button">Choose a trial</button></div></div>`;
}
function trialsList() {
  sheet(`<h2 style="margin:0 0 4px">Story Trials</h2><p class="sub" style="margin:0 0 10px">Each trial appears on your Story path after its lesson. Your first win opens a Golden Chest.</p>
    <div class="tr-list">${TRIAL_ORDER.map(t => { const T = TRIALS[t], rec = trialRec(t);
      return `<button class="tr-row" data-t="${t}" type="button"><span class="tr-row-art">${T.art()}</span><span class="tr-row-txt"><b>${esc(T.name)}</b><small>${esc(T.short)} · ${esc(T.ref)}</small>${rec ? `<em class="won">${I.check} Won ${rec.wins}×</em>` : trialOpen(t) ? '<em class="open">Ready</em>' : '<em>Practice run</em>'}</span></button>` }).join('')}</div>
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div>`, s => {
    $$('.tr-row', s).forEach(b => b.onclick = () => { SFX.tap(); closeSheet(); setTimeout(() => trialPick(b.dataset.t), 120) });
  });
}
{ const r0 = renderLeague; renderLeague = function () { const out = r0.apply(this, arguments); const seg = $('#main .seg');
    if (seg && !$('#trGo')) { seg.insertAdjacentHTML('afterend', trialsCard()); $('#trGo').onclick = () => { SFX.tap(); trialsList() } } return out } }

// the Story path: a trial marker beside the lesson it comes from
function placeTrialNodes() {
  for (const t of TRIAL_ORDER) { const T = TRIALS[t];
    for (const lv of T.lessons) { const b = $(`#main .sb-stop [data-level="${lv}"]`); const stop = b && b.closest('.sb-stop'); if (!stop || stop.querySelector('.trial-node')) continue;
      const open = trialOpen(t), rec = trialRec(t), right = !(parseFloat(stop.style.left) > 66);
      stop.insertAdjacentHTML('beforeend', `<button class="trial-node ${right ? 'r' : 'l'} ${open ? 'open' : 'locked'} ${rec ? 'won' : ''}" data-trial="${t}" type="button" aria-label="Trial: ${esc(T.name)}${open ? '' : ' (locked)'}"><span class="tn-art">${T.art()}</span><span class="tn-lab">${rec ? I.check : open ? 'Trial' : I.lock}</span></button>`);
      $('.trial-node', stop).onclick = e => { e.stopPropagation(); SFX.tap();
        if (open) trialPick(t);
        else sheet(`<div class="center" style="gap:8px"><div class="tr-lock-art">${T.art()}</div><h2 style="margin:0">Trial: ${esc(T.name)}</h2><p class="sub" style="margin:0">Finish “${esc((levelOf(T.lessons[0]) || {}).title || 'this lesson')}” to unlock this trial. ${esc(T.short)}!</p><button class="btn ghost block" data-close type="button">OK</button></div>`) };
    } }
}
{ const r0 = render; render = function () { const out = r0.apply(this, arguments); try { if (tab === 'learn') { placeTrialNodes(); setTimeout(placeTrialNodes, 400) } } catch (e) {} return out } }

const X0 = m => (typeof TRIAL_MODES !== 'undefined' && TRIAL_MODES[m]) || null;
function trialPick(tid) {
  const T = TRIALS[tid];
  const mine = owned().map(c => c.id);
  let pool = [...new Set([T.hero, ...mine].filter(Boolean))];
  const extra = CHARS.filter(c => c.r === 'common' && !pool.includes(c.id) && LOOK[c.id]).map(c => c.id);
  while (pool.length < 4 && extra.length) pool.push(extra.shift());
  pool = pool.filter(id => LOOK[id] && CHARS.find(c => c.id === id));
  const tag = id => id === T.hero && !mine.includes(id) ? 'Guest' : !mine.includes(id) ? 'Loaned' : '';
  let sel = pool.includes(T.hero) ? [T.hero] : []; const N = T.team || 3;
  const how = T.how || (X0(T.mode) ? X0(T.mode).how : T.giant ? `Right answers strike. Questions from God’s Word hit ${esc(T.name)} twice as hard.` : { strike: 'Right answers strike. Bring its strength to zero.', escape: 'Right answers move Israel forward. Wrong answers let the chariots catch up.', survive: 'Hold your courage until dawn. Right answers steady the team.' }[T.mode]);
  sheet(`<div class="tr-pick"><h2 style="margin:0">${esc(T.name)}</h2><p class="sub" style="margin:2px 0 10px">${how} ${T.twist ? `<b class="tr-twist">${esc(T.twist)}</b> ` : ''}Pick ${N} heroes. ${T.hero ? `${esc(CHARS.find(c => c.id === T.hero).n)} gets a story bonus here.` : esc(T.pickTip || '')}</p>
    <div class="tr-grid">${pool.map(id => { const c = CHARS.find(x => x.id === id), p = trialPower(id);
      return `<button class="tr-opt r-${c.r}" data-id="${id}" type="button" aria-pressed="false"><span class="tr-o-fig">${charFull(id, '')}</span><b>${esc(c.n)}</b>${roleTag(p)}<em>${esc(p.name)}</em>${tag(id) ? `<i class="tr-tag">${tag(id)}</i>` : ''}${id === T.hero ? '<i class="tr-tag bonus">Story bonus</i>' : ''}</button>` }).join('')}</div>
    <div class="list" style="margin-top:12px"><button class="btn block" id="trStart" type="button" disabled>Pick ${N} heroes</button><button class="btn ghost block" data-close type="button">Not now</button></div></div>`, s => {
    const paint = () => { $$('.tr-opt', s).forEach(b => { const on = sel.includes(b.dataset.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) });
      const st = $('#trStart', s); st.disabled = sel.length !== N; st.textContent = sel.length === N ? 'Begin the trial!' : `Pick ${N - sel.length} more` };
    $$('.tr-opt', s).forEach(b => b.onclick = () => { const id = b.dataset.id; if (sel.includes(id)) sel = sel.filter(x => x !== id); else if (sel.length < N) sel.push(id); SFX.tap(); paint() });
    $('#trStart', s).onclick = () => { closeSheet(); trialBattle(tid, sel.slice()) };
    paint();
  });
}

function trialQuestions(T) {
  const done = new Set(S.done || []), seen = new Set(), due = [], story = [], rest = [];
  const ok = it => it && !seen.has(it.q) && ((it.t === 'mc' && it.opts && it.opts.length >= 2) || (it.t === 'tf' && typeof it.ans === 'boolean'));
  // 1. practice cards that are due: playing a trial counts as review
  for (const id of shuffle(dueFactIds())) { try { const it = srsItem(id); if (ok(it)) { seen.add(it.q); due.push({ ...it, due: true }) } } catch (e) {} }
  // 2. this trial's own story, then lessons you've finished; known cards keep their id so results feed review
  const take = (l, into) => (l.items || []).forEach((it, i) => { const id = `${l.id}-${i}`; if (ok(it)) { seen.add(it.q); into.push(S.srs && S.srs[id] ? { ...it, srsId: id } : it) } });
  const isStory = l => T && (T.lessons.includes(l.id) || (l.verses || []).some(v => T.story.test(v)) || T.story.test(l.title || ''));
  LEVELS.filter(isStory).forEach(l => take(l, story));
  if (T && T.items) T.items().forEach(it => { if (ok(it)) { seen.add(it.q); story.push(it) } });
  LEVELS.filter(l => done.has(l.id)).forEach(l => take(l, rest));
  if (due.length + story.length + rest.length < 20) shuffle(LEVELS).slice(0, 30).forEach(l => take(l, rest));
  // mix: due reviews first, with a story question every third turn
  const s = shuffle(story), r = shuffle(rest), out = [...due];
  while (s.length || r.length) { if (s.length) out.push(s.shift()); if (r.length) out.push(r.shift()); if (r.length) out.push(r.shift()) }
  return out;
}

function trialBattle(tid, ids) {
  const T = TRIALS[tid], M = T.mode, X = (typeof TRIAL_MODES !== 'undefined' && TRIAL_MODES[M]) || null, STRIKE = M === 'strike' || M === 'score', still = !motionOK();
  const B = { hp: T.hp, courage: M === 'escape' ? 60 : 100, faith: 0, shield: 0, reveal: 0, graded: new Set(), reviewed: 0, knows: false, cur: null, turn: 0, qs: trialQuestions(T), qi: 0, busy: false, over: false,
    heroes: ids.map(id => { const c = CHARS.find(x => x.id === id); return { id, c, p: trialPower(id), charge: 0, lv: cardLv(id) } }) };
  // card gate: a team below the trial's level hits softer and gets hit harder (see trialNeed in 22-one-path-branches.js)
  { const g = typeof trialGap === 'function' ? trialGap(tid, B.heroes) : 0; B.gap = g; B.edge = Math.max(.45, 1 - .15 * g); B.press = 1 + .3 * g }
  if (X && X.init) X.init(B, T);
  const ov = document.createElement('div'); ov.className = `tr-ov m-${M}${T.giant ? ' m-giant' : ''}`; ov.id = 'trOv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', `Trial: ${T.name}`);
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  ov.innerHTML = `<div class="tr-in">
    <div class="tr-top"><button class="tr-x" id="trX" type="button" aria-label="Leave the trial">${I.x}</button><div><b>${esc(T.place)}</b><small>${esc(T.ref)} · ${esc(T.short)}</small></div></div>
    <div class="tr-foe"><div class="tr-bar hp"><i id="trHp"></i><span id="trHpT"></span></div><div class="tr-foe-row"><div class="tr-giant-wrap" id="trGiant">${T.art()}</div><div class="bubble tr-taunt" id="trTaunt">${esc(pick(T.taunts))}</div></div></div>
    <div class="tr-q" id="trQ"></div>
    <div class="tr-team" id="trTeam"></div>
    <div class="tr-meters"><div class="tr-bar cour"><i id="trCo"></i><span id="trCoT"></span></div><div class="tr-faith"><div class="tr-bar faith"><i id="trFa"></i><span>Faith</span></div><button class="btn small gold" id="trFaith" type="button" hidden>${I.star}<span>Faith move</span></button></div></div>
  </div><div class="tr-fx" id="trFx" aria-live="polite"></div>`;
  const fx = (txt, cls = '') => { const f = $('#trFx', ov); const e = document.createElement('div'); e.className = 'tr-pop ' + cls; e.textContent = txt; f.appendChild(e); setTimeout(() => e.remove(), still ? 900 : 1300) };
  const shake = id => { const el = $('#' + id, ov); if (!el || still) return; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit') };
  const say = t => { const b = $('#trTaunt', ov); b.textContent = t; if (!still) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop') } };
  const clamp = v => Math.max(0, Math.min(100, v));
  function bars() {
    const left = Math.max(0, Math.round(B.hp));
    $('#trHp', ov).style.width = (M === 'strike' ? B.hp / T.hp * 100 : 100 - B.hp / T.hp * 100) + '%';
    $('#trHpT', ov).textContent = M === 'strike' ? `${T.name} ${left}` : M === 'escape' ? (left ? `Far shore: ${left} to go` : 'Safe across!') : (left ? `Dawn in ${left} question${left === 1 ? '' : 's'}` : 'Dawn!');
    $('#trCo', ov).style.width = clamp(B.courage) + '%';
    $('#trCoT', ov).textContent = `${M === 'escape' ? 'Lead on the chariots' : 'Courage'} ${Math.max(0, Math.round(B.courage))}${B.shield ? ` · Shield ×${B.shield}` : ''}`;
    $('#trFa', ov).style.width = Math.min(100, B.faith) + '%'; $('#trFaith', ov).hidden = B.faith < 100 || B.over;
    if (M === 'escape') { const p = 1 - B.hp / T.hp, w = $('#trWalk', ov), c = $('#trChar', ov);
      if (w) w.setAttribute('transform', `translate(0 ${-78 * p})`); if (c) c.setAttribute('transform', `translate(0 ${-Math.max(0, (78 * p) - (B.courage / 100) * 70 + 10)})`) }
    if (X) { const b = X.bars(B, T); $('#trHp', ov).style.width = Math.max(0, Math.min(100, b.top)) + '%'; $('#trHpT', ov).textContent = b.topT;
      $('#trCo', ov).style.width = Math.max(0, Math.min(100, b.low)) + '%'; $('#trCoT', ov).textContent = b.lowT + (B.shield ? ` · Shield ×${B.shield}` : ''); if (X.scene) X.scene(B, T, ov) }
    if (M === 'score') { const sc = Math.round(T.hp - B.hp), left = Math.max(0, T.limit - B.turn - (B.busy ? 1 : 0));
      $('#trHp', ov).style.width = Math.min(100, sc / T.target * 100) + '%'; $('#trHpT', ov).textContent = `Score ${sc} · ${left} answer${left === 1 ? '' : 's'} left` }
    if (M === 'survive') { const sky = $('#trSky', ov), p = 1 - B.hp / T.hp; if (sky) { sky.setAttribute('fill', p > .8 ? '#FFD36E' : '#E8E6F2'); sky.setAttribute('cy', 12 + p * 6) }
      ov.style.setProperty('--dawn', p.toFixed(2)) }
  }
  function paintTeam() {
    const act = B.turn % B.heroes.length;
    $('#trTeam', ov).innerHTML = B.heroes.map((h, i) => `<div class="tr-hero r-${h.c.r} ${i === act ? 'act' : ''}" id="trH${i}"><span class="tr-h-fig">${charFull(h.id, i === act ? 'cheer' : '')}</span><b>${esc(trName(h))}</b>${roleTag(h.p)}
      <span class="tr-pips">${[0, 1].map(k => `<i class="${k < h.charge ? 'on' : ''}"></i>`).join('')}</span>
      <button class="tr-pow ${h.charge >= 2 ? 'ready' : ''}" data-i="${i}" type="button" ${h.charge >= 2 && !B.over ? '' : 'disabled'} title="${esc(powerDesc(h.p))}">${esc(h.p.name)}</button></div>`).join('');
    $$('.tr-pow', ov).forEach(b => b.onclick = () => usePower(+b.dataset.i));
  }
  // what a power means in each kind of trial
  function powerDesc(p) {
    if (X && X.desc && X.desc(p)) return X.desc(p);
    if (p.kind === 'hit') return M === 'strike' ? p.desc : M === 'escape' ? `Pushes Israel forward ${Math.round(p.v * .6)}.` : `Stands firm: +${Math.round(p.v * .8)} courage.`;
    return p.desc;
  }
  const dmg = (h, base) => Math.round(base * (1 + .1 * (h.lv - 1)) * (h.id === T.hero ? T.bonus : 1) * (B.edge || 1));
  function progress(n) {   // strike: damage; escape: distance covered
    B.hp -= n; fx(STRIKE ? `−${n}` : `+${n} forward`, 'dmg'); if (STRIKE) shake('trGiant');
    if (B.hp > 0 && Math.random() < .5) say(pick(T.hurt)); bars(); if (B.hp <= 0 && M !== 'score') setTimeout(win, 500)
  }
  const heal = n => { B.courage = clamp(B.courage + n); fx(`+${n} ${M === 'escape' ? 'lead' : 'courage'}`, 'heal') };
  const api = { fx, say, shake, heal: n => heal(n), hurt: n => hurt(n), dmg: (h, b) => dmg(h, b) };
  function usePower(i) {
    const h = B.heroes[i]; if (h.charge < 2 || B.over) return; h.charge = 0; SFX.reveal && SFX.reveal('epic');
    const p = h.p;
    if (X && X.power && X.power(B, T, p, h, api)) fx(`${trName(h)}: ${p.name}!`, 'pow');
    else if (p.kind === 'hit') { fx(`${trName(h)}: ${p.name}!`, 'pow'); if (STRIKE) progress(dmg(h, p.v)); else if (M === 'escape') progress(dmg(h, p.v * .6)); else heal(dmg(h, p.v * .8)) }
    else if (p.kind === 'heal') heal(p.v);
    else if (p.kind === 'shield') { B.shield += p.v; fx(`Shield ×${p.v}`, 'heal') }
    else if (p.kind === 'seer') { B.reveal += p.v - 1; fx('Wrong answers cleared!', 'heal'); clearWrong() }
    else if (p.kind === 'charge') { B.heroes.forEach((x, k) => { if (k !== i) x.charge = 2 }); fx('Powers charged!', 'heal') }
    if (!still) { const r = $('#trH' + i, ov).getBoundingClientRect(); confetti(['#FFE38A', '#F3B12B', '#FFFFFF'], { x: r.left + r.width / 2, y: r.top, n: 40, spread: 9, up: 9 }) }
    bars(); paintTeam();
  }
  $('#trFaith', ov).onclick = () => {
    if (B.faith < 100 || B.over) return; B.faith = 0;
    const card = document.createElement('div'); card.className = 'tr-verse'; card.innerHTML = `<span>${esc(T.verse.ref)}</span><b>“${esc(T.verse.text)}”</b>`; ov.appendChild(card);
    SFX.fanfare(); bars();
    setTimeout(() => { card.remove();
      if (X) X.faith(B, T, api);
      else if (STRIKE) progress(50);
      else if (M === 'escape') { heal(30); progress(25) }
      else { B.shield += 3; heal(20); fx('The lions’ mouths are shut!', 'pow'); say(pick(T.hurt)) }
      bars() }, still ? 400 : 1500);
  };
  function ask() {
    if (B.over) return;
    if (B.qi >= B.qs.length) B.qs = B.qs.concat(trialQuestions(T));
    const h = B.heroes[B.turn % B.heroes.length];
    if (Math.random() < .45) { for (let k = B.qi; k < Math.min(B.qs.length, B.qi + 8); k++) if (heroKnows(h.id, B.qs[k])) { [B.qs[B.qi], B.qs[k]] = [B.qs[k], B.qs[B.qi]]; break } }
    const it = B.qs[B.qi++]; B.cur = it; B.knows = heroKnows(h.id, it);
    const opts = it.t === 'tf' ? [['True', it.ans === true], ['False', it.ans === false]] : shuffle(it.opts.map((o, k) => [o, k === 0]));
    $('#trQ', ov).innerHTML = `<p class="tr-who">${esc(trName(h))}${/s$/.test(trName(h)) ? "’" : "’s"} turn${B.knows ? '<span class="tr-knows">Knows this story · ×2</span>' : it.sword ? '<span class="tr-knows sword">God’s Word · ×2</span>' : ''}${it.due ? '<span class="tr-due">Review card</span>' : ''}</p><p class="tr-qt">${esc(it.q)}</p><div class="tr-opts ${it.t === 'tf' ? 'tf' : ''}">${opts.map(([o, ok]) => `<button class="tr-o" data-ok="${ok ? 1 : 0}" type="button">${esc(o)}</button>`).join('')}</div>`;
    $$('.tr-o', ov).forEach(b => b.onclick = () => answer(b, b.dataset.ok === '1'));
    if (T.fog) { const o = $('.tr-opts', ov); o.classList.add('fogged'); o.insertAdjacentHTML('beforeend', '<button class="tr-fog" type="button">Tap to clear the fog</button>'); $('.tr-fog', ov).onclick = e => { e.currentTarget.remove(); o.classList.remove('fogged') } }
    if (B.reveal > 0) { B.reveal--; clearWrong() }
    clearTimeout(B.tm);
    if (T.timer) { $('#trQ', ov).insertAdjacentHTML('afterbegin', `<div class="tr-timer"><i style="animation-duration:${T.timer}s"></i></div>`); B.tm = setTimeout(() => { if (!B.busy && !B.over) { fx('Time’s up!', 'ouch'); answer(null, false) } }, T.timer * 1000) }
    B.busy = false;
  }
  function clearWrong() {
    const wrong = $$('.tr-o[data-ok="0"]:not(.gone)', ov);
    if (wrong.length > 1) shuffle(wrong).slice(0, wrong.length - 1).forEach(b => { b.classList.add('gone'); b.disabled = true });
    else { const r = $('.tr-o[data-ok="1"]', ov); if (r) r.classList.add('hint') }
  }
  function grade(it, ok) {
    if (!it || !it.srsId || B.graded.has(it.srsId) || !S.srs || !S.srs[it.srsId]) return;
    B.graded.add(it.srsId); schedule(S.srs[it.srsId], ok); B.reviewed++; save();
  }
  function hurt(n) {
    if (B.shield) { B.shield--; fx('Blocked!', 'heal'); say(M === 'survive' ? 'The lion backs away.' : M === 'escape' ? 'The pillar of cloud holds them back!' : 'What?! Blocked?'); return }
    n = Math.round(n * (B.press || 1)); B.courage -= n; fx(`−${n} ${M === 'escape' ? 'lead' : 'courage'}`, 'ouch'); say(pick(T.taunts)); shake('trTeam');
  }
  function answer(btn, ok) {
    if (B.busy || B.over) return; B.busy = true; clearTimeout(B.tm); const fog = $('.tr-fog', ov); if (fog) fog.click();
    $$('.tr-o', ov).forEach(b => { b.disabled = true; if (b.dataset.ok === '1') b.classList.add('right') });
    const h = B.heroes[B.turn % B.heroes.length], mult = B.knows || (B.cur && B.cur.sword) ? 2 : 1; grade(B.cur, ok);
    if (ok) { SFX.correct(); h.charge = Math.min(2, h.charge + 1); B.faith = Math.min(100, B.faith + 25); shake('trH' + (B.turn % B.heroes.length));
      if (B.knows) fx(`${trName(h)} knows this one!`, 'pow');
      if (X) X.right(B, T, mult, h, api); else if (M === 'survive') heal(6 * mult); else progress(dmg(h, TRIAL_RAR_DMG[h.c.r] || 8) * mult) }
    else { if (btn) btn.classList.add('wrong'); SFX.wrong(); if (X) X.wrong(B, T, api); else hurt(T.hit) }
    if (X) { const r = X.tick(B, T, ok, api); bars();
      if (r === 'win') return setTimeout(win, 500); if (r === 'lose') return setTimeout(lose, 600);
      B.turn++; paintTeam(); return setTimeout(ask, still ? 600 : 1100) }
    // escape: the chariots gain a little every turn; survive: the night passes every turn
    if (M === 'escape' && !B.over && B.hp > 0) B.courage -= T.drift;
    if (M === 'survive' && !B.over) { B.hp -= 1; if (ok && Math.random() < .5) say(pick(T.hurt)) }
    bars();
    if (B.courage <= 0) return setTimeout(M === 'score' ? finishScore : lose, 600);
    if (M === 'score' && B.turn + 1 >= T.limit) { B.turn++; return setTimeout(finishScore, 600) }
    if (M === 'survive' && B.hp <= 0) return setTimeout(win, 500);
    B.turn++; paintTeam();
    setTimeout(ask, still ? 600 : 1100);
  }
  function end(html) { B.over = true; clearTimeout(B.tm);
    // a trial you played counts for today's streak, like a lesson or a review
    if ((B.qi || B.turn) && typeof bumpStreak === 'function') { try { bumpStreak(dayNum(now())); save() } catch (e) {} }
    if (B.reviewed && typeof questEvent === 'function') { try { questEvent('review', B.reviewed) } catch (e) {} }
    if (B.reviewed) html = html.replace('</h2>', `</h2><p class="tr-rev">${B.reviewed} review card${B.reviewed === 1 ? '' : 's'} practiced</p>`); bars(); paintTeam(); const e = document.createElement('div'); e.className = 'tr-end'; e.innerHTML = html; $('.tr-in', ov).appendChild(e); }
  let firstWin = false;
  function win() {
    if (B.over) return;
    let gems, extra = '', chest;
    if (T.giant) { const g = giantResult(T, B); gems = g.gems; extra = g.html; chest = g.chest; firstWin = g.first }
    else { S.trials = S.trials || {}; const rec = S.trials[tid] || { wins: 0 }; firstWin = !rec.wins; rec.wins++; rec.best = Math.max(rec.best || 0, Math.round(B.courage)); S.trials[tid] = rec;
      gems = firstWin ? 40 : trialRewardOK() ? 10 : 0; chest = firstWin }
    S.gems += gems; save();
    $('#trGiant', ov).classList.add(M === 'strike' ? 'down' : 'done'); SFX.fanfare(); if (!still) confetti(undefined, { y: innerHeight * .3, n: 160, spread: 16, up: 15, star: true });
    end(`<div class="tr-end-card">${barley('pop-in', 'cheer')}<h2>${esc(T.winTitle)}</h2><p>${esc(T.winLine)} ${X && X.left ? X.left(B, T) : `You finished with ${Math.max(0, Math.round(B.courage))} ${M === 'escape' ? 'lead' : 'courage'} left.`}</p>${extra}${gems ? `<p class="tr-reward">${I.gem}<b>+${gems} talents</b>${firstWin ? ' · first win!' : ''}</p>` : '<p class="tr-reward muted">Today’s trial rewards are used up. Play on for practice!</p>'}<div class="list">${chest ? '<button class="btn gold block" id="trChest" type="button">Open your Golden Chest</button>' : ''}<button class="btn ${chest ? 'ghost' : ''} block" id="trAgain" type="button">Play again</button><button class="btn ghost block" id="trDone" type="button">Done</button></div></div>`);
    wireEnd();
  }
  function finishScore() {
    if (B.over) return;
    const sc = Math.round(T.hp - B.hp) + Math.max(0, Math.round(B.courage)), r = T.onScore(sc);
    SFX.fanfare(); if (!still && r.good) confetti(undefined, { y: innerHeight * .3, n: 120, spread: 14, up: 13, star: true });
    end(`<div class="tr-end-card">${barley('pop-in', 'cheer')}<h2>Score: ${sc}</h2>${r.html}<div class="list">${r.chest ? '<button class="btn gold block" id="trChest" type="button">Open your Golden Chest</button>' : ''}<button class="btn ${r.chest ? 'ghost' : ''} block" id="trAgain" type="button">Play again</button><button class="btn ghost block" id="trDone" type="button">Done</button></div></div>`);
    wireEnd();
  }
  function lose() {
    if (B.over) return;
    end(`<div class="tr-end-card">${barley('pop-in', 'kind')}<h2>Not this time</h2><p>${esc(T.loseLine)} No hearts lost.</p>${B.gap ? `<p class="tr-need-tip">Your team is below Level ${trialNeed(tid)}. Level up your cards by practising lessons about these characters, then come back.</p>` : ''}<div class="list"><button class="btn block" id="trAgain" type="button">Try again</button><button class="btn ghost block" id="trDone" type="button">Done</button></div></div>`);
    wireEnd();
  }
  const close = () => { clearTimeout(B.tm); ov.remove(); document.body.style.overflow = ''; render() };
  function wireEnd() {
    $('#trAgain', ov).onclick = () => { ov.remove(); document.body.style.overflow = ''; trialBattle(tid, ids.slice()) };
    $('#trDone', ov).onclick = close;
    const ch = $('#trChest', ov); if (ch) ch.onclick = () => { ov.remove(); document.body.style.overflow = ''; openChest('gold', () => render()) };
    setTimeout(() => ($('#trChest', ov) || $('#trAgain', ov)).focus(), 60);
  }
  $('#trX', ov).onclick = close;
  bars(); paintTeam(); ask();
}
// sync: keep the best trial record from either copy
{ const m0 = mergeState; mergeState = function (newer, older) { const r = m0(newer, older);
    if (newer && older && (newer.trials || older.trials)) { const t = { ...(older.trials || {}) };
      for (const [k, v] of Object.entries(newer.trials || {})) { const o = t[k] || {}; t[k] = { wins: Math.max(+v.wins || 0, +o.wins || 0), best: Math.max(+v.best || 0, +o.best || 0) } }
      r.trials = t }
    return r } }
