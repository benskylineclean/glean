/* ============ GOSPEL BOOK SIDE QUESTS: wire Matthew, Mark, Luke and John into the app ============
   The lessons come from the 27g*-*.js files (addBookPart). Each book becomes one side-quest track, grouped into units
   by each lesson's tier, and opens when Part 6 (The King Arrives) is finished. */
{
  const GOSPELS = {
    Matthew: { key: 'matthew', cls: ['g1', 'g2', 'g3', 'g4'], scene: 'mount', title: 'You walked through Matthew', line: 'The promised King has come, and He is with you always (Matthew 28:20).', badge: ['All Authority', 'Matthew 28:18'] },
    Mark: { key: 'mark', cls: ['g2', 'g3'], scene: 'tomb', title: 'You walked through Mark', line: 'The Son of Man came to serve and to give His life as a ransom for many (Mark 10:45).', badge: ['Truly the Son of God', 'Mark 15:39'] },
    Luke: { key: 'luke', cls: ['g3', 'g1', 'g4'], scene: 'village', title: 'You walked through Luke', line: 'The Son of Man came to seek and to save the lost (Luke 19:10).', badge: ['Seek and Save', 'Luke 19:10'] },
    John: { key: 'john', cls: ['g4', 'g1', 'g2'], scene: 'light', title: 'You walked through John', line: 'These are written so that you may believe that Jesus is the Christ, the Son of God (John 20:31).', badge: ['That You May Believe', 'John 20:31'] },
    // Old Testament and Acts–Romans side quests (27h*-*.js), same wiring
    Ruth: { key: 'ruth', ch: 'ru', cls: ['s4', 'g3'], scene: 'village', title: 'You walked through Ruth', line: 'Your people will be my people, and your God will be my God (Ruth 1:16).', badge: ['Under His Wings', 'Ruth 2:12'] },
    Psalm: { key: 'psalms', ch: 'ps', cls: ['s4', 'g4', 'g1'], scene: 'hills', title: 'You walked through the Psalms', line: 'Let everything that has breath praise the LORD (Psalm 150:6).', badge: ['A New Song', 'Psalm 40:3'] },
    Isaiah: { key: 'isaiah', ch: 'is', cls: ['s5', 'g2', 'g4'], scene: 'prophecy', title: 'You walked through Isaiah', line: 'He was pierced for our transgressions; by His stripes we are healed (Isaiah 53:5).', badge: ['Here Am I', 'Isaiah 6:8'] },
    Daniel: { key: 'daniel', ch: 'dn', cls: ['s5', 'g1', 'g4'], scene: 'exile', title: 'You walked through Daniel', line: 'His kingdom is an everlasting kingdom (Daniel 4:3).', badge: ['Dare to Be a Daniel', 'Daniel 6:10'] },
    Acts: { key: 'acts', ch: 'ac', cls: ['s7', 'g3', 'g2'], scene: 'pentecost', title: 'You walked through Acts', line: 'You will be My witnesses… to the ends of the earth (Acts 1:8).', badge: ['To the Ends of the Earth', 'Acts 1:8'] },
    Romans: { key: 'romans', ch: 'ro', cls: ['s7', 'g4', 'g1'], scene: 'light', title: 'You walked through Romans', line: 'Nothing can separate us from the love of God that is in Christ Jesus (Romans 8:39).', badge: ['No Condemnation', 'Romans 8:1'] },
  };
  for (const [book, G] of Object.entries(GOSPELS)) {
    const parts = BOOK_PARTS.filter(p => p.book === book); if (!parts.length) continue;
    const M = { lessons: [], reads: {}, responds: {}, verses: {}, verseNotes: {}, scenes: {}, cast: {} };
    for (const p of parts) {
      M.lessons.push(...(p.lessons || []));
      for (const k of ['reads', 'responds', 'verses', 'verseNotes', 'scenes']) Object.assign(M[k], p[k] || {});
      for (const [ch, ids] of Object.entries(p.cast || {})) M.cast[ch] = [...(M.cast[ch] || []), ...ids];
    }
    M.lessons.sort((a, b) => a.id - b.id);
    mergeModule(M);
    // a verse that ends a speech keeps its closing quote mark; drop it when the opening one is not in the verse
    for (const r of Object.keys(M.verses)) { const t = VERSES[r]; if (t && (t.match(/“/g) || []).length < (t.match(/”/g) || []).length) VERSES[r] = t.replace(/”([^”]*)$/, '$1'); const u = VERSES[r]; if (u && /’\s*$/.test(u) && !u.includes('‘')) VERSES[r] = u.replace(/’\s*$/, '') }
    const units = []; for (const l of M.lessons) { let u = units.find(x => x.tier === l.tier); if (!u) { u = { tier: l.tier, levels: [] }; units.push(u) } u.levels.push(l.id) }
    const U = units.map((u, i) => ({ n: i + 1, cls: G.cls[i % G.cls.length], title: `Unit ${i + 1} · ${u.tier}`, sub: M.lessons.filter(l => u.levels.includes(l.id)).map(l => l.title).join(', '),
      tier: u.tier, levels: u.levels, chest: { id: (G.ch || ({ matthew: 'mt', mark: 'mk', luke: 'lk', john: 'jn' })[G.key]) + (i + 1), tier: i === units.length - 1 ? 'legendary' : 'gold' } }));
    TRACK_UNITS[G.key] = () => U;
    TRACK_NAMES[G.key] = appName(book);
    TRACK_FINAL[G.key] = { scene: G.scene, title: G.title, line: G.line, places: () => [] };
    BOOK_TRACK[book] = G.key;
    TROPHIES.push({ sh: 'Journeys', id: G.key + 'bk', n: G.badge[0], d: `Finish the book of ${appName(book)}`, ref: G.badge[1], c: 'g', ic: 'book', t: () => trackDone(G.key) });
  }
  // the Trinity topic lives in John, right after the Prologue ("the Word was God")
  if (BOOK_TRACK.John && levelOf(2301)) TOPIC_HOME.trinity = { book: 'John', after: 2301 };
}
