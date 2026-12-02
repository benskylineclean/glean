/* ============ ONE PATH WITH BRANCHES (decided 2 Dec 2026) ============
   The Story is the one main path. Finishing an act opens its side quests: the books of the Bible that sit in that
   part of the story, and the belief topics it raises. Side quests are optional, count toward streaks and the League
   like any lesson, and stay open for good.
   Trials live only on the Story path. Each one needs a card level; cards level up from practice (lessons about that
   character), not from talents. */

/* ---- which books and belief topics branch off each act ---- */
const BRANCHES = {
  creation: { books: ['Genesis'], beliefs: [{ n: 'The Age of the Earth', d: 'Young earth and old earth views, side by side' }, { n: 'People and Sin' }, { n: 'Does God Exist?' }, { n: 'Science and Faith' }] },
  promise: { books: ['Job'], beliefs: [{ n: 'Salvation' }] },
  rescue: { books: ['Exodus', 'Leviticus', 'Numbers', 'Deuteronomy'], beliefs: [{ n: 'The Bible' }] },
  kingdom: { books: ['Joshua', 'Judges', 'Ruth', '1 Samuel', '2 Samuel', '1 Kings', '2 Kings', '1 Chronicles', '2 Chronicles', 'Psalm', 'Proverbs', 'Ecclesiastes', 'Song of Solomon'], beliefs: [{ n: 'Why Is There Suffering?' }] },
  exile: { books: ['Isaiah', 'Jeremiah', 'Lamentations', 'Ezekiel', 'Daniel', 'Hosea', 'Joel', 'Amos', 'Obadiah', 'Jonah', 'Micah', 'Nahum', 'Habakkuk', 'Zephaniah', 'Haggai', 'Zechariah', 'Malachi', 'Ezra', 'Nehemiah', 'Esther'], beliefs: [{ n: 'Is the Bible Reliable?' }] },
  jesus: { books: ['Matthew', 'Mark', 'Luke', 'John'], beliefs: [{ key: 'trinity' }, { key: 'resurrection' }, { n: 'Jesus: God and Man' }] },
  church: { books: ['Acts', 'Romans', '1 Corinthians', '2 Corinthians', 'Galatians', 'Ephesians', 'Philippians', 'Colossians', '1 Thessalonians', '2 Thessalonians', '1 Timothy', '2 Timothy', 'Titus', 'Philemon', 'Hebrews', 'James', '1 Peter', '2 Peter', '1 John', '2 John', '3 John', 'Jude'],
    beliefs: [{ n: 'The Holy Spirit' }, { n: 'The Church' }, { n: 'Baptism and the Lord’s Supper' }, { n: 'What About Other Religions?' }] },
  newcreation: { books: ['Revelation'], beliefs: [{ n: 'Last Things' }] },
};
const BR_ACTS = () => TRACKS.filter(t => t.play && BRANCHES[t.play]);
const brActDone = k => S.unlockAll || (() => { try { return trackDone(k) } catch (e) { return false } })();
const brStarted = k => { try { return trackLevels(k).some(i => S.done.includes(i)) } catch (e) { return false } };
const bookAct = b => Object.keys(BRANCHES).find(k => BRANCHES[k].books.includes(b));
// a book side quest opens when its act is finished (or you already started it before branches existed)
function bookBranchOpen(b) { if (S.unlockAll) return true; const k = bookAct(b); return !!(k && brActDone(k)) || (!!BOOK_TRACK[b] && brStarted(BOOK_TRACK[b])) }
// a topic counts as written once it has a key on a Beliefs shelf
function beliefTopic(x) { const t = BELIEF_SHELVES.flatMap(s => s.topics).find(t => t.key && (x.key ? t.key === x.key : t.n === x.n)); if (!t) return { ...x, soon: true };
  const g = topicGate(t.key); return { ...t, ...x, key: t.key, n: x.n || t.n, d: x.d || t.d, wait: g.wait, waitLab: g.lab, waitMsg: g.msg, inBook: g.inBook } }

