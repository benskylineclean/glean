/* ============ BELIEFS: The Age of the Earth (631–634) ============
   A topic on the Genesis timeline, right after "Creation". It lays out the main Christian views side by side and does not
   pick a winner: what all agree Genesis teaches, the young earth view, the old earth views, and how to hold the
   question with humility. Scripture quotations: Berean Standard Bible (public domain). */
const AGE = (() => {
const T = "Why It’s True · The Age of the Earth";
const lessons = [
// ───────────────────────── 631 ─────────────────────────
{ id:631, title:"What Everyone Agrees On", sub:"Before the debate: what Genesis 1 clearly teaches",
  tier:T, verses:["Hebrews 11:3"], items:[
  mc("What does Genesis 1:1 say God did “in the beginning”?",
    ["Created the heavens and the earth","Shaped a world that was already there","Fought other gods for control of the earth","Rested from His work"],
    "Genesis 1:1. Every Christian view of the earth’s age starts here: God is the Creator of everything, and nothing exists apart from Him."),
  mcN("Hebrews 11:3 says the universe was formed at God’s command. What was it made from?",
    ["Not from anything visible","From the bodies of defeated gods","From matter that had always existed","From the sea"],
    "Hebrews 11:3: “what is seen was not made out of what was visible.” Christians call this creation out of nothing. Young earth and old earth believers both hold it.",
    ["Ancient Babylonian myths told of the world made from a defeated god’s body. Genesis is completely different: God simply speaks.","The Bible teaches that only God is eternal (Psalm 90:2). Matter had a beginning.","In Genesis 1:2 the waters are part of creation, not something older than God."]),
  tf("Young earth and old earth Christians disagree about whether God created the world.", false,
    "They agree that God created everything (Genesis 1:1; John 1:3). The disagreement is about timing: how long ago, and how to read the six days."),
  mc("What does God say about His finished creation in Genesis 1:31?",
    ["It was very good","It was a good first try","It was too small","It was not finished yet"],
    "Genesis 1:31. Creation is good, not evil or accidental. That is common ground for every view."),
  mc("What makes humans different from the rest of creation in Genesis 1:27?",
    ["They are made in God’s image","They were made first","They were made from light","They were made without a purpose"],
    "Genesis 1:27. Every person bears God’s image, whatever view of the earth’s age someone holds. That is why every life has worth."),
  mc("Which question is the age-of-the-earth debate really about?",
    ["How long ago God created, and how to read the six days","Whether God exists at all","Whether the Bible matters","Whether Jesus is Lord"],
    "Christians who love the Bible land in different places on this question. It is a real and interesting debate, but it is not about the core of the faith."),
  explainQ("A friend asks, “Do Christians have to choose between the Bible and science?” What is a good first answer?",
    ["Christians agree God made everything; they differ on how long ago, and they study both Scripture and creation to find out","Yes, you must ignore all science to believe the Bible","No, because the Bible says nothing true about the world","Christians have never thought carefully about it"],
    "Psalm 19:1 says the heavens declare God’s glory. Many Christians speak of “two books”: God’s Word and God’s world. Both come from the same God, so Christians study both."),
  build("Hebrews 11:3")
]},
// ───────────────────────── 632 ─────────────────────────
{ id:632, title:"The Young Earth View", sub:"Six ordinary days, a few thousand years ago",
  tier:T, verses:["Exodus 20:11"], items:[
  mc("In the young earth view, how long were the days of Genesis 1?",
    ["Ordinary days of about 24 hours","Millions of years each","Days with no length at all","Exactly 1,000 years each"],
    "Young earth creationists read the days as ordinary days. They point out that each day has “evening and morning” (Genesis 1:5), the normal way to mark a day."),
  mc("Roughly how old do young earth creationists believe the earth is?",
    ["About 6,000 to 10,000 years","About 4.5 billion years","About 1 million years","No one has ever estimated it"],
    "Adding up the ages in the genealogies of Genesis 5 and 11 and the later history of Israel gives a few thousand years. Archbishop James Ussher famously did this in the 1600s."),
  mcN("Which verse do young earth Christians often point to, where God links the creation week to Israel’s week?",
    ["Exodus 20:11","Psalm 90:4","Job 38:4","Hebrews 11:3"],
    "Exodus 20:11: “For in six days the LORD made the heavens and the earth… but on the seventh day He rested.” Israel worked six days and rested one, just as God did. Young earth readers say this only makes sense if the days were ordinary days.",
    ["Psalm 90:4 (“a thousand years in Your sight are like a day”) is often used by old earth readers.","Job 38:4 is about our limits, not the length of days.","Hebrews 11:3 is about creation out of nothing, which every view holds."]),
  tf("Many young earth Christians believe animal death came into the world only after Adam’s sin.", true,
    "They read Romans 5:12 (“sin entered the world through one man, and death through sin”) and Genesis 1:30 (plants given for food) as showing a world without death before the fall. Old earth Christians usually read Romans 5:12 as speaking of human death."),
  mc("How do young earth creationists usually explain rock layers and fossils?",
    ["Mostly through the worldwide flood of Noah’s day","Through millions of years of slow change","They say fossils are fake","They say rocks cannot be studied"],
    "This view is called flood geology. It sees the flood of Genesis 6–9 as a huge event that laid down many rock layers quickly. Groups such as Answers in Genesis teach this view."),
  mc("What do young earth Christians say is the main strength of their view?",
    ["It takes the plainest reading of Genesis","It agrees with most scientists","It avoids the flood","It needs no Bible at all"],
    "Supporters say that an ordinary reader of Genesis would take the days as ordinary days. Most church leaders through history read them that way too."),
  objQ("Scientists say the universe is billions of years old, so the Bible must be wrong.",
    "How would a young earth Christian answer?",
    ["Dating methods rest on assumptions about the past, and God’s Word is the surer guide","Science is always evil and should be ignored","The Bible does not really mean anything in Genesis","They would agree the Bible is wrong"],
    "Young earth Christians argue that dating methods assume steady rates over time, and that a worldwide flood or God’s creating a mature world could change the picture. Old earth Christians answer differently, which is the next lesson."),
  blank("Exodus 20:11", ["six","seventh","holy"], ["forty","first","old"])
]},
// ───────────────────────── 633 ─────────────────────────
{ id:633, title:"The Old Earth Views", sub:"Long ages, and different ways to read the days",
  tier:T, verses:["Psalm 19:1"], items:[
  mc("Old earth Christians accept the scientific age of the earth. About how old is that?",
    ["About 4.5 billion years","About 6,000 years","About 100,000 years","About 1 trillion years"],
    "Most scientists date the earth at about 4.5 billion years and the universe at about 13.8 billion. Old earth Christians believe God made the world over that long span."),
  mcN("The day-age view reads each “day” of Genesis 1 as what?",
    ["A long age of time","An ordinary 24-hour day","A day in heaven only","A day that never ended"],
    "The Hebrew word for day, yom, can mean a long period, as in “the day the LORD God made the earth and the heavens” (Genesis 2:4), which covers the whole week. Groups such as Reasons to Believe hold this view.",
    ["That is the young earth reading.","Genesis 1 describes days on earth, with light, land and sea.","Some do note the seventh day has no “evening and morning,” but the view is about long ages for all the days."]),
  mc("Which verse do old earth Christians often quote about God and time?",
    ["“With the Lord a day is like a thousand years” (2 Peter 3:8)","“In six days the LORD made the heavens” (Exodus 20:11)","“The LORD is One” (Deuteronomy 6:4)","“Jesus wept” (John 11:35)"],
    "2 Peter 3:8 and Psalm 90:4 show that God is not bound by time as we are. Young earth readers answer that these verses are about God’s patience, not the length of the creation days."),
  mc("The framework view sees the six days as a pattern. Days 1–3 form the world’s spaces. What do days 4–6 do?",
    ["Fill those spaces","Destroy those spaces","Repeat days 1–3 exactly","Describe heaven"],
    "Day 1 light, day 4 sun, moon and stars. Day 2 sky and sea, day 5 birds and fish. Day 3 land, day 6 animals and people. The framework view says Genesis 1 is a carefully ordered picture of creation, not a stopwatch."),
  tf("The idea that the creation days might not be ordinary days was invented only after modern science.", false,
    "Augustine, around AD 400, suggested God may have created everything at once and that the days were a way of teaching it (The Literal Meaning of Genesis). Others in the early church read them as ordinary days, so Christians have discussed this for a long time."),
  mc("How do old earth Christians usually read the flood of Noah?",
    ["Many see it as a real flood covering the world of that time, not shaping all rock layers","As a myth with no history","As shaping every fossil on earth","They never discuss it"],
    "Many old earth Christians see the flood as a real, regional event that covered the world Noah knew. Young earth Christians see it as global and as the cause of most rock layers."),
  mc("What do old earth Christians say is the main strength of their view?",
    ["God’s world and God’s Word cannot truly disagree, and the world looks very old","It needs no faith","It ignores Genesis","It denies God created"],
    "Psalm 19:1 says “the heavens declare the glory of God.” Old earth Christians believe the evidence in creation (starlight, rock layers, dating methods) is God’s own testimony and fits a careful reading of Genesis."),
  build("Psalm 19:1")
]},
// ───────────────────────── 634 ─────────────────────────
{ id:634, title:"Holding It with Humility", sub:"Firm on the essentials, gracious on the rest",
  tier:T, verses:["Job 38:4"], items:[
  mc("When God answers Job, what is His first question?",
    ["“Where were you when I laid the foundations of the earth?”","“How old do you think the earth is?”","“Why did you not build an ark?”","“Who told you to count the days?”"],
    "Job 38:4. None of us were there. That is a good reminder for every view: we study carefully, but we hold our conclusions with humility before the Creator."),
  mc("Which belief do young earth and old earth Christians share?",
    ["God created everything, humans bear His image, and Jesus saves sinners","The earth is exactly 6,000 years old","The earth is exactly 4.5 billion years old","Genesis is only poetry"],
    "Both views confess God as Creator (Genesis 1:1), humans as made in His image (Genesis 1:27), and the gospel of Jesus (1 Corinthians 15:3–4)."),
  tf("Faithful, Bible-believing Christians hold both young earth and old earth views today.", true,
    "Churches, pastors and scholars who fully trust the Bible are found on both sides. Many statements of faith leave the question open."),
  mcN("A friend at church holds the other view. What is the best response?",
    ["Talk it through kindly, using Scripture, and remember you are family in Christ","Decide they cannot be a real Christian","Refuse to discuss it ever","Mock their view so they change their mind"],
    "Romans 14:1 warns against quarrelling over disputable matters, and Ephesians 4:3 calls us to keep the unity of the Spirit. You can disagree and still love well.",
    ["Salvation is by grace through faith in Jesus (Ephesians 2:8), not by a view on the earth’s age.","It is fine to talk about it. Proverbs 27:17 says iron sharpens iron.","Colossians 4:6 says let your speech always be gracious."]),
  mc("Which question matters more for your life than the age of the earth?",
    ["Do you know the Creator, and have you trusted Jesus?","How many fossils have you seen?","Can you name every rock layer?","Which scientist is the smartest?"],
    "John 1:3 says all things were made through Jesus. The Creator came into His own world to save it (John 1:10–12). Knowing Him matters most."),
  explainQ("How would you explain the debate fairly to someone who has never heard of it?",
    ["Christians agree God created everything; some read the six days as ordinary days a few thousand years ago, others as long ages fitting an old earth","Christians all think the earth is 6,000 years old","Christians all think Genesis is a myth","Christians do not care when the earth was made"],
    "A fair explanation describes each view the way its own supporters would. That is how this side quest has tried to teach it."),
  blank("Job 38:4", ["foundations","earth","understanding"], ["walls","heavens","strength"])
]}
];
const reads = {
  631:{ ref:"Genesis 1:1–2:3", book:"Genesis", why:"The creation week itself: read it slowly and notice the pattern of the days." },
  632:{ ref:"Exodus 20:8–11", book:"Exodus", why:"The Sabbath command that ties Israel’s week to God’s creation week." },
  633:{ ref:"Psalm 19:1–6", book:"Psalms", why:"The heavens declare God’s glory: creation itself speaks of its Maker." },
  634:{ ref:"Job 38:1–18", book:"Job", why:"God answers Job from the storm with questions no one but the Creator can answer." }
};
const responds = {
  631:{ q:"What part of creation makes you most amazed at God today?", pray:["praise for the Creator","the image of God in people","wonder at creation"],
    acts:["Go outside and name three things God made","Read Genesis 1 out loud","Thank God for one person, made in His image"] },
  632:{ q:"Why might reading Genesis plainly matter to someone who loves the Bible?", pray:["trust in God’s Word","rest like the Sabbath","understanding"],
    acts:["Take a real rest day this week, as Exodus 20:11 says","Ask someone who holds the young earth view why they hold it","Read Romans 5:12–21"] },
  633:{ q:"Where do you see God’s glory in the heavens or the earth?", pray:["the heavens declare His glory","curiosity about creation","wisdom"],
    acts:["Look at the night sky and read Psalm 19:1","Ask someone who holds the old earth view why they hold it","Read Psalm 90"] },
  634:{ q:"Is there a disagreement where you need to speak more graciously?", pray:["humility","unity in the church","gracious words"],
    acts:["Read Job 38 and let it humble you","Encourage a Christian who sees this differently","Explain both views fairly to a friend"] }
};
const verses = {
  "Hebrews 11:3":"By faith we understand that the universe was formed at God’s command, so that what is seen was not made out of what was visible.",
  "Exodus 20:11":"For in six days the LORD made the heavens and the earth and the sea and all that is in them, but on the seventh day He rested. Therefore the LORD blessed the Sabbath day and set it apart as holy.",
  "Psalm 19:1":"The heavens declare the glory of God; the skies proclaim the work of His hands.",
  "Job 38:4":"Where were you when I laid the foundations of the earth? Tell Me, if you have understanding."
};
const verseNotes = {
  "Hebrews 11:3":"Creation out of nothing is held by every Christian view of the earth’s age. We understand it “by faith,” because no one watched it happen.",
  "Exodus 20:11":"Part of the fourth commandment. Young earth readers see the creation week as a model of an ordinary week; old earth readers see the pattern as the point.",
  "Psalm 19:1":"David says creation itself speaks. Christians on both sides of the debate love this verse: the world God made tells of His glory.",
  "Job 38:4":"God’s first question to Job. It reminds every one of us that the Creator knows far more than we do."
};
const scenes = { 631:'creation', 632:'garden', 633:'star', 634:'light' };
return { lessons, reads, responds, verses, verseNotes, scenes, cast:{} };
})();
mergeModule(AGE);
Object.assign(TRACK_UNITS, { ageearth: () => [{ n: 1, cls: 'b2', title: 'The Age of the Earth', sub: 'Young earth and old earth views, side by side', tier: "Why It's True", levels: lvIds(AGE), chest: { id: 'ba', tier: 'gold' } }] });
Object.assign(TRACK_NAMES, { ageearth: 'The Age of the Earth' });
Object.assign(TRACK_FINAL, { ageearth: { scene: 'creation', title: 'Case closed with humility', line: '“The heavens declare the glory of God” (Psalm 19:1).', places: () => [] } });
Object.assign(CASES, { ageearth: { file: 'Gen 1:1', q: 'How old is the earth?', verdict: 'God is the Creator', theory: [],
  sentence: ['Every Christian view agrees God ', { w: 'created', lv: 631 }, ' everything. Young earth readers see six ordinary ', { w: 'days', lv: 632 }, '; old earth readers see long ', { w: 'ages', lv: 633 }, '. Both can hold their view with ', { w: 'humility', lv: 634 }, ' (Job 38:4).'],
  decoys: ['chance', 'myths', 'pride'] } });
{ const sh = BELIEF_SHELVES.find(s => s.id === 'true'); if (sh && !sh.topics.some(t => t.key === 'ageearth')) sh.topics.push({ key: 'ageearth', n: 'The Age of the Earth', d: 'Young earth and old earth views, side by side' }) }
if (!BELIEF_KEYS.includes('ageearth')) BELIEF_KEYS.push('ageearth');
// the side quest opens after the Genesis book, as a branch off Act 1
// lives on the Genesis timeline, right after "Creation" (TOPIC_HOME in 22-one-path-branches.js)
BRANCHES.creation.beliefs = BRANCHES.creation.beliefs.map(x => x.n === 'The Age of the Earth' ? { key: 'ageearth' } : x);
