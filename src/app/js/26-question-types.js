/* ============ NEW QUESTION TYPES ============
   refq   Which reference?    see a verse, pick where it is found (Match turned around)
   pairs  Speed pairs         tap matching pairs against the clock
   sort   Sort into groups    put each card in the right group
   list   Name them all       type as many as you can before time runs out
   tline  Place on the timeline   drop this lesson's event between other Story events
   speak  Say the verse       say it aloud; the phone listens and checks it. "Can't speak now" skips.
   Each is drawn inside the normal lesson screen and answered with the normal Check button. */
const QT_KICK = t => `<span class="kicker">${(L && L.bonus ? 'Golden Scroll · ' : '') + t}</span>`;
const qtEnable = v => { const c = $('#check'); if (c) c.disabled = !v };
const qtNorm = s => String(s).toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/* ---------- content: sorts, lists and pair sets, attached to Story lessons ---------- */
const QT_SORTS = {
  501: { q: 'Genesis 1: in days 1–3 God forms spaces. In days 4–6 He fills them. Sort what He made.', groups: ['Days 1–3 · God forms', 'Days 4–6 · God fills'],
    cards: [['Light, and day and night', 0], ['Sky and waters', 0], ['Dry land and plants', 0], ['Sun, moon and stars', 1], ['Birds and fish', 1], ['Animals and people', 1]],
    ex: 'Genesis 1:3–31. Day 1 light is filled by day 4 lights, day 2 sky and sea by day 5 birds and fish, day 3 land by day 6 animals and people.' },
  503: { q: 'Who said it in the garden?', groups: ['God', 'The serpent'],
    cards: [['“You will surely die.”', 0], ['“Where are you?”', 0], ['“He will crush your head.”', 0], ['“Did God really say…?”', 1], ['“You will not surely die.”', 1], ['“You will be like God.”', 1]],
    ex: 'Genesis 2:17; 3:9, 15 (God) and 3:1, 4–5 (the serpent). The serpent twisted God’s words; God kept His and made a promise.' },
  534: { q: 'Jesus summed up the Ten Commandments as love for God and love for neighbor. Sort them.', groups: ['Love God', 'Love your neighbor'], depth: 2,
    cards: [['No other gods', 0], ['No idols', 0], ['Honor God’s name', 0], ['Keep the Sabbath', 0], ['Honor your father and mother', 1], ['Do not murder', 1], ['Do not steal', 1], ['Do not lie', 1]],
    ex: 'Exodus 20:3–17; Matthew 22:37–40. The first commands are about God; the rest are about the people around us.' },
  1: { q: 'Which Gospel tells it? Sort the Christmas details.', groups: ['Luke', 'Matthew'], depth: 2,
    cards: [['Shepherds in the fields', 0], ['Laid in a manger', 0], ['A choir of angels', 0], ['Magi from the east', 1], ['A star that led them', 1], ['Escape to Egypt', 1]],
    ex: 'Luke 2:1–20 tells of the shepherds and the manger. Matthew 2:1–15 tells of the Magi, the star and the escape to Egypt.' },
  555: { q: 'Old Testament or New Testament? Sort the people.', groups: ['Old Testament', 'New Testament'],
    cards: [['Moses', 0], ['Ruth', 0], ['Elijah', 0], ['Daniel', 0], ['Peter', 1], ['Mary Magdalene', 1], ['Timothy', 1], ['Lydia', 1]],
    ex: 'Moses, Ruth, Elijah and Daniel lived before Jesus came. Peter, Mary Magdalene, Timothy and Lydia followed Him in the Gospels and Acts.' },
  575: { q: 'Galatians 5 contrasts the fruit of the Spirit with the works of the flesh. Sort them.', groups: ['Fruit of the Spirit', 'Works of the flesh'], depth: 2,
    cards: [['Love', 0], ['Patience', 0], ['Kindness', 0], ['Self-control', 0], ['Jealousy', 1], ['Fits of anger', 1], ['Selfish ambition', 1], ['Envy', 1]],
    ex: 'Galatians 5:19–23. The Spirit grows a new kind of life in God’s people, very different from what comes naturally.' },
};
// k: words that count for each answer (any one is enough)
const QT_LISTS = {
  534: { q: 'Name the Ten Commandments', unit: 'commandments', need: 6, ref: 'Exodus 20:3–17', depth: 2, items: [
    ['No other gods', ['other god', 'no god', 'one god', 'god first']], ['No idols', ['idol', 'image', 'statue', 'carved']], ['Do not misuse God’s name', ['name', 'vain', 'swear']],
    ['Keep the Sabbath holy', ['sabbath', 'rest', 'seventh']], ['Honor your father and mother', ['honor', 'honour', 'parent', 'father', 'mother']], ['Do not murder', ['murder', 'kill']],
    ['Do not commit adultery', ['adultery', 'adulter', 'faithful', 'marriage']], ['Do not steal', ['steal', 'theft']], ['Do not lie', ['lie', 'false witness', 'false', 'lying']], ['Do not covet', ['covet', 'want what', 'envy']]] },
  532: { q: 'Name the ten plagues of Egypt', unit: 'plagues', need: 6, ref: 'Exodus 7–12', depth: 2, items: [
    ['Water to blood', ['blood']], ['Frogs', ['frog']], ['Gnats', ['gnat', 'lice', 'mosquito']], ['Flies', ['fly', 'flies']], ['Livestock die', ['livestock', 'cattle', 'animal', 'pestilence']],
    ['Boils', ['boil', 'sore']], ['Hail', ['hail']], ['Locusts', ['locust', 'grasshopper']], ['Darkness', ['dark']], ['Death of the firstborn', ['firstborn', 'first born', 'death']]] },
  523: { q: 'Name the twelve sons of Jacob', unit: 'sons', need: 7, ref: 'Genesis 35:23–26', depth: 3, items: [
    ['Reuben', ['reuben']], ['Simeon', ['simeon']], ['Levi', ['levi']], ['Judah', ['judah']], ['Dan', ['dan']], ['Naphtali', ['naphtali']], ['Gad', ['gad']], ['Asher', ['asher']],
    ['Issachar', ['issachar']], ['Zebulun', ['zebulun']], ['Joseph', ['joseph']], ['Benjamin', ['benjamin']]] },
  3: { q: 'Name the twelve disciples', unit: 'disciples', need: 7, ref: 'Matthew 10:2–4', depth: 2, items: [
    ['Peter', ['peter', 'cephas', 'simon peter']], ['Andrew', ['andrew']], ['James, son of Zebedee', ['james']], ['John', ['john']], ['Philip', ['philip']], ['Bartholomew', ['bartholomew', 'nathanael', 'nathaniel']],
    ['Thomas', ['thomas']], ['Matthew', ['matthew', 'levi']], ['James, son of Alphaeus', ['james', 'alphaeus']], ['Thaddaeus', ['thaddaeus', 'thaddeus', 'jude', 'judas son of james']],
    ['Simon the Zealot', ['simon', 'zealot']], ['Judas Iscariot', ['judas', 'iscariot']]] },
  7: { q: 'Name the seven “I am” sayings in John', unit: 'sayings', need: 4, ref: 'John 6–15', depth: 2, items: [
    ['The bread of life', ['bread']], ['The light of the world', ['light']], ['The door (gate)', ['door', 'gate']], ['The good shepherd', ['shepherd']],
    ['The resurrection and the life', ['resurrection']], ['The way, the truth and the life', ['way', 'truth']], ['The true vine', ['vine']]] },
  571: { q: 'Name the fruit of the Spirit', unit: 'fruit', need: 6, ref: 'Galatians 5:22–23', depth: 2, items: [
    ['Love', ['love']], ['Joy', ['joy']], ['Peace', ['peace']], ['Patience', ['patien', 'longsuffering', 'forbearance']], ['Kindness', ['kind']], ['Goodness', ['good']],
    ['Faithfulness', ['faith']], ['Gentleness', ['gentle', 'meek']], ['Self-control', ['self', 'control', 'temperance']]] },
};
const QT_PAIRS = {
  505: { q: 'Who is it? Match each person to the story.', pairs: [['Adam', 'Named the animals'], ['Eve', 'Mother of all the living'], ['Cain', '“Am I my brother’s keeper?”'], ['Abel', 'Brought the best of his flock'], ['Noah', 'Built the ark']] },
  525: { q: 'Match each person to their story.', pairs: [['Abraham', 'Left home when God called'], ['Sarah', 'Laughed at the promise of a son'], ['Isaac', 'The son of the promise'], ['Jacob', 'Renamed Israel'], ['Joseph', 'Sold by his brothers']] },
  535: { q: 'Match each person to their story.', pairs: [['Moses', 'Met God at the burning bush'], ['Aaron', 'Spoke for Moses'], ['Miriam', 'Led the song by the sea'], ['Pharaoh', 'Would not let Israel go'], ['Joshua', 'Led Israel into the land']] },
  545: { q: 'Match each person to their story.', pairs: [['Samuel', 'Anointed David'], ['Saul', 'Israel’s first king'], ['David', 'Shepherd boy who became king'], ['Goliath', 'Giant from Gath'], ['Solomon', 'Built the temple']] },
  553: { q: 'Match each prophet to their story.', pairs: [['Elijah', 'Fire fell on Mount Carmel'], ['Daniel', 'Kept praying in the lions’ den'], ['Jeremiah', 'Wept over Jerusalem'], ['Isaiah', '“Here am I. Send me!”'], ['Nehemiah', 'Rebuilt Jerusalem’s walls']] },
  10: { q: 'Match each person to the Easter story.', pairs: [['Peter', 'Denied knowing Him three times'], ['Judas', 'Betrayed Him for silver'], ['Pilate', 'Washed his hands'], ['Joseph of Arimathea', 'Gave his own tomb'], ['Thomas', 'Wanted to see the nail marks']] },
  574: { q: 'Match each person to their story in Acts.', pairs: [['Peter', 'Preached at Pentecost'], ['Stephen', 'The first martyr'], ['Philip', 'Explained Isaiah to an Ethiopian'], ['Saul', 'Met Jesus on the Damascus road'], ['Lydia', 'A seller of purple cloth']] },
  585: { q: 'Match each picture in Revelation to its meaning.', pairs: [['The Lamb', 'Worthy to open the scroll'], ['Alpha and Omega', 'The beginning and the end'], ['New Jerusalem', 'The city coming down from heaven'], ['Tree of life', 'Leaves for healing the nations'], ['No more tears', 'God wipes every eye']] },
};

