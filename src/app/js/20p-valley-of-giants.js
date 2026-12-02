/* ============ THE VALLEY OF GIANTS: an arena of personal giants ============
   Not monsters: the everyday giants people actually face (Worry, Fear, Discouragement, Doubt).
   Each is beaten with the verses that answer it. Questions from God's Word hit twice as hard.
   Ranks climb from Shepherd to Champion. Each giant gives up to 3 stars:
     ★ win   ★ finish with 60+ courage   ★ win within its answer count (par)
   Stars open the next rank. First win: talents. All 3 stars on a giant: a Golden Chest.
   Rank 1 (Shepherd) is built; the ranks above it show what is coming. */
const GIANT_RANKS = [
  { id: 'shepherd', n: 'Shepherd', need: 0 },
  { id: 'watchman', n: 'Watchman', need: 8 },
  { id: 'warrior', n: 'Warrior', need: 18 },
  { id: 'judge', n: 'Judge', need: 30 },
  { id: 'prophet', n: 'Prophet', need: 42 },
  { id: 'champion', n: 'Champion', need: 54 },
];
const GIANT_DEFS = [
  { id: 'worry', name: 'Worry', hp: 180, hit: 14, par: 9, c: '#8E86B8', d: '#4E4775', verses: ['Philippians 4:6–7', '1 Peter 5:7', 'Matthew 11:28'],
    lies: ['What if everything goes wrong?', 'You should stay up and think about it some more.', 'You have to fix this all by yourself.', 'Nobody cares how heavy this is.'],
    hurt: ['Wait… you prayed about it?', 'Stop handing me over to God!', 'I feel… smaller.', 'Peace? Ugh. I hate peace.'],
    lose: 'Even Martha was “worried and upset about many things” (Luke 10:41). Bring it to God and try again.' },
  { id: 'fear', name: 'Fear', hp: 210, hit: 16, par: 10, c: '#3C4A78', d: '#1C2444', verses: ['Isaiah 41:10', 'John 14:27', 'Psalm 46:1'],
    lies: ['You are all alone in this.', 'Something terrible is coming.', 'Better hide. You are not strong enough.', 'Nobody will help you.'],
    hurt: ['Who turned on the light?', 'You are not alone?!', 'My shadow is shrinking!', 'Stop saying “Do not fear”!'],
    lose: 'Gideon was hiding in a winepress when God called him a mighty warrior (Judges 6:11–12). Try again.' },
  { id: 'discouragement', name: 'Discouragement', hp: 240, hit: 18, par: 11, c: '#5D8FB8', d: '#2C4E6E', verses: ['Joshua 1:9', 'Isaiah 40:31', 'Philippians 4:13'],
    lies: ['Why even try? It never works.', 'You are too tired to keep going.', 'Everyone else is doing better than you.', 'Just give up for today.'],
    hurt: ['Wings like eagles? No fair!', 'You are… getting up again?', 'Stop being strong and courageous!', 'Sigh. Fine. One more round.'],
    lose: 'Elijah sat under a tree and wanted to quit, and God gave him food and rest (1 Kings 19:4–8). Rest up and try again.' },
  { id: 'doubt', name: 'Doubt', hp: 270, hit: 20, par: 12, c: '#7E9A86', d: '#3E5747', verses: ['Proverbs 3:5–6', 'Hebrews 13:8', 'Psalm 119:105'],
    lies: ['Maybe God changed His mind about you.', 'Trust your own understanding instead.', 'How can you know any of it is true?', 'You can’t see the path, so there is no path.'],
    hurt: ['The same yesterday, today and forever? Hmm.', 'A lamp to your feet. I can’t hide in the dark now.', 'You are reading it again!', 'Stop trusting with all your heart!'],
    lose: 'Thomas doubted too, and Jesus met him with kindness (John 20:24–29). Try again.' },
];
const GIANT_IDS = GIANT_DEFS.map(g => 'g_' + g.id);