/* ---- every theology topic has a home book, at the chapter that raises it ----
   When that book is written, the topic sits on the book's timeline as a signpost right after that lesson, and opens
   when you finish it. Until the book is written, the topic waits in a "Topics" group under its act. */
const TOPIC_HOME = {
  ageearth: { book: 'Genesis', after: 201 },     // Creation, Genesis 1–2
  salvation: { book: 'Genesis', after: 207 },    // God's covenant with Abraham: "Abram believed the LORD" (Genesis 15:6)
  trinity: { book: 'John' }, resurrection: { book: '1 Corinthians' }, bible: { book: '2 Timothy' },
};
const topicInBook = key => { const h = TOPIC_HOME[key]; return !!(h && h.after && BOOK_TRACK[h.book]) };
function topicGate(key) {
  if (!topicInBook(key)) return { inBook: false, wait: false };
  const h = TOPIC_HOME[key], L0 = levelOf(h.after), t = L0 ? L0.title : 'its lesson';
  const open = S.unlockAll || (bookBranchOpen(h.book) && S.done.includes(h.after)) || brStarted(key);
  return { inBook: true, book: h.book, wait: !open, lab: `After “${t}”`, msg: `This topic opens after “${t}” in ${appName(h.book)}.` };
}
function actBranches(k) {
  const B = BRANCHES[k]; if (!B) return [];
  return [...B.books.map(b => ({ kind: 'book', b, n: appName(b), soon: !BOOK_TRACK[b], d: (() => { const i = bookIdx(b); return i < 0 ? '' : `Book ${i + 1} of 66 · ${BOOKS66[i][1]} chapters` })() })),
    ...B.beliefs.map(x => ({ kind: 'belief', ...beliefTopic(x) }))];
}
function branchProgress(x) {
  const k = x.kind === 'book' ? BOOK_TRACK[x.b] : x.key; if (!k) return null;
  try { const lv = trackLevels(k); return { dn: lv.filter(i => S.done.includes(i)).length, n: lv.length } } catch (e) { return null }
}
function openBranch(x) {
  SFX.tap(); closeSheet();
  if (x.kind === 'book') { S.path = 'books'; S.book = x.b; learnView = 'books' } else { S.path = 'beliefs'; S.belief = x.key; learnView = 'beliefs' }
  SQ.view = false; S.sqLast = x.kind === 'book' ? { kind: 'book', b: x.b } : { kind: 'belief', key: x.key };
  save(); setTimeout(() => { render(); scrollTo(0, 0) }, 120);
}
const BR_ICO = { book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5a2 2 0 012-2h6v17H6a2 2 0 00-2 2zM20 5a2 2 0 00-2-2h-6v17h6a2 2 0 012 2z" fill="currentColor" opacity=".9"/></svg>',
  belief: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.6L21 9l-5 4.4L17.5 21 12 17.3 6.5 21 8 13.4 3 9l6.4-.4z" fill="currentColor"/></svg>' };
function branchRow(x, open) {
  const p = branchProgress(x), st = x.soon ? 'Coming soon' : !open ? 'Locked' : x.wait ? x.waitLab : p && p.dn ? `${p.dn}/${p.n}` : 'Open';
  return `<button class="br-row ${x.kind} ${x.soon ? 'soon' : open && !x.wait ? 'open' : 'locked'}" type="button" data-kind="${x.kind}" data-b="${esc(x.b || '')}" data-key="${esc(x.key || '')}"><span class="br-ic">${BR_ICO[x.kind]}</span><span class="br-t"><b>${esc(x.n)}</b>${x.d ? `<small>${esc(x.d)}</small>` : ''}</span><em>${esc(st)}</em></button>`;
}
function bindBranchRows(root, list, open) {
  $$('.br-row', root).forEach((r, i) => r.onclick = () => { const x = list[i];
    if (x.soon) return toast(`${x.n} is still being written.`);
    if (!open) return toast('Finish this part to open its side quests.');
    if (x.wait) return toast(x.waitMsg);
    openBranch(x) });
}
function branchSheet(k) {
  const t = TRACKS.find(x => x.play === k) || {}, open = brActDone(k), list = actBranches(k);
  const books = list.filter(x => x.kind === 'book'), beliefs = list.filter(x => x.kind === 'belief');
  const ready = list.filter(x => !x.soon), soonBooks = books.filter(x => x.soon);
  sheet(`<div class="br-sheet"><span class="tr-new">Side quests · optional</span><h2 style="margin:4px 0 2px">${esc(t.era || '')}: ${esc(t.name || '')}</h2>
    <p class="sub" style="margin:0 0 10px">${open ? 'Go deeper into this part of the story. Side quests count toward your streak and the League, and they stay open.' : `Finish ${esc(t.name || 'this part')} to open these.`}</p>
    <div class="br-list">${ready.map(x => branchRow(x, open)).join('')}${beliefs.filter(x => x.soon).map(x => branchRow(x, open)).join('')}</div>
    ${soonBooks.length ? `<p class="br-soon"><b>Books coming soon:</b> ${esc(soonBooks.map(x => x.n).join(', '))}</p>` : ''}
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div></div>`, s => {
    const shown = [...ready, ...beliefs.filter(x => x.soon)]; bindBranchRows(s, shown, open);
  });
}

/* ---- the Story map: a side-quest sign at the end of every act ---- */
function placeBranchNodes() {
  if (tab !== 'learn' || curPath() !== 'events') return;
  $$('#main .final-wrap[data-act]').forEach(fw => { const k = fw.dataset.act; if (!BRANCHES[k] || fw.querySelector('.sq-node')) return;
    const open = brActDone(k), n = actBranches(k).filter(x => !x.soon).length;
    fw.insertAdjacentHTML('beforeend', `<button class="sq-node ${open ? 'open' : 'locked'}" type="button" data-sq="${k}" aria-label="Side quests for this part${open ? '' : ' (locked)'}"><span class="sq-sign">${open ? BR_ICO.book : I.lock}</span><span class="sq-lab">Side quests${n ? ` · ${n}` : ''}</span></button>`);
    $('.sq-node', fw).onclick = e => { e.stopPropagation(); SFX.tap(); openSideQuests(k) };
  });
}
{ const r0 = render; render = function () { const out = r0.apply(this, arguments); try { if (tab === 'learn') { placeBranchNodes(); setTimeout(placeBranchNodes, 400) } } catch (e) {} return out } }

/* ---- Learn home: one path, plus the side quests you have opened ---- */
function sideQuestsHome() {
  const acts = BR_ACTS(), open = acts.filter(t => brActDone(t.play)), list = open.flatMap(t => actBranches(t.play).filter(x => !x.soon));
  const next = acts.find(t => !brActDone(t.play));
  return `<div class="panel sq-home"><div class="sq-h"><b>Side quests</b><small>${list.length ? 'Optional branches off the Story. They count toward your streak and League.' : `Finish ${next ? esc(next.era + ': ' + next.name) : 'an act'} to open your first side quest.`}</small></div>
    ${list.length ? `<div class="br-list">${list.map(x => branchRow(x, true)).join('')}</div>` : ''}</div>`;
}
{ const h0 = renderLearnHome; renderLearnHome = function () { const out = h0.apply(this, arguments);
    const pc = $('#main .pcards'); if (!pc) return out;
    pc.innerHTML = pathCard('events'); pc.classList.add('one');
    const lab = pc.previousElementSibling; if (lab && lab.classList.contains('lh-lab')) lab.textContent = 'Your path';
    pc.insertAdjacentHTML('afterend', sideQuestsHome());
    $$('.pcard', pc).forEach(b => b.onclick = () => { SFX.tap(); S.path = 'events'; save(); learnView = 'events'; render(); scrollTo(0, 0) });
    const sq = $('#main .sq-home'); if (sq) { const acts = BR_ACTS().filter(t => brActDone(t.play)); bindBranchRows(sq, acts.flatMap(t => actBranches(t.play).filter(x => !x.soon)), true) }
    return out } }

/* ---- trials: Story path only, each with a card level to reach ---- */
// no separate trial menus in the League: trials are met on the path, at their event
{ const r0 = renderLeague; renderLeague = function () { const out = r0.apply(this, arguments); $$('#main .tr-entry, #main .ch-entry, #main .gv-entry').forEach(e => e.remove()); return out } }
// later trials need stronger cards: Level 1 at the start of the story, Level 5 for the finale
function trialNeed(tid) { const i = TRIAL_ORDER.indexOf(tid); if (i < 0) return 0; return Math.min(5, 1 + Math.floor(i * 5 / TRIAL_ORDER.length)) }
function trialGap(tid, heroes) { const need = trialNeed(tid); if (!need || !heroes.length) return 0; const avg = heroes.reduce((a, h) => a + (h.lv || 1), 0) / heroes.length; return Math.max(0, Math.round((need - avg) * 10) / 10) }
{ const p0 = placeTrialNodes; placeTrialNodes = function () { const out = p0.apply(this, arguments);
    $$('#main .trial-node[data-trial]').forEach(n => { if (n.querySelector('.tn-need')) return; const need = trialNeed(n.dataset.trial); if (need) n.insertAdjacentHTML('beforeend', `<span class="tn-need">Lv ${need}</span>`) });
    return out } }
{ const t0 = trialPick; trialPick = function (tid) { const out = t0.apply(this, arguments); const need = trialNeed(tid), box = $('.tr-pick'); if (!need || !box) return out;
    const sub = box.querySelector('.sub'); if (sub) sub.insertAdjacentHTML('afterend', `<p class="tr-need" id="trNeed"></p>`);
    const paint = () => { const ids = $$('.tr-opt.on', box).map(b => b.dataset.id), el = $('#trNeed'); if (!el) return;
      const avg = ids.length ? ids.reduce((a, id) => a + cardLv(id), 0) / ids.length : 0, ok = ids.length && avg >= need;
      el.className = `tr-need ${ids.length ? ok ? 'ok' : 'low' : ''}`;
      el.innerHTML = `<b>Optional · Level ${need} trial.</b> ${ids.length ? `Your team averages Level ${Math.round(avg * 10) / 10}. ${ok ? 'Ready!' : 'Below the level, so the foe hits harder and your heroes hit softer.'}` : 'Your team’s card levels decide how hard it hits.'} Level cards up by practising lessons about their characters.`;
      $$('.tr-opt', box).forEach(b => { if (!b.querySelector('.tr-lv')) b.insertAdjacentHTML('beforeend', `<i class="tr-lv">Lv ${cardLv(b.dataset.id)}</i>`) }) };
    $$('.tr-opt', box).forEach(b => b.addEventListener('click', () => setTimeout(paint, 0)));
    paint(); return out } }

/* ---- cards level up from practice: lessons about a character earn that card practice points ---- */
function cardMemAward(lesson) {
  if (!lesson || lesson._memPaid || !Array.isArray(lesson.items)) return [];
  lesson._memPaid = true; S.cardMem = S.cardMem || {};
  const lvl = lesson.level ? levelOf(lesson.level) : null, title = lvl ? lvl.title || '' : '', got = [];
  for (const c of CHARS) {
    let pts = 2 * lesson.items.filter(it => it && heroKnows(c.id, it)).length;
    if (pts && heroKnows(c.id, { q: title })) pts += 3;
    if (pts) { S.cardMem[c.id] = (S.cardMem[c.id] || 0) + pts; got.push([c.id, pts]) }
  }
  return got;
}
{ const q0 = questEvent; questEvent = function (ev) { if (ev === 'xp') try { cardMemAward(L) } catch (e) {} return q0.apply(this, arguments) } }

/* ---- the Story / Books / Beliefs switcher: Books and Beliefs are side quests now ----
   Tapping or swiping to Books or Beliefs lists that kind of side quest instead of opening a separate path.
   You land on a book or topic page only through a side quest you have opened. */
function sideQuestSheet(kind) {
  const acts = BR_ACTS(), rows = [], open = [];
  for (const t of acts) { const o = brActDone(t.play); for (const x of actBranches(t.play).filter(x => x.kind === kind && !x.soon)) { rows.push({ ...x, era: t.era + ': ' + t.name }); open.push(o) } }
  const next = acts.find(t => !brActDone(t.play)), word = kind === 'book' ? 'Books' : 'Beliefs';
  sheet(`<div class="br-sheet"><span class="tr-new">Side quests · optional</span><h2 style="margin:4px 0 2px">${word}</h2>
    <p class="sub" style="margin:0 0 10px">${kind === 'book' ? 'Each book opens when you finish the part of the Story it belongs to.' : 'Each topic opens when you finish the part of the Story that raises it.'} ${next ? `Next up: finish ${esc(next.era + ' · ' + next.name)}.` : ''}</p>
    <div class="br-list">${rows.map((x, i) => branchRow({ ...x, d: (open[i] ? '' : 'After ' + x.era + ' · ') + (x.d || '') }, open[i])).join('') || '<p class="sub">More are being written.</p>'}</div>
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div></div>`, s => {
    $$('.br-row', s).forEach((r, i) => r.onclick = () => { if (!open[i]) return toast(`Finish ${rows[i].era} to open this side quest.`); if (rows[i].wait) return toast(rows[i].waitMsg); openBranch(rows[i]) });
  });
}
// a book or topic page stays reachable while you have that side quest open (so reopening the app lands you back on it),
// but tapping or swiping to the Books / Beliefs tab always shows the side-quest list first
const beliefAct = key => Object.keys(BRANCHES).find(k => BRANCHES[k].beliefs.some(x => x.key === key));
const beliefBranchOpen = key => { if (S.unlockAll || brStarted(key)) return true; if (topicInBook(key)) return !topicGate(key).wait; const k = beliefAct(key); if (!k || !brActDone(k)) return false; const x = BRANCHES[k].beliefs.find(y => y.key === key); return !beliefTopic(x).wait };
let BR_TAB = false;
pathOpen = q => q === 'events' || S.unlockAll || (!BR_TAB && (q === 'books' ? bookBranchOpen(curBook()) : beliefBranchOpen(curBelief())));
{ const wrap = f => function (q) { if (q === 'events' || q === curPath()) return f.apply(this, arguments); BR_TAB = true; try { return f.apply(this, arguments) } finally { BR_TAB = false } };
  goPath = wrap(goPath); switchPath = wrap(switchPath) }
lockedPathSheet = () => openSideQuests();
unlockPathSheet = () => {};
{ const rp = renderPathPage; renderPathPage = function () { const r = rp.apply(this, arguments);
    try { $$('.dk-t').forEach(b => { const q = b.dataset.path; if (q === 'events') return; b.classList.remove('lk'); $$('.dk-lk', b).forEach(i => i.remove());
      b.setAttribute('aria-label', `${PATH_META[q].t}: side quests`); b.classList.add('dk-side') }) } catch (e) {}
    return r } }

/* ============ LEARN: two tabs, Story and Side quests ============
   The Side quests tab is one list grouped by act, in Story order: the acts you have finished, plus the next one so you
   can see what is coming. Books and topics still being written fold into a "more coming" line. */
const SQ = { view: false, focus: null };
function openSideQuests(k) { closeSheet(); SQ.view = true; SQ.focus = k || null; tab = 'learn'; render(); if (!k) scrollTo(0, 0) }
const SQ_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3v18M6 12h8l-2-3 2-3H6"/><path d="M14 9h4l-2 3 2 3h-6"/></svg>';
const STORY_ICO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 20c4-6 6-2 9-8s5-6 9-8"/><circle cx="21" cy="4" r="1.5" fill="currentColor"/></svg>';
function twoTabs(side) {
  return `<div class="dk-sw two" role="tablist" style="--i:${side ? 1 : 0}"><i class="dk-ind"></i><button class="dk-t ${side ? '' : 'on'}" data-path="events" role="tab" aria-selected="${!side}">${STORY_ICO}<span>Story</span></button><button class="dk-t dk-sq ${side ? 'on' : ''}" data-sqtab="1" role="tab" aria-selected="${side}">${SQ_ICO}<span>Side quests</span></button></div>`;
}
function bindTwoTabs(root) {
  $$('.dk-t[data-path="events"]', root).forEach(b => b.onclick = () => { if (!SQ.view && curPath() === 'events') return; SFX.tap(); SQ.view = false; S.path = 'events'; learnView = 'events'; save(); render(); scrollTo(0, 0) });
  $$('.dk-t[data-sqtab]', root).forEach(b => b.onclick = () => { if (SQ.view) return; SFX.tap(); openSideQuests() });
}
function sqFind(x) { if (!x) return null; const k = x.kind === 'book' ? bookAct(x.b) : beliefAct(x.key); return k ? actBranches(k).find(y => x.kind === 'book' ? y.b === x.b : y.key === x.key) : null }
function sqContinue() {
  const item = sqFind(S.sqLast); if (!item || item.soon) return ''; const p = branchProgress(item);
  return `<button class="panel sq-cont" type="button" id="sqCont"><span class="br-ic ${item.kind}">${BR_ICO[item.kind]}</span><span class="br-t"><small>Continue your side quest</small><b>${esc(item.n)}</b></span>${p ? `<em>${p.dn}/${p.n}</em>` : ''}<span class="pc-arrow" aria-hidden="true">›</span></button>`;
}
function renderSideQuests() {
  const m = $('#main'), acts = BR_ACTS(), firstLocked = acts.findIndex(t => !brActDone(t.play));
  const shown = firstLocked < 0 ? acts : acts.slice(0, firstLocked + 1), later = firstLocked < 0 ? [] : acts.slice(firstLocked + 1);
  const groups = shown.map(t => { const k = t.play, open = brActDone(k), all = actBranches(k), soon = all.filter(x => x.soon);
    // books first (with the topics that live inside them), then topics whose home book is not written yet
    const books = all.filter(x => !x.soon && x.kind === 'book').map(x => { const n = topicsIn(x.b).length; return n ? { ...x, d: `${x.d} · ${n} topic${n > 1 ? 's' : ''} inside` } : x });
    const loose = all.filter(x => !x.soon && x.kind === 'belief' && !x.inBook), ready = [...books, ...loose];
    return { k, open, ready, html: `<section class="sq-group ${open ? 'open' : 'locked'}" id="sqg-${k}"><div class="sq-gh"><small>${esc(t.era)}</small><b>${esc(t.name)}</b>${open ? '' : `<span class="sq-glock">${I.lock} Finish this part to open</span>`}</div>
      <div class="br-list">${books.map(x => branchRow(x, open)).join('')}${loose.length ? `<span class="sq-sub">Topics</span>${loose.map(x => branchRow(x, open)).join('')}` : ''}${ready.length ? '' : '<p class="sub" style="margin:0">Side quests for this part are being written.</p>'}</div>
      ${soon.length ? `<p class="br-soon">+${soon.length} more coming: ${esc(soon.map(x => x.n).join(', '))}</p>` : ''}</section>` } });
  m.innerHTML = `<div class="lbar-wrap dk-head sq-head" style="--pc:#B8762E">${twoTabs(true)}</div>
    <div class="sq-page"><p class="sub sq-intro">Optional branches off the Story. Each act you finish opens its books and belief topics. They count toward your streak and the League, and they stay open.</p>
    ${sqContinue()}${groups.map(g => g.html).join('')}
    ${later.length ? `<p class="sq-later">${I.lock} ${later.length} more act${later.length > 1 ? 's' : ''} of side quests open as you go through the Story.</p>` : ''}</div>`;
  bindTwoTabs(m);
  for (const g of groups) bindBranchRows($(`#sqg-${g.k}`, m), g.ready, g.open);
  const c = $('#sqCont', m); if (c) c.onclick = () => { const it = sqFind(S.sqLast); if (it) openBranch(it) };
  if (SQ.focus) { const el = $(`#sqg-${SQ.focus}`, m); SQ.focus = null; if (el) setTimeout(() => { el.scrollIntoView({ block: 'start', behavior: motionOK() ? 'smooth' : 'auto' }); el.classList.add('flash') }, 60) }
}
{ const rl = renderLearn; renderLearn = function () { if (SQ.view) return renderSideQuests(); return rl.apply(this, arguments) } }
// the Story page and book / topic pages get the same two tabs, plus a way back to the list from inside a side quest
{ const rp = renderPathPage; renderPathPage = function () { const r = rp.apply(this, arguments);
    try { const sw = $('#main .dk-sw'), side = curPath() !== 'events'; if (sw) { sw.outerHTML = twoTabs(side); bindTwoTabs($('#main')) }
      if (side && !$('#main .sq-back')) { const h = $('#main .dk-head'); if (h) { h.insertAdjacentHTML('beforeend', '<button class="sq-back" type="button" id="sqBack">‹ All side quests</button>'); $('#sqBack').onclick = () => { SFX.tap(); openSideQuests() } } } } catch (e) {}
    try { placeTopicNodes(); setTimeout(placeTopicNodes, 400); topicBackLink() } catch (e) {}
    return r } }

/* ---- topics on a book's timeline: a signpost right after the lesson that raises the question ---- */
const topicWritten = k => BELIEF_KEYS.includes(k);
const topicsIn = b => Object.keys(TOPIC_HOME).filter(k => TOPIC_HOME[k].book === b && topicInBook(k) && topicWritten(k));
function openTopic(key) { const k = Object.keys(BRANCHES).find(a => BRANCHES[a].beliefs.some(y => beliefTopic(y).key === key)); const x = k && actBranches(k).find(y => y.key === key); if (x) openBranch(x) }
function placeTopicNodes() {
  if (tab !== 'learn' || curPath() !== 'books' || SQ.view) return;
  for (const key of topicsIn(curBook())) { const h = TOPIC_HOME[key], b = $(`#main .sb-stop [data-level="${h.after}"]`), stop = b && b.closest('.sb-stop');
    if (!stop || stop.querySelector('.topic-node')) continue;
    const g = topicGate(key), t = BELIEF_SHELVES.flatMap(s => s.topics).find(x => x.key === key) || {}, p = branchProgress({ kind: 'belief', key }), right = !(parseFloat(stop.style.left) > 50);
    const lab = g.wait ? I.lock : p && p.dn === p.n && p.n ? I.check : 'Topic';
    stop.insertAdjacentHTML('beforeend', `<button class="topic-node ${right ? 'r' : 'l'} ${g.wait ? 'locked' : 'open'}" type="button" data-topic="${key}" aria-label="Topic: ${esc(t.n || key)}${g.wait ? ' (locked)' : ''}"><span class="tp-sign">${BR_ICO.belief}</span><span class="tp-lab">${lab}</span><span class="tp-name">${esc(t.n || '')}</span></button>`);
    $('.topic-node', stop).onclick = e => { e.stopPropagation(); SFX.tap(); if (g.wait) return toast(g.msg); openTopic(key) };
  }
}
// a topic that lives in a book leads back to that book
function topicBackLink() {
  const bk = $('#sqBack'); if (!bk || curPath() !== 'beliefs' || !topicInBook(curBelief())) return;
  const b = TOPIC_HOME[curBelief()].book; bk.textContent = `‹ Back to ${appName(b)}`;
  bk.onclick = () => { SFX.tap(); const x = actBranches(bookAct(b)).find(y => y.b === b); if (x) openBranch(x) };
}
