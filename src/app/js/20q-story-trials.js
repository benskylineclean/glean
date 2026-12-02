/* ============ MORE STORY TRIALS: each one plays by the rules of its own story ============
   stand    The Serpent's Question (Creation): 10 right answers to stand firm; 3 wrong and the round is lost
   harvest  Seven Years of Famine (Promise): fill the storehouses in 7 good years, then make the grain last 7 lean ones
   march    The Walls of Jericho (Kingdom): 2 right answers make a lap; a wrong one sends you back to the lap's start
   bail     The Storm on Galilee (Jesus): waves fill the boat each turn; right answers bail it out. Jesus is never drawn.
   combo    Midnight in Philippi (Church): keep the song going; each right answer in a row lifts it higher
   The engine (trialBattle) hands a turn to TRIAL_MODES[mode] for these. */
const TRIAL_MODES = {
  stand: {
    how: 'Answer 10 questions right to stand firm on what God said. Three wrong answers and the serpent wins this round.',
    init: (B, T) => { B.hp = T.goal; B.strikes = 3 },
    bars: (B, T) => ({ top: (T.goal - B.hp) / T.goal * 100, topT: B.hp > 0 ? `Stood firm: ${T.goal - Math.max(0, B.hp)} of ${T.goal}` : 'You stood firm!', low: B.strikes / 3 * 100, lowT: `Strikes left: ${B.strikes}` }),
    right: (B, T, m, h, a) => { B.hp -= m; a.fx(m > 1 ? 'Stood firm ×2!' : 'Stood firm!', 'dmg'); a.shake('trGiant'); if (Math.random() < .5) a.say(pick(T.hurt)) },
    wrong: (B, T, a) => { if (B.shield) { B.shield--; a.fx('Blocked!', 'heal'); return } B.strikes--; a.fx('Strike!', 'ouch'); a.say(pick(T.taunts)); a.shake('trTeam') },
    tick: B => B.hp <= 0 ? 'win' : B.strikes <= 0 ? 'lose' : null,
    desc: p => p.kind === 'hit' ? 'Counts as one more right answer.' : p.kind === 'heal' ? 'Takes back one strike.' : '',
    power: (B, T, p) => { if (p.kind === 'hit') { B.hp = Math.max(1, B.hp - 1); return true } if (p.kind === 'heal') { B.strikes = Math.min(3, B.strikes + 1); return true } return false },
    faith: (B, T, a) => { B.hp = Math.max(1, B.hp - 2); B.shield += 1; a.fx('Resist, and he will flee!', 'pow') },
    left: B => `You stood firm with ${B.strikes} strike${B.strikes === 1 ? '' : 's'} to spare.`,
  },
  harvest: {
    how: 'Seven good years: right answers fill the storehouses. Then seven years of famine eat the grain. Make it last!',
    init: B => { B.grain = 0; B.year = 0 },
    bars: (B, T) => ({ top: B.year / 14 * 100, topT: B.year > 7 && B.grain <= 0 ? 'The grain ran out' : B.year >= 14 ? 'The famine is over!' : B.year >= 7 ? `Famine year ${B.year - 6} of 7` : `Year of plenty ${B.year + 1} of 7`, low: B.grain / T.full * 100, lowT: `Grain stored ${Math.max(0, Math.round(B.grain))}` }),
    right: (B, T, m, h, a) => { const n = (B.year < 7 ? a.dmg(h, 14) : 6) * m; B.grain += n; a.fx(`+${n} grain`, 'heal'); if (Math.random() < .5) a.say(pick(T.hurt)) },
    wrong: (B, T, a) => { if (B.year < 7) a.fx('A thin harvest', 'ouch'); else { B.grain -= 10; a.fx('−10 grain', 'ouch') } a.say(pick(T.taunts)) },
    tick: (B, T, ok, a) => {
      if (B.year >= 7) { if (B.shield) { B.shield--; a.fx('The storehouse holds!', 'heal') } else { B.grain -= T.eat; a.fx(`Famine: −${T.eat} grain`, 'ouch') } }
      B.year++; if (B.year > 7 && B.grain <= 0) return 'lose'; if (B.year >= 14) return 'win';
      if (B.year === 7) a.say('The seven good years are over. The famine begins.'); return null },
    desc: p => p.kind === 'hit' ? `Stores ${Math.round(p.v * .8)} extra grain.` : p.kind === 'heal' ? `Stores ${p.v} extra grain.` : p.kind === 'shield' ? `Skips the famine’s next ${p.v} meal${p.v === 1 ? '' : 's'}.` : '',
    power: (B, T, p) => { if (p.kind === 'hit') { B.grain += Math.round(p.v * .8); return true } if (p.kind === 'heal') { B.grain += p.v; return true } return false },
    faith: (B, T, a) => { B.grain += 40; a.fx('+40 grain: wisdom from God!', 'pow') },
    left: B => `${Math.round(B.grain)} grain left over. Many lives were saved.`,
    scene: (B, T, ov) => { const g = $('#trGrain', ov); if (g) { const h = Math.max(0, Math.min(1, B.grain / T.full)) * 60; g.setAttribute('y', 112 - h); g.setAttribute('height', h) } },
  },
  march: {
    how: 'March around Jericho. Two right answers make one lap; a wrong answer sends you back to the start of that lap. Seven laps, then shout!',
    init: B => { B.step = 0 },
    bars: B => ({ top: B.step / 14 * 100, topT: B.step >= 14 ? 'Shout!' : `Lap ${Math.floor(B.step / 2) + 1} of 7${B.step % 2 ? ' · halfway round' : ''}`, low: B.courage, lowT: `Courage ${Math.max(0, Math.round(B.courage))}` }),
    right: (B, T, m, h, a) => { B.step = Math.min(14, B.step + m); a.fx(m > 1 ? '+2 steps' : '+1 step', 'dmg'); if (B.step % 2 === 0 && Math.random() < .6) a.say(pick(T.hurt)) },
    wrong: (B, T, a) => { if (B.step % 2) { B.step--; a.fx('Back to the start of the lap', 'ouch') } a.hurt(T.hit) },
    tick: B => B.step >= 14 ? 'win' : B.courage <= 0 ? 'lose' : null,
    desc: p => p.kind === 'hit' ? 'One more step around the wall.' : '',
    power: (B, T, p) => { if (p.kind === 'hit') { B.step = Math.min(13, B.step + 1); return true } return false },
    faith: (B, T, a) => { B.step = Math.min(13, B.step - (B.step % 2) + 2); a.fx('A full lap!', 'pow') },
    left: B => `Seven laps, one great shout, and ${Math.max(0, Math.round(B.courage))} courage left.`,
    scene: (B, T, ov) => { const c = $('#trCrack', ov); if (c) c.setAttribute('opacity', (B.step / 14).toFixed(2)); const w = $('#trWallTop', ov); if (w && B.step >= 14) w.setAttribute('transform', 'translate(0 30) rotate(6 110 60)') },
  },
  bail: {
    how: 'Waves fill the boat every turn. Right answers bail water out; wrong answers let more in. Reach the other shore!',
    init: (B, T) => { B.water = 20; B.left = T.turns },
    bars: (B, T) => ({ top: (T.turns - B.left) / T.turns * 100, topT: B.water >= 100 ? 'The boat is swamped' : B.left > 0 ? `Other shore in ${B.left} question${B.left === 1 ? '' : 's'}` : 'Safe on the other shore!', low: B.water, lowT: `Water in the boat ${Math.round(B.water)}%` }),
    right: (B, T, m, h, a) => { const n = 12 * m; B.water = Math.max(0, B.water - n); a.fx(`Bailed −${n}`, 'heal'); if (Math.random() < .4) a.say(pick(T.hurt)) },
    wrong: (B, T, a) => { B.water += 10; a.fx('+10 water', 'ouch'); a.say(pick(T.taunts)); a.shake('trTeam') },
    tick: (B, T, ok, a) => { if (B.shield) { B.shield--; a.fx('The wave passes by!', 'heal') } else B.water += T.rise; B.left--;
      if (B.water >= 100) return 'lose'; if (B.left <= 0) return 'win'; return null },
    desc: p => p.kind === 'hit' || p.kind === 'heal' ? `Bails out ${Math.round(p.v * .6)} water.` : p.kind === 'shield' ? `Blocks the next ${p.v} wave${p.v === 1 ? '' : 's'}.` : '',
    power: (B, T, p) => { if (p.kind === 'hit' || p.kind === 'heal') { B.water = Math.max(0, B.water - Math.round(p.v * .6)); return true } return false },
    faith: (B, T, a) => { B.water = Math.max(0, B.water - 40); a.fx('The wind drops!', 'pow') },
    left: B => `Only ${Math.round(B.water)}% water in the boat.`,
    scene: (B, T, ov) => { const w = $('#trBoatW', ov); if (w) { const h = Math.min(1, B.water / 100) * 22; w.setAttribute('y', 112 - h); w.setAttribute('height', h) }
      const c = $('#trCalm', ov); if (c) c.setAttribute('opacity', B.left <= 0 ? 1 : 0); const s = $('#trWaves', ov); if (s && B.left <= 0) s.setAttribute('opacity', .25) },
  },
  combo: {
    how: 'Keep the song going! Each right answer in a row lifts the song higher. Fill it before the answers run out and the doors fly open.',
    init: (B, T) => { B.song = 0; B.chain = 0; B.top = 0; B.left = T.turns },
    bars: B => ({ top: B.song, topT: B.song >= 100 ? 'The doors fly open!' : `Song ${Math.round(B.song)}% · ${B.left} answer${B.left === 1 ? '' : 's'} left`, low: B.courage, lowT: `Courage ${Math.max(0, Math.round(B.courage))} · Streak ×${B.chain}` }),
    right: (B, T, m, h, a) => { B.chain++; B.top = Math.max(B.top, B.chain); const n = Math.min(24, 3 * B.chain) * m; B.song = Math.min(100, B.song + n); a.fx(`♪ +${n}`, 'dmg'); if (B.chain > 2) a.say(pick(T.hurt)) },
    wrong: (B, T, a) => { if (B.chain) a.fx('The song falters', 'ouch'); B.chain = 0; a.hurt(T.hit) },
    tick: B => { B.left--; if (B.song >= 100) return 'win'; if (B.courage <= 0 || B.left <= 0) return 'lose'; return null },
    desc: p => p.kind === 'hit' ? `Lifts the song ${Math.round(p.v * .5)}%.` : '',
    power: (B, T, p) => { if (p.kind === 'hit') { B.song = Math.min(99, B.song + Math.round(p.v * .5)); return true } return false },
    faith: (B, T, a) => { B.song = Math.min(99, B.song + 25); B.chain++; a.fx('Hymns at midnight!', 'pow') },
    left: B => `Your best streak was ×${B.top}.`,
    scene: (B, T, ov) => { const n = $('#trNotes', ov); if (n) n.setAttribute('opacity', (.15 + B.song / 100 * .85).toFixed(2)); const d = $('#trDoor', ov); if (d && B.song >= 100) d.setAttribute('transform', 'translate(40 0)') },
  },
};

function serpentSVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#CDEBC0"/><rect y="104" width="220" height="36" fill="#6DB55A"/>
    <rect x="98" y="54" width="22" height="64" rx="6" fill="#7A5A3A"/><circle cx="109" cy="44" r="38" fill="#3E8A3E"/><circle cx="80" cy="56" r="24" fill="#4E9A4A"/><circle cx="138" cy="56" r="24" fill="#4E9A4A"/>
    ${[[84, 40], [126, 34], [100, 62], [146, 60], [70, 64]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="#E0463C"/>`).join('')}
    <path d="M96 116 q26-8 4-22 q-20-12 6-24 q18-8 8-18" fill="none" stroke="#6E8A1E" stroke-width="7" stroke-linecap="round"/><ellipse cx="116" cy="50" rx="9" ry="6" fill="#7F9E24"/>
    <circle cx="119" cy="48" r="1.6" fill="#1A1A0A"/><path d="M125 51 l6 1 m-6-1 l6 -2" stroke="#C0302A" stroke-width="1.4" stroke-linecap="round"/></svg>`;
}
function granarySVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#F6E2A8"/><path d="M0 124 q110 -10 220 0 v16 H0z" fill="#3E86C4"/>
    <path d="M14 112 l16-30 l16 30z M174 112 l18-34 l18 34z" fill="#D9B86A"/>
    <path d="M66 112 v-56 q44-34 88 0 v56z" fill="#C9A46A" stroke="#7A5A1E" stroke-width="3"/><rect x="84" y="52" width="52" height="60" rx="4" fill="#5A3E1A"/>
    <rect id="trGrain" x="84" y="112" width="52" height="0" fill="#F3C94B"/><path d="M84 52 h52 v60 h-52z" fill="none" stroke="#7A5A1E" stroke-width="2"/>
    ${[0, 1, 2].map(i => `<path d="M${40 + i * 70} 132 q4-14 8 0 M${44 + i * 70} 132 v-16" stroke="#9C7A2A" stroke-width="2" fill="none"/>`).join('')}</svg>`;
}
function jerichoSVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#F3D9A0"/><rect y="108" width="220" height="32" fill="#D9B070"/>
    <g id="trWallTop"><rect x="30" y="40" width="160" height="70" fill="#C28A55" stroke="#7A4A20" stroke-width="3"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${32 + i * 20}" y="30" width="12" height="12" fill="#C28A55" stroke="#7A4A20" stroke-width="2"/>`).join('')}
      ${[0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<path d="M${40 + c * 40 + (r % 2) * 20} ${52 + r * 18} h28" stroke="#A06A38" stroke-width="2"/>`).join('')).join('')}</g>
    <path id="trCrack" opacity="0" d="M110 40 l-8 18 l10 10 l-12 18 l8 24 M70 46 l6 16 l-8 12 M150 50 l-6 14 l10 12" fill="none" stroke="#3A1E08" stroke-width="3" stroke-linecap="round"/>
    ${[0, 1, 2, 3, 4, 5].map(i => `<circle cx="${40 + i * 26}" cy="124" r="5" fill="${['#24508F', '#A8436B', '#5F6F2E', '#9A4A2C', '#E0C27A', '#4C8BE0'][i]}"/>`).join('')}<path d="M196 118 l14 -8 v14z" fill="#E0C27A"/></svg>`;
}
function stormSVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#2A3A55"/><path d="M0 0 h220 v40 q-60 14-110 0 t-110 0z" fill="#1A2438"/>
    <path d="M160 10 l-10 22 h10 l-12 24" fill="none" stroke="#FFE38A" stroke-width="3" stroke-linecap="round"/>
    <g id="trCalm" opacity="0">${[0, 1, 2, 3, 4, 5].map(i => `<path d="M110 0 L${30 + i * 32} 90" stroke="#FFF3B0" stroke-width="6" opacity=".35"/>`).join('')}<circle cx="110" cy="0" r="30" fill="#FFF3B0" opacity=".8"/></g>
    <path d="M50 90 h120 l-16 24 h-88z" fill="#8A5A30" stroke="#4A2A10" stroke-width="3"/><rect id="trBoatW" x="62" y="112" width="96" height="0" fill="#5FA8E0" opacity=".9"/>
    <path d="M110 90 v-44" stroke="#4A2A10" stroke-width="4"/><path d="M112 48 l30 30 h-30z" fill="#E8E0CC"/>
    <g id="trWaves">${[0, 1, 2].map(r => `<path d="M0 ${112 + r * 10} q14-12 28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0 t28 0" fill="none" stroke="#7CC0F2" stroke-width="4"/>`).join('')}</g></svg>`;
}
function prisonSVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><rect width="220" height="140" fill="#2A2234"/>${[0, 1, 2, 3].map(r => [0, 1, 2, 3, 4].map(c => `<rect x="${c * 46 + (r % 2) * 22}" y="${r * 30}" width="44" height="28" fill="#3A3048"/>`).join('')).join('')}
    <rect x="0" y="112" width="220" height="28" fill="#1E1828"/>
    <g id="trDoor"><rect x="140" y="34" width="56" height="78" fill="#4A4058"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${146 + i * 11} 34 v78" stroke="#8A8296" stroke-width="3"/>`).join('')}</g>
    <path d="M30 110 q10-10 0-20 q-10-10 0-20 M60 110 q10-10 0-20 q-10-10 0-20" fill="none" stroke="#8A8296" stroke-width="3" stroke-dasharray="4 3"/>
    <g id="trNotes" opacity=".15" fill="#FFE38A">${[[70, 44], [96, 26], [118, 52], [88, 66]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5"/><path d="M${x + 4} ${y} v-16 l8 4" stroke="#FFE38A" stroke-width="2.5" fill="none"/>`).join('')}</g>
    <circle cx="200" cy="18" r="10" fill="#E8E6F2" opacity=".7"/></svg>`;
}

Object.assign(TRIALS, {
  serpent: { id: 'serpent', mode: 'stand', name: 'The Serpent’s Question', place: 'The Garden of Eden', ref: 'Genesis 3', goal: 10, hp: 10, hit: 0, hero: 'eve', bonus: 1.5, lessons: [503], act: 'creation',
    story: /Genesis [23]|serpent|Eden|\bEve\b|Adam/, short: 'Stand firm on God’s Word', art: () => serpentSVG(),
    verse: { ref: 'James 4:7', text: 'Resist the devil, and he will flee from you.' },
    taunts: ['Did God really say that?', 'You will not surely die.', 'Just one bite.', 'God is holding out on you.'],
    hurt: ['Hiss… that is what He said.', 'You remembered His words!', 'Hsss. Annoying.', 'Stop quoting Him!'],
    winTitle: 'You stood firm!', winLine: '“Resist the devil, and he will flee from you” (James 4:7).', loseLine: 'Adam and Eve fell here, and God still came looking for them and promised a Rescuer (Genesis 3:9, 15). Try again.' },
  joseph: { id: 'joseph', mode: 'harvest', name: 'Seven Years of Famine', place: 'Egypt', ref: 'Genesis 41', hp: 14, hit: 0, eat: 24, full: 240, hero: 'josephg', bonus: 1.5, lessons: [525], act: 'promise',
    story: /Genesis (3[7-9]|4\d|50)|Joseph|Pharaoh|famine/, short: 'Store grain for the famine', art: () => granarySVG(),
    verse: { ref: 'Genesis 50:20', text: 'As for you, what you intended against me for evil, God intended for good…' },
    taunts: ['The Nile is low this year.', 'The cows look thin…', 'Is there any grain left?', 'The famine is spreading.'],
    hurt: ['The storehouses are filling!', 'Another full barn!', 'Bread for many!', 'Pharaoh is pleased.'],
    winTitle: 'Many lives saved!', winLine: '“God intended for good… to preserve the lives of many people” (Genesis 50:20).', loseLine: 'Joseph waited years in prison before God lifted him up (Genesis 39–41). Try again.' },
  jericho: { id: 'jericho', mode: 'march', name: 'The Walls of Jericho', place: 'Jericho', ref: 'Joshua 6', hp: 14, hit: 18, hero: 'joshua', bonus: 1.5, lessons: [541], act: 'kingdom',
    story: /Joshua [1-6]|Jericho|Rahab/, short: 'March seven laps, then shout', art: () => jerichoSVG(),
    verse: { ref: 'Hebrews 11:30', text: 'By faith the walls of Jericho fell, after the people had marched around them for seven days.' },
    taunts: ['Ha! Walking in circles?', 'These walls will never fall!', 'March all you like.', 'Is that a trumpet? Ha!'],
    hurt: ['Was that a crack?', 'The walls are… trembling?', 'Stop marching!', 'Why is it so quiet out there?'],
    winTitle: 'The walls fall!', winLine: '“The people gave a great shout, and the wall collapsed” (Joshua 6:20).', loseLine: 'Israel marched for seven days before anything happened (Joshua 6:15). Keep marching and try again.' },
  storm: { id: 'storm', mode: 'bail', name: 'The Storm on Galilee', place: 'The Sea of Galilee', ref: 'Mark 4', hp: 12, turns: 12, rise: 10, hit: 0, hero: 'peter', bonus: 1.5, lessons: [5], act: 'jesus',
    story: /Mark 4|Matthew 8|Luke 8|storm|Galilee|wind/, short: 'Keep the boat afloat', art: () => stormSVG(),
    verse: { ref: 'Mark 4:39', text: '“Silence!” He commanded. “Be still!” And the wind died down, and it was perfectly calm.' },
    taunts: ['A huge wave!', 'The boat is filling up!', 'The wind howls.', 'Water over the side!'],
    hurt: ['You bail fast!', 'The boat rides higher.', 'Keep bailing!', 'The wave slides past.'],
    winTitle: 'Perfectly calm!', winLine: '“Who is this, that even the wind and the sea obey Him?” (Mark 4:41).', loseLine: 'The disciples were afraid in the storm too, and Jesus was right there in the boat (Mark 4:38–40). Try again.' },
  midnight: { id: 'midnight', mode: 'combo', name: 'Midnight in Philippi', place: 'The prison in Philippi', ref: 'Acts 16', hp: 14, turns: 14, hit: 16, hero: 'paul', bonus: 1.5, lessons: [575], act: 'church',
    story: /Acts 16|Philippi|Silas|jailer|Lydia/, short: 'Keep the song going', art: () => prisonSVG(),
    verse: { ref: 'Acts 16:25', text: 'About midnight Paul and Silas were praying and singing hymns to God, and the other prisoners were listening to them.' },
    taunts: ['The chains are heavy.', 'It is so dark in here.', 'Your backs are bruised.', 'Who sings in a prison?'],
    hurt: ['The other prisoners are listening!', 'A hymn echoes off the walls.', 'The floor is trembling…', 'Louder!'],
    winTitle: 'The doors fly open!', winLine: '“At once all the doors flew open and everyone’s chains came loose” (Acts 16:26).', loseLine: 'Paul and Silas kept praying in the dark (Acts 16:25). Keep singing and try again.' },
});
// the story order, Eden to Philippi
TRIAL_ORDER.splice(0, TRIAL_ORDER.length, 'serpent', 'joseph', 'sea', 'jericho', 'goliath', 'lions', 'storm', 'midnight');

/* ---- the finale (New Creation): the whole story on one road ----
   gauntlet: four stages, each with an earlier trial's rules: stand firm, march on, weather the storm, then sing
   (three right in a row). Courage carries through. Reach the city and the gates open. Jesus is never drawn. */
const GAUNTLET = [
  { n: 'Stand firm', need: 3, intro: 'Stand firm on God’s Word!' },
  { n: 'March on', need: 4, intro: 'March on! A wrong answer sends you back a step.' },
  { n: 'Through the storm', need: 3, intro: 'A storm on the road! Each wave costs courage.' },
  { n: 'Sing!', need: 3, intro: 'Now sing! Three right answers in a row.' },
];
const G_TOTAL = GAUNTLET.reduce((a, g) => a + g.need, 0);
function gAdvance(B, T, n, a) {
  const st = GAUNTLET[B.stage]; if (!st) return;
  B.prog = Math.min(st.need, B.prog + n);
  if (B.prog >= st.need) { B.stage++; B.prog = 0; a.fx(`${st.n}: done!`, 'pow'); if (GAUNTLET[B.stage]) a.say(GAUNTLET[B.stage].intro) }
}
TRIAL_MODES.gauntlet = {
  how: 'The whole story on one road. Four stages, each with an earlier trial’s rules: stand firm, march on, weather the storm, then sing. Keep your courage to the end.',
  init: B => { B.stage = 0; B.prog = 0 },
  bars: B => { const done = GAUNTLET.slice(0, B.stage).reduce((a, g) => a + g.need, 0) + B.prog, st = GAUNTLET[B.stage];
    return { top: done / G_TOTAL * 100, topT: st ? `Stage ${B.stage + 1} of 4 · ${st.n} ${B.prog}/${st.need}${B.stage === 3 ? ' in a row' : ''}` : 'The gates open!', low: B.courage, lowT: `Courage ${Math.max(0, Math.round(B.courage))}` } },
  right: (B, T, m, h, a) => { const s = B.stage; gAdvance(B, T, s === 3 ? 1 : m, a); if (s === 2) { B.courage = Math.min(100, B.courage + 6); a.fx('+6 courage', 'heal') } else a.fx(m > 1 ? '+2 steps' : '+1 step', 'dmg') },
  wrong: (B, T, a) => { if (B.stage === 1 && B.prog) { B.prog--; a.fx('Back one step', 'ouch') } if (B.stage === 3 && B.prog) { B.prog = 0; a.fx('The song starts over', 'ouch') } a.hurt(T.hit) },
  tick: (B, T, ok, a) => {
    if (B.stage === 2) { if (B.shield) { B.shield--; a.fx('The wave passes by!', 'heal') } else { B.courage -= 8; a.fx('A wave hits! −8', 'ouch') } }
    return B.stage >= 4 ? 'win' : B.courage <= 0 ? 'lose' : null },
  desc: p => p.kind === 'hit' ? 'Moves you one step further along the road.' : '',
  power: (B, T, p, h) => { if (p.kind === 'hit') { const st = GAUNTLET[B.stage]; if (st && B.prog < st.need - 1) B.prog++; return true } return false },
  faith: (B, T, a) => { const st = GAUNTLET[B.stage]; if (st) B.prog = Math.min(st.need - 1, B.prog + 2); B.courage = Math.min(100, B.courage + 20); a.fx('“I make all things new!”', 'pow') },
  left: B => `You reached the city with ${Math.max(0, Math.round(B.courage))} courage left.`,
  scene: (B, T, ov) => { for (let i = 0; i < 4; i++) { const d = $('#trSt' + i, ov); if (d) d.setAttribute('fill', i < B.stage ? '#F3C94B' : i === B.stage ? '#FFF7D6' : '#5A6A8A') }
    const g = $('#trGates', ov); if (g && B.stage >= 4) { g.setAttribute('opacity', '0'); const l = $('#trCityLight', ov); if (l) l.setAttribute('opacity', '1') } },
};
function citySVG() {
  return `<svg class="tr-scene" viewBox="0 0 220 140" aria-hidden="true"><defs><linearGradient id="trSkyG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3A4E7A"/><stop offset="1" stop-color="#F2C58A"/></linearGradient></defs>
    <rect width="220" height="140" fill="url(#trSkyG)"/><path d="M0 120 q60-26 110-20 t110 0 v20 H0z" fill="#5E9F6A"/>
    <path d="M10 128 q40-6 60-18 t50-34" fill="none" stroke="#E8D6A8" stroke-width="6" stroke-linecap="round"/>
    ${[[24, 126], [62, 116], [92, 96], [112, 80]].map(([x, y], i) => `<circle id="trSt${i}" cx="${x}" cy="${y}" r="5" fill="${i ? '#5A6A8A' : '#FFF7D6'}" stroke="#2A3450" stroke-width="1.5"/>`).join('')}
    <g><rect x="120" y="34" width="84" height="52" fill="#F3D27A" stroke="#B8923A" stroke-width="2"/>${[0, 1, 2, 3, 4].map(i => `<rect x="${122 + i * 17}" y="24" width="12" height="12" fill="#F3D27A" stroke="#B8923A" stroke-width="2"/>`).join('')}
      <path d="M150 86 v-26 q12-14 24 0 v26z" fill="#FFF7D6"/><circle id="trCityLight" cx="162" cy="66" r="40" fill="#FFF7D6" opacity="0"/>
      <g id="trGates"><path d="M150 86 v-26 q12-14 24 0 v26z" fill="#E7C866" stroke="#B8923A" stroke-width="2"/><path d="M162 50 v36" stroke="#B8923A" stroke-width="2"/></g>
      <circle cx="130" cy="44" r="3" fill="#9FD3FF"/><circle cx="194" cy="44" r="3" fill="#9FD3FF"/></g>
    <path d="M198 118 q-4-12 0-22 q-10 2-12 -10 q12-4 18 6 q6-10 14-4 q-2 12-12 10 q4 10 0 20z" fill="#3E8A3E"/></svg>`;
}
TRIALS.finale = { id: 'finale', mode: 'gauntlet', name: 'The Road to the City', place: 'The New Jerusalem', ref: 'Revelation 21', hp: 13, hit: 16, hero: 'japost', bonus: 1.5, lessons: [585], act: 'newcreation',
  story: /Revelation|new heaven|new earth|New Jerusalem/, short: 'The whole story on one road', art: () => citySVG(),
  verse: { ref: 'Revelation 21:5', text: 'Behold, I make all things new.' },
  taunts: ['The road is long.', 'Turn back. It’s too far.', 'You will never make it.', 'Is the city even real?'],
  hurt: ['Hold fast!', 'The gates are shining!', 'Almost home!', 'Keep going!'],
  winTitle: 'The gates are open!', winLine: '“He will wipe away every tear from their eyes, and there will be no more death or mourning or crying or pain” (Revelation 21:4).',
  loseLine: 'John saw this vision while exiled on the island of Patmos (Revelation 1:9). The promise still stands: “Hold fast to what you have” (Revelation 3:11). Try again.' };
TRIAL_ORDER.push('finale');