function personalGiantSVG(g) {
  const face = {
    worry: `<path d="M60 64 l14 6 M100 64 l-14 6" stroke="${g.d}" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="80" r="7" fill="#fff"/><circle cx="92" cy="80" r="7" fill="#fff"/><circle cx="69" cy="82" r="3.4" fill="#22183A"/><circle cx="91" cy="82" r="3.4" fill="#22183A"/>
      <path d="M66 104 q5-6 10 0 t10 0 t10 0" fill="none" stroke="#22183A" stroke-width="3" stroke-linecap="round"/><path d="M112 70 q6 10 0 14 q-6-4 0-14z" fill="#9FD3FF"/>
      <path d="M50 30 q10-16 20-4 t20-4 t20 6 q-6 10-16 4 t-20 4 t-18-2 z" fill="none" stroke="${g.d}" stroke-width="3" stroke-linecap="round"/>`,
    fear: `<ellipse cx="66" cy="80" rx="12" ry="15" fill="#FFF7D6"/><ellipse cx="94" cy="80" rx="12" ry="15" fill="#FFF7D6"/><circle cx="66" cy="84" r="4" fill="#0E1226"/><circle cx="94" cy="84" r="4" fill="#0E1226"/>
      <ellipse cx="80" cy="110" rx="6" ry="4" fill="#0E1226"/><path d="M38 64 l-10-10 M122 64 l10-10 M44 46 l-6-14 M116 46 l6-14" stroke="${g.d}" stroke-width="4" stroke-linecap="round"/>`,
    discouragement: `<path d="M58 84 q10 6 20 0 M84 84 q10 6 20 0" fill="none" stroke="#183049" stroke-width="3.5" stroke-linecap="round"/><path d="M66 112 q14-10 28 0" fill="none" stroke="#183049" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M48 24 q6-14 20-10 q8-12 22-4 q16-2 16 12 q-30 8-58 2z" fill="#9AA9B8"/>${[56, 72, 88, 102].map(x => `<path d="M${x} 32 l-3 10" stroke="#6FB2E8" stroke-width="3" stroke-linecap="round"/>`).join('')}`,
    doubt: `<path d="M60 80 h14" stroke="#1F2E24" stroke-width="4" stroke-linecap="round"/><circle cx="94" cy="80" r="7" fill="#fff"/><circle cx="95" cy="81" r="3.4" fill="#1F2E24"/><path d="M84 66 l16-4" stroke="${g.d}" stroke-width="4" stroke-linecap="round"/>
      <path d="M68 108 q12 4 24-4" fill="none" stroke="#1F2E24" stroke-width="3.5" stroke-linecap="round"/><text x="116" y="44" font-size="34" font-weight="900" fill="${g.d}" font-family="system-ui,sans-serif">?</text>
      ${[0, 1, 2].map(i => `<ellipse cx="${46 + i * 34}" cy="${190 - i * 3}" rx="26" ry="9" fill="#DDE7DF" opacity=".55"/>`).join('')}`,
  }[g.id] || '';
  return `<svg class="tr-giant tr-pg" viewBox="0 0 160 210" aria-hidden="true">
    <ellipse cx="80" cy="204" rx="54" ry="6" fill="rgba(0,0,0,.25)"/>
    <path d="M40 120 q-28 26-16 66" fill="none" stroke="${g.c}" stroke-width="18" stroke-linecap="round"/><path d="M120 120 q28 26 16 66" fill="none" stroke="${g.c}" stroke-width="18" stroke-linecap="round"/>
    <path d="M30 202 q-10-74 8-124 q12-48 42-54 q30 6 42 54 q18 50 8 124z" fill="${g.c}" stroke="${g.d}" stroke-width="3"/>
    <path d="M44 196 q-4-50 8-90" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="6" stroke-linecap="round"/>
    ${face}
  </svg>`;
}