/* ---------- the Story in order, for timeline questions ---------- */
const storyOrder = () => TRACKS.flatMap((t, ai) => (t.play && TRACK_UNITS[t.play] ? trackLevels(t.play) : []).filter(id => id < 100000 && levelOf(id)).map(id => ({ id, ai })));

/* ---------- add the new types to lessons (once, at load) ---------- */
{
  const story = new Set(storyOrder().map(s => s.id));
  for (const lv of LEVELS) {
    if (!Array.isArray(lv.items)) continue;
    const vref = (lv.verses || [])[0], add = [], early = [];
    if (QT_SORTS[lv.id]) early.push({ t: 'sort', depth: QT_SORTS[lv.id].depth || 1, ...QT_SORTS[lv.id] });
    if (QT_PAIRS[lv.id]) early.push({ t: 'pairs', depth: 1, ...QT_PAIRS[lv.id] });
    if (QT_LISTS[lv.id]) add.push({ t: 'list', ...QT_LISTS[lv.id] });
    if (story.has(lv.id) && lv.id !== 501) add.push({ t: 'tline', lv: lv.id, depth: 2 });
    if (vref && VERSES[vref]) add.push({ t: 'refq', lv: lv.id, ref: vref, depth: 2 });
    // say the verse, right after the lesson's own verse steps (the first-letter step slots in before it)
    if (vref && VERSES[vref]) { let at = -1; lv.items.forEach((x, i) => { if (x.ref === vref && ['blank', 'build', 'type'].includes(x.t)) at = i });
      if (at >= 0) lv.items.splice(at + 1, 0, { t: 'speak', ref: vref, depth: 1 }) }
    if (early.length) lv.items.splice(Math.max(1, Math.floor(lv.items.length / 2)), 0, ...early);
    lv.items.push(...add);
  }
}

