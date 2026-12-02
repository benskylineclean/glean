/* ============ THE VALLEY OF GIANTS: an arena of personal giants ============
   Not monsters: the everyday giants people actually face (Worry, Fear, Pride, Bitterness...).
   Each is beaten with the verses that answer it. Questions from God's Word hit twice as hard.
   Six ranks, Shepherd to Champion. Each higher rank adds a twist (a timer, only 2 heroes, fog).
   Each giant gives up to 3 stars:  ★ win   ★ finish with 60+ courage   ★ win within its answer count (par)
   Stars open the next rank. First win: talents. All 3 stars on a giant: a Golden Chest.
   Every week one giant returns as the League's Champion's Trial: score as high as you can in 12 answers,
   and every score adds to one League total (working together, never against each other). */
const GIANT_RANKS = [
  { id: 'shepherd', n: 'Shepherd', need: 0, twist: '' },
  { id: 'watchman', n: 'Watchman', need: 8, twist: 'Timer: 15 seconds a question', timer: 15 },
  { id: 'warrior', n: 'Warrior', need: 15, twist: 'Only 2 heroes', team: 2 },
  { id: 'judge', n: 'Judge', need: 22, twist: 'Fog: tap to see the answers', fog: true },
  { id: 'prophet', n: 'Prophet', need: 29, twist: 'Fog and a 12-second timer', fog: true, timer: 12 },
  { id: 'champion', n: 'Champion', need: 36, twist: 'Fog, a 10-second timer and only 2 heroes', fog: true, timer: 10, team: 2 },
];
const GIANT_DEFS = [
  { id: 'worry', rank: 0, name: 'Worry', hp: 180, hit: 14, par: 9, c: '#8E86B8', d: '#4E4775', verses: ['Philippians 4:6–7', '1 Peter 5:7', 'Matthew 11:28'],
    lies: ['What if everything goes wrong?', 'You should stay up and think about it some more.', 'You have to fix this all by yourself.', 'Nobody cares how heavy this is.'],
    hurt: ['Wait… you prayed about it?', 'Stop handing me over to God!', 'I feel… smaller.', 'Peace? Ugh. I hate peace.'],
    lose: 'Even Martha was “worried and upset about many things” (Luke 10:41). Bring it to God and try again.' },
  { id: 'fear', rank: 0, name: 'Fear', hp: 210, hit: 16, par: 10, c: '#3C4A78', d: '#1C2444', verses: ['Isaiah 41:10', 'John 14:27', 'Psalm 46:1'],
    lies: ['You are all alone in this.', 'Something terrible is coming.', 'Better hide. You are not strong enough.', 'Nobody will help you.'],
    hurt: ['Who turned on the light?', 'You are not alone?!', 'My shadow is shrinking!', 'Stop saying “Do not fear”!'],
    lose: 'Gideon was hiding in a winepress when God called him a mighty warrior (Judges 6:11–12). Try again.' },
  { id: 'discouragement', rank: 0, name: 'Discouragement', hp: 240, hit: 18, par: 11, c: '#5D8FB8', d: '#2C4E6E', verses: ['Joshua 1:9', 'Isaiah 40:31', 'Philippians 4:13'],
    lies: ['Why even try? It never works.', 'You are too tired to keep going.', 'Everyone else is doing better than you.', 'Just give up for today.'],
    hurt: ['Wings like eagles? No fair!', 'You are… getting up again?', 'Stop being strong and courageous!', 'Sigh. Fine. One more round.'],
    lose: 'Elijah sat under a tree and wanted to quit, and God gave him food and rest (1 Kings 19:4–8). Rest up and try again.' },
  { id: 'doubt', rank: 0, name: 'Doubt', hp: 270, hit: 20, par: 12, c: '#7E9A86', d: '#3E5747', verses: ['Proverbs 3:5–6', 'Hebrews 13:8', 'Psalm 119:105'],
    lies: ['Maybe God changed His mind about you.', 'Trust your own understanding instead.', 'How can you know any of it is true?', 'You can’t see the path, so there is no path.'],
    hurt: ['The same yesterday, today and forever? Hmm.', 'A lamp to your feet. I can’t hide in the dark now.', 'You are reading it again!', 'Stop trusting with all your heart!'],
    lose: 'Thomas doubted too, and Jesus met him with kindness (John 20:24–29). Try again.' },
  // ---- Rank 2 · Watchman ----
  { id: 'temptation', rank: 1, face: 'sly', name: 'Temptation', hp: 260, hit: 20, par: 12, c: '#C0607E', d: '#6E2A40', verses: ['1 Corinthians 10:13', 'James 4:7', 'Psalm 119:11'],
    lies: ['Just this once. Nobody will know.', 'You deserve it.', 'There is no way out of this one.'],
    hurt: ['A way of escape? Who told you?', 'Hey, stop running away!', 'You hid the Word in your heart?!'],
    lose: 'Joseph ran out of the room and left his cloak behind (Genesis 39:12). Sometimes winning means running. Try again.' },
  { id: 'loneliness', rank: 1, face: 'sad', name: 'Loneliness', hp: 280, hit: 20, par: 13, c: '#7C8FA8', d: '#3D4C60', verses: ['Deuteronomy 31:6', 'Psalm 34:18', 'Hebrews 13:5'],
    lies: ['Nobody even notices you.', 'You are on your own now.', 'God is too far away to care.'],
    hurt: ['“Never will I leave you”? Hmph.', 'Near to the brokenhearted? Ugh.', 'You have company?'],
    lose: 'Elijah thought he was the only one left, but God had seven thousand more (1 Kings 19:18). You are not alone. Try again.' },
  { id: 'anger', rank: 1, face: 'angry', name: 'Anger', hp: 300, hit: 22, par: 13, c: '#D9583C', d: '#7A2614', verses: ['James 1:19–20', 'Proverbs 15:1', 'Proverbs 16:32'],
    lies: ['Say it louder! They deserve it!', 'Get them back first.', 'Counting to ten is for losers.'],
    hurt: ['A gentle answer? I can’t work with that!', 'Slow to anger? SLOW?!', 'Stop listening so well!'],
    lose: 'Moses lost his temper and struck the rock (Numbers 20:10–12). God still loved him. Breathe and try again.' },
  // ---- Rank 3 · Warrior ----
  { id: 'pride', rank: 2, face: 'proud', name: 'Pride', hp: 280, hit: 22, par: 13, c: '#D4A93A', d: '#7A5A10', verses: ['Proverbs 16:18', 'James 4:6', 'Philippians 2:3'],
    lies: ['You did all this yourself.', 'You are better than them.', 'You never need help.'],
    hurt: ['Humble? Me? Never!', 'Wait, I’m falling?', 'Grace to the humble? Unfair!'],
    lose: 'King Nebuchadnezzar learned humility the hard way, then praised God (Daniel 4:37). Try again.' },
  { id: 'envy', rank: 2, face: 'sly', name: 'Envy', hp: 300, hit: 22, par: 14, c: '#6FA84A', d: '#2F5A1A', verses: ['Proverbs 14:30', 'Galatians 5:26', '1 Corinthians 13:4'],
    lies: ['They have it better than you.', 'Why do they get everything?', 'Be happy for them? Why?'],
    hurt: ['Love does not envy? Ouch.', 'You are… content?', 'Stop celebrating them!'],
    lose: 'Saul’s envy of David grew until it ruined him (1 Samuel 18:8–9). Jonathan chose love instead. Try again.' },
  { id: 'greed', rank: 2, face: 'proud', name: 'Greed', hp: 320, hit: 24, par: 14, c: '#B8913A', d: '#5E4510', verses: ['1 Timothy 6:10', 'Luke 12:15', 'Matthew 6:21'],
    lies: ['Just a little more and you will be happy.', 'Keep it all for yourself.', 'Your stuff is who you are.'],
    hurt: ['Treasure in heaven? Bah!', 'You gave it away?!', 'Life is more than things?'],
    lose: 'Zacchaeus gave half his goods to the poor and found real joy (Luke 19:8–9). Try again.' },
  // ---- Rank 4 · Judge ----
  { id: 'bitterness', rank: 3, face: 'angry', name: 'Bitterness', hp: 320, hit: 24, par: 14, c: '#7A6A3A', d: '#3A3010', verses: ['Ephesians 4:31–32', 'Hebrews 12:15', 'Colossians 3:13'],
    lies: ['Never forgive them.', 'Keep a list of what they did.', 'They don’t deserve mercy.'],
    hurt: ['Forgive?! You can’t mean it!', 'My roots are pulling up!', 'Kind and tenderhearted? Gross.'],
    lose: 'Joseph forgave the brothers who sold him (Genesis 50:19–21). Forgiveness takes practice. Try again.' },
  { id: 'shame', rank: 3, face: 'sad', name: 'Shame', hp: 340, hit: 24, par: 15, c: '#8A6A9E', d: '#43305A', verses: ['Romans 8:1', '1 John 1:9', 'Psalm 34:5'],
    lies: ['You are what you did.', 'God could never forgive that.', 'Hide. Don’t let anyone see.'],
    hurt: ['No condemnation? None at all?', 'Radiant with joy? Stop glowing!', 'Forgiven AND cleansed?'],
    lose: 'Peter denied Jesus three times, and Jesus restored him three times (John 21:15–17). Try again.' },
  { id: 'laziness', rank: 3, face: 'sad', name: 'Laziness', hp: 360, hit: 26, par: 16, c: '#A89A7C', d: '#5A4E36', verses: ['Proverbs 6:6', 'Colossians 3:23', 'Proverbs 13:4'],
    lies: ['Do it tomorrow.', 'Five more minutes…', 'Why bother? Nobody is watching.'],
    hurt: ['An ant? You’re listening to an ANT?', 'Whole being? So much effort…', 'Yawn… wait, you’re still going?'],
    lose: 'Nehemiah’s people finished the wall because they “worked with all their heart” (Nehemiah 4:6). Try again.' },
  // ---- Rank 5 · Prophet ----
  { id: 'lies', rank: 4, face: 'sly', name: 'Lies', hp: 360, hit: 26, par: 16, c: '#5A5A6E', d: '#26263A', verses: ['Ephesians 4:25', 'Proverbs 12:22', 'John 8:32'],
    lies: ['A little lie never hurt anyone.', 'Nobody can handle the truth.', 'Just say what they want to hear.'],
    hurt: ['The truth sets you free?! Run!', 'Speak truthfully? Ew.', 'Not the truth!'],
    lose: 'Ananias and Sapphira learned that lying to God never works (Acts 5:3–4). Truth wins. Try again.' },
  { id: 'grumbling', rank: 4, face: 'angry', name: 'Grumbling', hp: 380, hit: 26, par: 17, c: '#9E7A5A', d: '#4E3420', verses: ['Philippians 2:14', '1 Thessalonians 5:18', 'Psalm 118:24'],
    lies: ['This day is ruined.', 'Nothing ever goes right for you.', 'Complain. You’ll feel better.'],
    hurt: ['Give thanks? In THIS?', 'Rejoice and be glad? Hmph.', 'Stop being grateful!'],
    lose: 'Israel grumbled in the wilderness, and God still sent manna every morning (Exodus 16:2–4). Try again.' },
  { id: 'impatience', rank: 4, face: 'angry', name: 'Impatience', hp: 400, hit: 28, par: 18, c: '#E08A3A', d: '#7A3A0A', verses: ['Psalm 27:14', 'Galatians 6:9', 'Romans 12:12'],
    lies: ['Hurry! It has to happen now!', 'God is too slow.', 'Waiting is a waste of time.'],
    hurt: ['Wait patiently? Ugh, fine.', 'In due time? WHEN?', 'Stop being so calm!'],
    lose: 'Abraham and Sarah waited 25 years for Isaac (Genesis 21:1–5). God keeps His promises. Try again.' },
  // ---- Rank 6 · Champion ----
  { id: 'despair', rank: 5, face: 'sad', name: 'Despair', hp: 400, hit: 28, par: 18, c: '#3A4A5E', d: '#141E2E', verses: ['Psalm 42:11', 'Romans 15:13', 'Lamentations 3:22–23'],
    lies: ['It will never get better.', 'There is no hope left.', 'Even God has given up.'],
    hurt: ['New every morning? Again?!', 'Put your hope in God? No!', 'Overflow with hope? Stop it!'],
    lose: 'Jeremiah wept over a ruined city and still wrote “Great is Your faithfulness” (Lamentations 3:23). Try again.' },
  { id: 'hatred', rank: 5, face: 'angry', name: 'Hatred', hp: 420, hit: 30, par: 19, c: '#8E2A2A', d: '#3E0A0A', verses: ['Matthew 5:44', '1 John 4:20', 'Romans 12:21'],
    lies: ['Your enemies deserve your hate.', 'Evil must be paid back with evil.', 'Love is weakness.'],
    hurt: ['Pray for them?! For THEM?', 'Overcome with good? Impossible!', 'Love is winning…'],
    lose: 'Stephen prayed for the people who stoned him (Acts 7:60). Love is stronger. Try again.' },
  { id: 'unbelief', rank: 5, face: 'sly', name: 'Unbelief', hp: 440, hit: 30, par: 20, c: '#4E5A4A', d: '#1E261A', verses: ['Hebrews 11:6', 'Mark 9:24', 'Romans 10:17'],
    lies: ['None of this is real.', 'If you can’t see it, it isn’t true.', 'Faith is for children.'],
    hurt: ['“Help my unbelief”? That’s a prayer?!', 'Faith comes by hearing? Stop listening!', 'You believe it?'],
    lose: 'A worried father prayed “I do believe; help my unbelief!” and Jesus helped (Mark 9:24). Try again.' },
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
  }[g.id] || {
    angry: `<path d="M58 68 l18 8 M102 68 l-18 8" stroke="#1A0E0A" stroke-width="5" stroke-linecap="round"/><circle cx="68" cy="84" r="5" fill="#FFF7D6"/><circle cx="92" cy="84" r="5" fill="#FFF7D6"/><circle cx="68" cy="85" r="2.5" fill="#1A0E0A"/><circle cx="92" cy="85" r="2.5" fill="#1A0E0A"/>
      <rect x="64" y="102" width="32" height="12" rx="3" fill="#FFF7D6" stroke="#1A0E0A" stroke-width="2.5"/><path d="M72 102 v12 M80 102 v12 M88 102 v12" stroke="#1A0E0A" stroke-width="2"/><path d="M44 44 q-6-8 2-16 M116 44 q6-8 -2-16" stroke="${g.d}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    sly: `<path d="M58 82 q10-6 20 0 M84 82 q10-6 20 0" fill="none" stroke="#120E16" stroke-width="3.5" stroke-linecap="round"/><path d="M60 80 h16 M86 80 h16" stroke="#120E16" stroke-width="2"/><circle cx="70" cy="84" r="2.6" fill="#120E16"/><circle cx="94" cy="84" r="2.6" fill="#120E16"/>
      <path d="M64 104 q18 14 34 -6" fill="none" stroke="#120E16" stroke-width="3.5" stroke-linecap="round"/><path d="M58 70 l16 4 M104 66 l-14 6" stroke="${g.d}" stroke-width="4" stroke-linecap="round"/>`,
    sad: `<path d="M60 74 l14-4 M100 74 l-14-4" stroke="${g.d}" stroke-width="4" stroke-linecap="round"/><circle cx="68" cy="84" r="6" fill="#fff"/><circle cx="92" cy="84" r="6" fill="#fff"/><circle cx="68" cy="86" r="3" fill="#141018"/><circle cx="92" cy="86" r="3" fill="#141018"/>
      <path d="M66 112 q14-12 28 0" fill="none" stroke="#141018" stroke-width="3.5" stroke-linecap="round"/><path d="M62 92 q-3 8 0 12 q3-4 0-12z" fill="#9FD3FF"/>`,
    proud: `<path d="M58 80 q10 6 20 0 M84 80 q10 6 20 0" fill="none" stroke="#1E1406" stroke-width="3.5" stroke-linecap="round"/><path d="M68 104 q12 8 26 -2" fill="none" stroke="#1E1406" stroke-width="3.5" stroke-linecap="round"/>
      <path d="M52 34 l8 16 l10-14 l10 14 l10-14 l10 14 l8-16 v22 h-56z" fill="#F3C94B" stroke="${g.d}" stroke-width="2.5"/>`,
  }[g.face] || '';
  return `<svg class="tr-giant tr-pg" viewBox="0 0 160 210" aria-hidden="true">
    <ellipse cx="80" cy="204" rx="54" ry="6" fill="rgba(0,0,0,.25)"/>
    <path d="M40 120 q-28 26-16 66" fill="none" stroke="${g.c}" stroke-width="18" stroke-linecap="round"/><path d="M120 120 q28 26 16 66" fill="none" stroke="${g.c}" stroke-width="18" stroke-linecap="round"/>
    <path d="M30 202 q-10-74 8-124 q12-48 42-54 q30 6 42 54 q18 50 8 124z" fill="${g.c}" stroke="${g.d}" stroke-width="3"/>
    <path d="M44 196 q-4-50 8-90" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="6" stroke-linecap="round"/>
    ${face}
  </svg>`;
}

// verse questions, built fresh each run from the giant's own verses (Berean Standard Bible text)
const GV = r => GIANT_VERSES[r] || MEM_VERSES[r];
function giantItems(g) {
  const out = [], all = GIANT_DEFS.flatMap(x => x.verses).filter(r => GV(r));
  const words = t => (t.match(/[A-Za-z’']+/g) || []).filter(w => w.length >= 5 && !/^(which|their|there|those|these|every|shall|until)$/i.test(w));
  for (const ref of g.verses) {
    const text = GV(ref); if (!text) continue;
    // 1. fill in the missing word
    const part = text.split(/(?<=[.;?!])\s+/).find(x => words(x).length) || text;
    const w = pick(words(part)), pool = [...new Set(all.flatMap(r => words(GV(r))).filter(x => x.toLowerCase() !== w.toLowerCase()))];
    out.push({ t: 'mc', sword: true, q: `Fill in the missing word (${ref}): “${part.replace(new RegExp(`\\b${w}\\b`), '_____')}”`, opts: [w, ...shuffle(pool).slice(0, 3)], ex: `${ref}: “${text}”` });
    // 2. which verse answers the giant's lie?
    const others = shuffle(GIANT_DEFS.filter(x => x.id !== g.id)).map(x => pick(x.verses)).filter(r => GV(r)).slice(0, 3);
    const snip = r => `${r}: “${GV(r).split(' ').slice(0, 7).join(' ')}…”`;
    out.push({ t: 'mc', sword: true, q: `${g.name} says: “${pick(g.lies)}” Which verse answers that?`, opts: [snip(ref), ...others.map(snip)], ex: `${ref}: “${text}”` });
  }
  return out;
}

const firstLine = t => t.split(/(?<=[.;!?])\s+/)[0].replace(/[;,]$/, ".");
GIANT_DEFS.forEach((g, i) => {
  const R = GIANT_RANKS[g.rank];
  TRIALS['g_' + g.id] = { id: 'g_' + g.id, giant: g, rank: R.id, order: i, twist: R.twist, timer: R.timer, fog: R.fog, team: R.team, mode: 'strike', name: g.name, place: 'The Valley of Giants', ref: g.verses[0], hp: g.hp, hit: g.hit, par: g.par, bonus: 1, lessons: [],
    story: new RegExp(g.verses.map(r => r.split(/[:–]/)[0] + ':' + r.split(':')[1].split('–')[0]).join('|')), short: `Rank ${g.rank + 1} · ${R.n}`, art: () => personalGiantSVG(g), items: () => giantItems(g),
    verse: { ref: g.verses[0], text: firstLine(GV(g.verses[0])) }, taunts: g.lies, hurt: g.hurt,
    winTitle: `${g.name} falls!`, winLine: `“${firstLine(GV(g.verses[0]))}” (${g.verses[0]})`, loseLine: g.lose };
});

const giantRec = id => (S.giants || {})[id] || { stars: 0, wins: 0 };
const starCount = bits => [0, 1, 2].filter(i => bits & (1 << i)).length;
const giantStars = () => GIANT_IDS.reduce((a, id) => a + starCount(giantRec(id).stars), 0);
const rankOpen = k => giantStars() >= GIANT_RANKS[k].need || S.unlockAll;
const giantOpen = i => S.unlockAll || ((i === 0 || giantRec(GIANT_IDS[i - 1]).wins > 0) && rankOpen(GIANT_DEFS[i].rank));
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
  const st = giantStars(), max = GIANT_IDS.length * 3;
  const row = (g, i) => { const id = GIANT_IDS[i], rec = giantRec(id), open = giantOpen(i), prev = GIANT_DEFS[i - 1];
    const why = !rankOpen(g.rank) ? `Needs ${GIANT_RANKS[g.rank].need} stars` : `Defeat ${esc(prev ? prev.name : '')} first`;
    return `<button class="tr-row gv-row ${open ? '' : 'locked'}" data-g="${id}" data-i="${i}" type="button"><span class="tr-row-art gv-art">${personalGiantSVG(g)}</span><span class="tr-row-txt"><b>${esc(g.name)}</b><small>${esc(g.verses.join(' · '))}</small>${open ? starRow(rec.stars) : `<em>${I.lock} ${why}</em>`}</span></button>` };
  sheet(`<h2 style="margin:0 0 2px">The Valley of Giants</h2><p class="sub" style="margin:0 0 6px">Every giant here is one people face in real life. Each falls to the verses that answer it. Questions from God’s Word hit twice as hard.</p>
    <p class="gv-total"><i class="gv-st1">${I.star}</i> ${st} of ${max} stars</p>
    ${GIANT_RANKS.map((R, k) => { const open = rankOpen(k), list = GIANT_DEFS.map((g, i) => [g, i]).filter(([g]) => g.rank === k);
      const got = list.reduce((a, [, i]) => a + starCount(giantRec(GIANT_IDS[i]).stars), 0);
      return `<div class="gv-rank ${open ? '' : 'locked'}"><b>Rank ${k + 1} · ${R.n}</b><span>${open ? `${got} / ${list.length * 3}` : `${I.lock} ${R.need} stars`}</span></div>${R.twist ? `<p class="gv-twist">Twist: ${esc(R.twist)}</p>` : ''}
        <div class="tr-list">${list.map(([g, i]) => row(g, i)).join('')}</div>` }).join('')}
    <p class="sub" style="font-size:12.5px;margin:10px 0 0">Stars: ① win ② finish with 60+ courage ③ win within the giant’s answer count. All 3 stars on a giant opens a Golden Chest.</p>
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div>`, s => {
    $$('.gv-row', s).forEach(b => b.onclick = () => { SFX.tap(); if (b.classList.contains('locked')) { toast(b.querySelector('em').textContent.trim()); return } closeSheet(); setTimeout(() => trialPick(b.dataset.g), 120) });
  });
}

/* ---- the weekly Champion's Trial: one giant, one twist, 12 answers, a League-wide total ----
   League members are the prototype's sample players; their scores are simulated from the week number. */
const CH_TWISTS = [{ n: 'Fog', fog: true }, { n: 'Timer: 12 seconds', timer: 12 }, { n: 'Only 2 heroes', team: 2 }, { n: 'Fog and 2 heroes', fog: true, team: 2 }];
const CH_LIMIT = 12, CH_GOAL = 3300;
const weekNo = () => Math.floor((dayNum(now()) + 3) / 7);
const hashN = str => { let h = 7; for (const ch of str) h = (h * 31 + ch.charCodeAt(0)) >>> 0; return h };
function champWeek() {
  const w = weekNo(), g = GIANT_DEFS[hashN('giant' + w) % GIANT_DEFS.length], tw = CH_TWISTS[hashN('twist' + w) % CH_TWISTS.length];
  const dayIn = ((dayNum(now()) + 3) % 7 + 7) % 7;
  const others = LEAGUE.map(([n, c]) => { const full = 180 + hashN(n + w) % 260, start = hashN('d' + n + w) % 5; return { n, c, sc: dayIn >= start ? full : 0 } });
  const rec = S.champ && S.champ.w === w ? S.champ : { w, best: 0, plays: 0, claimed: false };
  const total = others.reduce((a, o) => a + o.sc, 0) + rec.best;
  return { w, g, tw, others, rec, total, done: total >= CH_GOAL, daysLeft: 6 - dayIn };
}
function champTrial() {
  const C = champWeek(), g = C.g;
  TRIALS.champion = { ...TRIALS['g_' + g.id], id: 'champion', mode: 'score', hp: 9999, limit: CH_LIMIT, target: 500, par: 99, giant: g,
    timer: C.tw.timer, fog: C.tw.fog, team: C.tw.team, twist: `This week: ${C.tw.n}`, short: 'Champion’s Trial',
    how: `Score as much as you can in ${CH_LIMIT} answers. Every point adds to your League’s total. Questions from God’s Word hit twice as hard.`,
    onScore: champScore };
  return C;
}
function champScore(sc) {
  const C = champWeek(), r = C.rec, first = !r.plays, beat = sc > r.best;
  r.plays++; if (beat) r.best = sc; S.champ = r;
  const C2 = champWeek();
  let gems = first ? 20 : beat && trialRewardOK() ? 10 : 0, chest = false;
  if (C2.done && !r.claimed) { r.claimed = true; chest = true }
  S.gems += gems; save();
  const pct = Math.min(100, C2.total / CH_GOAL * 100);
  return { good: beat, chest, html: `<p>${beat ? (first ? 'Your first score this week!' : 'A new best this week!') : `Your best this week is still ${r.best}.`} It counts toward the League total.</p>
    <div class="ch-goal"><div class="tr-bar"><i style="width:${pct}%"></i><span>League total ${C2.total} / ${CH_GOAL}</span></div></div>
    ${chest ? '<p class="gv-new">The League reached the goal together! A Golden Chest is yours.</p>' : C2.done ? '<p class="gv-new">Goal reached this week. Well done, League!</p>' : ''}
    ${gems ? `<p class="tr-reward">${I.gem}<b>+${gems} talents</b></p>` : ''}` };
}
function champCard() {
  const C = champWeek(), pct = Math.min(100, C.total / CH_GOAL * 100);
  return `<div class="panel ch-entry"><div class="ch-head"><span class="tr-new">Weekly · Together</span><b>Champion’s Trial: ${esc(C.g.name)}</b><small>Twist: ${esc(C.tw.n)} · ${C.daysLeft ? `${C.daysLeft} day${C.daysLeft === 1 ? '' : 's'} left` : 'last day'}</small></div>
    <div class="ch-row"><div class="gv-e-art">${personalGiantSVG(C.g)}</div><div class="ch-txt"><p class="sub">Score as much as you can in ${CH_LIMIT} answers. Everyone’s best adds up to one League total. Reach ${CH_GOAL} together and everyone gets a Golden Chest.</p>
      <div class="tr-bar ch-bar"><i style="width:${pct}%"></i><span>${C.total} / ${CH_GOAL}</span></div>
      <p class="ch-mine">Your best: <b>${C.rec.best || '—'}</b></p>
      <div class="ch-btns"><button class="btn small" id="chGo" type="button">${C.rec.plays ? 'Play again' : 'Take the trial'}</button><button class="btn small ghost" id="chWho" type="button">Scores</button></div></div></div></div>`;
}
function champBoard() {
  const C = champWeek(), rows = C.others.concat([{ n: 'You', c: 'var(--primary)', sc: C.rec.best, me: true }]).sort((a, b) => b.sc - a.sc);
  sheet(`<h2 style="margin:0 0 2px">Champion’s Trial</h2><p class="sub" style="margin:0 0 10px">${esc(C.g.name)} · ${esc(C.tw.n)}. Everyone adds to one total. Other players are sample data in the prototype.</p>
    <div class="tr-bar ch-bar" style="margin-bottom:10px"><i style="width:${Math.min(100, C.total / CH_GOAL * 100)}%"></i><span>League total ${C.total} / ${CH_GOAL}</span></div>
    <div class="panel" style="padding:8px">${rows.map(r => `<div class="lb-row ${r.me ? 'me' : ''}"><span class="lb-av" style="background:${r.c}">${esc(r.n.split(' ').map(x => x[0]).join(''))}</span><b>${esc(r.n)}</b><span class="lb-xp">${r.sc ? r.sc : 'Not yet'}</span></div>`).join('')}</div>
    <div class="list" style="margin-top:10px"><button class="btn ghost block" data-close type="button">Close</button></div>`);
}
{ const r0 = renderLeague; renderLeague = function () { const out = r0.apply(this, arguments); const after = $('#main .tr-entry') || $('#main .seg');
    if (after && !$('#gvGo')) { after.insertAdjacentHTML('afterend', champCard() + giantsCard()); $('#gvGo').onclick = () => { SFX.tap(); giantsList() }
      $('#chGo').onclick = () => { SFX.tap(); champTrial(); trialPick('champion') }; $('#chWho').onclick = () => { SFX.tap(); champBoard() } } return out } }
// sync: keep every star either copy earned
{ const m0 = mergeState; mergeState = function (newer, older) { const r = m0(newer, older);
    if (newer && older && (newer.giants || older.giants)) { const t = { ...(older.giants || {}) };
      for (const [k, v] of Object.entries(newer.giants || {})) { const o = t[k] || {}; t[k] = { stars: (+v.stars || 0) | (+o.stars || 0), wins: Math.max(+v.wins || 0, +o.wins || 0), best: Math.max(+v.best || 0, +o.best || 0) } }
      r.giants = t }
    if (newer && older && (newer.champ || older.champ)) { const a = newer.champ || {}, b = older.champ || {};
      r.champ = (+a.w || 0) !== (+b.w || 0) ? ((+a.w || 0) > (+b.w || 0) ? a : b) : { w: a.w, best: Math.max(+a.best || 0, +b.best || 0), plays: Math.max(+a.plays || 0, +b.plays || 0), claimed: !!(a.claimed || b.claimed) } }
    return r } }