// verse questions, built fresh each run from the giant's own verses (Berean Standard Bible text in MEM_VERSES)
function giantItems(g) {
  const out = [], all = GIANT_DEFS.flatMap(x => x.verses).filter(r => MEM_VERSES[r]);
  const words = t => (t.match(/[A-Za-z’']+/g) || []).filter(w => w.length >= 5 && !/^(which|their|there|those|these|every|shall|until)$/i.test(w));
  for (const ref of g.verses) {
    const text = MEM_VERSES[ref]; if (!text) continue;
    // 1. fill in the missing word
    const part = text.split(/(?<=[.;?!])\s+/).find(x => words(x).length) || text;
    const w = pick(words(part)), pool = [...new Set(all.flatMap(r => words(MEM_VERSES[r])).filter(x => x.toLowerCase() !== w.toLowerCase()))];
    out.push({ t: 'mc', sword: true, q: `Fill in the missing word (${ref}): “${part.replace(new RegExp(`\\b${w}\\b`), '_____')}”`, opts: [w, ...shuffle(pool).slice(0, 3)], ex: `${ref}: “${text}”` });
    // 2. which verse answers the giant's lie?
    const others = shuffle(GIANT_DEFS.filter(x => x.id !== g.id)).map(x => pick(x.verses)).filter(r => MEM_VERSES[r]).slice(0, 3);
    const snip = r => `${r}: “${MEM_VERSES[r].split(' ').slice(0, 7).join(' ')}…”`;
    out.push({ t: 'mc', sword: true, q: `${g.name} says: “${pick(g.lies)}” Which verse answers that?`, opts: [snip(ref), ...others.map(snip)], ex: `${ref}: “${text}”` });
  }
  return out;
}

const firstLine = t => t.split(/(?<=[.;!?])\s+/)[0].replace(/[;,]$/, ".");
GIANT_DEFS.forEach((g, i) => {
  TRIALS['g_' + g.id] = { id: 'g_' + g.id, giant: g, rank: 'shepherd', order: i, mode: 'strike', name: g.name, place: 'The Valley of Giants', ref: g.verses[0], hp: g.hp, hit: g.hit, par: g.par, bonus: 1, lessons: [],
    story: new RegExp(g.verses.map(r => r.split(/[:–]/)[0] + ':' + r.split(':')[1].split('–')[0]).join('|')), short: 'Rank 1 · Shepherd', art: () => personalGiantSVG(g), items: () => giantItems(g),
    verse: { ref: g.verses[0], text: firstLine(MEM_VERSES[g.verses[0]]) }, taunts: g.lies, hurt: g.hurt,
    winTitle: `${g.name} falls!`, winLine: `“${firstLine(MEM_VERSES[g.verses[0]])}” (${g.verses[0]})`, loseLine: g.lose };
});

const giantRec = id => (S.giants || {})[id] || { stars: 0, wins: 0 };
const starCount = bits => [0, 1, 2].filter(i => bits & (1 << i)).length;
const giantStars = () => GIANT_IDS.reduce((a, id) => a + starCount(giantRec(id).stars), 0);
const giantOpen = i => i === 0 || giantRec(GIANT_IDS[i - 1]).wins > 0 || S.unlockAll;
const starRow = bits => `<span class="gv-stars">${[0, 1, 2].map(i => `<i class="${bits & (1 << i) ? 'on' : ''}">${I.star}</i>`).join('')}</span>`;

// called by the trial engine when a giant falls
function giantResult(T, B) {
  S.giants = S.giants || {};
  const r = { ...giantRec(T.id) }, first = !r.wins, before = r.stars;
  const got = [true, B.courage >= 60, B.turn <= T.par], bits = got.reduce((a, g, i) => a | (g ? 1 << i : 0), 0);
  r.stars |= bits; r.wins++; r.best = Math.max(r.best || 0, Math.round(B.courage)); S.giants[T.id] = r;
  const fresh = starCount(r.stars) - starCount(before);
  let gems = (first ? 30 : 0) + fresh * 5;
  if (!gems) gems = trialRewardOK() ? 10 : 0;
  const chest = starCount(before) < 3 && starCount(r.stars) === 3;
  const crit = ['Defeat the giant', 'Finish with 60+ courage', `Win within ${T.par} answers (you took ${B.turn})`];
  const html = `<div class="gv-end">${starRow(bits)}<ul>${crit.map((c, i) => `<li class="${got[i] ? 'on' : ''}">${got[i] ? I.check : '·'} ${esc(c)}</li>`).join('')}</ul>${fresh && !first ? `<p class="gv-new">+${fresh} new star${fresh === 1 ? '' : 's'}!</p>` : ''}${chest ? '<p class="gv-new">All 3 stars! A Golden Chest is yours.</p>' : ''}</div>`;
  return { gems, html, chest, first };
}

function giantsCard() {
  const st = giantStars(), max = GIANT_IDS.length * 3;
  return `<div class="panel gv-entry"><div class="gv-e-art">${personalGiantSVG(GIANT_DEFS[0])}</div><div class="tr-e-txt"><span class="tr-new">New · Arena</span><b>The Valley of Giants</b><p class="sub">Face Worry, Fear and more with God’s Word. ${st ? `${st} of ${max} stars.` : 'Win stars to climb the ranks.'}</p><button class="btn small" id="gvGo" type="button">Enter the valley</button></div></div>`;
}
function giantsList() {
  const st = giantStars();
  sheet(`<h2 style="margin:0 0 2px">The Valley of Giants</h2><p class="sub" style="margin:0 0 10px">Every giant here is one people face in real life. Each falls to the verses that answer it. Questions from God’s Word hit twice as hard.</p>
    <div class="gv-rank"><b>Rank 1 · Shepherd</b><span><i class="gv-st1">${I.star}</i> ${st} / ${GIANT_IDS.length * 3}</span></div>
    <div class="tr-list">${GIANT_DEFS.map((g, i) => { const id = GIANT_IDS[i], rec = giantRec(id), open = giantOpen(i);
      return `<button class="tr-row gv-row ${open ? '' : 'locked'}" data-g="${id}" data-i="${i}" type="button"><span class="tr-row-art gv-art" style="--gc:${g.d}">${personalGiantSVG(g)}</span><span class="tr-row-txt"><b>${esc(g.name)}</b><small>${esc(g.verses.join(' · '))}</small>${open ? starRow(rec.stars) : `<em>${I.lock} Defeat ${esc(GIANT_DEFS[i - 1].name)} first</em>`}</span></button>` }).join('')}</div>
    <div class="gv-ladder">${GIANT_RANKS.slice(1).map((r, k) => `<div class="gv-step"><b>Rank ${k + 2} · ${r.n}</b><small>${I.lock} ${r.need} stars · coming soon</small></div>`).join('')}</div>
    <p class="sub" style="font-size:12.5px;margin:10px 0 0">Stars: ① win ② finish with 60+ courage ③ win within the giant’s answer count. All 3 stars on a giant opens a Golden Chest.</p>
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div>`, s => {
    $$('.gv-row', s).forEach(b => b.onclick = () => { SFX.tap(); if (b.classList.contains('locked')) { toast(`Defeat ${GIANT_DEFS[+b.dataset.i - 1].name} first`); return } closeSheet(); setTimeout(() => trialPick(b.dataset.g), 120) });
  });
}
{ const r0 = renderLeague; renderLeague = function () { const out = r0.apply(this, arguments); const after = $('#main .tr-entry') || $('#main .seg');
    if (after && !$('#gvGo')) { after.insertAdjacentHTML('afterend', giantsCard()); $('#gvGo').onclick = () => { SFX.tap(); giantsList() } } return out } }
// sync: keep every star either copy earned
{ const m0 = mergeState; mergeState = function (newer, older) { const r = m0(newer, older);
    if (newer && older && (newer.giants || older.giants)) { const t = { ...(older.giants || {}) };
      for (const [k, v] of Object.entries(newer.giants || {})) { const o = t[k] || {}; t[k] = { stars: (+v.stars || 0) | (+o.stars || 0), wins: Math.max(+v.wins || 0, +o.wins || 0), best: Math.max(+v.best || 0, +o.best || 0) } }
      r.giants = t }
    return r } }
