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
function trialsCard() {
  const rec = (S.trials || {}).goliath;
  return `<div class="panel tr-entry"><div class="tr-e-art">${goliathSVG()}</div><div class="tr-e-txt"><span class="tr-new">New · Prototype</span><b>Trials: Goliath</b><p class="sub">Pick 3 character cards and face the giant. Right answers power your heroes.${rec ? ` You’ve won ${rec.wins} time${rec.wins === 1 ? '' : 's'}.` : ''}</p><button class="btn small" id="trGo" type="button">Face the giant</button></div></div>`;
}
{ const r0 = renderLeague; renderLeague = function () { const out = r0.apply(this, arguments); const seg = $('#main .seg');
    if (seg && !$('#trGo')) { seg.insertAdjacentHTML('afterend', trialsCard()); $('#trGo').onclick = () => { SFX.tap(); trialPick('goliath') } } return out } }

function trialPick(tid) {
  const T = TRIALS[tid];
  const mine = owned().map(c => c.id);
  let pool = [...new Set([T.hero, ...mine])];
  const extra = CHARS.filter(c => c.r === 'common' && !pool.includes(c.id) && LOOK[c.id]).map(c => c.id);
  while (pool.length < 4 && extra.length) pool.push(extra.shift());
  pool = pool.filter(id => LOOK[id] && CHARS.find(c => c.id === id));
  const tag = id => id === T.hero && !mine.includes(id) ? 'Guest' : !mine.includes(id) ? 'Loaned' : '';
  let sel = pool.includes(T.hero) ? [T.hero] : [];
  sheet(`<div class="tr-pick"><h2 style="margin:0">Choose your team</h2><p class="sub" style="margin:2px 0 10px">Pick 3 heroes to face ${esc(T.name)}. ${T.hero ? `${esc(CHARS.find(c => c.id === T.hero).n)} gets a story bonus here.` : ''}</p>
    <div class="tr-grid">${pool.map(id => { const c = CHARS.find(x => x.id === id), p = trialPower(id);
      return `<button class="tr-opt r-${c.r}" data-id="${id}" type="button" aria-pressed="false"><span class="tr-o-fig">${charFull(id, '')}</span><b>${esc(c.n)}</b>${roleTag(p)}<em>${esc(p.name)}</em>${tag(id) ? `<i class="tr-tag">${tag(id)}</i>` : ''}${id === T.hero ? '<i class="tr-tag bonus">Story bonus</i>' : ''}</button>` }).join('')}</div>
    <div class="list" style="margin-top:12px"><button class="btn block" id="trStart" type="button" disabled>Pick 3 heroes</button><button class="btn ghost block" data-close type="button">Not now</button></div></div>`, s => {
    const paint = () => { $$('.tr-opt', s).forEach(b => { const on = sel.includes(b.dataset.id); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) });
      const st = $('#trStart', s); st.disabled = sel.length !== 3; st.textContent = sel.length === 3 ? `Face ${T.name}!` : `Pick ${3 - sel.length} more` };
    $$('.tr-opt', s).forEach(b => b.onclick = () => { const id = b.dataset.id; if (sel.includes(id)) sel = sel.filter(x => x !== id); else if (sel.length < 3) sel.push(id); SFX.tap(); paint() });
    $('#trStart', s).onclick = () => { closeSheet(); trialBattle(tid, sel.slice()) };
    paint();
  });
}

