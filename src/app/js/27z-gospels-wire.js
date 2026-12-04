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
    Joshua: { key: 'joshua', ch: 'js', cls: ['s4', 'g1', 'g3'], scene: 'river', title: 'You walked through Joshua', line: 'As for me and my house, we will serve the LORD (Joshua 24:15).', badge: ['Strong and Courageous', 'Joshua 1:9'] },
    '1 Samuel': { key: 'samuel1', ch: 'sa', cls: ['s4', 'g2', 'g4'], scene: 'hills', title: 'You walked through 1 Samuel', line: 'Man sees the outward appearance, but the LORD sees the heart (1 Samuel 16:7).', badge: ['The Battle Is the LORD’s', '1 Samuel 17:47'] },
    Proverbs: { key: 'proverbs', ch: 'pr', cls: ['s4', 'g3', 'g1'], scene: 'palace', title: 'You walked through Proverbs', line: 'The fear of the LORD is the beginning of knowledge (Proverbs 1:7).', badge: ['Wise Heart', 'Proverbs 3:5'] },
    Jonah: { key: 'jonah', ch: 'jo', cls: ['s5', 'g2'], scene: 'storm', title: 'You walked through Jonah', line: 'Salvation is from the LORD! (Jonah 2:9).', badge: ['Second Chance', 'Jonah 3:1'] },
    Ephesians: { key: 'ephesians', ch: 'ep', cls: ['s7', 'g4', 'g2'], scene: 'light', title: 'You walked through Ephesians', line: 'For it is by grace you have been saved through faith (Ephesians 2:8).', badge: ['Armor of God', 'Ephesians 6:11'] },
    James: { key: 'james', ch: 'jm', cls: ['s7', 'g1', 'g3'], scene: 'village', title: 'You walked through James', line: 'Be doers of the word, and not hearers only (James 1:22).', badge: ['Doer of the Word', 'James 1:22'] },
    Judges: { key: 'judges', ch: 'jg', cls: ['s4', 'g3', 'g2'], scene: 'hills', title: 'You walked through Judges', line: 'The LORD is with you, O mighty man of valor (Judges 6:12).', badge: ['Mighty Man of Valor', 'Judges 6:12'] },
    Esther: { key: 'esther', ch: 'es', cls: ['s5', 'g4'], scene: 'palace', title: 'You walked through Esther', line: 'Who knows if perhaps you have come to the kingdom for such a time as this? (Esther 4:14)', badge: ['For Such a Time', 'Esther 4:14'] },
    '1 Corinthians': { key: 'cor1', ch: 'c1', cls: ['s7', 'g2', 'g1'], scene: 'village', title: 'You walked through 1 Corinthians', line: 'Thanks be to God, who gives us the victory through our Lord Jesus Christ! (1 Corinthians 15:57)', badge: ['The Greatest Is Love', '1 Corinthians 13:13'] },
    Philippians: { key: 'philippians', ch: 'ph', cls: ['s7', 'g3', 'g4'], scene: 'light', title: 'You walked through Philippians', line: 'I can do all things through Christ who gives me strength (Philippians 4:13).', badge: ['Joy in Christ', 'Philippians 4:4'] },
    '2 Timothy': { key: 'tim2', ch: 't2', cls: ['s7', 'g1'], scene: 'upper', title: 'You walked through 2 Timothy', line: 'I have fought the good fight, I have finished the race, I have kept the faith (2 Timothy 4:7).', badge: ['Kept the Faith', '2 Timothy 4:7'] },
    Revelation: { key: 'revelation', ch: 'rv', cls: ['s8', 'g4', 'g2'], scene: 'newcreation', title: 'You walked through Revelation', line: '“Behold, I make all things new” (Revelation 21:5).', badge: ['All Things New', 'Revelation 21:5'] },
    Leviticus: { key: 'leviticus', ch: 'lv', cls: ['s3', 'g4', 'g1'], scene: 'tabernacle', title: 'You walked through Leviticus', line: 'Be holy because I, the LORD your God, am holy (Leviticus 19:2).', badge: ['Be Holy', 'Leviticus 19:2'] },
    Numbers: { key: 'numbers', ch: 'nm', cls: ['s3', 'g3', 'g2'], scene: 'desert', title: 'You walked through Numbers', line: 'May the LORD bless you and keep you (Numbers 6:24).', badge: ['Blessed and Kept', 'Numbers 6:24'] },
    Deuteronomy: { key: 'deuteronomy', ch: 'dt', cls: ['s3', 'g1', 'g4'], scene: 'mount', title: 'You walked through Deuteronomy', line: 'He will never leave you nor forsake you (Deuteronomy 31:6).', badge: ['Love the LORD', 'Deuteronomy 6:5'] },
    Nehemiah: { key: 'nehemiah', ch: 'ne', cls: ['s5', 'g3'], scene: 'exile', title: 'You walked through Nehemiah', line: 'The joy of the LORD is your strength (Nehemiah 8:10).', badge: ['Rebuilder', 'Nehemiah 8:10'] },
    Galatians: { key: 'galatians', ch: 'ga', cls: ['s7', 'g2', 'g4'], scene: 'light', title: 'You walked through Galatians', line: 'Christ lives in me (Galatians 2:20).', badge: ['Fruit of the Spirit', 'Galatians 5:22'] },
    Hebrews: { key: 'hebrews', ch: 'hb', cls: ['s7', 'g4', 'g3'], scene: 'temple', title: 'You walked through Hebrews', line: 'Let us fix our eyes on Jesus, the author and perfecter of our faith (Hebrews 12:2).', badge: ['Eyes on Jesus', 'Hebrews 12:2'] },
    '2 Samuel': { key: 'samuel2', ch: 's2', cls: ['s4', 'g3', 'g1'], scene: 'palace', title: 'You walked through 2 Samuel', line: 'The LORD is my rock, my fortress, and my deliverer (2 Samuel 22:2).', badge: ['Throne Forever', '2 Samuel 7:16'] },
    '1 Kings': { key: 'kings1', ch: 'k1', cls: ['s4', 'g1', 'g4'], scene: 'temple', title: 'You walked through 1 Kings', line: 'The LORD, He is God! (1 Kings 18:39).', badge: ['Fire on Carmel', '1 Kings 18:39'] },
    Jeremiah: { key: 'jeremiah', ch: 'jr', cls: ['s5', 'g4', 'g2'], scene: 'prophecy', title: 'You walked through Jeremiah', line: 'I know the plans I have for you, declares the LORD (Jeremiah 29:11).', badge: ['New Covenant', 'Jeremiah 31:33'] },
    Colossians: { key: 'colossians', ch: 'co', cls: ['s7', 'g3', 'g2'], scene: 'light', title: 'You walked through Colossians', line: 'In Him all things hold together (Colossians 1:17).', badge: ['Christ Above All', 'Colossians 1:17'] },
    '1 Peter': { key: 'peter1', ch: 'p1', cls: ['s7', 'g1', 'g3'], scene: 'lake', title: 'You walked through 1 Peter', line: 'Cast all your anxiety on Him, because He cares for you (1 Peter 5:7).', badge: ['Living Hope', '1 Peter 1:3'] },
    '1 John': { key: 'john1', ch: 'j1', cls: ['s7', 'g2', 'g4'], scene: 'light', title: 'You walked through 1 John', line: 'We love because He first loved us (1 John 4:19).', badge: ['God Is Love', '1 John 4:8'] },
    '2 Kings': { key: 'kings2', ch: 'k2', cls: ['s4', 'g2', 'g3'], scene: 'hills', title: 'You walked through 2 Kings', line: 'Those who are with us are more than those who are with them (2 Kings 6:16).', badge: ['Chariots of Fire', '2 Kings 6:17'] },
    Ecclesiastes: { key: 'ecclesiastes', ch: 'ec', cls: ['s4', 'g4', 'g1'], scene: 'palace', title: 'You walked through Ecclesiastes', line: 'To everything there is a season, and a time for every purpose under heaven (Ecclesiastes 3:1).', badge: ['The Whole Duty', 'Ecclesiastes 12:13'] },
    Ezekiel: { key: 'ezekiel', ch: 'ez', cls: ['s5', 'g1', 'g2'], scene: 'exile', title: 'You walked through Ezekiel', line: 'I will give you a new heart and put a new spirit within you (Ezekiel 36:26).', badge: ['Dry Bones Live', 'Ezekiel 37:4'] },
    '2 Corinthians': { key: 'cor2', ch: 'c2', cls: ['s7', 'g4', 'g2'], scene: 'light', title: 'You walked through 2 Corinthians', line: 'My grace is sufficient for you, for My power is perfected in weakness (2 Corinthians 12:9).', badge: ['New Creation', '2 Corinthians 5:17'] },
    '1 Thessalonians': { key: 'thess1', ch: 'th', cls: ['s7', 'g3', 'g4'], scene: 'newcreation', title: 'You walked through 1 Thessalonians', line: 'Rejoice at all times. Pray without ceasing (1 Thessalonians 5:16–17).', badge: ['The Trumpet of God', '1 Thessalonians 4:16'] },
    '1 Timothy': { key: 'tim1', ch: 't1', cls: ['s7', 'g2', 'g1'], scene: 'upper', title: 'You walked through 1 Timothy', line: 'Christ Jesus came into the world to save sinners (1 Timothy 1:15).', badge: ['An Example', '1 Timothy 4:12'] },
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
  // the Resurrection topic sits after 1 Corinthians 15:1–34 ("of first importance"); the Bible topic after 2 Timothy 3 ("God-breathed")
  if (BOOK_TRACK['1 Corinthians'] && levelOf(3807)) TOPIC_HOME.resurrection = { book: '1 Corinthians', after: 3807 };
  if (BOOK_TRACK['2 Timothy'] && levelOf(4003)) TOPIC_HOME.bible = { book: '2 Timothy', after: 4003 };
}