/* ---------- speaking: on for grown-ups, off for kids unless a parent turns it on; "Can't speak now" pauses it 15 min ---------- */
const getSR = () => window.SpeechRecognition || window.webkitSpeechRecognition;
const speakOn = () => !!getSR() && (S.speakOn != null ? S.speakOn : S.learner !== 'kid') && !(S.noSpeakUntil > Date.now());
{
  const orig = audFilter;
  audFilter = function (items, b) { return orig(items.filter(it => it.t !== 'speak' || speakOn()), b) };
}

/* ---------- drawing each type ---------- */
{
  const s0 = showItem;
  showItem = function () {
    const r = s0.apply(this, arguments), it = L && L.items[L.idx], body = $('#lb');
    if (!it || !body || !QT_DRAW[it.t]) return r;
    QT_DRAW[it.t](it, body);
    // kids hear the question read aloud, as on every other screen
    if (S.autoRead) { const sb = $('#lesson .say-btn'); if (sb) setTimeout(() => { if (sb.isConnected) sayText(sb.dataset.say) }, 350) }
    return r;
  };
}
const QT_DRAW = {
  refq(it, body) {
    const b = typeof ageBand === 'function' ? ageBand() : { opts: 4 };
    if (!it.order) {
      // prefer a verse learned in an earlier lesson, so this doubles as review
      const known = Object.keys(S.verses || {}).filter(r => VERSES[r] && r !== it.ref), ref = known.length && Math.random() < .6 ? pick(known) : it.ref;
      const book = ref.replace(/ \d+:.*$/, ''), others = Object.keys(VERSES).filter(r => r !== ref);
      const near = shuffle(others.filter(r => r.startsWith(book))), far = shuffle(others.filter(r => !r.startsWith(book)));
      it.ask = ref; it.order = shuffle([ref, ...near.concat(far).slice(0, Math.min(4, b.opts || 4) - 1)]);
    }
    body.innerHTML = `${QT_KICK('Which reference?')}${askQ({ q: 'Where is this verse found?' })}<div class="verse-card qt-verse">“${esc(VERSES[it.ask])}”</div>
      <div class="opts">${it.order.map((r, n) => `<button class="opt" data-r="${esc(r)}"><span class="k">${n + 1}</span>${esc(r)}</button>`).join('')}</div>`;
    let pickd = null;
    $$('.opt', body).forEach(o => o.onclick = () => { $$('.opt', body).forEach(x => x.classList.remove('sel')); o.classList.add('sel'); pickd = o.dataset.r; qtEnable(true); SFX.tap() });
    it.check = () => { const ok = pickd === it.ask; $$('.opt', body).forEach(o => { if (o.dataset.r === it.ask) o.classList.add('right'); else if (o.dataset.r === pickd) o.classList.add('wrong') }); return { ok, ans: it.ask } };
  },

  pairs(it, body) {
    const L2 = shuffle(it.pairs.map((p, i) => ({ t: p[0], i }))), R = shuffle(it.pairs.map((p, i) => ({ t: p[1], i })));
    body.innerHTML = `${QT_KICK('Speed pairs')}${askQ({ q: it.q })}<div class="qt-clock" id="qtClock"><span id="qtSec">0.0</span>s · <span id="qtMiss">0 misses</span></div>
      <div class="match qt-pairs"><div class="col">${L2.map(x => `<button class="mi ref" data-i="${x.i}">${esc(x.t)}</button>`).join('')}</div><div class="col">${R.map(x => `<button class="mi" data-j="${x.i}">${esc(x.t)}</button>`).join('')}</div></div>`;
    let sel = null, left = it.pairs.length, miss = 0, t0 = 0, iv = null, secs = 0;
    const tick = () => { secs = (performance.now() - t0) / 1000; const s = $('#qtSec'); if (s) s.textContent = secs.toFixed(1) };
    const start = () => { if (!t0) { t0 = performance.now(); iv = setInterval(tick, 100) } };
    L.cleanup = () => clearInterval(iv);
    const pickL = b => { start(); $$('.mi.ref', body).forEach(x => x.classList.remove('sel')); b.classList.add('sel'); sel = b; SFX.tap() };
    $$('.mi.ref', body).forEach(b => b.onclick = () => { if (!b.classList.contains('done')) pickL(b) });
    $$('.mi[data-j]', body).forEach(b => b.onclick = () => {
      if (b.classList.contains('done')) return; start();
      if (!sel) return;
      if (sel.dataset.i === b.dataset.j) { sel.classList.add('done'); b.classList.add('done'); sel.classList.remove('sel'); sel = null; SFX.coin();
        if (--left === 0) { clearInterval(iv); tick(); $('#qtClock').classList.add('done'); qtEnable(true) } }
      else { miss++; $('#qtMiss').textContent = miss + (miss === 1 ? ' miss' : ' misses'); b.classList.add('nope'); setTimeout(() => b.classList.remove('nope'), 400); SFX.wrong() }
    });
    it.check = () => { const key = 'p' + (L.level || it.q), best = (S.pairsBest || {})[key], fast = !best || secs < best;
      if (fast) { S.pairsBest = S.pairsBest || {}; S.pairsBest[key] = +secs.toFixed(1); save() }
      return { ok: miss <= 2, ans: '', note: `${secs.toFixed(1)} seconds, ${miss} miss${miss === 1 ? '' : 'es'}.${fast && best ? ' A new best!' : best ? ` Your best is ${best}s.` : ''}${miss > 2 ? ' Three or more misses counts as a retry.' : ''}` } };
  },

  sort(it, body) {
    if (!it.deck) it.deck = shuffle(it.cards.map((c, i) => i));
    const place = {}; let cur = 0;
    const draw = () => {
      const next = it.deck.find(i => place[i] == null);
      body.innerHTML = `${QT_KICK('Sort into groups')}${askQ({ q: it.q })}
        <div class="qt-sort-card ${next == null ? 'empty' : ''}">${next == null ? 'All sorted. Tap a card to move it, or Check.' : esc(it.cards[next][0])}</div>
        <div class="qt-groups" style="grid-template-columns:repeat(${it.groups.length},1fr)">${it.groups.map((g, gi) => `<div class="qt-group"><button class="btn ${gi ? 'ghost' : ''} block qt-gbtn" data-g="${gi}" ${next == null ? 'disabled' : ''}>${esc(g)}</button>
          <div class="qt-gcards">${it.deck.filter(i => place[i] === gi).map(i => `<button class="chip qt-placed" data-c="${i}">${esc(it.cards[i][0])}</button>`).join('')}</div></div>`).join('')}</div>`;
      cur = next;
      $$('.qt-gbtn', body).forEach(b => b.onclick = () => { if (cur == null) return; place[cur] = +b.dataset.g; SFX.tap(); draw() });
      $$('.qt-placed', body).forEach(c => c.onclick = () => { delete place[+c.dataset.c]; SFX.tap(); draw() });
      qtEnable(next == null);
    };
    draw();
    it.check = () => { let wrong = 0; $$('.qt-placed', body).forEach(c => { const i = +c.dataset.c, ok = it.cards[i][1] === place[i]; c.classList.add(ok ? 'right' : 'wrong'); if (!ok) wrong++ });
      const fix = it.cards.filter((c, i) => c[1] !== place[i]).map(c => `${c[0]} → ${it.groups[c[1]]}`).join(' · ');
      return { ok: !wrong, ans: wrong ? fix : '', note: wrong ? '' : 'Every card in the right group.' } };
  },

  list(it, body) {
    const found = new Set(), TIME = 90; let left = TIME, iv = null, done = false;
    body.innerHTML = `${QT_KICK('Name them all')}${askQ({ q: it.q })}
      <div class="qt-list-top"><span class="qt-count"><b id="qtFound">0</b> of ${it.items.length}</span><span class="qt-timer" id="qtT">1:30</span></div>
      <form class="qt-list-in" id="qtForm"><input class="field" id="qtIn" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="Type one, then press Enter" aria-label="Your answer"><button class="btn small" type="submit">Add</button></form>
      <div class="qt-slots">${it.items.map((x, i) => `<span class="qt-slot" data-s="${i}">${i + 1}</span>`).join('')}</div>
      <p class="sub qt-list-tip">Get ${it.need} or more to pass. Tap Check when you’re out of ideas.</p>`;
    const inp = $('#qtIn');
    const stop = () => { done = true; clearInterval(iv); inp.disabled = true; qtEnable(true) };
    const tickT = () => { left--; const t = $('#qtT'); if (!t) return clearInterval(iv); t.textContent = `${Math.floor(Math.max(0, left) / 60)}:${String(Math.max(0, left) % 60).padStart(2, '0')}`; t.classList.toggle('low', left <= 15); if (left <= 0) { stop(); toast('Time! Tap Check to see the ones you missed.') } };
    $('#qtForm').onsubmit = e => {
      e.preventDefault(); if (done) return; if (!iv) iv = setInterval(tickT, 1000);
      const a = qtNorm(inp.value); inp.value = ''; if (!a) return;
      const hit = it.items.findIndex((x, i) => !found.has(i) && x[1].some(k => a.includes(qtNorm(k))));
      if (hit < 0) { inp.classList.remove('shake'); void inp.offsetWidth; inp.classList.add('shake'); SFX.wrong(); return }
      found.add(hit); SFX.coin(); const s = $(`.qt-slot[data-s="${hit}"]`, body); s.textContent = it.items[hit][0]; s.classList.add('on');
      $('#qtFound').textContent = found.size; qtEnable(true); if (found.size === it.items.length) stop();
    };
    L.cleanup = () => clearInterval(iv);
    setTimeout(() => inp && inp.focus(), 60);
    it.check = () => { stop(); const missed = it.items.filter((x, i) => !found.has(i)).map(x => x[0]);
      $$('.qt-slot', body).forEach(s => { if (!s.classList.contains('on')) { s.textContent = it.items[+s.dataset.s][0]; s.classList.add('missed') } });
      return { ok: found.size >= it.need, ans: missed.length ? 'You missed: ' + missed.join(', ') : '', note: `${found.size} of ${it.items.length}. ${it.ref}.` } };
  },

  tline(it, body) {
    if (!it.anchors) {
      const all = storyOrder(), at = all.findIndex(s => s.id === it.lv); if (at < 0) return;
      const before = all.slice(0, at), after = all.slice(at + 1);
      // two events before, one after when there is one (prefer ones already learned)
      const pref = arr => { const d = arr.filter(s => S.done.includes(s.id)); return shuffle(d.length >= 2 ? d : arr) };
      let pickA = pref(before).slice(0, after.length ? 2 : 3).concat(after.length ? shuffle(after).slice(0, 1) : []);
      it.anchors = pickA.sort((a, b) => all.indexOf(a) - all.indexOf(b));
      it.answer = it.anchors.filter(a => all.indexOf(a) < at).length;
    }
    const me = levelOf(it.lv), card = s => { const l = levelOf(s.id); return `<b>${esc(l.title)}</b><small>${esc(TRACKS[s.ai].era)} · ${esc(l.sub || '')}</small>` };
    let gap = null;
    const draw = () => {
      body.innerHTML = `${QT_KICK('Place it on the timeline')}${askQ({ q: 'Where does this event go in the Story?' })}
        <div class="qt-event ${gap === null ? '' : 'placed'}"><span class="qt-ev-lab">${gap === null ? 'Place this event' : 'Placed below ↓'}</span><b>${esc(me.title)}</b><small>${esc(me.sub || '')}</small></div>
        <span class="qt-line-lab">The Story so far</span>
        <div class="qt-line">${it.anchors.map((a, k) => `${gapBtn(k)}<div class="qt-anchor">${card(a)}</div>`).join('')}${gapBtn(it.anchors.length)}</div>`;
      $$('.qt-gap', body).forEach(g => g.onclick = () => { gap = +g.dataset.g; SFX.tap(); draw(); qtEnable(true) });
    };
    const gapBtn = k => gap === k ? `<button class="qt-gap on" data-g="${k}"><span class="qt-ev-lab">Your event</span><b>${esc(me.title)}</b></button>` : `<button class="qt-gap" data-g="${k}" aria-label="Place ${esc(me.title)} here">+ Put “${esc(me.title)}” here</button>`;
    draw();
    it.check = () => { const ok = gap === it.answer; const g = $('.qt-gap.on', body); if (g) g.classList.add(ok ? 'right' : 'wrong');
      const list = it.anchors.map(a => levelOf(a.id).title); list.splice(it.answer, 0, '▶ ' + me.title);
      return { ok, ans: list.join(' → ') } };
  },

  speak(it, body) {
    const v = VERSES[it.ref], words = v.split(' ');
    body.innerHTML = `${QT_KICK('Say the verse')}${askQ({ q: `Say ${it.ref} out loud.` })}
      <div class="verse-card qt-say" id="qtSay">${words.map((w, i) => `<span class="qt-w" data-w="${i}">${esc(w)}</span>`).join(' ')}<span class="ref">${esc(it.ref)}</span></div>
      <button class="qt-mic" id="qtMic" type="button" aria-label="Start speaking"><svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8"/></svg></button>
      <p class="sub qt-say-tip" id="qtTip">Tap the microphone and say the verse. Tap again when you finish.</p>
      <label class="qt-hide"><input type="checkbox" id="qtHide"> Hide the words (from memory)</label>
      <button class="btn ghost block qt-skip" id="qtSkip" type="button">Can’t speak now</button>`;
    let rec = null, said = '', on = false, acc = 0, quiet = 0, cap = 0, kill = 0;
    const paint = () => { const got = qtNorm(said).split(' '); let j = 0, n = 0;
      $$('.qt-w', body).forEach((el, i) => { const w = qtNorm(words[i]); const k = got.indexOf(w, j); const hit = k >= 0 && k - j < 4; if (hit) { j = k + 1; n++ } el.classList.toggle('hit', hit) });
      return n / Math.max(1, words.length) };
    const finish = () => { clearTimeout(quiet); clearTimeout(cap); on = false; $('#qtMic') && $('#qtMic').classList.remove('on'); acc = accuracy(said, v);
      const tip = $('#qtTip'); if (tip) tip.textContent = said ? `Heard: “${said}”` : 'Didn’t catch that. Tap the microphone and try again.'; qtEnable(!!said) };
    // stop listening for sure: some phones (iPhone Safari) ignore stop() on a continuous recognizer, so abort if it hasn't ended soon
    const stopRec = () => { const r = rec; if (on) finish(); if (!r) return; rec = null; clearTimeout(kill);
      try { r.stop() } catch (e) {} kill = setTimeout(() => { try { r.abort() } catch (e) {} }, 1200) };
    const startRec = () => {
      let r; try { r = new (getSR())() } catch (e) { return toast('Speaking isn’t available on this device.') }
      rec = r; r.lang = 'en-US'; r.interimResults = true; r.continuous = true; said = '';
      r.onresult = e => { if (rec !== r) return; said = [...e.results].map(x => x[0].transcript).join(' ');
        // the whole verse heard: stop by itself. Otherwise stop after 3 quiet seconds.
        if (paint() >= .95) return stopRec(); clearTimeout(quiet); quiet = setTimeout(stopRec, 3000) };
      r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { const tip = $('#qtTip'); if (tip) tip.textContent = 'The microphone is blocked. Allow it in your browser, or tap “Can’t speak now”.' } };
      r.onend = () => { clearTimeout(kill); if (rec === r) { rec = null; if (on) finish() } };
      try { r.start(); on = true; $('#qtMic').classList.add('on'); $('#qtTip').textContent = 'Listening… tap again when you finish.'; SFX.tap();
        quiet = setTimeout(stopRec, 8000); cap = setTimeout(stopRec, 60000) } catch (e) { rec = null; finish() }
    };
    $('#qtMic').onclick = () => { if (on) { SFX.tap(); stopRec() } else startRec() };
    $('#qtHide').onchange = e => $('#qtSay').classList.toggle('hidden-words', e.target.checked);
    $('#qtSkip').onclick = () => { stopRec(); S.noSpeakUntil = Date.now() + 15 * 60 * 1000; save();
      L.items = L.items.filter((x, i) => i <= L.idx || x.t !== 'speak'); toast('No speaking for 15 minutes.'); next() };
    L.cleanup = () => { const r = rec; stopRec(); try { r && r.abort() } catch (e) {} };
    it.check = () => { stopRec(); $$('.qt-w', body).forEach(el => el.classList.add(el.classList.contains('hit') ? 'right' : 'miss'));
      return { ok: acc >= .75, ans: v, note: `${Math.round(acc * 100)}% of the words matched. 75% passes, since phones mishear some words.` } };
  },
};

/* ---------- Settings: a Speaking switch in "Who's learning" ---------- */
{
  const lc0 = learnerCard, bl0 = bindLearner;
  learnerCard = function () {
    const h = lc0.apply(this, arguments); if (!getSR()) return h;
    const on = S.speakOn != null ? S.speakOn : S.learner !== 'kid';
    return h.replace(/<\/div>\s*$/, `<button class="row lrn-row" id="lrnSpeak" role="switch" aria-checked="${on}"><span style="flex:1;text-align:left"><b>Say the verse</b><small>${S.learner === 'kid' ? 'Off for kids unless a parent turns it on. ' : ''}Glean listens while you say a verse aloud. Your browser turns speech into words; Glean never saves the recording.</small></span><span class="sw ${on ? 'on' : ''}"><i></i></span></button></div>`);
  };
  bindLearner = function () {
    const r = bl0.apply(this, arguments), b = $('#lrnSpeak');
    if (b) b.onclick = () => { const on = S.speakOn != null ? S.speakOn : S.learner !== 'kid'; S.speakOn = !on; S.noSpeakUntil = 0; save(); SFX.tap(); render() };
    return r;
  };
}