function trialQuestions() {
  const done = new Set(S.done || []), seen = new Set(), due = [], rest = [];
  const ok = it => it && !seen.has(it.q) && ((it.t === 'mc' && it.opts && it.opts.length >= 2) || (it.t === 'tf' && typeof it.ans === 'boolean'));
  // 1. practice cards that are due: playing a trial counts as review
  for (const id of shuffle(dueFactIds())) { try { const it = srsItem(id); if (ok(it)) { seen.add(it.q); due.push({ ...it, due: true }) } } catch (e) {} }
  // 2. questions from lessons you've finished (and this trial's own story); known cards keep their id so results feed review
  const take = l => (l.items || []).forEach((it, i) => { const id = `${l.id}-${i}`; if (ok(it)) { seen.add(it.q); rest.push(S.srs && S.srs[id] ? { ...it, srsId: id } : it) } });
  LEVELS.filter(l => done.has(l.id) || (l.verses || []).some(v => /^1 Samuel 17/.test(v))).forEach(take);
  if (due.length + rest.length < 20) shuffle(LEVELS).slice(0, 30).forEach(take);
  return [...due, ...shuffle(rest)];
}

function trialBattle(tid, ids) {
  const T = TRIALS[tid], still = !motionOK();
  const B = { hp: T.hp, courage: 100, faith: 0, shield: 0, reveal: 0, graded: new Set(), reviewed: 0, knows: false, cur: null, turn: 0, qs: trialQuestions(), qi: 0, busy: false, over: false,
    heroes: ids.map(id => { const c = CHARS.find(x => x.id === id); return { id, c, p: trialPower(id), charge: 0, lv: cardLv(id) } }) };
  const ov = document.createElement('div'); ov.className = 'tr-ov'; ov.id = 'trOv'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', `Trial: ${T.name}`);
  document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  ov.innerHTML = `<div class="tr-in">
    <div class="tr-top"><button class="tr-x" id="trX" type="button" aria-label="Leave the trial">${I.x}</button><div><b>${esc(T.place)}</b><small>${esc(T.ref)}</small></div></div>
    <div class="tr-foe"><div class="tr-bar hp"><i id="trHp"></i><span id="trHpT"></span></div><div class="tr-foe-row"><div class="tr-giant-wrap" id="trGiant">${goliathSVG()}</div><div class="bubble tr-taunt" id="trTaunt">${esc(pick(T.taunts))}</div></div></div>
    <div class="tr-q" id="trQ"></div>
    <div class="tr-team" id="trTeam"></div>
    <div class="tr-meters"><div class="tr-bar cour"><i id="trCo"></i><span id="trCoT"></span></div><div class="tr-faith"><div class="tr-bar faith"><i id="trFa"></i><span>Faith</span></div><button class="btn small gold" id="trFaith" type="button" hidden>${I.star}<span>Faith move</span></button></div></div>
  </div><div class="tr-fx" id="trFx" aria-live="polite"></div>`;
  const fx = (txt, cls = '') => { const f = $('#trFx', ov); const e = document.createElement('div'); e.className = 'tr-pop ' + cls; e.textContent = txt; f.appendChild(e); setTimeout(() => e.remove(), still ? 900 : 1300) };
  const shake = id => { const el = $('#' + id, ov); if (!el || still) return; el.classList.remove('hit'); void el.offsetWidth; el.classList.add('hit') };
  const say = t => { const b = $('#trTaunt', ov); b.textContent = t; if (!still) { b.classList.remove('pop'); void b.offsetWidth; b.classList.add('pop') } };
  function bars() {
    $('#trHp', ov).style.width = Math.max(0, B.hp / T.hp * 100) + '%'; $('#trHpT', ov).textContent = `${T.name} ${Math.max(0, Math.round(B.hp))}`;
    $('#trCo', ov).style.width = Math.max(0, B.courage) + '%'; $('#trCoT', ov).textContent = `Courage ${Math.max(0, Math.round(B.courage))}${B.shield ? ` · Shield ×${B.shield}` : ''}`;
    $('#trFa', ov).style.width = Math.min(100, B.faith) + '%'; $('#trFaith', ov).hidden = B.faith < 100 || B.over;
  }
  function paintTeam() {
    const act = B.turn % 3;
    $('#trTeam', ov).innerHTML = B.heroes.map((h, i) => `<div class="tr-hero r-${h.c.r} ${i === act ? 'act' : ''}" id="trH${i}"><span class="tr-h-fig">${charFull(h.id, i === act ? 'cheer' : '')}</span><b>${esc(trName(h))}</b>${roleTag(h.p)}
      <span class="tr-pips">${[0, 1].map(k => `<i class="${k < h.charge ? 'on' : ''}"></i>`).join('')}</span>
      <button class="tr-pow ${h.charge >= 2 ? 'ready' : ''}" data-i="${i}" type="button" ${h.charge >= 2 && !B.over ? '' : 'disabled'} title="${esc(h.p.desc)}">${esc(h.p.name)}</button></div>`).join('');
    $$('.tr-pow', ov).forEach(b => b.onclick = () => usePower(+b.dataset.i));
  }
  const dmg = (h, base) => Math.round(base * (1 + .1 * (h.lv - 1)) * (h.id === T.hero ? T.bonus : 1));
  function hitFoe(n, who) { B.hp -= n; fx(`−${n}`, 'dmg'); shake('trGiant'); if (B.hp > 0 && Math.random() < .6) say(pick(T.hurt)); bars(); if (B.hp <= 0) setTimeout(win, 500) }
  function usePower(i) {
    const h = B.heroes[i]; if (h.charge < 2 || B.over) return; h.charge = 0; SFX.reveal && SFX.reveal('epic');
    const p = h.p;
    if (p.kind === 'hit') { fx(`${trName(h)}: ${p.name}!`, 'pow'); hitFoe(dmg(h, p.v), h) }
    else if (p.kind === 'heal') { B.courage = Math.min(100, B.courage + p.v); fx(`+${p.v} courage`, 'heal') }
    else if (p.kind === 'shield') { B.shield += p.v; fx(`Shield ×${p.v}`, 'heal') }
    else if (p.kind === 'seer') { B.reveal += p.v - 1; fx('Wrong answers cleared!', 'heal'); clearWrong() }
    else if (p.kind === 'charge') { B.heroes.forEach((x, k) => { if (k !== i) x.charge = 2 }); fx('Powers charged!', 'heal') }
    if (!still) { const r = $('#trH' + i, ov).getBoundingClientRect(); confetti(['#FFE38A', '#F3B12B', '#FFFFFF'], { x: r.left + r.width / 2, y: r.top, n: 40, spread: 9, up: 9 }) }
    bars(); paintTeam();
  }
  $('#trFaith', ov).onclick = () => {
    if (B.faith < 100 || B.over) return; B.faith = 0;
    const card = document.createElement('div'); card.className = 'tr-verse'; card.innerHTML = `<span>${esc(T.verse.ref)}</span><b>“${esc(T.verse.text)}”</b>`; ov.appendChild(card);
    SFX.fanfare(); setTimeout(() => { card.remove(); hitFoe(50); bars() }, still ? 400 : 1500); bars();
  };
  function ask() {
    if (B.over) return;
    if (B.qi >= B.qs.length) { B.qs = B.qs.concat(trialQuestions()); }
    const h = B.heroes[B.turn % 3];
    if (Math.random() < .45) { for (let k = B.qi; k < Math.min(B.qs.length, B.qi + 8); k++) if (heroKnows(h.id, B.qs[k])) { [B.qs[B.qi], B.qs[k]] = [B.qs[k], B.qs[B.qi]]; break } }
    const it = B.qs[B.qi++]; B.cur = it; B.knows = heroKnows(h.id, it);
    const opts = it.t === 'tf' ? [['True', it.ans === true], ['False', it.ans === false]] : shuffle(it.opts.map((o, k) => [o, k === 0]));
    $('#trQ', ov).innerHTML = `<p class="tr-who">${esc(trName(h))}’s turn${B.knows ? '<span class="tr-knows">Knows this story · ×2</span>' : ''}${it.due ? '<span class="tr-due">Review card</span>' : ''}</p><p class="tr-qt">${esc(it.q)}</p><div class="tr-opts ${it.t === 'tf' ? 'tf' : ''}">${opts.map(([o, ok], k) => `<button class="tr-o" data-ok="${ok ? 1 : 0}" type="button">${esc(o)}</button>`).join('')}</div>`;
    $$('.tr-o', ov).forEach(b => b.onclick = () => answer(b, b.dataset.ok === '1'));
    if (B.reveal > 0) { B.reveal--; clearWrong() }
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
  function answer(btn, ok) {
    if (B.busy || B.over) return; B.busy = true;
    $$('.tr-o', ov).forEach(b => { b.disabled = true; if (b.dataset.ok === '1') b.classList.add('right') });
    const h = B.heroes[B.turn % 3]; grade(B.cur, ok);
    if (ok) { SFX.correct(); h.charge = Math.min(2, h.charge + 1); B.faith = Math.min(100, B.faith + 25); shake('trH' + (B.turn % 3)); hitFoe(dmg(h, TRIAL_RAR_DMG[h.c.r] || 8) * (B.knows ? 2 : 1), h); if (B.knows) fx(`${trName(h)} knows this one!`, 'pow') }
    else { btn.classList.add('wrong'); SFX.wrong();
      if (B.shield) { B.shield--; fx('Blocked!', 'heal'); say('What?! Blocked?') }
      else { B.courage -= T.hit; fx(`−${T.hit} courage`, 'ouch'); say(pick(T.taunts)); shake('trTeam') }
      bars(); if (B.courage <= 0) return setTimeout(lose, 600) }
    B.turn++; paintTeam();
    setTimeout(ask, still ? 600 : 1100);
  }
  function end(html) { B.over = true; if (B.reviewed && typeof questEvent === 'function') { try { questEvent('review', B.reviewed) } catch (e) {} }
    if (B.reviewed) html = html.replace('</h2>', `</h2><p class="tr-rev">${B.reviewed} review card${B.reviewed === 1 ? '' : 's'} practiced</p>`); bars(); paintTeam(); const e = document.createElement('div'); e.className = 'tr-end'; e.innerHTML = html; $('.tr-in', ov).appendChild(e); }
  function win() {
    if (B.over) return;
    S.trials = S.trials || {}; const rec = S.trials[tid] || { wins: 0 }; const first = !rec.wins; rec.wins++; S.trials[tid] = rec;
    const gems = first ? 40 : 10; S.gems += gems; save();
    $('#trGiant', ov).classList.add('down'); SFX.fanfare(); if (!still) confetti(undefined, { y: innerHeight * .3, n: 160, spread: 16, up: 15, star: true });
    end(`<div class="tr-end-card">${barley('pop-in', 'cheer')}<h2>The giant falls!</h2><p>“The battle is the LORD’s.” You won with ${Math.max(0, Math.round(B.courage))} courage left.</p><p class="tr-reward">${I.gem}<b>+${gems} talents</b>${first ? ' · first win!' : ''}</p><div class="list"><button class="btn block" id="trAgain" type="button">Play again</button><button class="btn ghost block" id="trDone" type="button">Done</button></div></div>`);
    wireEnd();
  }
  function lose() {
    if (B.over) return;
    end(`<div class="tr-end-card">${barley('pop-in', 'kind')}<h2>Not this time</h2><p>Even David practiced on lions and bears first (1 Samuel 17:34–37). Every question you face makes you stronger. No hearts lost.</p><div class="list"><button class="btn block" id="trAgain" type="button">Try again</button><button class="btn ghost block" id="trDone" type="button">Done</button></div></div>`);
    wireEnd();
  }
  const close = () => { ov.remove(); document.body.style.overflow = ''; render() };
  function wireEnd() { $('#trAgain', ov).onclick = () => { ov.remove(); document.body.style.overflow = ''; trialBattle(tid, ids.slice()) }; $('#trDone', ov).onclick = close; setTimeout(() => $('#trAgain', ov).focus(), 60) }
  $('#trX', ov).onclick = close;
  bars(); paintTeam(); ask();
}
