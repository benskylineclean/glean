/* ============ BELIEFS: evidence board case files for Salvation (621–624) and Is the Bible Reliable? (721–724) ============ */
Object.assign(CASES,{
 salvation:{file:'Eph 2:8',q:'How can a sinner be right with God?',verdict:'Saved by grace',theory:[],
   sentence:['All have ',{w:'sinned',lv:621},' and fall short of the glory of God (Romans 3:23). Jesus took the sinner’s ',{w:'place',lv:622},' on the cross. Salvation is by ',{w:'grace',lv:623},' through faith, not works, and those who are born ',{w:'again',lv:624},' are kept by God.'],
   decoys:['earned','luck','lost']},
 bible:{file:'2 Tim 3:16',q:'Can the Bible be trusted?',verdict:'God’s word stands',theory:[],
   sentence:['Thousands of ',{w:'manuscripts',lv:721},' preserve the text. Discoveries in the ',{w:'ground',lv:722},' fit the Bible’s world. The writers were ',{w:'eyewitnesses',lv:723},' or used their reports, and all Scripture is ',{w:'God-breathed',lv:724},' (2 Timothy 3:16).'],
   decoys:['legends','rumors','forgeries']}
});


/* ============ NEW CONTENT: Exodus (book), Story Act 3 (Rescue), Beliefs: Salvation + Is the Bible Reliable? ============ */
mergeModule(EXO);
for(const c of EXO.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);
Object.assign(LOOK,EXO.looks||{});for(const [k,v] of Object.entries(EXO.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
mergeModule(STORY3);mergeModule(BELIEFS2);
const EXO_UNITS=(()=>{const g=[];for(const l of EXO.lessons){let u=g.find(x=>x.tier===l.tier);if(!u){u={tier:l.tier,levels:[]};g.push(u)}u.levels.push(l.id)}
  const cls=['g1','g2','g3','g4'],ch=['silver','gold','gold','legendary'];
  return g.map((u,i)=>({n:i+1,cls:cls[i%4],title:`Unit ${i+1} · ${u.tier}`,sub:EXO.lessons.filter(l=>u.levels.includes(l.id)).map(l=>l.title).join(', '),tier:u.tier,levels:u.levels,chest:{id:'x'+(i+1),tier:i===g.length-1?'legendary':ch[i]||'gold'}}))})();
Object.assign(TRACK_UNITS,{
 exodus:()=>EXO_UNITS,
 rescue:()=>[{n:1,cls:'s3',title:'Act 3 · Rescue',sub:'Passover, the Red Sea and Sinai: God saves His people and lives among them',tier:'The Story',levels:lvIds(STORY3),chest:{id:'a3',tier:'gold'}}],
 salvation:()=>[{n:1,cls:'b1',title:'Salvation',sub:'Saved by grace, through faith, in Christ alone',tier:'What We Believe',levels:lvIds(BELIEFS2).filter(i=>i<700),chest:{id:'bs',tier:'gold'}}],
 bible:()=>[{n:1,cls:'b2',title:'Is the Bible Reliable?',sub:'Manuscripts, history, archaeology and prophecy',tier:"Why It's True",levels:lvIds(BELIEFS2).filter(i=>i>=700),chest:{id:'bb',tier:'gold'}}]
});
Object.assign(TRACK_NAMES,{exodus:'Exodus',rescue:'Rescue',salvation:'Salvation',bible:'Is the Bible Reliable?'});
Object.assign(TRACK_FINAL,{
 exodus:{scene:'tabernacle',title:'You walked through Exodus',line:'From slavery in Egypt to the glory of the LORD filling the tabernacle.',places:()=>[]},
 rescue:{scene:'redsea',title:'Act 3 complete',line:'God rescued His people, gave them His law, and came to live among them.',places:()=>[]},
 salvation:{scene:'light',title:'Saved by grace',line:'“For it is by grace you have been saved through faith” (Ephesians 2:8).',places:()=>[]},
 bible:{scene:'prophecy',title:'A Book you can trust',line:'“All Scripture is God-breathed” (2 Timothy 3:16).',places:()=>[]}
});
BOOK_TRACK.Exodus='exodus';
{const a3=TRACKS.find(t=>t.era==='Act 3');if(a3)a3.play='rescue'}
/* ============ STORY ACTS 2, 4, 5, 7, 8 ============ */
// Barley · Story Path · ACT 2: The Promise (episodes 521–525)
// Act description: Abraham, Isaac, Jacob and Joseph: God chooses a family to bless the world.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, build, step, whereJesus.
const STORY2 = (() => {

const TIER = "Act 2 · The Promise";

const lessons = [
// ───────────────────────── 521 ─────────────────────────
{ id:521, title:"The Call of Abram", sub:"Leave, go, and be a blessing",
  tier:TIER, verses:["Genesis 15:6"], items:[
  mc("When God called Abram in Genesis 12:1, what did He tell him to do?",
    ["Leave his country and go to a land God would show him","Build a tower that would reach the heavens","Stay in Haran and look after his father’s house","Go down to Egypt and wait there"],
    "Genesis 12:1: “Leave your country, your kindred, and your father’s household, and go to the land I will show you.” Hebrews 11:8 says Abraham “obeyed and went, without knowing where he was going.”"),
  mapQ("Genesis 12:4 says Abram was seventy-five years old when he left a city on the way from Ur to Canaan. Find it.", "haran",
    "Genesis 11:31; 12:4. Terah’s family set out from Ur of the Chaldeans for Canaan but settled in Haran. From there Abram went on with Sarai and Lot, trusting God for the rest of the road."),
  mc("God promised Abram in Genesis 12:3 that through him someone would be blessed. Who?",
    ["All the families of the earth","Only Abram’s own household","Only the people of Canaan","Only those who were already rich"],
    "Genesis 12:3: “all the families of the earth will be blessed through you.” God chose one family in order to bless the whole world. Galatians 3:8 says this promise was the gospel announced ahead of time to Abraham."),
  tf("God chose Abram because he was more godly than everyone else on earth.", false,
    "Joshua 24:2 says Abram’s family lived beyond the Euphrates and “worshiped other gods.” God’s call was pure grace. Romans 4:5 says God “justifies the ungodly,” and Abram was the first great example."),
  step({scene:'star', ch:'abraham', role:'You are Abram, an old man living in tents in Canaan.',
    setup:'Years have passed since God promised to make you a great nation, and you still have no child. Tonight the LORD brings you outside and tells you to count the stars, if you can. “So shall your offspring be.”',
    choices:[
      {t:'Believe God, even though it looks impossible', r:'That is faith, and it is exactly what Abram did that night.'},
      {t:'Remind God that you are old and have no heir', r:'An honest prayer, and Abram had just told God this very thing.'},
      {t:'Make your own plan to get an heir', r:'Abram and Sarai later tried this with Hagar, and it brought much sorrow.'}],
    ref:'Genesis 15:1-6',
    happened:'Abram had told God that a servant would inherit everything (Genesis 15:2–3). God pointed him to the stars, and “Abram believed the LORD, and it was credited to him as righteousness” (Genesis 15:6). He did nothing to earn it; he took God at His word.'}),
  mc("Genesis 15:6 says Abram’s faith “was credited to him as righteousness.” What does that mean?",
    ["God counted him right with God as a gift, through faith","Abram had earned it by many good works","Abram’s family paid what he owed","God gave him money for the journey"],
    "Romans 4:5: “to the one who does not work, but believes in Him who justifies the ungodly, his faith is credited as righteousness.” Abraham was saved the same way every believer is: by trusting God’s promise."),
  order("Follow Abram’s journey of faith. Put these in order, earliest first.",
    ["Terah’s family sets out from Ur of the Chaldeans","Abram leaves Haran at seventy-five years old","God promises the land at the Oak of Moreh in Shechem","God shows Abram the stars, and he believes","Isaac is born to Sarah in her old age"],
    "Genesis 11:31; Genesis 12:4; Genesis 12:6–7; Genesis 15:5–6; Genesis 21:1–2. Twenty-five years passed between leaving Haran and holding Isaac, and God kept every word."),
  mcN("Abraham lived in tents his whole life in the promised land. What does Hebrews 11:10 say he was looking forward to?",
    ["The city whose architect and builder is God","A palace in Egypt","Going back home to Ur","A great tower like the one at Babel"],
    "Hebrews 11:10 says he “was looking forward to the city with foundations, whose architect and builder is God.” Abraham’s hope reached past Canaan to the heavenly country God has prepared (Hebrews 11:16).",
    ["Abram did go down to Egypt during a famine (Genesis 12:10), but Egypt was never his hope.",
     "Hebrews 11:15 says if they had been thinking of the country they left, “they would have had opportunity to return.”",
     "Babel’s builders wanted to “make a name for ourselves” (Genesis 11:4). God promised to make Abram’s name great Himself (Genesis 12:2)."]),
  build("Genesis 15:6"),
  whereJesus("God promised to bless all nations through Abraham’s offspring. Who does Galatians 3:16 say that “seed” really is?",
    ["Christ","Isaac","Moses","The nation of Egypt"],
    "Galatians 3:16 says the promise was to “your seed,” meaning One, “who is Christ.” And Galatians 3:29 adds, “if you belong to Christ, then you are Abraham’s seed and heirs according to the promise.” The blessing for every family on earth comes through Jesus.")
]},

// ───────────────────────── 522 ─────────────────────────
{ id:522, title:"The Lamb on Moriah", sub:"God Himself will provide",
  tier:TIER, verses:["Genesis 22:8"], items:[
  mc("Some time after Isaac was born, God tested Abraham. What did He tell him to do in Genesis 22:2?",
    ["Offer Isaac as a burnt offering on a mountain in Moriah","Send Isaac away to live in Egypt","Build a city for Isaac in Moriah","Teach Isaac to keep sheep in Moriah"],
    "Genesis 22:1–2. God called Isaac “your only son Isaac, whom you love.” God knew exactly how much He was asking. Isaac was the son of the promise, born when Abraham was a hundred (Genesis 21:5)."),
  tf("Before climbing the mountain, Abraham told his servants that both he and the boy would come back.", true,
    "Genesis 22:5: “The boy and I will go over there to worship, and then we will return to you.” Hebrews 11:19 explains: Abraham “reasoned that God could raise the dead.”"),
  step({scene:'hills', ch:'isaac', role:'You are Isaac, climbing a mountain in Moriah with your father.',
    setup:'You are carrying the wood for the offering on your back. Your father carries the fire and the knife. You have looked everywhere, and there is no lamb.',
    choices:[
      {t:'Ask your father where the lamb is', r:'That is exactly what Isaac asked.'},
      {t:'Keep walking and trust your father', r:'Isaac did keep walking beside him, all the way up.'},
      {t:'Put down the wood and head home', r:'A natural fear, but Isaac stayed with his father to the top.'}],
    ref:'Genesis 22:6-8',
    happened:'Isaac said, “The fire and the wood are here,” and asked, “but where is the lamb for the burnt offering?” Abraham answered, “God Himself will provide the lamb for the burnt offering, my son.” And the two walked on together.'}),
  mc("At the top of the mountain, with the knife in his hand, what stopped Abraham?",
    ["The angel of the LORD called to him from heaven","Isaac ran away down the mountain","Sarah arrived just in time","His servants pulled him back"],
    "Genesis 22:11–12. The angel said, “Do not lay a hand on the boy,” and added, “now I know that you fear God, since you have not withheld your only son from me.”"),
  mc("What did God provide to be offered instead of Isaac?",
    ["A ram caught by its horns in a thicket","A lamb from Abraham’s own flock","A dove that landed on the altar","Nothing; Isaac was simply sent home"],
    "Genesis 22:13 says Abraham “offered it as a burnt offering in place of his son.” This is substitution: one dies so another can live. The whole Bible builds on this idea."),
  mapQ("God sent Abraham to a mountain in the land of Moriah. Find it.", "moriah",
    "Genesis 22:2. Centuries later, 2 Chronicles 3:1 says Solomon built the house of the LORD in Jerusalem “on Mount Moriah,” where sacrifices would be offered for generations."),
  order("Put the story of Mount Moriah in order, earliest first.",
    ["Isaac is born when Abraham is a hundred years old","God tests Abraham: take your only son","Isaac carries the wood up the mountain","The angel calls out: do not lay a hand on the boy","Abraham names the place The LORD Will Provide"],
    "Genesis 21:5; Genesis 22:2; Genesis 22:6; Genesis 22:12; Genesis 22:14. The test ended with a promise renewed: “through your offspring all nations of the earth will be blessed” (Genesis 22:18)."),
  mcN("What did Abraham name the place where God provided the ram?",
    ["The LORD Will Provide","Bethel","Peniel","Beersheba"],
    "Genesis 22:14: “Abraham called that place The LORD Will Provide. So to this day it is said, ‘On the mountain of the LORD it will be provided.’” God’s answer to Isaac’s question was still unfolding.",
    ["Jacob named Bethel after his dream of a ladder to heaven (Genesis 28:19).",
     "Jacob named Peniel after wrestling until daybreak (Genesis 32:30).",
     "Beersheba was named for an oath Abraham swore there with a neighbor king (Genesis 21:31)."]),
  build("Genesis 22:8"),
  whereJesus("God stopped Abraham from offering his son. What does Romans 8:32 say God did with His own Son?",
    ["He did not spare Him but gave Him up for us all","He sent a ram to take His place","He kept Him safe in heaven","He let Him escape the cross"],
    "Romans 8:32. On Moriah a ram died in Isaac’s place. At the cross no substitute was found for Jesus, because He is the substitute. Isaac carried the wood up the hill; Jesus carried His own cross (John 19:17), “the Lamb of God, who takes away the sin of the world” (John 1:29).")
]},

// ───────────────────────── 523 ─────────────────────────
{ id:523, title:"Jacob Becomes Israel", sub:"Grace for a schemer",
  tier:TIER, verses:["Genesis 28:15"], items:[
  mc("Before Rebekah’s twins were born, what did the LORD tell her in Genesis 25:23?",
    ["The older will serve the younger","The twins would never meet","Both boys would become kings of Egypt","The older would receive everything"],
    "Genesis 25:23. Romans 9:11–12 says this was spoken “before the twins were born or had done anything good or bad,” so that God’s plan would stand “not by works but by Him who calls.”"),
  mc("How did Jacob get the blessing Isaac meant for Esau?",
    ["He pretended to be Esau","He won it in a contest","Esau gave it to him freely","He bought it with silver"],
    "Genesis 27:15–19. Rebekah dressed Jacob in Esau’s clothes and put goatskins on his hands, and Jacob told his blind father, “I am Esau, your firstborn.” Esau later said Jacob had cheated him twice (Genesis 27:36)."),
  tf("Genesis shows Jacob’s lie working out well, so it must have been the right thing to do.", false,
    "Esau plotted to kill Jacob, and Jacob had to flee for his life (Genesis 27:41–43). Years later Laban deceived Jacob too (Genesis 29:25). God kept His promise in spite of Jacob’s sin, not because of it."),
  step({scene:'desert', ch:'jacob', role:'You are Jacob, running away from home.',
    setup:'Your brother wants to kill you. Alone at sunset, you lie down with a stone for a pillow. In a dream you see a ladder reaching to heaven, angels going up and down, and the LORD standing above it, making you promises.',
    choices:[
      {t:'Wake up and worship', r:'Jacob set up his stone as a pillar and poured oil on it.'},
      {t:'Wonder why God would speak to a liar like you', r:'A fair question. The promise was pure grace.'},
      {t:'Try to bargain with God', r:'Jacob did make a vow beginning with “If,” still learning to trust.'}],
    ref:'Genesis 28:15-17',
    happened:'Jacob woke and said, “Surely the LORD is in this place, and I was unaware of it.” He named the place Bethel, which means house of God (Genesis 28:19). God had promised, “I will not leave you until I have done what I have promised you.”'}),
  mapQ("Find the place where Jacob dreamed of the ladder and met the LORD.", "bethel",
    "Genesis 28:19 says Jacob called the place Bethel, “though previously the city had been named Luz.” Years later God sent him back there to build an altar (Genesis 35:1)."),
  mc("In Jacob’s dream, God repeated a promise first given to Abraham. Which one?",
    ["All the families of the earth would be blessed through his offspring","Jacob would never face trouble again","Esau would come to serve Jacob in Haran","Jacob would build a temple at Bethel"],
    "Genesis 28:14: “All the families of the earth will be blessed through you and your offspring.” The same promise passed from Abraham (Genesis 12:3) to Isaac (Genesis 26:4) to Jacob."),
  mcN("Years later Jacob wrestled a man until daybreak and would not let go until he was blessed. Why was he renamed Israel, according to Genesis 32:28?",
    ["Because he had struggled with God and with men and prevailed","Because he had tricked his brother so well","Because he had grown richer than Laban","Because he had built an altar at Bethel"],
    "Genesis 32:26–28. The man who once grabbed a blessing by trickery now clung to God for it, and walked away limping (Genesis 32:31). Jacob said, “I have seen God face to face, and yet my life was spared” (Genesis 32:30).",
    ["Esau said the old name Jacob fit his cheating (Genesis 27:36). The new name marked a new beginning.",
     "Jacob did become “exceedingly prosperous” in Laban’s house (Genesis 30:43), but riches did not earn him the name.",
     "Jacob built an altar at Bethel later (Genesis 35:7), but he received the name Israel after the night of wrestling."]),
  order("Follow Jacob’s story, earliest first.",
    ["Jacob buys Esau’s birthright for a bowl of stew","Jacob deceives Isaac and takes the blessing","Jacob dreams of the ladder at Bethel","Jacob wrestles through the night and is named Israel","Esau runs to meet Jacob and embraces him"],
    "Genesis 25:33; Genesis 27:19–29; Genesis 28:12; Genesis 32:24–28; Genesis 33:4. The schemer was changed, and the brothers who had been enemies wept together."),
  build("Genesis 28:15"),
  whereJesus("Jesus told Nathanael he would see “the angels of God ascending and descending,” just like Jacob’s ladder. On whom?",
    ["The Son of Man, Jesus Himself","Jacob’s descendants","The temple in Jerusalem","Nathanael"],
    "John 1:51. Jacob saw a ladder joining earth and heaven; Jesus says He is that meeting place. He is the only way to the Father (John 14:6), and He brings undeserving people like Jacob into God’s blessing.")
]},

// ───────────────────────── 524 ─────────────────────────
{ id:524, title:"Joseph Sold", sub:"Down into the pit, but never alone",
  tier:TIER, verses:["Genesis 39:2"], items:[
  mc("Why did Joseph’s brothers hate him?",
    ["Their father loved him most and gave him a robe of many colors","He had stolen their flocks","He had told lies about Esau","He refused to work in the fields"],
    "Genesis 37:3–4. Then Joseph told them his dreams of their sheaves bowing down to his, and “they hated him even more” (Genesis 37:8)."),
  mc("What did the brothers finally do to Joseph?",
    ["Sold him for twenty shekels of silver","Sent him to study in Egypt","Left him with Laban in Haran","Made him ruler over them"],
    "Genesis 37:28. Reuben had hoped to rescue him (Genesis 37:22), but the others sold him to traders and dipped his robe in goat’s blood to fool their father (Genesis 37:31)."),
  mapQ("The traders carried seventeen-year-old Joseph far from home and sold him as a slave. Find that land.", "egypt",
    "Genesis 37:36; 39:1. Joseph was bought by Potiphar, an officer of Pharaoh. It looked like the end of his story, but God was going ahead of His family."),
  step({scene:'egypt', ch:'josephg', role:'You are Joseph, a slave in the house of Potiphar, an Egyptian officer.',
    setup:'God has blessed everything you do, and your master trusts you with everything he owns. But his wife keeps pressuring you, day after day, to do wrong with her.',
    choices:[
      {t:'Refuse, because it would be sin against God', r:'That is exactly what Joseph said.'},
      {t:'Run, even if it costs you', r:'Joseph did run, leaving his cloak in her hand.'},
      {t:'Tell yourself no one will ever know', r:'A common temptation, but Joseph knew God sees everything.'}],
    ref:'Genesis 39:8-12',
    happened:'Joseph said, “How could I do such a great evil and sin against God?” (Genesis 39:9). When she grabbed him by his cloak, he escaped and ran outside, and she used the cloak to accuse him falsely.'}),
  tf("Because Joseph did the right thing, he was quickly rewarded in Potiphar’s house.", false,
    "Genesis 39:20–21: Joseph was thrown into prison, yet “the LORD was with him and extended kindness to him.” Doing right does not always bring a quick reward, but God never leaves His people."),
  mc("In prison, two of Pharaoh’s officials had troubling dreams. What did Joseph say to them?",
    ["“Don’t interpretations belong to God?”","That he had learned to read dreams in Canaan","That dreams never mean anything","That they should ask Pharaoh’s magicians"],
    "Genesis 40:8. Joseph pointed away from himself to God. Even so, the cupbearer forgot all about him (Genesis 40:23) for two full years (Genesis 41:1)."),
  mcN("Pharaoh dreamed of seven fat cows eaten by seven thin ones. What did God show through Joseph that it meant?",
    ["Seven years of plenty, then seven years of famine","Seven kings who would rule Egypt","Seven plagues that would strike Egypt","Seven wars with the land of Canaan"],
    "Genesis 41:25–30. Joseph said, “God has revealed to Pharaoh what He is about to do.” Pharaoh saw that the Spirit of God was in Joseph and set him over all the land of Egypt (Genesis 41:38–41).",
    ["Genesis 41:26 says “the seven good cows are seven years,” not seven kings.",
     "The plagues came centuries later, in the days of Moses (Exodus 7–11).",
     "Joseph explained that the dreams were about harvests and famine, not war (Genesis 41:29–30)."]),
  order("Follow Joseph from the pit to the palace, earliest first.",
    ["Joseph dreams that his brothers’ sheaves bow to his","His brothers sell him to traders","He serves in Potiphar’s house","He is thrown into prison","He explains Pharaoh’s dreams and is made ruler"],
    "Genesis 37:7; Genesis 37:28; Genesis 39:1–4; Genesis 39:20; Genesis 41:25–41. Joseph was seventeen when he was sold and thirty when he stood before Pharaoh (Genesis 37:2; 41:46). God was with him every one of those years."),
  build("Genesis 39:2"),
  whereJesus("Joseph was sold for silver by those closest to him, then raised to the right hand of the king. How does that echo Jesus’ story?",
    ["Jesus was betrayed for silver, then exalted to the highest place","Jesus was sold to traders going to Egypt","Jesus became a ruler of Egypt","Jesus never suffered at all"],
    "Judas handed Jesus over for “thirty pieces of silver” (Matthew 26:15). After the cross, “God exalted Him to the highest place” (Philippians 2:9). Like Joseph, Jesus went down into suffering before He was lifted up to save many.")
]},

// ───────────────────────── 525 ─────────────────────────
{ id:525, title:"Joseph Forgives", sub:"Evil meant for harm, turned for good",
  tier:TIER, verses:["Genesis 50:20"], items:[
  mc("Why did Joseph’s brothers travel to Egypt years later?",
    ["To buy grain during the famine","To search for Joseph","To make peace with Pharaoh","To trade their sheep for gold"],
    "Genesis 42:1–3. When they arrived, “they bowed down before him with their faces to the ground” (Genesis 42:6). Joseph’s boyhood dream came true, just as God had shown him."),
  tf("Joseph’s brothers recognized him as soon as they saw him.", false,
    "Genesis 42:8: “Although Joseph recognized his brothers, they did not recognize him.” Joseph tested them to see whether their hearts had changed."),
  mc("When Joseph threatened to keep Benjamin as a slave, what did Judah offer?",
    ["To stay as a slave in Benjamin’s place","To pay double for the silver cup","To fight Joseph’s guards","To leave Benjamin behind"],
    "Genesis 44:33: “let your servant stay here as my lord’s slave in place of the boy.” Years before, Judah had suggested selling Joseph (Genesis 37:26–27). Now he offered himself for his brother."),
  step({scene:'palace', ch:'josephg', role:'You are Joseph, ruler over all Egypt.',
    setup:'Your brothers stand before you, the same men who threw you into a pit and sold you. Judah has just offered to become a slave in Benjamin’s place. They have no idea who you are, and their lives are in your hands.',
    choices:[
      {t:'Tell them who you are and forgive them', r:'That is what Joseph did, weeping so loudly that all Egypt heard.'},
      {t:'Make them suffer as you suffered', r:'Many would want to. Joseph had the power, but he chose mercy.'},
      {t:'Send them home and never tell them', r:'That would avoid a hard moment, but Joseph longed for his family back.'}],
    ref:'Genesis 45:1-5',
    happened:'Joseph sent everyone else out and wept so loudly that the Egyptians heard (Genesis 45:1–2). “I am Joseph, your brother,” he said, and told them, “it was to save lives that God sent me before you” (Genesis 45:4–5).'}),
  mc("Who did Joseph say had really sent him to Egypt?",
    ["God","His brothers alone","Pharaoh","The Midianite traders"],
    "Genesis 45:8: “it was not you who sent me here, but God.” Joseph did not pretend his brothers had done nothing wrong. He saw God’s good hand working even through their sin."),
  mapQ("On his way down to Egypt, old Jacob stopped to offer sacrifices, and God told him, “Do not be afraid to go down to Egypt.” Find that place.", "beersheba",
    "Genesis 46:1–4. God promised, “I will go down with you to Egypt, and I will surely bring you back.” The family of the promise was safe, and God would keep growing it into a great nation."),
  mcN("After Jacob died, the brothers were afraid Joseph would finally pay them back. What did Joseph say first?",
    ["“Do not be afraid. Am I in the place of God?”","That now he would punish them","That they must be his slaves forever","That he had forgotten what they did"],
    "Genesis 50:19. Joseph left judgment to God and chose kindness: “I will provide for you and your little ones” (Genesis 50:21). Forgiveness means giving up revenge, not pretending the wrong never happened.",
    ["Genesis 50:21 says Joseph “reassured his brothers and spoke kindly to them.”",
     "The brothers said, “We are your slaves!” (Genesis 50:18), but Joseph comforted them instead.",
     "Joseph named the wrong plainly: “what you intended against me for evil” (Genesis 50:20). Forgiving is not forgetting."]),
  order("Put the end of Joseph’s story in order, earliest first.",
    ["The brothers bow before Joseph without knowing him","Judah offers himself in Benjamin’s place","Joseph reveals who he is and weeps","Jacob moves his whole family to Egypt","Joseph comforts his brothers after Jacob dies"],
    "Genesis 42:6; Genesis 44:33; Genesis 45:3; Genesis 46:6; Genesis 50:19–21. Before he died, Joseph said, “God will surely visit you and bring you up from this land” (Genesis 50:24). That is where Act 3 begins."),
  build("Genesis 50:20"),
  whereJesus("Joseph forgave the brothers who sold him. What did Jesus pray for the people who crucified Him?",
    ["“Father, forgive them, for they do not know what they are doing.”","That they would be punished at once","That angels would come and rescue Him","That the world would forget Him"],
    "Luke 23:34. The cross was the greatest evil ever done, yet Acts 2:23 says Jesus was “delivered up by God’s set plan and foreknowledge.” God meant it for good, to save many. Forgiven people forgive “just as in Christ God forgave you” (Ephesians 4:32).")
]}
];

const reads = {
  521:{ ref:"Genesis 15:1–6", book:"Genesis", why:"Under a sky full of stars, an old man with no son takes God at His word, and God counts him righteous." },
  522:{ ref:"Genesis 22:1–18", book:"Genesis", why:"Abraham climbs Moriah with his only son, and learns that God Himself will provide the lamb." },
  523:{ ref:"Genesis 28:10–22", book:"Genesis", why:"A runaway liar sleeps on a stone and wakes to find that heaven is open and God is keeping His promise." },
  524:{ ref:"Genesis 39:1–23", book:"Genesis", why:"Sold, tempted, lied about and locked away, Joseph is never alone: the LORD was with him in every room." },
  525:{ ref:"Genesis 45:1–15", book:"Genesis", why:"The brother they sold becomes the brother who saves them, and Joseph weeps as he forgives." }
};

const responds = {
  521:{ q:"Are you trusting God’s promise to make you right with Him, or trying to earn it?",
    pray:["the God who justifies by faith","trusting in my own goodness","faith to follow where He leads"],
    acts:["Look at the stars tonight and read Genesis 15:5–6","Thank God that faith in Jesus counts you righteous","Pray for a family or nation that has not yet heard the gospel"] },
  522:{ q:"What would it look like to trust that God will provide, even in your hardest test?",
    pray:["Jesus, the Lamb God provided","holding tightly to what I love most","trust when I cannot see the way"],
    acts:["Read Genesis 22:8 and John 1:29 side by side","Tell God about something you are afraid to let go of","Thank Jesus that He took your place"] },
  523:{ q:"Where do you need to remember that God’s grace is for schemers and strugglers like Jacob?",
    pray:["the God who will not leave us","lying or scheming to get my way","a new heart and a new name"],
    acts:["Read Genesis 28:15 before you sleep tonight","Make right one thing you got by being sneaky","Pray for a brother, sister or friend you have struggled with"] },
  524:{ q:"When life feels like a pit or a prison, how does knowing the LORD is with you help?",
    pray:["the LORD who is with His people","giving in when no one is watching","faithfulness in hidden places"],
    acts:["Memorize Genesis 39:2 and say it when you feel alone","Choose to do right today in a place where no one sees","Pray for Christians who are in prison for their faith"] },
  525:{ q:"Is there someone you need to forgive, trusting God to bring good out of what they did?",
    pray:["Jesus, who forgave His enemies","holding a grudge","courage to forgive and be kind"],
    acts:["Read Genesis 50:19–21 and Ephesians 4:32","Speak a kind word to someone who has hurt you","Thank God for one hard thing He turned for good"] }
};

const verses = {
  "Genesis 15:6":"Abram believed the LORD, and it was credited to him as righteousness.",
  "Genesis 22:8":"Abraham answered, “God Himself will provide the lamb for the burnt offering, my son.” And the two walked on together.",
  "Genesis 28:15":"Look, I am with you, and I will watch over you wherever you go, and I will bring you back to this land. For I will not leave you until I have done what I have promised you.”",
  "Genesis 39:2":"And the LORD was with Joseph, and he became a successful man, serving in the household of his Egyptian master.",
  "Genesis 50:20":"As for you, what you intended against me for evil, God intended for good, in order to accomplish a day like this—to preserve the lives of many people."
};

const verseNotes = {
  "Genesis 15:6":"This is one of the most important verses in the Bible. Paul quotes it in Romans 4 and Galatians 3: we are made right with God the way Abram was, by believing His promise, not by our works.",
  "Genesis 22:8":"Abraham spoke better than he knew. God provided a ram that day, and one day He provided the true Lamb, His own Son, to die in our place.",
  "Genesis 28:15":"God spoke these words to Jacob when he was a runaway who had lied to his father. God’s presence and promises rest on His faithfulness, not ours.",
  "Genesis 39:2":"Joseph was a slave far from home, yet the LORD was with him. Being with God does not mean life is easy; it means we are never alone in it.",
  "Genesis 50:20":"God is so great that He can take what people mean for evil and use it for good. The cross is the greatest example: the worst thing ever done became the rescue of the world."
};

const scenes = { 521:'star', 522:'hills', 523:'desert', 524:'egypt', 525:'palace' };

const cast = { abraham:[521,522], sarah:[521], isaac:[522,523], rebekah:[523], jacob:[523,524,525], josephg:[524,525] };

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();

// Barley · Story Path · ACT 4: The Kingdom (episodes 541–545)
// Act description: David, the temple and the promise of a forever King.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, build, step, whereJesus.
const STORY4 = (() => {

const TIER = "Act 4 · The Kingdom";

const lessons = [
// ───────────────────────── 541 ─────────────────────────
{ id:541, title:"Into the Land", sub:"Walls fall, judges rise, a widow finds a home",
  tier:TIER, verses:["Joshua 1:9"], items:[
  mc("After Moses died, what did the LORD tell Joshua again and again as he got ready to lead Israel?",
    ["Be strong and courageous","Wait until the people feel ready","Build a city before crossing the river","Go back to the wilderness for a while"],
    "Joshua 1:6–9. Joshua’s courage was not supposed to come from his own strength but from God’s promise: “the LORD your God is with you wherever you go” (Joshua 1:9)."),
  mapQ("The LORD said to Joshua, “Behold, I have delivered Jericho into your hand.” Find Jericho, the first city Israel faced across the Jordan.", "jericho",
    "Joshua 6:2. Notice the tense: God spoke of the victory as already given before Israel took a single step around the walls."),
  tf("The walls of Jericho fell because Israel’s soldiers were strong enough to knock them down.", false,
    "Israel marched, the priests blew rams’ horns, and the people shouted (Joshua 6:20). Hebrews 11:30 says, “By faith the walls of Jericho fell.” The victory was the LORD’s, received by trusting obedience."),
  mc("Why were Rahab and her family spared when Jericho fell?",
    ["She hid the spies and trusted Israel’s God","She was the richest person in the city","She had been born an Israelite","She opened the city gates for the army"],
    "Rahab confessed that “the LORD your God is God in the heavens above and on the earth below” (Joshua 2:11), and Joshua spared her because she hid the spies (Joshua 6:25). Hebrews 11:31 lists her among the heroes of faith."),
  order("The book of Judges repeats a sad cycle. Put one turn of it in order.",
    ["Israel forgets the LORD and serves other gods","Enemies plunder and oppress them","The people groan under their oppressors","The LORD raises up a judge who saves them","The judge dies and the people turn away again"],
    "Judges 2:11–19. A new generation “did not know the LORD” (Judges 2:10), and the pattern ran again and again. Yet each time God was moved to pity and sent a rescuer (Judges 2:18)."),
  mcN("Judges ends with these words: “everyone did what was right in his own eyes.” What is the book showing us?",
    ["People who ignore God’s rule drift into ruin","Everyone finally learned to obey God","Israel had no real problems at that time","Following your own heart always works out"],
    "Judges 21:25 (and 17:6). The last chapters of Judges are some of the darkest in the Bible. Israel needed more than another leader; they needed a righteous King and new hearts.",
    ["Judges 2:19 says each generation became “even more corrupt than their fathers.”",
     "The book closes with civil war between the tribes (Judges 20), far from peace.",
     "Jeremiah 17:9 says “the heart is deceitful above all things,” and Judges shows what happens when people trust it."]),
  step({scene:'village', ch:'ruth', role:'You are Ruth, a young widow from Moab.',
    setup:'Your husband has died, and so have Naomi’s husband and both her sons. Naomi is going home to Bethlehem with nothing. Your sister-in-law has kissed her goodbye, and now Naomi tells you to go back to your own people and your own gods too.',
    choices:[
      {t:'Stay with Naomi and make her God your God', r:'That is faith and loyal love, and it is exactly what Ruth chose.'},
      {t:'Go home to Moab like your sister-in-law', r:'Many would, and Orpah did. Naomi herself told Ruth to follow her.'},
      {t:'Ask Naomi for time to think it over', r:'A careful thought, but Ruth’s heart was already settled.'}],
    ref:'Ruth 1:14-17',
    happened:'Ruth clung to Naomi and said, “your people will be my people, and your God will be my God” (Ruth 1:16). They arrived in Bethlehem “at the beginning of the barley harvest” (Ruth 1:22), and God was already at work.'}),
  mc("Ruth called Boaz a “kinsman-redeemer.” What did a kinsman-redeemer do?",
    ["A close relative who paid to buy back family land and cared for a widow","A soldier who guarded the city gate","A priest who offered the yearly sacrifice","A judge who settled quarrels in the field"],
    "Ruth 3:9; 4:9–10. Boaz paid the price to buy back Elimelech’s land and took Ruth as his wife. The women blessed the LORD, “who has not left you this day without a kinsman-redeemer” (Ruth 4:14)."),
  build("Joshua 1:9"),
  whereJesus("Ruth’s son Obed became “the father of Jesse, the father of David” (Ruth 4:17). Matthew 1:5 names Boaz and Ruth in whose family tree?",
    ["Jesus Christ","King Saul","Moses","Samuel"],
    "Matthew 1:1, 5. A Moabite widow was brought into God’s people by grace and became part of the family of Jesus. Like Boaz, Jesus is a Redeemer who paid the price for His people: “Christ redeemed us from the curse of the law by becoming a curse for us” (Galatians 3:13).")
]},

// ───────────────────────── 542 ─────────────────────────
{ id:542, title:"Give Us a King", sub:"Man sees the outside; God sees the heart",
  tier:TIER, verses:["1 Samuel 16:7"], items:[
  mc("When Samuel was old, why did Israel’s elders ask him for a king?",
    ["To be like all the other nations","Because God had commanded it that year","Because Samuel wanted to stop working","So that a king could build the temple"],
    "1 Samuel 8:5, 20. Samuel’s sons did not walk in his ways, and the people wanted a king “like all the other nations” to fight their battles. They wanted to fit in more than they wanted to trust God."),
  mc("God told Samuel not to take it personally. Whom did He say the people were really rejecting?",
    ["The LORD Himself as their king","Samuel and his sons only","The priests at the tabernacle","Joshua’s old leaders"],
    "1 Samuel 8:7: “it is not you they have rejected, but they have rejected Me as their king.” God had been Israel’s King all along. Even so, He did not abandon them (1 Samuel 12:22)."),
  tf("Israel’s first king, Saul, looked exactly like the kind of man people expect a king to be.", true,
    "1 Samuel 9:2 describes Saul as choice and handsome, a head taller than anyone else. But looks could not make him faithful; God later said Saul “has turned away from following Me” (1 Samuel 15:11)."),
  mc("In 1 Samuel 15, what did Saul do that led God to reject him as king?",
    ["He did not fully obey the LORD’s command","He refused to go into battle at all","He made the people worship a golden calf","He tried to make Samuel king instead"],
    "1 Samuel 15:9 says Saul spared King Agag and kept the best of the animals, though God had told him to devote everything to destruction. Samuel said, “Because you have rejected the word of the LORD, He has rejected you as king” (1 Samuel 15:23)."),
  mcN("Samuel told Saul, “obedience is better than sacrifice.” What did he mean?",
    ["God wants a heart that listens, not religious gifts in place of obeying","Sacrifices never mattered to God at all","Obedience is how we earn a place in heaven","Saul should simply have offered more animals"],
    "1 Samuel 15:22. Saul said he saved the animals for sacrifice, but God was looking for a heart that does what He says. Outward religion cannot cover up a disobedient heart.",
    ["God Himself commanded offerings in the law (Leviticus 1:2); the problem was using them in place of obedience.",
     "We are saved “by grace … through faith” (Ephesians 2:8); obedience is the fruit of a saved heart, not the price of salvation.",
     "More animals would not help; God wants “a broken and a contrite heart” (Psalm 51:17)."]),
  order("From judges to kings: put these in order, earliest first.",
    ["The boy Samuel hears the LORD call his name","Israel asks for a king like the nations","Samuel pours oil on Saul’s head","Saul disobeys and is rejected as king","Samuel anoints David in front of his brothers"],
    "1 Samuel 3:10; 8:5; 10:1; 15:23; 16:13. Samuel served as God’s prophet and judge through the whole change from judges to kings (1 Samuel 7:15)."),
  mapQ("God sent Samuel to Jesse to anoint a new king from among his sons. Find Jesse’s hometown.", "bethlehem",
    "1 Samuel 16:1: “I am sending you to Jesse of Bethlehem.” It is the same small town where Ruth gleaned barley, and where, a thousand years later, the Son of David would be born (Luke 2:11)."),
  step({scene:'village', ch:'samuel', role:'You are Samuel the prophet, visiting Jesse’s home in Bethlehem.',
    setup:'Jesse’s oldest son, Eliab, steps forward. He is tall and strong, and he looks like a king. You are holding the horn of oil, sure that this must be the one.',
    choices:[
      {t:'Anoint Eliab right away', r:'Samuel was ready to, but the LORD stopped him.'},
      {t:'Wait and listen for what the LORD says', r:'That is wise, and the LORD did speak to Samuel.'},
      {t:'Ask whether there are any other sons', r:'Samuel did ask this, after seven sons had passed by.'}],
    ref:'1 Samuel 16:6-13',
    happened:'Samuel thought, “Surely here before the LORD is His anointed.” But God said, “man sees the outward appearance, but the LORD sees the heart” (1 Samuel 16:7). Seven sons passed by. The youngest was out tending the sheep, and he was the one: David.'}),
  build("1 Samuel 16:7"),
  whereJesus("Samuel anointed David with oil, and the Spirit of the LORD rushed upon him (1 Samuel 16:13). The titles Messiah and Christ both mean what?",
    ["The Anointed One","The Good Shepherd","The Great Teacher","The Mighty Warrior"],
    "John 1:41 explains that “Messiah” is translated as “Christ,” and both mean anointed. Acts 10:38 says “God anointed Jesus of Nazareth with the Holy Spirit and with power.” David was an anointed king; Jesus is the Anointed King every king was pointing to.")
]},

// ───────────────────────── 543 ─────────────────────────
{ id:543, title:"David and Goliath", sub:"The battle is the LORD’s",
  tier:TIER, verses:["1 Samuel 17:47"], items:[
  mc("Why were Saul and the whole army of Israel afraid?",
    ["A giant champion, Goliath, dared them to fight him","Their swords and spears were broken","Samuel had left them alone","The Philistines had chariots of fire"],
    "1 Samuel 17:4, 11. Goliath stood over nine feet tall, and for forty days he came out morning and evening to mock Israel (1 Samuel 17:16). Not one soldier would face him."),
  mc("How did young David end up at the battle in the first place?",
    ["His father sent him with food for his brothers","Saul invited him to lead the army","He was chasing a lion that ran off","He had signed up to be a soldier"],
    "1 Samuel 17:17. David came as a delivery boy with roasted grain and bread. God often uses ordinary errands to put His people right where He wants them."),
  mc("What bothered David most about Goliath?",
    ["He defied the armies of the living God","He was taller than King Saul","He had insulted David’s brothers by name","He had stolen sheep from Bethlehem"],
    "1 Samuel 17:26: “Just who is this uncircumcised Philistine, that he should defy the armies of the living God?” Everyone else saw a giant; David saw a man insulting God."),
  tf("Before he faced Goliath, David had already seen God rescue him from a lion and a bear.", true,
    "1 Samuel 17:37: “The LORD, who delivered me from the claws of the lion and the bear, will deliver me from the hand of this Philistine.” Remembering God’s past help gave David courage for the next battle."),
  step({scene:'hills', ch:'david', role:'You are David, a shepherd boy in King Saul’s camp.',
    setup:'Saul has agreed to let you fight Goliath. Now he puts his own tunic on you, sets a bronze helmet on your head and straps on his armor. You try to walk, and everything clanks.',
    choices:[
      {t:'Take it off and use what God trained you with', r:'That is just what David did, trusting the LORD rather than the king’s armor.'},
      {t:'Keep the armor on, since it is the king’s best', r:'It looks safer, but David could not even walk in it.'},
      {t:'Ask for a smaller set of armor', r:'A practical idea, but David’s confidence was never in armor.'}],
    ref:'1 Samuel 17:38-40',
    happened:'“I cannot walk in these,” David said to Saul, and he took them off. He chose five smooth stones from the brook, put them in his shepherd’s bag, and went out with his sling in hand (1 Samuel 17:39–40).'}),
  order("Put the battle in order, earliest first.",
    ["Goliath challenges Israel morning and evening","David brings food to his brothers","David tells Saul he will fight","David picks five smooth stones from the brook","The stone strikes Goliath and he falls facedown"],
    "1 Samuel 17:16; 17:17; 17:32; 17:40; 17:49. A shepherd with a sling did what an army of trained soldiers would not."),
  mcN("What did David say he was coming against Goliath with?",
    ["The name of the LORD of Hosts","A sword bigger than Goliath’s","King Saul’s armor and helmet","An army of mighty men behind him"],
    "1 Samuel 17:45: “I come against you in the name of the LORD of Hosts, the God of the armies of Israel.” David’s weapon was trust in God, who had already been defied.",
    ["David had no sword in his hand when he struck down the Philistine (1 Samuel 17:50).",
     "David tried on Saul’s armor and took it off (1 Samuel 17:39).",
     "David went out alone while the army stayed back, dismayed and afraid (1 Samuel 17:11, 32)."]),
  mc("According to 1 Samuel 17:46–47, what did David want everyone watching to learn?",
    ["That the LORD saves, and not by sword or spear","That David was the best fighter in Israel","That slings are better than swords","That giants are not really dangerous"],
    "1 Samuel 17:46–47: “the whole world will know that there is a God in Israel,” and “it is not by sword or spear that the LORD saves.” The point of the story is not David’s bravery but God’s power."),
  build("1 Samuel 17:47"),
  whereJesus("David went out alone and won a victory for a whole army that could not fight. How does Hebrews 2:14 describe what Jesus did by His death?",
    ["He destroyed him who holds the power of death, the devil","He became a famous soldier in Rome","He taught His followers to use slings","He defeated the Philistines in Gath"],
    "Hebrews 2:14 says that by His death Jesus would “destroy him who holds the power of death, that is, the devil.” Like David, Jesus stood in for His people and faced the enemy they could not beat, and His victory becomes theirs.")
]},

// ───────────────────────── 544 ─────────────────────────
{ id:544, title:"A Forever Throne", sub:"God’s promise, David’s fall and mercy",
  tier:TIER, verses:["Psalm 51:10"], items:[
  mapQ("After being anointed king at Hebron, David captured the fortress of Zion and made it the City of David. Find it.", "jerusalem",
    "2 Samuel 5:3, 7. Jerusalem became the royal city, and David brought the ark of God there with dancing and joy (2 Samuel 6:14)."),
  mc("Living in his new palace, what did David want to build for God?",
    ["A house for the ark of God","A wall around Bethlehem","A tower reaching to heaven","A new palace for Samuel"],
    "2 Samuel 7:2: “Here I am, living in a house of cedar, while the ark of God remains in a tent.” David’s desire was good, but God had something even bigger in mind."),
  mc("Instead of letting David build Him a house, what did God promise to build for David?",
    ["A house: a royal family line with a throne forever","A bigger palace made of cedar","A golden statue in Jerusalem","A second tabernacle in Hebron"],
    "2 Samuel 7:11, 16: “He Himself will establish a house for you,” and “your throne will be established forever.” David’s son would build the temple (2 Samuel 7:13), but God would build David’s dynasty."),
  tf("God said David’s royal line would last only as long as David’s sons obeyed perfectly.", false,
    "2 Samuel 7:14–15. God promised to discipline the king’s son when he did wrong, but added, “My loving devotion will never be removed from him.” The promise rested on God’s faithfulness, not on the family’s."),
  mc("How did David respond when Nathan told him God’s promise?",
    ["He sat before the LORD and asked, “Who am I?”","He boasted to the kings around him","He started building the temple anyway","He asked God for a larger army"],
    "2 Samuel 7:18: “Who am I, O Lord GOD, and what is my house, that You have brought me this far?” Grace does not make God’s people proud; it makes them grateful."),
  {minAge:10, ...order("David’s great sin and God’s mercy. Put these in order, earliest first.",
    ["David stays in Jerusalem while his army goes to war","David takes Bathsheba, the wife of Uriah","David has Uriah put where he will be killed in battle","Nathan tells a story and says, “You are that man!”","David confesses, “I have sinned against the LORD”"],
    "2 Samuel 11:1; 11:4; 11:15; 12:7; 12:13. Even a man after God’s own heart fell into terrible sin. The story shows that Israel’s greatest king also needed a Savior.")},
  step({scene:'palace', ch:'david', role:'You are King David on your throne in Jerusalem.',
    setup:'Nathan the prophet tells you about a rich man with many flocks who stole a poor man’s only little lamb. You burn with anger and say the man deserves to die. Then Nathan looks at you and says, “You are that man!”',
    choices:[
      {t:'Admit it: you have sinned against the LORD', r:'That is true repentance, and it is what David did.'},
      {t:'Explain that a king has his reasons', r:'Many leaders make excuses, but Nathan had spoken God’s word.'},
      {t:'Order Nathan out of the palace', r:'A proud king might, but that would only add sin to sin.'}],
    ref:'2 Samuel 12:1-13',
    happened:'David said to Nathan, “I have sinned against the LORD.” Nathan replied, “The LORD has taken away your sin,” and “You will not die” (2 Samuel 12:13). David later poured out his confession in Psalm 51.'}),
  mcN("Psalm 51 was written after Nathan came to David. What does David ask God for?",
    ["A clean heart and a right spirit","A chance to explain his reasons","That no one would ever find out","That God would overlook it because he was king"],
    "Psalm 51:10: “Create in me a clean heart, O God.” David knew he could not scrub his own heart clean. Only God could create a new one, which is what God promises in the gospel (1 John 1:9).",
    ["David made no excuses: “Against You, You only, have I sinned” (Psalm 51:4).",
     "Psalm 51’s heading says Nathan had already come to him; the sin was out in the open.",
     "Nathan said David had “despised the command of the LORD” (2 Samuel 12:9); being king gave him no pass."]),
  build("Psalm 51:10"),
  whereJesus("God promised David a throne forever. When Gabriel told Mary about her Son, what did he say about David’s throne?",
    ["God would give it to Jesus, and His kingdom would never end","It would be torn down and forgotten","It belonged only to the past","Herod would sit on it forever"],
    "Luke 1:32–33: “The Lord God will give Him the throne of His father David,” and “His kingdom will never end!” Every king after David died; the promise of 2 Samuel 7 came true in Jesus, the Son of David who rose and reigns forever.")
]},

// ───────────────────────── 545 ─────────────────────────
{ id:545, title:"Solomon’s Temple", sub:"Wisdom, glory and a kingdom torn in two",
  tier:TIER, verses:["2 Chronicles 7:14"], items:[
  step({scene:'palace', ch:'solomon', role:'You are Solomon, the young new king of Israel.',
    setup:'You feel like “only a little child” leading a great nation. One night at Gibeon the LORD appears to you in a dream and says, “Ask, and I will give it to you!”',
    choices:[
      {t:'Ask for an understanding heart to lead God’s people', r:'That is just what Solomon asked, and it pleased the Lord.'},
      {t:'Ask for a long life', r:'A natural wish, and God noticed Solomon did not ask for it.'},
      {t:'Ask for great riches', r:'Many would, but Solomon did not, and God gave riches anyway.'}],
    ref:'1 Kings 3:5-12',
    happened:'Solomon prayed, “give Your servant an understanding heart to judge Your people and to discern between good and evil” (1 Kings 3:9). God promised him “a wise and discerning heart” (1 Kings 3:12).'}),
  mc("Why did God also give Solomon riches and honor?",
    ["Because he asked for wisdom instead of wealth","Because he paid the priests in gold","Because David had asked for them first","Because Solomon was the oldest son"],
    "1 Kings 3:11–13. Solomon did not ask for long life, wealth or victory over enemies, so God gave him riches and honor as well, gifts he had not requested. Jesus taught the same pattern: seek first the kingdom of God, “and all these things will be added unto you” (Matthew 6:33)."),
  mc("Two women each claimed the same baby. When Solomon judged the case, what did all Israel see?",
    ["That the wisdom of God was in him to do justice","That Solomon was a harsh, cruel king","That the law of Moses was unclear","That neither woman was the mother"],
    "1 Kings 3:27–28. Solomon found the true mother by her love for the child, and the people “saw that the wisdom of God was in him to administer justice.”"),
  mc("When the ark was brought into the finished temple, what filled the house of the LORD?",
    ["The cloud of the glory of the LORD","Smoke from Solomon’s kitchens","Gold from the queen of Sheba","A great wind from the sea"],
    "1 Kings 8:10–11: “the glory of the LORD filled the house of the LORD,” just as it had filled the tabernacle (Exodus 40:34). Later Jesus spoke of His own body as the temple (John 2:19–21)."),
  mcN("As he dedicated the temple, what did Solomon understand about God?",
    ["No building can contain Him","He would live only in Jerusalem from then on","The temple was greater than heaven","He needed a house so He could rest"],
    "1 Kings 8:27: “The heavens, even the highest heavens, cannot contain You, much less this temple I have built.” The temple was a gift so God could meet with His people, not a box to hold Him.",
    ["Solomon prayed for God to hear “from heaven, Your dwelling place” (1 Kings 8:30), not only in Jerusalem.",
     "Solomon said the opposite: not even the highest heavens can contain God (1 Kings 8:27).",
     "God never needs rest: He “will neither slumber nor sleep” (Psalm 121:4)."]),
  tf("Solomon stayed wholeheartedly devoted to the LORD all his life.", false,
    "1 Kings 11:4: “when Solomon grew old, his wives turned his heart after other gods.” God had warned that a king must not take many wives, “lest his heart go astray” (Deuteronomy 17:17). Even the wisest king needed a Savior."),
  mapQ("After Solomon died, his son Rehoboam went to which city to be made king, only to see ten tribes walk away?", "shechem",
    "1 Kings 12:1, 16. Rehoboam threatened a heavier yoke, and the northern tribes cried, “To your tents, O Israel!” Only Judah stayed with the house of David (1 Kings 12:20)."),
  order("From glory to division: put these in order, earliest first.",
    ["Solomon asks God for an understanding heart","Solomon begins building the house of the LORD","The glory of the LORD fills the temple","Solomon’s heart turns after other gods","Ten tribes make Jeroboam king, and the kingdom divides"],
    "1 Kings 3:9; 6:1; 8:11; 11:4; 12:20. Yet God kept one tribe for David’s son “so that My servant David will always have a lamp before Me in Jerusalem” (1 Kings 11:36)."),
  build("2 Chronicles 7:14"),
  whereJesus("The queen of Sheba traveled far to hear Solomon’s wisdom. What did Jesus say about Himself in Matthew 12:42?",
    ["“One greater than Solomon is here”","That Solomon was the last true king","That He would rebuild Solomon’s palace","That wisdom no longer mattered"],
    "Matthew 12:42. Solomon’s wisdom faded and his kingdom split, but in Jesus “are hidden all the treasures of wisdom and knowledge” (Colossians 2:3). He is the Son of David whose throne God promised would stand forever.")
]}
];

const reads = {
  541:{ ref:"Ruth 4:9–22", book:"Ruth", why:"In the dark days of the judges, a kinsman-redeemer buys back what was lost, and a Moabite widow becomes the great-grandmother of King David." },
  542:{ ref:"1 Samuel 16:1–13", book:"1 Samuel", why:"Samuel goes to Bethlehem expecting a king who looks the part, and God chooses the youngest son out with the sheep." },
  543:{ ref:"1 Samuel 17:32–50", book:"1 Samuel", why:"A shepherd boy refuses the king’s armor and faces a giant in the name of the LORD of Hosts." },
  544:{ ref:"2 Samuel 7:1–17", book:"2 Samuel", why:"David wants to build God a house, and God promises instead to build David a house and a throne that will last forever." },
  545:{ ref:"1 Kings 8:1–30", book:"1 Kings", why:"The glory of the LORD fills Solomon’s temple, and Solomon prays to the God whom even the highest heavens cannot contain." }
};

const responds = {
  541:{ q:"Where are you tempted to do what is right in your own eyes instead of trusting God’s way?",
    pray:["the God who is with you wherever you go","following your own heart instead of His word","courage to choose His people and His ways"],
    acts:["Read Joshua 1:9 aloud before something that scares you","Thank Jesus that He is your Redeemer, like Boaz","Show kindness to someone who is new or far from home, as Boaz did for Ruth"] },
  542:{ q:"Do you judge people, or yourself, by what shows on the outside?",
    pray:["the God who sees the heart","caring more about looks than obedience","a heart that listens to His voice"],
    acts:["Pray Samuel’s words: “Speak, for Your servant is listening”","Encourage someone who is often overlooked","Obey one thing God has shown you in His word today, right away"] },
  543:{ q:"What giant are you facing that feels too big for you?",
    pray:["the LORD who fights for His people","fear that forgets His past help","faith to trust Him in the next battle"],
    acts:["Write down one time God helped you before, like David’s lion and bear","Tell a friend that the battle is the LORD’s","Thank Jesus for defeating sin, death and the devil for you"] },
  544:{ q:"Is there sin you need to stop hiding and bring to God today?",
    pray:["the God who keeps His promises forever","excuses that cover up sin","thanks that the LORD takes away sin"],
    acts:["Pray Psalm 51:10 slowly, as your own prayer","Confess a wrong to someone you have hurt and ask forgiveness","Read Luke 1:32–33 and thank God for the forever King"] },
  545:{ q:"What would you ask God for if He said, “Ask, and I will give it to you”?",
    pray:["Jesus, the One greater than Solomon","a heart that slowly drifts from God","wisdom from the God who gives generously"],
    acts:["Ask God for wisdom using James 1:5","Notice one thing pulling your heart away from God and turn from it","Gather with your church to worship, remembering that God dwells with His people"] }
};

const verses = {
  "Joshua 1:9":"Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go.”",
  "1 Samuel 16:7":"But the LORD said to Samuel, “Do not consider his appearance or height, for I have rejected him; the LORD does not see as man does. For man sees the outward appearance, but the LORD sees the heart.”",
  "1 Samuel 17:47":"And all those assembled here will know that it is not by sword or spear that the LORD saves; for the battle is the LORD’s, and He will give all of you into our hands.”",
  "Psalm 51:10":"Create in me a clean heart, O God, and renew a right spirit within me.",
  "2 Chronicles 7:14":"If My people who are called by My name humble themselves and pray and seek My face and turn from their wicked ways, then I will hear from heaven, forgive their sin, and heal their land.",
  "2 Samuel 7:16":"Your house and kingdom will endure forever before Me, and your throne will be established forever.”"
};

const verseNotes = {
  "Joshua 1:9":"God’s command to be brave comes with a reason: He is with His people wherever they go. Courage is not feeling no fear; it is trusting the God who goes with you.",
  "1 Samuel 16:7":"People judge by height and looks; God looks at the heart. He chose the youngest shepherd boy, and in Jesus He sent a King who had “no stately form or majesty to attract us” (Isaiah 53:2), yet He is the King of kings.",
  "1 Samuel 17:47":"David’s victory was not about a brave boy beating a big bully. It was about the LORD, who saves His people without sword or spear, just as He saved us through the cross.",
  "Psalm 51:10":"David did not ask God to polish his old heart but to create a new one. Only God can make a heart clean, and He does it for everyone who confesses and trusts in Christ.",
  "2 Chronicles 7:14":"God spoke these words to Solomon after the temple was dedicated. Even when His people fail, the way back is open: humble yourself, pray, seek God and turn from sin, and He promises to hear and forgive.",
  "2 Samuel 7:16":"God promised David a throne forever. Kings came and went, the kingdom split and later fell, but the promise stood, and it came true in Jesus, the Son of David whose kingdom will never end."
};

const scenes = { 541:'river', 542:'village', 543:'hills', 544:'palace', 545:'temple' };

const cast = { joshua:[541], ruth:[541], samuel:[542], david:[542,543,544,545], solomon:[545] };

const chars = [
  { id:"david",   n:"David",   ini:"DA", r:"legendary", fact:"God called David “a man after My own heart” (Acts 13:22), and promised that his throne would be established forever (2 Samuel 7:16)." },
  { id:"samuel",  n:"Samuel",  ini:"SA", r:"epic",      fact:"As a boy Samuel answered God’s call, “Speak, for Your servant is listening,” and later anointed both Saul and David (1 Samuel 3:10; 16:13)." },
  { id:"solomon", n:"Solomon", ini:"SO", r:"epic",      fact:"Solomon asked God for an understanding heart and built the temple that the glory of the LORD filled (1 Kings 3:9; 8:11)." },
  { id:"ruth",    n:"Ruth",    ini:"RU", r:"rare",      fact:"Ruth the Moabitess told Naomi, “your God will be my God,” and became the great-grandmother of King David (Ruth 1:16; 4:17)." }
];

const looks = {
  david:   { skin:'b', hair:'aub', style:'curly', beard:'short', age:'young', head:'crown', headC:'#d8b04a', band:'#8a5a1a', robe:'#5a2e7a', trim:'#e0c27a', acc:'crook' },
  samuel:  { skin:'b', hair:'wht', style:'long', beard:'long', age:'old', head:'cloth', headC:'#e8dfc8', band:'#6a4a2a', robe:'#4a5a6e', trim:'#d6c08a', acc:'jar' },
  solomon: { skin:'b', hair:'blk', style:'long', beard:'full', age:'young', head:'crown', headC:'#e3c25a', band:'#7a1f2b', robe:'#7a1f2b', trim:'#e8c56a', acc:'scroll' },
  ruth:    { skin:'b', hair:'brn', fem:1, head:'veil', headC:'#e6d3a3', joy:1, robe:'#6e7f3a', trim:'#e2c36b', acc:'leaf' }
};

const profiles = {
  david:{ title:"Shepherd king",
    bio:"David was the youngest son of Jesse of Bethlehem, a shepherd boy whom God chose and Samuel anointed. He defeated Goliath in the name of the LORD, waited years to become king, and made Jerusalem his capital. God promised him a throne forever. David also sinned terribly, but he confessed and found mercy, and Jesus is called the Son of David.",
    story:[["Anointed by Samuel in Bethlehem","1 Samuel 16:13"],["Plays the harp for King Saul","1 Samuel 16:23"],["Defeats Goliath","1 Samuel 17:50"],["Made king of all Israel at Hebron","2 Samuel 5:3"],["Captures Zion, the City of David","2 Samuel 5:7"],["Receives God’s forever promise","2 Samuel 7:16"],["Confesses his sin to Nathan","2 Samuel 12:13"]],
    said:"1 Samuel 17:45",
    links:[["samuel","anointed by"],["solomon","son"],["ruth","great-grandmother"]],
    lv:[542,543,544,545],
    ask:[
      ["What was David doing when Samuel came to anoint a king?","Tending the sheep","Fighting the Philistines","Playing the harp for Saul","Studying with the priests","1 Samuel 16:11: “he is tending the sheep.”"],
      ["How many smooth stones did David choose from the brook?","Five","One","Three","Seven","1 Samuel 17:40."],
      ["How old was David when he became king?","Thirty","Twelve","Fifty","Eighty","2 Samuel 5:4: he reigned forty years."]
    ]},
  samuel:{ title:"Prophet and last judge",
    bio:"Samuel was the son Hannah prayed for, given back to serve the LORD at the tabernacle. As a boy he heard God call his name, and he grew into a prophet whose words God did not let fall to the ground. He judged Israel all his life, anointed Saul as the first king, and later anointed young David.",
    story:[["Hears the LORD call his name","1 Samuel 3:10"],["Grows as a trusted prophet","1 Samuel 3:19"],["Hears Israel ask for a king","1 Samuel 8:5"],["Anoints Saul","1 Samuel 10:1"],["Tells Saul obedience is better than sacrifice","1 Samuel 15:22"],["Anoints David","1 Samuel 16:13"]],
    said:"1 Samuel 3:10",
    links:[["david","anointed"]],
    lv:[542],
    ask:[
      ["What did the boy Samuel answer when the LORD called him?","“Speak, for Your servant is listening”","“Let me sleep a little longer”","“Who is calling me?”","“Send someone else”","1 Samuel 3:10."],
      ["Whom did God say Israel rejected when they asked for a king?","The LORD Himself","Samuel","Moses","Joshua","1 Samuel 8:7."],
      ["Whose house did God send Samuel to with his horn of oil?","Jesse of Bethlehem","Saul of Gibeah","Boaz of Moab","Eli of Shiloh","1 Samuel 16:1."]
    ]},
  solomon:{ title:"The wise king who built the temple",
    bio:"Solomon was the son of David and Bathsheba, and the LORD loved him. When God told him to ask for anything, Solomon asked for an understanding heart, and God made him famous for wisdom. He built the temple in Jerusalem, and God’s glory filled it. But in old age his many wives turned his heart to other gods, and after he died the kingdom split in two.",
    story:[["Born to David and Bathsheba","2 Samuel 12:24"],["Sits on David’s throne","1 Kings 2:12"],["Asks God for an understanding heart","1 Kings 3:9"],["Judges between two mothers","1 Kings 3:27"],["Begins building the temple","1 Kings 6:1"],["Sees the glory fill the temple","1 Kings 8:11"],["His heart turns after other gods","1 Kings 11:4"]],
    said:"1 Kings 8:27",
    links:[["david","father"]],
    lv:[545],
    ask:[
      ["Where did the LORD appear to Solomon in a dream?","Gibeon","Bethlehem","Hebron","Shechem","1 Kings 3:5."],
      ["How many proverbs did Solomon compose?","Three thousand","Twelve","One hundred","Forty","1 Kings 4:32: and his songs numbered a thousand and five."],
      ["Who came from far away to test Solomon with hard questions?","The queen of Sheba","Pharaoh’s daughter","The king of Moab","Goliath’s brother","1 Kings 10:1."]
    ]},
  ruth:{ title:"Loyal daughter-in-law",
    bio:"Ruth was a young woman from Moab who married into an Israelite family that had moved there during a famine. When her husband died, she refused to leave her mother-in-law Naomi and chose Israel’s God as her own. In Bethlehem she gleaned barley in the field of Boaz, who became her kinsman-redeemer and husband. Her son Obed was King David’s grandfather.",
    story:[["Clings to Naomi","Ruth 1:14"],["Makes Naomi’s God her God","Ruth 1:16"],["Arrives at the barley harvest","Ruth 1:22"],["Gleans in the field of Boaz","Ruth 2:3"],["Asks Boaz to redeem her","Ruth 3:9"],["Gives birth to Obed","Ruth 4:13"]],
    said:"Ruth 1:16",
    links:[["david","great-grandson"]],
    lv:[541],
    ask:[
      ["What country was Ruth from?","Moab","Egypt","Philistia","Babylon","Ruth 1:4."],
      ["What harvest was beginning when Ruth and Naomi reached Bethlehem?","The barley harvest","The grape harvest","The olive harvest","The fig harvest","Ruth 1:22."],
      ["What was the name of Ruth’s son?","Obed","Jesse","Boaz","Mahlon","Ruth 4:17: he became the father of Jesse, the father of David."]
    ]}
};

return { lessons, reads, responds, verses, verseNotes, scenes, cast, chars, looks, profiles };
})();

// Barley · Story Path · ACT 5: Exile and Hope (episodes 551–555)
// Act description: Judgment, exile and the prophets’ promise of a new covenant.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, build, step, whereJesus.
const STORY5 = (() => {

const TIER = "Act 5 · Exile and Hope";

const lessons = [
// ───────────────────────── 551 ─────────────────────────
{ id:551, title:"Fire on Carmel", sub:"The LORD, He is God",
  tier:TIER, verses:["1 Kings 18:39"], items:[
  mc("After Solomon, the kingdom split in two. What did King Ahab of Israel lead his people to do?",
    ["Worship Baal, a false god","Build a second temple to the LORD","Make peace with Egypt","Go back to slavery"],
    "1 Kings 16:30–32: Ahab “did evil in the sight of the LORD, more than all who were before him.” He married Jezebel, served Baal, and set up an altar for Baal in Samaria."),
  mc("On Mount Carmel, what question did Elijah put to all the people?",
    ["“How long will you waver between two opinions?”","“Who will go up and fight for us?”","“Why have you left Egypt?”","“Where is the ark of the covenant?”"],
    "1 Kings 18:21. Israel wanted to keep the LORD and Baal both. Elijah said, “If the LORD is God, follow Him. But if Baal is God, follow him.” The people did not answer a word."),
  tf("On Mount Carmel Elijah stood alone against four hundred and fifty prophets of Baal.", true,
    "1 Kings 18:22. One man against hundreds looked like a hopeless match, but the contest was never Elijah against Baal’s prophets. It was the living God against an idol that could not hear."),
  order("Put the showdown on Carmel in order, earliest first.",
    ["Elijah tells Ahab there will be no rain","Baal’s prophets shout from morning until noon","Elijah repairs the LORD’s altar with twelve stones","Water is poured on the offering three times","The fire of the LORD falls"],
    "1 Kings 17:1; 18:26; 18:30–31; 18:34; 18:38. Baal was said to bring storms and rain, yet for three and a half years the sky stayed shut (Luke 4:25). The drought itself showed who really rules the weather."),
  step({scene:'mount', ch:'elijah', role:'You are Elijah on Mount Carmel.',
    setup:'All day the prophets of Baal have danced and shouted, and nothing has happened. Now it is your turn, the sun is going down, and the whole nation is watching your altar.',
    choices:[
      {t:'Soak the sacrifice with water so no one can call it a trick', r:'Bold faith, and Elijah did exactly that, three times over.'},
      {t:'Pray a short, simple prayer to the LORD', r:'That is what Elijah did, with no shouting and no dancing.'},
      {t:'Rebuild the broken altar with twelve stones first', r:'Wise, and Elijah did it to remind everyone they were one people under one God.'}],
    ref:'1 Kings 18:30-39',
    happened:'Elijah repaired the altar, soaked it with water and prayed, “Answer me, O LORD! Answer me, so that this people will know that You, the LORD, are God.” Then “the fire of the LORD fell and consumed the sacrifice, the wood, the stones, and the dust” (1 Kings 18:37–38).'}),
  mc("Baal’s prophets shouted, “O Baal, answer us!” for hours. What happened?",
    ["There was no sound, and no one answered","A small fire started and went out","Baal answered with thunder","The altar cracked in two"],
    "1 Kings 18:26. An idol has ears but cannot hear. Elijah even teased them that Baal might be asleep (1 Kings 18:27). The true God hears His people when they call."),
  mcN("What did Elijah ask God to do in his prayer at the altar?",
    ["Show the people He is God and turn their hearts back","Make Elijah famous in Israel","Strike Ahab dead on the spot","Let Baal’s prophets join his side"],
    "1 Kings 18:37: “so that this people will know that You, the LORD, are God, and that You have turned their hearts back again.” Elijah wanted God’s glory and the people’s return, not his own fame.",
    ["Elijah asked that people would know the LORD is God and that Elijah was only His servant (1 Kings 18:36).",
     "Elijah prayed for the people’s hearts, not for the king’s death (1 Kings 18:37).",
     "Elijah was not trying to win prophets to himself but to turn Israel back to the LORD."]),
  mc("Later, worn out and afraid, Elijah told God he was the only faithful one left. What did God tell him?",
    ["Seven thousand in Israel had not bowed to Baal","He should give up and go home","Jezebel would soon become a believer","He would never have to work again"],
    "1 Kings 19:18. God met His tired prophet with food, rest and a “still, small voice” (1 Kings 19:12). Elijah was not as alone as he felt, and neither is any believer today."),
  build("1 Kings 18:39"),
  whereJesus("On Carmel the fire of the LORD fell on the sacrifice, not on the people who had wavered. How does that point to Jesus?",
    ["Jesus took God’s judgment as the sacrifice in our place","Jesus called fire down on His enemies","Jesus rebuilt Elijah’s altar on Carmel","Jesus never had to suffer for anyone"],
    "1 Peter 2:24: “He Himself bore our sins in His body on the tree.” Wavering sinners deserved the fire, but God let it fall on a sacrifice. At the cross the judgment fell on Jesus, so all who trust Him go free.")
]},

// ───────────────────────── 552 ─────────────────────────
{ id:552, title:"Jerusalem Falls", sub:"God warned again and again",
  tier:TIER, verses:["Lamentations 3:22"], items:[
  mc("According to 2 Kings 17:13, what did the LORD do through His prophets before sending His people into exile?",
    ["Warned them to turn from their wicked ways","Kept silent and let them do as they pleased","Promised they would never be punished","Told them to make peace with Baal"],
    "2 Kings 17:13: “Turn from your wicked ways and keep My commandments.” Prophet after prophet carried the same message. Verse 14 adds the sad answer: “But they would not listen.”"),
  mc("The northern kingdom of Israel fell first. Which empire carried its people away?",
    ["Assyria","Egypt","Rome","Greece"],
    "2 Kings 17:6, 23. Samaria was captured and the people exiled to Assyria. Verse 7 says it happened “because the people of Israel had sinned against the LORD their God, who had brought them out of the land of Egypt.”"),
  tf("God sent Judah into exile suddenly, without any warning.", false,
    "2 Chronicles 36:15 says, “Again and again the LORD, the God of their fathers, sent word to His people through His messengers because He had compassion on them.” God’s warnings were an act of love. Judgment came only when the people mocked every messenger (36:16)."),
  mcN("Jeremiah stood at the temple gate with a warning. What did he tell the people not to trust in?",
    ["Deceptive words saying the temple would keep them safe","The law God gave through Moses","Prayer to the LORD","The promises made to Abraham"],
    "Jeremiah 7:4: “Do not trust in deceptive words, saying: ‘This is the temple of the LORD.’” They thought a holy building would protect them no matter how they lived. A building cannot save anyone; only the LORD can.",
    ["Jeremiah called people back to God’s law, not away from it (Jeremiah 7:5–6).",
     "Jeremiah urged prayer and said God listens to those who seek Him (Jeremiah 29:12–13).",
     "Jeremiah built his hope on God’s covenant promises, which is why he spoke of a coming righteous Branch (Jeremiah 23:5)."]),
  step({scene:'prophecy', ch:'jeremiah', role:'You are Jeremiah, held prisoner in the courtyard of the guard.',
    setup:'Babylon’s army surrounds Jerusalem. You have told everyone the city will fall. Now your cousin Hanamel comes and asks you to buy his family field at Anathoth, land the enemy is about to take.',
    choices:[
      {t:'Buy the field and keep the deed safe', r:'That is faith in God’s promise, and Jeremiah paid for it in full.'},
      {t:'Refuse, since the land will soon belong to Babylon', r:'That would make sense on paper, but God had told Jeremiah this was His word.'},
      {t:'Ask God why He would want such a strange thing', r:'Jeremiah did pray about it afterward, praising God that nothing is too difficult for Him.'}],
    ref:'Jeremiah 32:6-17',
    happened:'Jeremiah bought the field, sealed the deed in a clay jar “to preserve them for a long time,” and announced God’s word: “Houses, fields, and vineyards will again be bought in this land” (Jeremiah 32:14–15). In the darkest hour he made a down payment on hope.'}),
  mapQ("Nebuchadnezzar burned the temple and carried the people of Judah away to his capital. Find that city.", "babel",
    "2 Chronicles 36:19–20: the Chaldeans burned the house of God and broke down the wall of Jerusalem, and those who survived were taken into exile in Babylon. The city once called Babel was now the prison of God’s people."),
  order("Put these in order, earliest first.",
    ["Israel’s northern kingdom is exiled to Assyria","God calls young Jeremiah as His prophet","Daniel is taken to Babylon as a young man","Babylon burns the temple in Jerusalem","Cyrus lets the exiles go home"],
    "2 Kings 17:6; Jeremiah 1:1–5; Daniel 1:1–6; 2 Kings 25:9; Ezra 1:1. The fall came in stages over more than a century, and God’s warnings and promises never stopped."),
  mc("How long did Jeremiah say the exile in Babylon would last?",
    ["Seventy years","Forty years","Four hundred years","Seven years"],
    "Jeremiah 25:11 and 29:10. 2 Chronicles 36:21 says the land rested “until seventy years were completed, in fulfillment of the word of the LORD spoken through Jeremiah.” Even the judgment had an end date set by God."),
  build("Lamentations 3:22"),
  whereJesus("As the kings of David’s line were falling, what did Jeremiah promise God would raise up for David?",
    ["A righteous Branch who would reign as King","A new army to defeat Babylon","A taller wall around Jerusalem","A priest to replace the kings forever"],
    "Jeremiah 23:5–6: God would raise up “a righteous Branch” whose name is “The LORD Our Righteousness.” The angel told Mary that God would give her Son “the throne of His father David” (Luke 1:32). The broken family tree would sprout again in Jesus.")
]},

// ───────────────────────── 553 ─────────────────────────
{ id:553, title:"Faithful in Babylon", sub:"Standing firm far from home",
  tier:TIER, verses:["Jeremiah 29:13"], items:[
  mc("Psalm 137 was sung by captives in a foreign land. What does its first verse say they did?",
    ["Sat by the rivers of Babylon and wept","Danced in the streets of Babylon","Built a new temple by the river","Forgot all about Jerusalem"],
    "Psalm 137:1: “By the rivers of Babylon we sat and wept when we remembered Zion.” They asked, “How can we sing a song of the LORD in a foreign land?” (137:4). The Bible gives words even for grief."),
  mc("Jeremiah sent a letter to the exiles in Babylon. What did God tell them to do there?",
    ["Build houses, plant gardens and pray for the city","Escape back to Jerusalem at night","Refuse to work for the Babylonians","Fight until Babylon fell"],
    "Jeremiah 29:5–7: “Build houses and settle down. Plant gardens.” And, “Seek the prosperity of the city to which I have sent you as exiles. Pray to the LORD on its behalf.” God’s people can bless a place that is not their true home."),
  mc("Daniel and his three friends were trained to serve the king. What did Daniel ask the chief official?",
    ["To test them for ten days on vegetables and water","To let them go home to Judah","To give them double portions of the king’s food","To make Daniel the head of the palace"],
    "Daniel 1:8, 12: Daniel “made up his mind that he would not defile himself with the king’s food.” He asked politely, and after ten days the four looked healthier than all the others (Daniel 1:15)."),
  tf("Shadrach, Meshach and Abednego refused to bow only because they were sure God would rescue them from the fire.", false,
    "Daniel 3:17–18: they said God was able to deliver them, “But even if He does not … we will not serve your gods.” Their faithfulness did not depend on a rescue. They trusted God whatever the outcome."),
  mcN("When Nebuchadnezzar looked into the blazing furnace, what did he see?",
    ["Four men walking around unharmed","Three men bound and burning","An empty furnace","Two angels putting out the flames"],
    "Daniel 3:25: “I see four men, unbound and unharmed, walking around in the fire.” When they came out, “there was no smell of fire on them” (Daniel 3:27). God did not keep them out of the fire; He met them in it.",
    ["Daniel 3:25 says they were “unbound and unharmed.” Only their ropes burned.",
     "The king saw a fourth figure with them, not an empty furnace (Daniel 3:25).",
     "The fire still raged, hot enough to kill the soldiers who threw them in (Daniel 3:22)."]),
  step({scene:'palace', ch:'daniel', role:'You are Daniel, an old man and one of the king’s top officials.',
    setup:'Jealous rivals have tricked King Darius into signing a law: for thirty days anyone who prays to any god but the king will be thrown to the lions. It is time for your daily prayers.',
    choices:[
      {t:'Pray as always, windows open toward Jerusalem', r:'That is what Daniel did, giving thanks “just as he had done before.”'},
      {t:'Pray, but quietly and out of sight', r:'Understandable, though Daniel chose not to hide his faith.'},
      {t:'Skip prayer for thirty days and stay safe', r:'Many would be tempted, but Daniel would not stop talking to his God.'}],
    ref:'Daniel 6:10-23',
    happened:'Daniel knelt three times a day and prayed as before (Daniel 6:10). He was thrown into the lions’ den, but in the morning he said, “My God sent His angel and shut the mouths of the lions” (Daniel 6:22). No wound was found on him, “because he had trusted in his God” (6:23).'}),
  order("Follow Daniel’s life in Babylon. Put these in order, earliest first.",
    ["Daniel is carried to Babylon as a young man","Daniel refuses the king’s food","His three friends are thrown into the furnace","Daniel is thrown into the lions’ den","Daniel prospers in the reign of Cyrus"],
    "Daniel 1:1–6; 1:8; 3:21; 6:16; 6:28. Daniel stayed faithful for about seventy years, under kings of Babylon and Persia, from his youth to old age."),
  mc("After Daniel came out of the lions’ den, what did King Darius decree?",
    ["Everyone must tremble before the living God of Daniel","Daniel must leave the kingdom","No one may ever pray again","The lions must be set free"],
    "Daniel 6:26: “For He is the living God, and He endures forever; His kingdom will never be destroyed.” One faithful exile’s prayers led a pagan king to honor the true God before the whole empire."),
  build("Jeremiah 29:13"),
  whereJesus("Daniel saw “One like the Son of Man coming with the clouds of heaven” who was given an everlasting kingdom. What did Jesus do with this title?",
    ["He called Himself the Son of Man","He said it meant Daniel","He said it was only a dream","He gave it to Nebuchadnezzar"],
    "Daniel 7:13–14. Son of Man was Jesus’ favorite name for Himself. At His trial He said, “you will see the Son of Man sitting at the right hand of Power and coming with the clouds of heaven” (Mark 14:62). The kingdom Daniel saw belongs to Jesus.")
]},

// ───────────────────────── 554 ─────────────────────────
{ id:554, title:"A New Covenant", sub:"A suffering Servant and a new heart",
  tier:TIER, verses:["Isaiah 53:5"], items:[
  step({scene:'temple', ch:'isaiah', role:'You are Isaiah in the temple in Jerusalem.',
    setup:'You see the Lord on a high throne while seraphim call, “Holy, holy, holy is the LORD of Hosts.” You cry out that you are a man of unclean lips. One of the seraphim touches your mouth with a glowing coal and says your sin is atoned for. Then the Lord asks, “Whom shall I send?”',
    choices:[
      {t:'Say, “Here am I. Send me!”', r:'That is exactly what Isaiah said, a forgiven man ready to serve.'},
      {t:'Stay silent, still shaking from what you saw', r:'Very understandable before such holiness, but God had just cleansed him for service.'},
      {t:'Ask what the job will cost first', r:'An honest thought, and Isaiah did ask, “How long, O Lord?” after he said yes.'}],
    ref:'Isaiah 6:1-8',
    happened:'Isaiah answered, “Here am I. Send me!” (Isaiah 6:8). God cleansed him first, then sent him. That is the order of the gospel: forgiven people become sent people.'}),
  mc("Isaiah 53:6 says, “We all like sheep have gone astray.” What does the LORD lay on His Servant?",
    ["The iniquity of us all","A golden crown","The law written on stone","The sins of His enemies only"],
    "Isaiah 53:6: “the LORD has laid upon Him the iniquity of us all.” Every sheep has wandered, and the Servant carries what the whole wandering flock deserves."),
  tf("Isaiah 53 was written after Jesus was crucified, by someone who had seen it happen.", false,
    "Isaiah prophesied in the days of the kings of Judah (Isaiah 1:1), centuries before Jesus. A complete Isaiah scroll found among the Dead Sea Scrolls was copied over a hundred years before Jesus was born. The cross was planned and promised long in advance."),
  mc("An Ethiopian official was reading Isaiah 53 and asked whom the prophet meant. What did Philip do?",
    ["Began with that Scripture and told him about Jesus","Told him it was about Isaiah himself","Said no one can know","Told him to ask the priests in Jerusalem"],
    "Acts 8:34–35: “Then Philip began with this very Scripture and told him the good news about Jesus.” The man believed and was baptized that same day (Acts 8:36–38)."),
  mcN("Jeremiah 31:31 promised a new covenant. What is new about it in verse 33?",
    ["God writes His law on His people’s hearts","God writes His law on stone again","It is only for priests and kings","It has no law at all"],
    "Jeremiah 31:33: “I will put My law in their minds and inscribe it on their hearts.” The old covenant was written on stone tablets and broken by stony hearts. The new covenant changes the heart itself.",
    ["The tablets at Sinai were stone; the new covenant is written “on their hearts” (Jeremiah 31:33).",
     "Jeremiah 31:34 says “they will all know Me, from the least of them to the greatest.”",
     "God still has a law for His people, now written inside them (Jeremiah 31:33)."]),
  mc("What does God promise in Jeremiah 31:34 about His people’s sins?",
    ["He will forgive them and remember them no more","He will remember them for seventy years","He will forgive only small sins","He will forgive them if people work hard enough"],
    "Jeremiah 31:34: “For I will forgive their iniquities and will remember their sins no more.” Hebrews 10:17 quotes this to show that Christ’s one sacrifice settled sin for good."),
  mc("In Ezekiel 36:26, what does God promise to take out and put in?",
    ["Remove a heart of stone and give a heart of flesh","Remove the temple and give a palace","Remove the law and give no rules","Remove the exiles and give new people"],
    "Ezekiel 36:26: “I will give you a new heart and put a new spirit within you.” Verse 27 adds, “I will put My Spirit within you.” Jesus called this being “born of water and the Spirit” (John 3:5)."),
  order("Follow the promise to its fulfillment. Put these in order, earliest first.",
    ["Isaiah sees the Lord on His throne in the temple","Jeremiah promises a new covenant","Jesus lifts the cup and speaks of the new covenant in His blood","Jesus is crucified among criminals","Philip explains Isaiah 53 to an Ethiopian traveler"],
    "Isaiah 6:1; Jeremiah 31:31; Luke 22:20; Luke 23:33; Acts 8:35. The prophets spoke the promise, Jesus kept it, and His followers carried the news to the nations."),
  build("Isaiah 53:5"),
  whereJesus("On the night before He died, Jesus quoted Isaiah 53:12. What did He say must be fulfilled in Him?",
    ["“And He was numbered with the transgressors”","“Here am I. Send me!”","“By the rivers of Babylon we sat and wept”","“The LORD, He is God!”"],
    "Luke 22:37. Jesus knew exactly whose song Isaiah 53 was. Hours later He was crucified between two criminals (Luke 23:33), and He bore the sin of many so that sinners could be forgiven.")
]},

// ───────────────────────── 555 ─────────────────────────
{ id:555, title:"Coming Home", sub:"Rebuilt walls and a waiting people",
  tier:TIER, verses:["Malachi 4:2"], items:[
  mc("Who sent the exiles home to rebuild the house of the LORD in Jerusalem?",
    ["Cyrus king of Persia","Nebuchadnezzar king of Babylon","Pharaoh king of Egypt","Ahab king of Israel"],
    "Ezra 1:1: “to fulfill the word of the LORD spoken through Jeremiah, the LORD stirred the spirit of Cyrus king of Persia.” God can move the heart of a king to keep His promise to His people."),
  mc("What is surprising about Isaiah 44:28?",
    ["It names Cyrus as God’s shepherd long before he ruled","It says Babylon would never fall","It says the temple would never be rebuilt","It names Nehemiah as king of Persia"],
    "Isaiah 44:28 says of Cyrus, “My shepherd will fulfill all that I desire,” and of Jerusalem, “She will be rebuilt.” God announced the rescuer by name long before he came to power."),
  mc("When the foundation of the new temple was laid, how did the people respond?",
    ["Some shouted for joy and some wept loudly","Everyone stayed silent","They went back to Babylon","They argued and stopped building"],
    "Ezra 3:11–13. Many sang, “For He is good; for His loving devotion to Israel endures forever,” while older men who had seen the first temple wept. The noise was so loud no one could tell the joy from the weeping."),
  step({scene:'palace', ch:'nehemiah', role:'You are Nehemiah, cupbearer to King Artaxerxes of Persia.',
    setup:'You have just heard that Jerusalem’s wall is broken down and its gates burned. You have been fasting and praying for days. Now, as you serve the king his wine, he notices your sad face and asks, “What is your request?”',
    choices:[
      {t:'Pray silently, then ask boldly to go and rebuild', r:'That is exactly what Nehemiah did, a quick prayer and a brave request.'},
      {t:'Hide your sadness and say nothing', r:'Safe, perhaps, but Nehemiah had prayed for this very moment.'},
      {t:'Ask only for comfort, not for help', r:'Understandable, but Nehemiah trusted God for something bigger.'}],
    ref:'Nehemiah 2:1-8',
    happened:'Nehemiah wrote, “So I prayed to the God of heaven,” and asked to be sent to rebuild the city. “And because the gracious hand of my God was upon me, the king granted my requests” (Nehemiah 2:4–8).'}),
  mapQ("Nehemiah led the people in rebuilding the broken wall of which city?", "jerusalem",
    "Nehemiah 1:3; 2:5. The city God chose for His name had lain in ruins for many years. Nehemiah 6:15 says “the wall was completed in fifty-two days.”"),
  tf("When the wall was finished, even Israel’s enemies realized God had done it.", true,
    "Nehemiah 6:16: the surrounding nations “realized that this task had been accomplished by our God.” The people worked hard, for “the people had a mind to work” (4:6), but the glory belonged to God."),
  mcN("When Ezra read God’s Law aloud and the people wept, what did Nehemiah tell them?",
    ["“Do not grieve, for the joy of the LORD is your strength”","“Keep weeping for seventy days”","“Go back to Babylon where you belong”","“Close the book; it is too hard to understand”"],
    "Nehemiah 8:10. The Law showed the people their sin, but this was a holy day to celebrate God’s goodness. The Levites explained the reading “so that the people could understand” (Nehemiah 8:8).",
    ["Nehemiah 8:9 says the opposite: “Do not mourn or weep.”",
     "The people had just come home from exile; they were not sent back.",
     "Ezra and the Levites made sure the people understood what was read (Nehemiah 8:8)."]),
  order("Put the return from exile in order, earliest first.",
    ["Cyrus sends out his proclamation","The temple foundation is laid with shouts and tears","The new temple is completed","Nehemiah rebuilds the wall in fifty-two days","Ezra reads the Law to all the people"],
    "Ezra 1:1; Ezra 3:10–13; Ezra 6:15; Nehemiah 6:15; Nehemiah 8:2–3. God brought His people home, but the story was not finished. They were still waiting for the King."),
  build("Malachi 4:2"),
  whereJesus("Malachi, the last book of the Old Testament, promised a messenger to prepare the way before the Lord came to His temple. Whom did Jesus say that messenger was?",
    ["John the Baptist","Nehemiah","Ezra","King Cyrus"],
    "Malachi 3:1; Matthew 11:10. Jesus said John was “the Elijah who was to come” (Matthew 11:14), sent in “the spirit and power of Elijah” (Luke 1:17). After Malachi, God’s people waited about four hundred years, and then the Dawn from on high came (Luke 1:78).")
]}
];

const reads = {
  551:{ ref:"1 Kings 18:20–39", book:"1 Kings", why:"One prophet, one altar and one prayer: on Mount Carmel God answers by fire and shows that the LORD alone is God." },
  552:{ ref:"2 Chronicles 36:11–23", book:"2 Chronicles", why:"The sad end of the kingdom of Judah, told in a few verses, with God’s compassion in the warnings and a door of hope at the very end." },
  553:{ ref:"Daniel 3:1–30", book:"Daniel", why:"Three young exiles refuse to bow, and the king sees a fourth man walking with them in the fire." },
  554:{ ref:"Isaiah 52:13–53:12", book:"Isaiah", why:"Seven hundred years before the cross, Isaiah describes the Servant who is pierced for our transgressions and makes many righteous." },
  555:{ ref:"Nehemiah 8:1–12", book:"Nehemiah", why:"Home at last, God’s people hear His Word read and explained, weep over their sin, and learn that the joy of the LORD is their strength." }
};

const responds = {
  551:{ q:"Is there anything you are trying to love alongside God, wavering between two opinions?",
    pray:["the LORD who answers by fire","a divided heart","courage to stand when you feel alone"],
    acts:["Read 1 Kings 18:21 and name one thing that competes with God for your heart","Encourage a believer who feels like the only one","Thank Jesus that God’s judgment fell on Him in your place"] },
  552:{ q:"Are you listening when God warns you through His Word, or hoping a religious place or habit will cover you?",
    pray:["the God who warns because He cares","ignoring His Word","hope in His mercies that never fail"],
    acts:["Read Lamentations 3:22–23 tomorrow morning","Confess one area where you have not been listening to God","Thank God that Jesus is the righteous Branch from David’s line"] },
  553:{ q:"Where do you feel like an exile, and how can you stay faithful there?",
    pray:["the God who walks with us in the fire","fear of standing out","blessing on the place where you live"],
    acts:["Pray for your town or school by name, as Jeremiah 29:7 says","Set a regular time to pray, as Daniel did","Read Psalm 137:1–4 and tell God honestly what is hard"] },
  554:{ q:"Do you trust that Jesus was pierced for your transgressions, and has God given you a new heart?",
    pray:["Jesus, the suffering Servant","a heart of stone","the new heart and the Spirit God promises"],
    acts:["Read Isaiah 53:4–6 slowly and put your own name in it","Thank God that He remembers your sins no more","Say “Here am I. Send me!” and share Isaiah 53 with a friend"] },
  555:{ q:"What broken wall in your life or church needs prayer and work, and are you waiting eagerly for the King?",
    pray:["the God who brings His people home","discouragement when rebuilding is slow","joy in the LORD as your strength"],
    acts:["Pray a quick “arrow prayer” before a hard conversation, like Nehemiah","Read God’s Word with your family and talk about what it means","Thank God that the Sun of righteousness has risen in Jesus"] }
};

const verses = {
  "1 Kings 18:39":"When all the people saw this, they fell facedown and said, “The LORD, He is God! The LORD, He is God!”",
  "Lamentations 3:22":"Because of the loving devotion of the LORD we are not consumed, for His mercies never fail.",
  "Jeremiah 29:13":"You will seek Me and find Me when you search for Me with all your heart.",
  "Isaiah 53:5":"But He was pierced for our transgressions, He was crushed for our iniquities; the punishment that brought us peace was upon Him, and by His stripes we are healed.",
  "Malachi 4:2":"“But for you who fear My name, the sun of righteousness will rise with healing in its wings, and you will go out and leap like calves from the stall."
};

const verseNotes = {
  "1 Kings 18:39":"When the fire fell, the wavering people finally said what was true all along. There is only one living God, and He alone deserves our whole hearts.",
  "Lamentations 3:22":"Written while Jerusalem lay in ruins, this verse holds on to God’s faithful love. Even in judgment His mercies never run out, and in Christ they are new every morning.",
  "Jeremiah 29:13":"God spoke this to exiles far from home. Wherever His people are, He promises to be found by those who seek Him with all their heart.",
  "Isaiah 53:5":"Isaiah wrote this centuries before the cross. Jesus was pierced and crushed in our place, and His wounds bring us peace with God and healing for our souls.",
  "Malachi 4:2":"The Old Testament ends looking for a sunrise. Jesus is that Sun of righteousness, and those who fear God’s name will leap for joy like calves set free."
};

const chars = [
  { id:"elijah",   n:"Elijah",   ini:"EL", r:"legendary", fact:"Elijah never died: he went up to heaven in a whirlwind while a chariot of fire passed between him and Elisha (2 Kings 2:11)." },
  { id:"daniel",   n:"Daniel",   ini:"DA", r:"epic",      fact:"Daniel served kings of Babylon and Persia for about seventy years and still prayed three times a day toward Jerusalem (Daniel 6:10)." },
  { id:"isaiah",   n:"Isaiah",   ini:"IS", r:"epic",      fact:"Isaiah is quoted in the New Testament more than almost any other prophet, and Jesus read from his scroll in Nazareth (Luke 4:17)." },
  { id:"jeremiah", n:"Jeremiah", ini:"JR", r:"rare",      fact:"Jeremiah was called “the weeping prophet,” yet he bought a field during a siege to show God would bring His people back (Jeremiah 32:15)." },
  { id:"nehemiah", n:"Nehemiah", ini:"NE", r:"rare",      fact:"Nehemiah was cupbearer to the king of Persia, and he led the people to rebuild Jerusalem’s wall in just fifty-two days (Nehemiah 6:15)." }
];

const looks = {
  elijah:   { skin:'c', hair:'gry', style:'wild', beard:'full', age:'old', robe:'#6b4a2e', trim:'#c8913a', acc:'cloak' },
  daniel:   { skin:'b', hair:'brn', style:'cap', beard:'short', age:'young', head:'turban', headC:'#efe6d2', band:'#5a3c8c', robe:'#4b3c8c', trim:'#d8b04a', acc:'scroll' },
  isaiah:   { skin:'b', hair:'gry', style:'long', beard:'long', age:'old', head:'cloth', headC:'#e7dcc2', band:'#7a3a2a', robe:'#2f5d7a', trim:'#e0c27a', acc:'scroll' },
  jeremiah: { skin:'b', hair:'brn', style:'long', beard:'full', age:'young', head:'cloth', headC:'#d9cdb0', band:'#4a5a3a', robe:'#5a5a3a', trim:'#b89a5a', acc:'jar' },
  nehemiah: { skin:'b', hair:'blk', style:'cap', beard:'short', age:'young', head:'turban', headC:'#f2ede0', band:'#8c3a2e', robe:'#8c3a2e', trim:'#e0b84a', acc:'hammer' }
};

const profiles = {
  elijah:{ title:"Prophet of fire",
    bio:"Elijah the Tishbite stood up to King Ahab and Queen Jezebel when Israel was turning to Baal. He prayed and the rain stopped for three and a half years, then faced Baal’s prophets alone on Mount Carmel. He was taken to heaven without dying, appeared with Moses beside Jesus on the mountain, and John the Baptist came in his spirit and power.",
    story:[["Announces the drought to Ahab","1 Kings 17:1"],["Challenges the people on Carmel","1 Kings 18:21"],["Prays and the fire falls","1 Kings 18:38"],["Hears the still, small voice","1 Kings 19:12"],["Taken up in a whirlwind","2 Kings 2:11"],["Talks with Jesus on the mountain","Matthew 17:3"]],
    said:"1 Kings 18:21",
    links:[["moses","appeared with him beside Jesus"],["jbapt","came in his spirit and power"]],
    lv:[551],
    ask:[
      ["How many prophets of Baal did Elijah face on Carmel?","Four hundred and fifty","Twelve","Seventy","Seven thousand","1 Kings 18:22."],
      ["How many stones did Elijah use to repair the altar?","Twelve","Seven","Three","Forty","1 Kings 18:31: one for each tribe of the sons of Jacob."],
      ["How did Elijah leave this world?","He went up to heaven in a whirlwind","He died in the wilderness","He was killed by Jezebel","He sailed away from Joppa","2 Kings 2:11."]
    ]},
  daniel:{ title:"Faithful exile",
    bio:"Daniel was taken from Jerusalem to Babylon as a young man and trained to serve King Nebuchadnezzar. He refused to defile himself, interpreted dreams by God’s wisdom, and rose to high office under several kings. When praying was made a crime, he kept praying and was thrown to the lions, and God shut their mouths. He saw visions of the Son of Man receiving an everlasting kingdom.",
    story:[["Taken to Babylon","Daniel 1:6"],["Refuses the king’s food","Daniel 1:8"],["Explains the king’s dream","Daniel 2:47"],["Keeps praying after the decree","Daniel 6:10"],["Rescued from the lions","Daniel 6:22"],["Sees the Son of Man","Daniel 7:13"]],
    said:"Daniel 6:22",
    links:[["jeremiah","read his prophecy of seventy years"]],
    lv:[553],
    ask:[
      ["What Babylonian name was Daniel given?","Belteshazzar","Shadrach","Meshach","Abednego","Daniel 1:7."],
      ["For how many days did Daniel ask to be tested on vegetables and water?","Ten","Three","Forty","Seventy","Daniel 1:12."],
      ["Which way did Daniel’s windows face when he prayed?","Toward Jerusalem","Toward Babylon’s gate","Toward the river","Toward the king’s palace","Daniel 6:10."]
    ]},
  isaiah:{ title:"Prophet of the Servant",
    bio:"Isaiah son of Amoz prophesied in Jerusalem during the reigns of four kings of Judah. He saw the Lord on His throne and answered God’s call with “Here am I. Send me!” He warned of judgment but spoke more of the coming Messiah than almost any prophet: a child to be born, a voice in the wilderness, and a Servant pierced for our transgressions.",
    story:[["Sees the Lord in the temple","Isaiah 6:1"],["Answers God’s call","Isaiah 6:8"],["Promises a child to be born","Isaiah 9:6"],["Announces comfort for God’s people","Isaiah 40:1"],["Names Cyrus before his time","Isaiah 44:28"],["Describes the suffering Servant","Isaiah 53:5"]],
    said:"Isaiah 6:8",
    links:[["jbapt","the voice he foretold"]],
    lv:[554],
    ask:[
      ["In the year which king died did Isaiah see the Lord on His throne?","Uzziah","David","Ahab","Cyrus","Isaiah 6:1."],
      ["What touched Isaiah’s lips?","A glowing coal from the altar","A drop of oil","A golden key","A scroll","Isaiah 6:6–7."],
      ["Whom did Philip say Isaiah 53 was about?","Jesus","Isaiah himself","King Hezekiah","Jeremiah","Acts 8:35."]
    ]},
  jeremiah:{ title:"The weeping prophet",
    bio:"Jeremiah was a priest’s son from Anathoth whom God called while he was still young. For forty years he warned Judah to turn back, and he was mocked, beaten and dropped into a muddy cistern for it. He wept over Jerusalem’s fall, yet he also announced the seventy years, the righteous Branch, and the new covenant written on the heart.",
    story:[["Called as a young man","Jeremiah 1:7"],["Warns at the temple gate","Jeremiah 7:4"],["Writes to the exiles","Jeremiah 29:7"],["Promises a new covenant","Jeremiah 31:31"],["Buys a field during the siege","Jeremiah 32:15"],["Sinks into the mud of a cistern","Jeremiah 38:6"]],
    said:"Jeremiah 32:17",
    links:[["daniel","read his prophecy in Babylon"],["nehemiah","saw his seventy years fulfilled"]],
    lv:[552,553,554],
    ask:[
      ["What did Jeremiah say when God first called him?","That he was only a child","That he was too old","That he was too busy","That he wanted to be a king","Jeremiah 1:6."],
      ["Where was Jeremiah’s hometown?","Anathoth","Bethlehem","Jericho","Babylon","Jeremiah 1:1."],
      ["Where did Jeremiah put the deed for the field he bought?","In a clay jar","In the temple treasury","Under a stone","In the king’s palace","Jeremiah 32:14."]
    ]},
  nehemiah:{ title:"Builder of the wall",
    bio:"Nehemiah was a Jewish exile who served as cupbearer to King Artaxerxes of Persia. When he heard that Jerusalem’s wall lay in ruins, he wept, fasted and prayed, then asked the king to send him to rebuild it. Despite enemies and threats, the wall was finished in fifty-two days, and Nehemiah stood with Ezra as the Law was read to the people.",
    story:[["Weeps over Jerusalem","Nehemiah 1:4"],["Prays before the king","Nehemiah 2:4"],["Asks to rebuild the city","Nehemiah 2:5"],["Leads the people in building","Nehemiah 4:6"],["Finishes the wall","Nehemiah 6:15"],["Tells the people to rejoice","Nehemiah 8:10"]],
    said:"Nehemiah 8:10",
    links:[["daniel","fellow exile in a king’s court"]],
    lv:[555],
    ask:[
      ["What job did Nehemiah have in the Persian palace?","Cupbearer to the king","Captain of the guard","Royal baker","Keeper of the forest","Nehemiah 1:11."],
      ["How long did it take to finish the wall?","Fifty-two days","Seven years","Forty days","Seventy years","Nehemiah 6:15."],
      ["What did Nehemiah say is the people’s strength?","The joy of the LORD","A high wall","The king’s army","Their own hard work","Nehemiah 8:10."]
    ]}
};

const scenes = { 551:'mount', 552:'exile', 553:'palace', 554:'prophecy', 555:'temple' };

const cast = { elijah:[551], jeremiah:[552,553,554], daniel:[553], isaiah:[554], nehemiah:[555] };

return { lessons, reads, responds, verses, verseNotes, scenes, cast, chars, looks, profiles };
})();

// Barley · Story Path · ACT 7: The Church (episodes 571–575)
// Act description: The Spirit comes and the good news spreads to the nations.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, build, step, whereJesus, persp.
const STORY7 = (() => {

const TIER = "Act 7 · The Church";

const lessons = [
// ───────────────────────── 571 ─────────────────────────
{ id:571, title:"The Spirit Comes", sub:"Wind, fire and a crowd that hears",
  tier:TIER, verses:["Acts 1:8"], items:[
  mc("Before Jesus was taken up into heaven, what did He tell His disciples to wait for in Jerusalem?",
    ["The gift the Father promised","A king to drive out the Romans","A new temple to be built","An army to gather around them"],
    "Acts 1:4–5: “wait for the gift the Father promised… in a few days you will be baptized with the Holy Spirit.” Jesus did not send His friends out in their own strength; He made them wait for God’s power."),
  tf("As Jesus rose into the clouds, the two men in white said He was gone for good.", false,
    "Acts 1:11: “This same Jesus, who has been taken from you into heaven, will come back in the same way you have seen Him go into heaven.” The church lives between His going up and His coming back."),
  mapQ("Jesus told His disciples, “Do not leave” this city, but to wait there for the Spirit. Find it.", "jerusalem",
    "Acts 1:4. In Luke 24:49 Jesus said, “remain in the city until you have been clothed with power from on high.” The good news would start in Jerusalem, the city where Jesus died and rose, and spread from there."),
  order("From the empty tomb to Pentecost: put these in order, earliest first.",
    ["Jesus appears to His disciples over forty days","A cloud hides Jesus as He is taken up","The believers pray together with one accord","Wind and flames fill the house as the Spirit comes","Peter preaches and about three thousand are baptized"],
    "Acts 1:3; Acts 1:9; Acts 1:14; Acts 2:2–4; Acts 2:41. Mary the mother of Jesus was praying with them too (Acts 1:14). The waiting time was a praying time."),
  mc("On the day of Pentecost a crowd from many nations came running. What amazed them?",
    ["Each one heard the believers speaking in his own language","The apostles had become very rich","The temple had fallen down","Jesus was standing in the street"],
    "Acts 2:6: “each one heard them speaking his own language.” At Babel God confused the languages and scattered the nations (Genesis 11:9); at Pentecost the Spirit began gathering the nations back to hear “the wonders of God” (Acts 2:11)."),
  step({scene:'pentecost', ch:'peter', role:'You are Peter on the morning of Pentecost.',
    setup:'The Spirit has just come with wind and flames, and a huge crowd is staring. Some are amazed, but others are laughing and saying you are all drunk. Only weeks ago you denied knowing Jesus three times.',
    choices:[
      {t:'Stand up and explain from Scripture what is happening', r:'That is Spirit-given courage, and it is exactly what Peter did.'},
      {t:'Laugh it off and go back inside', r:'Easy to imagine, but the Spirit had come so that the disciples would be witnesses.'},
      {t:'Let someone braver do the talking', r:'An honest feeling after his failure, yet Jesus had already restored Peter and called him to feed His sheep.'}],
    ref:'Acts 2:14-24',
    happened:'Peter “stood up with the Eleven, lifted up his voice, and addressed the crowd” (Acts 2:14). He explained that Joel’s prophecy had come true, and told them about Jesus, whom they had crucified: “God raised Him from the dead… because it was impossible for death to keep Him in its grip” (Acts 2:24).'}),
  mc("The crowd was “cut to the heart” and asked, “Brothers, what shall we do?” What did Peter tell them?",
    ["Repent and be baptized in the name of Jesus Christ","Go home and try to be better people","Offer sacrifices at the temple","Wait for another sign from heaven"],
    "Acts 2:37–38. Peter called them to turn from sin to Jesus, and Acts 2:41 says “those who embraced his message were baptized, and about three thousand were added.” Faith in Jesus came first, and baptism followed as the first step of obedience."),
  mcN("In Acts 2:39, who did Peter say the promise of the Spirit belongs to?",
    ["You and your children and all who are far off","Only the twelve apostles","Only people born in Jerusalem","Only those who had kept the law perfectly"],
    "Acts 2:39: “This promise belongs to you and your children and to all who are far off, to all whom the Lord our God will call to Himself.” The door was swinging open to every family and every nation.",
    ["The Spirit came on all the believers gathered together, not only the Twelve (Acts 2:1–4).",
     "The crowd came from many lands, from Rome to Arabia (Acts 2:9–11), and the promise reached “all who are far off.”",
     "No one keeps the law perfectly; the promise is for “everyone who calls on the name of the Lord” (Acts 2:21)."]),
  build("Acts 1:8"),
  whereJesus("Peter told the crowd who had sent the Holy Spirit. According to Acts 2:33, who poured Him out?",
    ["Jesus, raised and exalted to the right hand of God","Peter and the other apostles","The priests in the temple","King David"],
    "Acts 2:33: “Exalted, then, to the right hand of God, He has received from the Father the promised Holy Spirit and has poured out what you now see and hear.” Jesus kept His promise: “if I go, I will send Him to you” (John 16:7).")
]},

// ───────────────────────── 572 ─────────────────────────
{ id:572, title:"The First Church", sub:"Devoted, generous and bold",
  tier:TIER, verses:["Acts 4:12"], items:[
  mc("According to Acts 2:42, what four things did the first believers devote themselves to?",
    ["The apostles’ teaching, fellowship, breaking of bread and prayer","Fasting, feasts, tithes and temple sacrifices","Singing, dancing, travel and sports","Buying land, building houses, trading and saving"],
    "Acts 2:42. The first church gathered around God’s Word, one another, the Lord’s Supper and prayer. Churches today still need the same four things."),
  tf("The first church grew so fast because the believers came up with a clever plan.", false,
    "Acts 2:47: “the Lord added to their number daily those who were being saved.” The believers were faithful, glad and generous, but the growth was the Lord’s work."),
  mc("A man lame from birth asked Peter and John for money at the temple gate. What did Peter give him?",
    ["Healing in the name of Jesus Christ","A bag of silver coins","A job in the temple courts","A place to sleep at his house"],
    "Acts 3:6: “Silver or gold I do not have, but what I have I give you: In the name of Jesus Christ of Nazareth, get up and walk!” The man went into the temple “walking and leaping and praising God” (Acts 3:8)."),
  order("After the lame man was healed, put these events in order, earliest first.",
    ["Peter tells the amazed crowd it was not by his own power","Peter and John are arrested and held overnight","The council orders them not to speak in Jesus’ name","The believers pray for boldness","Their meeting place is shaken"],
    "Acts 3:12; Acts 4:3; Acts 4:18; Acts 4:29; Acts 4:31. Threats did not silence the church; they sent it to its knees, and God answered with fresh boldness."),
  step({scene:'temple', ch:'japost', role:'You are John, standing beside Peter before the Sanhedrin.',
    setup:'The same rulers who handed Jesus over to be crucified are now staring at you. They command you and Peter not to speak or teach at all in the name of Jesus, and they could throw you back in prison.',
    choices:[
      {t:'Say you cannot stop telling what you have seen and heard', r:'That is the faithful answer, and Peter and John gave it together.'},
      {t:'Promise to keep quiet so you can go home safely', r:'Many would be tempted, but obeying would mean disobeying Jesus’ command to be His witnesses.'},
      {t:'Shout angry words back at the rulers', r:'Boldness is not the same as anger, and the apostles answered with respect and with truth.'}],
    ref:'Acts 4:18-20',
    happened:'Peter and John replied, “Judge for yourselves whether it is right in God’s sight to listen to you rather than God. For we cannot stop speaking about what we have seen and heard” (Acts 4:19–20). The rulers threatened them again and let them go.'}),
  mc("When the rulers saw how bold Peter and John were, what did they realize?",
    ["That these ordinary men had been with Jesus","That they had studied with the best teachers","That they were secretly rich","That they wanted to become priests"],
    "Acts 4:13: the rulers “realized that they were unschooled, ordinary men,” and “took note that these men had been with Jesus.” Time with Jesus makes ordinary people brave."),
  mc("After they were released, what did the believers ask God for?",
    ["Boldness to keep speaking His word","Punishment for the rulers","A safe place to hide","Permission to stop preaching"],
    "Acts 4:29: “enable Your servants to speak Your word with complete boldness.” Acts 4:31 says the place was shaken and “they were all filled with the Holy Spirit and spoke the word of God boldly.”"),
  mcN("Acts 4:34 says there were no needy people among the believers. Why?",
    ["Those with land or houses gladly sold them and shared","The Roman government paid everyone","The apostles forced everyone to give","No one in Jerusalem was poor"],
    "Acts 4:34–35. Barnabas sold a field and laid the money at the apostles’ feet (Acts 4:36–37). Grace in their hearts became open hands toward one another.",
    ["Rome did not care for the poor of Jerusalem; the church cared for its own because “they shared everything they owned” (Acts 4:32).",
     "Giving was free, not forced: Peter told Ananias his property was his own to keep (Acts 5:4).",
     "There were widows and others in need (Acts 6:1); the believers shared “with anyone who was in need” (Acts 2:45)."]),
  build("Acts 4:12"),
  whereJesus("Peter told the council that Jesus is “the stone you builders rejected.” What did he say that stone has become?",
    ["The cornerstone","A stumbling block to be removed","A stone for a new altar","A boundary marker"],
    "Acts 4:11 quotes Psalm 118:22. The leaders threw Jesus away at the cross, but God raised Him and made Him the cornerstone of a new people. That is why “there is no other name under heaven given to men by which we must be saved” (Acts 4:12).")
]},

// ───────────────────────── 573 ─────────────────────────
{ id:573, title:"Stephen and Philip", sub:"Scattered seeds that spread the word",
  tier:TIER, verses:["Acts 8:4"], items:[
  mc("Why did the apostles ask the church to choose seven men “full of the Spirit and wisdom”?",
    ["Widows were being overlooked in the daily food distribution","The apostles wanted to retire","The temple needed new guards","Rome demanded a list of leaders"],
    "Acts 6:1–4. The seven cared for the widows so the apostles could devote themselves “to prayer and to the ministry of the word.” Two of the seven were Stephen and Philip (Acts 6:5)."),
  mc("When Stephen stood before the council and looked into heaven, what did he see?",
    ["Jesus standing at the right hand of God","An empty throne","The temple in flames","Moses and Elijah"],
    "Acts 7:55–56: “I see heaven open and the Son of Man standing at the right hand of God.” Jesus usually sits at God’s right hand; here He stands, as if rising to welcome His faithful witness home."),
  tf("Stephen’s last words were angry curses against the men who were stoning him.", false,
    "Acts 7:60: “Lord, do not hold this sin against them.” Stephen prayed like his Lord, who said from the cross, “Father, forgive them, for they do not know what they are doing” (Luke 23:34)."),
  mcN("The witnesses who stoned Stephen laid their garments at the feet of a young man who approved of his death. Who was he?",
    ["Saul","Philip","Gamaliel","Barnabas"],
    "Acts 7:58; Acts 8:1. Saul thought he was defending God. He had no idea that the Jesus whom Stephen saw would soon stop him on a road.",
    ["Philip was one of the seven with Stephen, and soon preached Christ in Samaria (Acts 8:5).",
     "Gamaliel was a respected teacher who had earlier advised the council to leave the apostles alone (Acts 5:34–39).",
     "Barnabas was a Levite from Cyprus, a generous believer called the Son of Encouragement (Acts 4:36–37)."]),
  order("From the seven to the desert road: put these in order, earliest first.",
    ["Seven men are chosen to serve the widows","Stephen is seized and brought before the council","Stephen is stoned outside the city","Persecution scatters the believers","Philip preaches Christ in Samaria","Philip baptizes an official from Ethiopia"],
    "Acts 6:5; Acts 6:12; Acts 7:58; Acts 8:1; Acts 8:5; Acts 8:38. The enemy meant to stamp out the church, but scattering it only spread the seed."),
  mc("Jesus said His witnesses would go to Jerusalem, Judea, Samaria and the ends of the earth. Where did Philip go when the believers were scattered?",
    ["Samaria","Rome","Egypt","Babylon"],
    "Acts 8:5: “Philip went down to a city in Samaria and proclaimed the Christ to them.” Jews and Samaritans had been enemies for centuries, yet when they believed, “they were baptized, both men and women” (Acts 8:12)."),
  step({scene:'desert', ch:'philip', role:'You are Philip on the desert road south of Jerusalem.',
    setup:'An angel sent you away from the crowds of Samaria to this empty road. A chariot rolls past carrying an important official from Ethiopia, and you can hear him reading the prophet Isaiah aloud. The Spirit says, “Go over to that chariot.”',
    choices:[
      {t:'Run up and ask if he understands what he is reading', r:'That is just what Philip did, and the man invited him up into the chariot.'},
      {t:'Wait for him to notice you first', r:'Polite, but the Spirit had told Philip to go to the chariot, and Philip ran.'},
      {t:'Hurry back to Samaria where the crowds were', r:'Crowds can seem more important, but God cares about one seeking person on a lonely road.'}],
    ref:'Acts 8:29-35',
    happened:'Philip ran up and asked, “Do you understand what you are reading?” The man answered, “How can I, unless someone guides me?” Then Philip “began with this very Scripture and told him the good news about Jesus” (Acts 8:30–35).'}),
  mc("When the chariot came to some water, the Ethiopian asked, “What is there to prevent me from being baptized?” What happened next?",
    ["Philip and the official went down into the water, and Philip baptized him","Philip told him to wait several years","Philip sprinkled him from a water jar","Philip said only Jews could be baptized"],
    "Acts 8:36–39. The official heard the good news, believed, and was baptized right away. Both “went down into the water” and “came up out of the water,” and he “went on his way rejoicing.”"),
  build("Acts 8:4"),
  whereJesus("The Ethiopian was reading Isaiah 53: “He was led like a sheep to the slaughter.” Who was the prophet writing about?",
    ["Jesus, who died silently for sinners","Isaiah himself","The Ethiopian’s king","Moses in the wilderness"],
    "Acts 8:32–35 quotes Isaiah 53:7. Philip “began with this very Scripture and told him the good news about Jesus.” Seven hundred years before the cross, God described the Lamb who would take His people’s sins.")
]},

// ───────────────────────── 574 ─────────────────────────
{ id:574, title:"The Damascus Road", sub:"The enemy becomes a brother",
  tier:TIER, verses:["2 Corinthians 5:17"], items:[
  mc("Before he met Jesus, what was Saul traveling to Damascus to do?",
    ["Arrest believers and bring them back as prisoners","Preach about Jesus in the synagogues","Visit his family in Tarsus","Buy cloth for making tents"],
    "Acts 9:1–2: Saul was “still breathing out murderous threats against the disciples of the Lord” and carried letters to arrest anyone “belonging to the Way.” No one seemed further from Jesus than Saul."),
  mapQ("Saul planned to drag believers from Damascus back to which city as prisoners?", "jerusalem",
    "Acts 9:2. Saul had already been dragging believers in Jerusalem off to prison (Acts 8:3). He meant to bring more believers back there in chains, but Jesus had other plans for him."),
  mc("After the light from heaven flashed around him, what happened to Saul?",
    ["He was blind for three days and ate and drank nothing","He became king of Damascus","He ran back to Jerusalem","He forgot everything that had happened"],
    "Acts 9:8–9. The proud man who rode out to arrest others had to be led by the hand. Later he wrote that God shines “in our hearts to give us the light of the knowledge of the glory of God in the face of Jesus Christ” (2 Corinthians 4:6)."),
  tf("When the Lord told Ananias to go and find Saul, Ananias went right away without any fear.", false,
    "Ananias answered, “Lord, many people have told me about this man and all the harm he has done to Your saints” (Acts 9:13). The Lord said, “Go! This man is My chosen instrument” (Acts 9:15), and Ananias went and greeted him as “Brother Saul” (Acts 9:17)."),
  order("Put the story of Saul’s turnaround in order, earliest first.",
    ["Saul approves of Stephen’s death","Saul asks for letters to arrest believers","A light from heaven flashes around him","Ananias lays hands on him and his sight returns","Saul is baptized","Saul preaches that Jesus is the Son of God"],
    "Acts 8:1; Acts 9:1–2; Acts 9:3; Acts 9:17–18; Acts 9:18; Acts 9:20. In a few days the church’s fiercest enemy became one of its boldest preachers."),
  step({scene:'upper', ch:'barnabas', role:'You are Barnabas, a believer in Jerusalem.',
    setup:'Saul, the man who dragged believers off to prison, has come to Jerusalem saying he follows Jesus now. The disciples are all afraid of him and do not believe he is really a disciple.',
    choices:[
      {t:'Bring Saul to the apostles and tell them his story', r:'That is encouragement in action, and it is what Barnabas did.'},
      {t:'Keep your distance until he proves himself', r:'Caution is understandable, but someone needed to take the risk of welcome.'},
      {t:'Warn everyone to lock their doors', r:'The fear was real, yet God had truly changed Saul, and fear would have kept a brother outside.'}],
    ref:'Acts 9:26-28',
    happened:'Barnabas brought Saul to the apostles and described how he had seen the Lord on the road and had spoken boldly in Damascus in the name of Jesus (Acts 9:27). So Saul stayed with them, “speaking boldly in the name of the Lord” (Acts 9:28).'}),
  mc("What was the first message Saul preached in the synagogues of Damascus?",
    ["That Jesus is the Son of God","That everyone should obey the high priest","That Stephen deserved to die","That the law of Moses saves"],
    "Acts 9:20: “Saul promptly began to proclaim Jesus in the synagogues, declaring, ‘He is the Son of God.’” People said, “The man who formerly persecuted us is now preaching the faith he once tried to destroy” (Galatians 1:23)."),
  mcN("Years later, how did Paul describe himself in 1 Timothy 1:15–16?",
    ["The worst of sinners, shown mercy by Christ","A good man who deserved to be chosen","A sinner who saved himself by working harder","A teacher who never needed mercy"],
    "1 Timothy 1:15–16: “Christ Jesus came into the world to save sinners, of whom I am the worst.” Paul says God saved him as an example, so that no one would think they are too far gone for Jesus.",
    ["Paul says he was “a blasphemer, a persecutor, and a violent man” (1 Timothy 1:13). He was chosen by grace, not merit.",
     "Paul taught that we are saved by grace through faith, “not by works, so that no one can boast” (Ephesians 2:8–9).",
     "Paul says twice, “I was shown mercy” (1 Timothy 1:13, 16). His whole life rested on mercy."]),
  build("2 Corinthians 5:17"),
  whereJesus("Saul was hurting believers, but Jesus asked him, “Saul, Saul, why do you persecute Me?” What does that show?",
    ["Jesus is so joined to His people that harm to them is harm to Him","Saul had also been at the crucifixion","Jesus did not know about the other believers","Only Jesus was being persecuted, not the church"],
    "Acts 9:4–5: “I am Jesus, whom you are persecuting.” Believers are “the body of Christ” (1 Corinthians 12:27), and the risen Lord feels what happens to every member. He does not leave His people alone in their suffering.")
]},

// ───────────────────────── 575 ─────────────────────────
{ id:575, title:"To the Ends of the Earth", sub:"The good news goes to the nations",
  tier:TIER, verses:["Acts 16:31"], items:[
  mc("Who sent Barnabas and Saul out on their first missionary journey from Antioch?",
    ["The Holy Spirit, through the praying church","The high priest in Jerusalem","The Roman emperor","A group of merchants"],
    "Acts 13:2–3: “Set apart for Me Barnabas and Saul for the work to which I have called them.” The church fasted, prayed, laid hands on them and sent them off. In Antioch the disciples were first called Christians (Acts 11:26)."),
  order("Follow Paul from Antioch to Rome. Put these in order, earliest first.",
    ["Barnabas brings Saul to teach in Antioch","The Spirit sends Barnabas and Saul out","Paul sees a man of Macedonia calling for help","Paul and Silas sing in a Philippian prison","Paul is shipwrecked on the island of Malta","Paul preaches boldly in Rome"],
    "Acts 11:25–26; Acts 13:2–3; Acts 16:9; Acts 16:25; Acts 28:1; Acts 28:30–31. Acts ends with Paul in Rome, the center of the world, proclaiming the kingdom of God “boldly and freely.”"),
  mc("By a river in Philippi, a businesswoman named Lydia listened to Paul. According to Acts 16:14, why did she believe?",
    ["The Lord opened her heart","Paul gave her a gift of purple cloth","She was afraid of being arrested","Her family made her believe"],
    "Acts 16:14: “The Lord opened her heart to respond to Paul’s message.” Paul preached, but only God can open a heart. Lydia was baptized with her household and opened her home to the believers (Acts 16:15)."),
  mc("Paul and Silas were beaten and locked in stocks. What were they doing at midnight?",
    ["Praying and singing hymns to God","Planning their escape","Arguing with the jailer","Sleeping soundly"],
    "Acts 16:25: “About midnight Paul and Silas were praying and singing hymns to God, and the other prisoners were listening to them.” Then an earthquake shook the prison, and every door flew open."),
  tf("Paul told the trembling jailer he had to make up for his wrongs before he could be saved.", false,
    "The jailer asked, “Sirs, what must I do to be saved?” They answered, “Believe in the Lord Jesus and you will be saved” (Acts 16:30–31). Salvation is God’s gift received by faith, not a reward for good deeds (Ephesians 2:8–9)."),
  step({scene:'storm', ch:'paul', role:'You are Paul, a prisoner on a ship bound for Rome.',
    setup:'For days a violent storm has hidden the sun and stars. The sailors have thrown cargo overboard, and all 276 people on board have given up hope. Last night an angel of God stood beside you.',
    choices:[
      {t:'Tell everyone to take courage because God has promised to save them', r:'That is faith speaking, and it is what Paul did.'},
      {t:'Keep the angel’s message to yourself', r:'Quiet faith is not wrong, but these frightened people needed to hear God’s promise.'},
      {t:'Join the sailors in trying to escape in the lifeboat', r:'Fear makes people grab for the lifeboat, but God had promised to save everyone on board together.'}],
    ref:'Acts 27:22-25',
    happened:'Paul urged everyone to “keep up your courage,” and said, “I believe God that it will happen just as He told me” (Acts 27:22, 25). The ship broke apart near Malta, yet “everyone was brought safely to land” (Acts 27:44).'}),
  mcN("In Berea, people listened to Paul. Why does Acts 17:11 call the Bereans “more noble-minded”?",
    ["They examined the Scriptures every day to see if these teachings were true","They were wealthier than the Thessalonians","They accepted whatever any teacher said","They refused to listen to Paul at all"],
    "Acts 17:11. The Bereans “received the message with great eagerness” and checked it against God’s Word. Glean’s Bible translation, the Berean Standard Bible, takes its name from them.",
    ["Acts 17:11 praises their eagerness and their study, not their money.",
     "They did not accept everything; they “examined the Scriptures every day” to test what they heard.",
     "They listened “with great eagerness,” and many of them believed (Acts 17:12)."]),
  Object.assign(persp("Who should be baptized?",
    "Christians agree that Jesus commanded His church to baptize “in the name of the Father and of the Son and of the Holy Spirit” (Matthew 28:19), and that baptism is not a good work that earns salvation. Acts tells of whole households being baptized, like Lydia’s and the jailer’s. Bible-believing Christians differ on whether baptism is for believers only or also for the young children of believers.",
    [
      { name:"Believers only, by immersion", held:"Baptists and many evangelical churches", home:true,
        why:"Every clear baptism in Acts follows hearing and believing the gospel: “those who embraced his message were baptized” (Acts 2:41), and the Samaritans were baptized “when they believed” (Acts 8:12). In the jailer’s house, Paul and Silas “spoke the word of the Lord to him and to everyone in his house,” and the whole household “rejoiced that they had come to believe in God” (Acts 16:32, 34). Going down into the water and coming up pictures being “buried with Him through baptism” and raised to walk in new life (Romans 6:4).",
        texts:"Acts 2:41 · Acts 8:36–39 · Acts 16:32–34 · Romans 6:3–4" },
      { name:"Believers and their children", held:"Presbyterian, Anglican, Lutheran and Methodist churches",
        why:"God gave circumcision, the sign of His covenant, to Abraham’s children (Genesis 17:10–12), and on this view baptism now plays that role. Peter said, “This promise belongs to you and your children” (Acts 2:39), and Acts records households being baptized (Acts 16:15, 33). Baptism marks children as belonging among God’s covenant people, and they are called to trust Christ for themselves as they grow.",
        texts:"Genesis 17:10–12 · Acts 2:39 · Colossians 2:11–12" }
    ],
    "Both views agree that salvation is by grace through faith in Christ alone (Ephesians 2:8–9), that baptism is a command of Jesus to be obeyed gladly, and that every person must personally repent and believe the gospel."),
    { weight:'secondary', weightNote:"Believers who trust Scripture differ on who should be baptized; all agree that salvation is by grace through faith and that Jesus commands His church to baptize." }),
  build("Acts 16:31"),
  whereJesus("In Acts 13:47 Paul quoted Isaiah: “I have made you a light for the Gentiles.” Who did old Simeon say was this light when he held the baby in the temple?",
    ["Jesus","John the Baptist","Paul","Simeon himself"],
    "Luke 2:32: Simeon called the baby Jesus “a light for revelation to the Gentiles.” Isaiah 49:6 first spoke of God’s Servant bringing salvation “to the ends of the earth.” Jesus is that light, and His church carries it to every nation, until a multitude from “every nation and tribe and people and tongue” stands before the Lamb (Revelation 7:9).")
]}
];

const reads = {
  571:{ ref:"Acts 2:1–41", book:"Acts", why:"The Spirit comes with wind and fire, and Peter, once afraid, boldly tells a huge crowd that the crucified Jesus is risen, Lord and Christ." },
  572:{ ref:"Acts 3:1–4:31", book:"Acts", why:"A lame man leaps, two ordinary fishermen face the council, and a praying church is filled with boldness." },
  573:{ ref:"Acts 8:26–40", book:"Acts", why:"On a lonely desert road, Philip explains Isaiah 53 to a seeking official, who believes, is baptized and goes home rejoicing." },
  574:{ ref:"Acts 9:1–31", book:"Acts", why:"The church’s fiercest enemy meets the risen Jesus, and a frightened disciple and a brave encourager welcome him as a brother." },
  575:{ ref:"Acts 16:11–40", book:"Acts", why:"In Philippi the Lord opens Lydia’s heart, and at midnight a jailer asks the most important question anyone can ask." }
};

const responds = {
  571:{ q:"Where is God giving you a chance to be a witness for Jesus this week?",
    pray:["the Spirit who gives power","fear of what others will think","courage to speak about Jesus"],
    acts:["Read Acts 1:8 and name one person you can tell about Jesus","Thank Jesus that He sent the Holy Spirit","Pray for missionaries taking the gospel to other languages"] },
  572:{ q:"Which of the four things in Acts 2:42 does your heart most need right now?",
    pray:["the Lord who adds to His church","a cold or careless heart toward His people","boldness under pressure"],
    acts:["Gather with your church this Sunday with Acts 2:42 in mind","Share something you have with someone in need","Pray Acts 4:29 for believers who are threatened for their faith"] },
  573:{ q:"Is there a hard thing in your life that God might use to spread His good news?",
    pray:["Jesus, the Lamb who was led to the slaughter","bitterness toward those who hurt you","eyes to see the one person God puts in your path"],
    acts:["Pray for someone who has been unkind to you, as Stephen did","Ask a friend what they think about Jesus and listen well","Read Isaiah 53 and look for Jesus in it"] },
  574:{ q:"Is there anyone you have decided is too far from God to ever come to Jesus?",
    pray:["the Savior of the worst of sinners","pride that forgets our own need of mercy","courage to welcome new believers"],
    acts:["Pray by name for someone who seems far from God","Welcome someone new at church the way Barnabas welcomed Saul","Thank God for the day He made you, or will make you, a new creation"] },
  575:{ q:"Have you believed in the Lord Jesus, and who in your household needs to hear about Him?",
    pray:["the Lord who opens hearts","worry about saying it wrong","joy for everyone who believes"],
    acts:["Tell someone the jailer’s question and Paul’s answer from Acts 16:30–31","If you have trusted Jesus, talk with your parents or pastor about baptism","Pray for one country or people group that has little access to the gospel"] }
};

const verses = {
  "Acts 1:8":"But you will receive power when the Holy Spirit comes upon you, and you will be My witnesses in Jerusalem, and in all Judea and Samaria, and to the ends of the earth.”",
  "Acts 4:12":"Salvation exists in no one else, for there is no other name under heaven given to men by which we must be saved.”",
  "Acts 8:4":"Those who had been scattered preached the word wherever they went.",
  "2 Corinthians 5:17":"Therefore if anyone is in Christ, he is a new creation. The old has passed away. Behold, the new has come!",
  "Acts 16:31":"They replied, “Believe in the Lord Jesus and you will be saved, you and your household.”"
};

const verseNotes = {
  "Acts 1:8":"This verse is the map of the whole book of Acts: Jerusalem first, then Judea and Samaria, then the ends of the earth. The power to be Jesus’ witnesses comes from the Holy Spirit, not from us.",
  "Acts 4:12":"Peter said this to the very council that condemned Jesus. There are many religions and teachers, but only one Savior: Jesus, crucified and risen.",
  "Acts 8:4":"Persecution meant to crush the church scattered it instead, and every scattered believer became a sower of the good news. God turns what others mean for harm into a harvest.",
  "2 Corinthians 5:17":"Paul knew this from the inside: the man who hunted Christians became a new creation. Anyone who is joined to Christ by faith receives a new heart and a new life.",
  "Acts 16:31":"The jailer asked the most important question anyone can ask, and the answer was simple: believe in the Lord Jesus. Salvation is a gift received by faith, offered to whole families and to every nation."
};

const scenes = { 571:'pentecost', 572:'temple', 573:'desert', 574:'light', 575:'journey' };

const cast = { peter:[571,572], mary:[571], japost:[572], stephen:[573], philip:[573], paul:[573,574,575], barnabas:[572,574,575], lydia:[575] };

// ───────────────────────── New characters ─────────────────────────
const chars = [
  { id:"paul",     n:"Paul",     ini:"PA", r:"legendary", fact:"Paul planted churches across the Roman world and wrote thirteen letters of the New Testament, yet called himself the worst of sinners saved by mercy (1 Timothy 1:15–16)." },
  { id:"stephen",  n:"Stephen",  ini:"ST", r:"epic",      fact:"Stephen, the church’s first martyr, saw Jesus standing at the right hand of God and prayed for the men who stoned him (Acts 7:56, 60)." },
  { id:"philip",   n:"Philip",   ini:"PH", r:"rare",      fact:"Philip the evangelist, one of the seven, preached Christ in Samaria and explained Isaiah 53 to an Ethiopian official on a desert road (Acts 8:5, 35)." },
  { id:"barnabas", n:"Barnabas", ini:"BA", r:"rare",      fact:"The apostles nicknamed Joseph of Cyprus “Barnabas,” meaning Son of Encouragement, and he welcomed Saul when everyone else was afraid (Acts 4:36; 9:27)." },
  { id:"lydia",    n:"Lydia",    ini:"LY", r:"rare",      fact:"Lydia, a dealer in purple cloth, was the first believer Acts names in Europe; the Lord opened her heart by a riverside in Philippi (Acts 16:14)." }
];

const looks = {
  paul:     { skin:'b', hair:'blk', style:'bald', beard:'short', age:'young', robe:'#6b4a8a', trim:'#d8b04a', acc:'scroll' },
  stephen:  { skin:'c', hair:'brn', style:'curly', beard:'short', age:'young', robe:'#2f6f8f', trim:'#e0c27a', acc:'beam' },
  philip:   { skin:'b', hair:'blk', style:'curly', beard:'short', age:'young', head:'cloth', headC:'#e8dcc0', band:'#5a3a22', robe:'#3f7a4a', trim:'#c9a14a', acc:'water' },
  barnabas: { skin:'c', hair:'gry', style:'long', beard:'full', age:'old', head:'cloth', headC:'#efe4cc', band:'#8a5a2a', robe:'#b3672e', trim:'#e3c27a', acc:'coin' },
  lydia:    { skin:'b', hair:'blk', fem:1, head:'veil', headC:'#e7d3ea', joy:1, robe:'#6a2a7a', trim:'#e8c56a', acc:'wrap' }
};

const profiles = {
  paul:{ title:"Apostle to the nations",
    bio:"Saul of Tarsus was a strict Pharisee who approved of Stephen’s death and hunted Christians. On the road to Damascus the risen Jesus stopped him, and the persecutor became the church’s great missionary. As Paul he carried the good news across the Roman world, suffered beatings and shipwrecks, and wrote letters that still teach the church today.",
    story:[["Born in Tarsus, trained under Gamaliel","Acts 22:3"],["Approves of Stephen’s death","Acts 8:1"],["Meets Jesus on the Damascus road","Acts 9:3"],["Sent out from Antioch with Barnabas","Acts 13:2"],["Sings hymns in a Philippian prison","Acts 16:25"],["Preaches boldly in Rome","Acts 28:31"]],
    said:"Philippians 1:21",
    links:[["barnabas","partner"],["stephen","witnessed his death"],["peter","fellow apostle"],["lydia","first convert in Philippi"]],
    lv:[573,574,575],
    ask:[
      ["What city was Saul born in?","Tarsus","Damascus","Antioch","Rome","Acts 22:3: “born in Tarsus of Cilicia.”"],
      ["What did Jesus call Saul when He sent Ananias to him?","My chosen instrument","My beloved disciple","My rock","My servant Moses","Acts 9:15: “This man is My chosen instrument to carry My name before the Gentiles.”"],
      ["Where were Paul and Silas when they sang hymns at midnight?","In prison in Philippi","On a ship to Rome","In the temple in Jerusalem","By the river in Berea","Acts 16:23–25."]
    ]},
  stephen:{ title:"The first martyr",
    bio:"Stephen was one of seven men chosen to care for the church’s widows, a man “full of faith and of the Holy Spirit.” He did great wonders and spoke with wisdom no one could resist. Falsely accused before the council, he saw heaven open and Jesus standing at God’s right hand, and he died praying for those who killed him.",
    story:[["Chosen as one of the seven","Acts 6:5"],["Performs great wonders and signs","Acts 6:8"],["His face shines like an angel’s","Acts 6:15"],["Retells Israel’s story to the council","Acts 7:2"],["Sees Jesus standing in heaven","Acts 7:56"],["Prays for his killers","Acts 7:60"]],
    said:"Acts 7:60",
    links:[["philip","fellow servant"],["paul","watched his death"]],
    lv:[573],
    ask:[
      ["What job were Stephen and the other six first chosen for?","Caring for widows in the daily food distribution","Guarding the temple","Collecting taxes","Copying Scripture scrolls","Acts 6:1–5."],
      ["What did the council see when they looked at Stephen’s face?","It was like the face of an angel","It was full of anger","It was covered with a veil","It was very pale","Acts 6:15."],
      ["What did Stephen pray as he died?","“Lord, do not hold this sin against them.”","“Lord, punish them all.”","“Lord, save me from them.”","“Lord, why have You left me?”","Acts 7:60, echoing Jesus in Luke 23:34."]
    ]},
  philip:{ title:"The evangelist",
    bio:"Philip was one of the seven chosen with Stephen, not Philip the apostle. When persecution scattered the church, he preached Christ in Samaria, and then an angel sent him to a desert road to meet one seeking man. Years later he lived in Caesarea, where he welcomed Paul into his home with his four daughters who prophesied.",
    story:[["Chosen as one of the seven","Acts 6:5"],["Preaches Christ in Samaria","Acts 8:5"],["Sent to the desert road","Acts 8:26"],["Explains Isaiah to the Ethiopian","Acts 8:35"],["Baptizes the Ethiopian official","Acts 8:38"],["Welcomes Paul in Caesarea","Acts 21:8"]],
    said:"Acts 8:30",
    links:[["stephen","fellow servant"],["paul","host"]],
    lv:[573],
    ask:[
      ["Where did Philip first preach when the believers were scattered?","A city in Samaria","Rome","Athens","Babylon","Acts 8:5."],
      ["Which prophet was the Ethiopian reading?","Isaiah","Jeremiah","Daniel","Jonah","Acts 8:30, reading Isaiah 53:7–8."],
      ["What is Philip called in Acts 21:8?","The evangelist","The apostle","The tax collector","The high priest","Acts 21:8: “Philip the evangelist, who was one of the Seven.”"]
    ]},
  barnabas:{ title:"Son of Encouragement",
    bio:"Barnabas was a Levite from Cyprus named Joseph, whom the apostles nicknamed Son of Encouragement. He sold a field and gave the money to the church, vouched for Saul when everyone was afraid, and went looking for him to help teach in Antioch. Together they were sent out on the first missionary journey.",
    story:[["Sells a field for the church","Acts 4:37"],["Brings Saul to the apostles","Acts 9:27"],["Sent to encourage the believers in Antioch","Acts 11:22"],["Fetches Saul from Tarsus","Acts 11:25"],["Set apart for mission with Saul","Acts 13:2"],["Sails to Cyprus with Mark","Acts 15:39"]],
    said:"Acts 14:15",
    links:[["paul","partner"],["peter","fellow believer"]],
    lv:[572,574,575],
    ask:[
      ["What does the name Barnabas mean?","Son of Encouragement","Son of Thunder","Rock","Gift of God","Acts 4:36."],
      ["What did Barnabas do when the disciples were afraid of Saul?","Brought him to the apostles and told his story","Sent him back to Damascus","Asked him to prove himself for a year","Reported him to the high priest","Acts 9:26–27."],
      ["Where did Barnabas go to find Saul?","Tarsus","Rome","Jericho","Egypt","Acts 11:25: “Barnabas went to Tarsus to look for Saul.”"]
    ]},
  lydia:{ title:"Seller of purple, opener of her home",
    bio:"Lydia came from Thyatira and sold costly purple cloth in Philippi. She worshiped God and met with other women for prayer by the river, where she heard Paul speak and the Lord opened her heart. After she and her household were baptized, her home became a gathering place for the new church.",
    story:[["Prays by the river outside Philippi","Acts 16:13"],["The Lord opens her heart","Acts 16:14"],["Baptized with her household","Acts 16:15"],["Opens her home to Paul and his friends","Acts 16:15"],["Hosts the believers after the prison","Acts 16:40"]],
    said:"Acts 16:15",
    links:[["paul","brought her the gospel"]],
    lv:[575],
    ask:[
      ["What did Lydia sell?","Purple cloth","Tents","Fish","Spices","Acts 16:14."],
      ["Where did Paul meet Lydia?","By the river outside the city gate","In the synagogue","In the prison","In the marketplace","Acts 16:13."],
      ["Why did Lydia respond to Paul’s message?","The Lord opened her heart","She was paid to listen","Paul performed a miracle for her","She was afraid of the jailer","Acts 16:14."]
    ]}
};

return { lessons, reads, responds, verses, verseNotes, scenes, cast, chars, looks, profiles };
})();

// Barley · Story Path · ACT 8: New Creation (episodes 581–585)
// Act description: Jesus returns and makes all things new. The Lamb on the throne, His promised return, the resurrection and judgment, and Eden restored.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, build, step, whereJesus, persp.
const STORY8 = (() => {

const TIER = "Act 8 · New Creation";

const lessons = [
// ───────────────────────── 581 ─────────────────────────
{ id:581, title:"The Lamb on the Throne", sub:"John sees the risen Christ in glory",
  tier:TIER, verses:["Revelation 5:12"], items:[
  mc("Revelation 1:9 says John was on the island of Patmos. Why was he there?",
    ["Because of the word of God and his testimony about Jesus","He had sailed there to rest in his old age","He was hiding from the other apostles","He had been sent to build a church there"],
    "Revelation 1:9. John calls himself “your brother and partner in the tribulation.” He was suffering for following Jesus, and right there, far from home, Jesus came to him."),
  mc("When John turned toward the voice like a trumpet, whom did he see among the seven golden lampstands?",
    ["One like the Son of Man, dressed in a long robe","An angel blowing a trumpet","Moses and Elijah","An empty throne"],
    "Revelation 1:12–13. Revelation 1:20 explains that “the seven lampstands are the seven churches.” The risen Jesus is not far away; He walks among His churches and knows each one."),
  step({scene:'star', ch:'japost', role:'You are John, an old man exiled on the island of Patmos.',
    setup:'On the Lord’s day you hear a loud voice behind you. You turn and see Jesus, the friend you once walked with in Galilee, now blazing with glory, His face like the sun and seven stars in His right hand. Your legs give way.',
    choices:[
      {t:'Fall at His feet', r:'That is what holy awe looks like, and it is just what John did.'},
      {t:'Cover your face and cry out for mercy', r:'A humble response; Isaiah felt the same when he saw the Lord on His throne.'},
      {t:'Run to Him as you did in Galilee', r:'You know His love, but this was the glory of God, and even John could not stand.'}],
    ref:'Revelation 1:17-18',
    happened:'John “fell at His feet like a dead man.” Then Jesus placed His right hand on him and said, “Do not be afraid. I am the First and the Last, the Living One. I was dead, and behold, now I am alive forever and ever!” (Revelation 1:17–18).'}),
  tf("In Revelation 1:18, Jesus says He holds the keys of Death and of Hades.", true,
    "Revelation 1:18. Keys mean authority. The One who died and rose again now decides who goes free, so death no longer has the last word for anyone who belongs to Him."),
  mc("In Revelation 5, why did John begin to weep bitterly?",
    ["No one was found worthy to open the scroll","He was homesick for Galilee","An angel had scolded him","The churches had rejected his letters"],
    "Revelation 5:2–4. The sealed scroll in God’s right hand stands for His plan to judge evil and set the world right. If no one could open it, that plan would never be carried out."),
  mcN("An elder told John, “Behold, the Lion of the tribe of Judah … has triumphed.” When John looked, what did he see?",
    ["A Lamb who appeared to have been slain","A lion wearing a golden crown","A warrior on a white horse","A great eagle in flight"],
    "Revelation 5:5–6. John heard “Lion” and saw a Lamb. Jesus won His victory not by roaring but by dying, and now the slain Lamb stands alive in the center of the throne.",
    ["The elder announced a Lion (Revelation 5:5), but John turned and saw a Lamb (5:6). The Lion conquers as the Lamb.",
     "A rider on a white horse called Faithful and True appears much later, in Revelation 19:11.",
     "One of the four living creatures was “like an eagle in flight” (Revelation 4:7), but none of them was worthy to open the scroll."]),
  mc("In the new song of Revelation 5:9, why is the Lamb worthy to take the scroll?",
    ["Because He was slain and by His blood purchased people for God","Because He is the strongest of the angels","Because the elders chose Him","Because He was the oldest one in heaven"],
    "Revelation 5:9. His worth is tied to the cross. His blood bought people “from every tribe and tongue and people and nation,” and He made them “a kingdom and priests” (5:10)."),
  order("Watch the worship in Revelation 5 grow wider. Put it in order, first to last.",
    ["The Lamb takes the scroll from the One on the throne","The living creatures and elders fall down and sing a new song","Myriads of angels cry, “Worthy is the Lamb who was slain”","Every creature in heaven and on earth and in the sea praises God and the Lamb"],
    "Revelation 5:7; 5:8–10; 5:11–12; 5:13. The praise starts at the throne and spreads until all creation joins in. One day every creature will honor the Lamb."),
  build("Revelation 5:12"),
  whereJesus("At the Jordan, John the Baptist pointed to Jesus and said, “Look, the Lamb of God.” In Revelation 5:6, where is the Lamb standing now?",
    ["In the center of the throne","Outside the city gate","On an altar in the temple","Beside the Jordan River"],
    "John 1:29; Revelation 5:6. Every Passover lamb pointed to Him. The Lamb who was led to the cross now stands on the throne, still bearing the marks of His sacrifice, ruling forever.")
]},

// ───────────────────────── 582 ─────────────────────────
{ id:582, title:"He Will Come Back", sub:"Bodily, visibly, and when least expected",
  tier:TIER, verses:["Matthew 24:44"], items:[
  mc("As Jesus was taken up into heaven, two men in white spoke to the apostles. What did they promise?",
    ["This same Jesus will come back the same way they saw Him go","Jesus would return only in their hearts","They should wait on the mountain until He came","Jesus was gone, and now they must lead alone"],
    "Acts 1:11: “This same Jesus, who has been taken from you into heaven, will come back in the same way you have seen Him go.” The very same Jesus, with a real risen body, will return in person."),
  step({scene:'mount', ch:'peter', role:'You are Peter, standing with the apostles on the Mount of Olives.',
    setup:'Forty days after rising from the dead, Jesus has just told you that you will be His witnesses to the ends of the earth. Then, as you watch, He is lifted up and a cloud hides Him. You are still staring at the sky.',
    choices:[
      {t:'Keep staring, hoping to see Him again', r:'Who could blame you? That is exactly what the apostles were doing.'},
      {t:'Ask exactly when He will come back', r:'They had just asked about times, and Jesus said those times belong to the Father.'},
      {t:'Go back to Jerusalem to pray and wait, as He said', r:'That is obedience, and it is what they did next.'}],
    ref:'Acts 1:9-12',
    happened:'Two men in white asked, “Men of Galilee, why do you stand here looking into the sky?” and promised that “this same Jesus” would come back. So the apostles returned to Jerusalem and “continued in prayer” (Acts 1:11–14), waiting for the Spirit and getting ready to be His witnesses.'}),
  tf("According to Matthew 24:36, careful study of Bible prophecy can reveal the exact day Jesus will return.", false,
    "Matthew 24:36: “No one knows about that day or hour, not even the angels in heaven, nor the Son, but only the Father.” Anyone who sets a date claims to know what Jesus said no one knows. Our job is not to calculate but to be ready."),
  mc("In Matthew 24:27, what did Jesus compare His coming to?",
    ["Lightning flashing from east to west","A seed growing secretly in the ground","A whisper in a quiet room","The slow rising of the tide"],
    "Matthew 24:27. His return will not be hidden or private. Revelation 1:7 says, “Behold, He is coming with the clouds, and every eye will see Him.”"),
  mc("Some people mocked, “Where is His coming?” Why does 2 Peter 3:9 say Jesus has not come back yet?",
    ["The Lord is patient, not wanting anyone to perish","He has forgotten His promise","He is waiting for people to make themselves good enough","He has changed His plans"],
    "2 Peter 3:9: “The Lord is not slow in keeping His promise … but is patient with you, not wanting anyone to perish but everyone to come to repentance.” Every day of waiting is a day of mercy."),
  mcN("Why did Paul write to the Thessalonians about believers who had died?",
    ["So they would not grieve like those who have no hope","So they would stop thinking about the dead","To tell them the dead were gone forever","To scold them for being sad"],
    "1 Thessalonians 4:13–14. Christians still grieve, but with hope: “since we believe that Jesus died and rose again,” God will bring with Jesus those who have fallen asleep in Him.",
    ["Paul wanted them informed (4:13), and he told them to “encourage one another with these words” (4:18).",
     "Paul says God “will bring with Jesus those who have fallen asleep in Him” (4:14).",
     "Paul does not forbid sorrow, only grief “without hope” (4:13). Jesus Himself wept at His friend’s tomb (John 11:35)."]),
  order("1 Thessalonians 4:16–17 describes the day the Lord returns. Put these in order.",
    ["The Lord Himself descends from heaven with a loud command","The dead in Christ rise first","Believers who are still alive are caught up with them","We will always be with the Lord"],
    "1 Thessalonians 4:16–17. Notice who comes: “the Lord Himself,” not a messenger. And notice how it ends: “And so we will always be with the Lord.”"),
  Object.assign(persp("When will believers be “caught up”?",
    "All Christians who trust the Bible agree that Jesus will return in person and visibly, that the dead in Christ will rise, and that believers will be “caught up” to meet the Lord and be with Him forever (1 Thessalonians 4:16–17). They differ on how this catching up fits with a time of great trouble before the end, often called the tribulation.",
    [
      { name:"Before the tribulation", held:"Many dispensational Baptists and other evangelicals",
        why:"Jesus will come for His church before a final period of tribulation on earth, then return with His people at its end. God “has not appointed us to suffer wrath” (1 Thessalonians 5:9), and Jesus promised a faithful church, “I will also keep you from the hour of testing that is about to come upon the whole world” (Revelation 3:10).",
        texts:"1 Thessalonians 5:9 · Revelation 3:10 · John 14:3" },
      { name:"After the tribulation", held:"Many Baptists and evangelicals of several views on the end times",
        why:"The catching up and the visible return are one event at the very end. Jesus said He will gather His elect with “a loud trumpet call” “immediately after the tribulation of those days” (Matthew 24:29–31), and Paul places the resurrection “at the last trumpet” (1 Corinthians 15:52). Believers are kept safe through trouble, not always taken out of it.",
        texts:"Matthew 24:29–31 · 1 Corinthians 15:52 · John 17:15" },
      { name:"Partway through, before God’s wrath", held:"Some evangelicals",
        why:"Believers will face part of the final troubles but will be caught up before God pours out His final wrath on the earth, since God “has not appointed us to suffer wrath” (1 Thessalonians 5:9). Some connect this to the “middle of the week” in Daniel 9:27.",
        texts:"1 Thessalonians 5:9 · Daniel 9:27 · Matthew 24:22" }
    ],
    "Every view agrees that Jesus is really coming, that no one knows the day or hour (Matthew 24:36), that believers will “always be with the Lord” (1 Thessalonians 4:17), and that the right response is to watch, stay faithful and encourage one another (1 Thessalonians 4:18)."),
    { weight:'secondary', weightNote:"Believers who trust Scripture differ on the timing; the certainty of His bodily return and the call to be ready are shared by all." }),
  build("Matthew 24:44"),
  whereJesus("Titus 2:13 tells believers to wait for “the blessed hope.” What is that hope?",
    ["The glorious appearance of our great God and Savior Jesus Christ","A long and comfortable life","A rebuilt temple in Jerusalem","The end of all hard work"],
    "Titus 2:13. The Christian hope is not a date or a place but a Person. Hebrews 9:28 says Christ came once to bear sin, and “He will appear a second time, not to bear sin, but to bring salvation to those who eagerly await Him.”")
]},

// ───────────────────────── 583 ─────────────────────────
{ id:583, title:"Raised and Judged", sub:"Death loses, and every life is weighed",
  tier:TIER, verses:["1 Corinthians 15:57"], items:[
  mc("1 Corinthians 15:20 calls the risen Christ “the firstfruits.” What does that mean?",
    ["His resurrection is the first of a whole harvest to come","He was the first person ever to die","He rose only as a spirit, not in a body","He was raised before the world was made"],
    "Firstfruits were the first part of the harvest, a promise that the rest was coming. 1 Corinthians 15:23 says, “Christ the firstfruits; then at His coming, those who belong to Him.” His empty tomb guarantees ours."),
  step({scene:'tomb', ch:'martha', role:'You are Martha of Bethany.',
    setup:'Your brother Lazarus has been in the tomb four days. Jesus has finally arrived, and He tells you, “Your brother will rise again.”',
    choices:[
      {t:'Say you know he will rise at the last day', r:'That is real faith in God’s promise, and Martha said exactly that.'},
      {t:'Tell Jesus He came too late', r:'An honest grief, and Martha said it: “if You had been here, my brother would not have died.”'},
      {t:'Ask Jesus to do something right now', r:'Martha hinted at it: “even now I know that God will give You whatever You ask of Him.”'}],
    ref:'John 11:21-27',
    happened:'Martha said, “I know that he will rise again in the resurrection at the last day.” Jesus answered, “I am the resurrection and the life. Whoever believes in Me will live, even though he dies.” Then He called, “Lazarus, come out!” and the dead man walked out of the tomb, a preview of the last day (John 11:24–25, 43–44).'}),
  mc("In John 5:28, who did Jesus say will hear His voice and come out of their graves?",
    ["All who are in their graves","Only those who believed in Him","Only the twelve apostles","No one, because the dead stay dead"],
    "John 5:28–29. Everyone will be raised, some “to the resurrection of life” and some “to the resurrection of judgment.” Daniel 12:2 said the same long before."),
  tf("The Bible teaches that believers’ resurrection bodies will be real bodies, made new like Jesus’ risen body.", true,
    "Philippians 3:21 says Christ “will transform our lowly bodies to be like His glorious body.” The risen Jesus said, “a spirit does not have flesh and bones, as you see I have” (Luke 24:39). What is sown perishable “is raised imperishable” (1 Corinthians 15:42)."),
  order("1 Corinthians 15:23–26 tells how Christ’s victory unfolds. Put these in order.",
    ["Christ is raised as the firstfruits","At His coming, those who belong to Him are raised","He destroys every dominion, authority and power","The last enemy, death, is destroyed"],
    "1 Corinthians 15:23–26. Death is the last enemy, and it will not get the last word. Paul can already shout, “Where, O Death, is your victory?” (15:55)."),
  mc("At the great white throne in Revelation 20:12, what happens?",
    ["The dead are judged by their deeds, and the Book of Life is opened","Everyone is declared innocent","Only kings and rulers are judged","The books are burned without being read"],
    "Revelation 20:12, 15. No one’s record of deeds can save them. The only hope is to have your name written in the Lamb’s Book of Life (Revelation 21:27), and that comes as a gift through faith in Him."),
  mcN("In John 5:24, what does Jesus promise to whoever hears His word and believes the One who sent Him?",
    ["Eternal life, and they will not come under judgment","A lighter sentence on judgment day","A second chance after they die","That they will never feel sad again in this life"],
    "John 5:24: such a person “has eternal life and will not come under judgment. Indeed, he has crossed over from death to life.” Romans 8:1 agrees: “there is now no condemnation for those who are in Christ Jesus.”",
    ["Jesus promises more than a lighter sentence: they “will not come under judgment” at all (John 5:24).",
     "Hebrews 9:27 says people die once, “and after that to face judgment.” The time to believe is now (2 Corinthians 6:2).",
     "Believers still grieve in this life (1 Thessalonians 4:13). The end of every tear comes in the new creation (Revelation 21:4)."]),
  Object.assign(persp("What is the thousand years of Revelation 20?",
    "All Christians who trust the Bible agree that Jesus reigns now, that He will return bodily, that Satan will be defeated forever, that the dead will be raised and judged, and that God will make a new heaven and a new earth. Revelation 20 mentions a thousand-year reign (20:4–6), and faithful believers understand it in different ways. The Baptist Faith and Message does not choose between them.",
    [
      { name:"Premillennial", held:"Many Baptists and evangelicals, both dispensational and historic premillennial",
        why:"Jesus will return before (pre-) the thousand years and reign on the earth with His people, while Satan is bound (Revelation 20:2–4). Revelation 19 shows Christ’s return, and chapter 20 follows it. Afterward comes the final judgment and the new creation.",
        texts:"Revelation 19:11–16 · Revelation 20:1–6 · Isaiah 11:6–9" },
      { name:"Amillennial", held:"Many Reformed, Lutheran and some Baptist believers",
        why:"The thousand years is a picture of the whole time between Jesus’ first and second coming. Satan was bound at the cross so he cannot stop the gospel from reaching the nations (Revelation 20:3, Matthew 12:29), and believers who have died reign with Christ now. When Jesus returns, the resurrection, the judgment and the new creation follow.",
        texts:"Revelation 20:1–6 · Matthew 12:29 · John 5:28–29" },
      { name:"Postmillennial", held:"Some Reformed and Puritan-heritage believers",
        why:"Through the spread of the gospel, Christ’s kingdom will grow until most of the world honors Him, a long golden age of the church, and then Jesus will return (after, post-) to raise the dead and judge. Jesus said the kingdom grows like a mustard seed (Matthew 13:31–32).",
        texts:"Matthew 13:31–33 · Matthew 28:18–20 · 1 Corinthians 15:25" }
    ],
    "Every view affirms that Jesus “must reign until He has put all His enemies under His feet” (1 Corinthians 15:25), that He will come again, and that those in Christ will be raised to eternal life. These are disagreements among brothers and sisters, not tests of faith."),
    { weight:'secondary', weightNote:"Faithful Christians differ on the millennium; His return, the resurrection, the final judgment and the new creation are shared by all." }),
  build("1 Corinthians 15:57"),
  whereJesus("Acts 17:31 says God has set a day to judge the world. Who will be the Judge?",
    ["The Man God appointed and raised from the dead","Moses, who gave the law","The angels of heaven","Each person will judge himself"],
    "Acts 17:31; John 5:22. The Father “has assigned all judgment to the Son.” The Judge on that day is the same Jesus who died for sinners, so those who trust Him meet their Savior on the throne.")
]},

// ───────────────────────── 584 ─────────────────────────
{ id:584, title:"All Things New", sub:"God makes His home with His people",
  tier:TIER, verses:["Revelation 21:4"], items:[
  mc("What did John see in Revelation 21:1?",
    ["A new heaven and a new earth","An empty sky with no earth at all","Clouds where souls float forever","The old Jerusalem rebuilt by people"],
    "Revelation 21:1. The Bible’s hope is not floating on clouds but living in a renewed creation. 2 Peter 3:13 says, “we are looking forward to a new heaven and a new earth, where righteousness dwells,” and Romans 8:21 says creation itself will be set free."),
  mc("What did the loud voice from the throne announce in Revelation 21:3?",
    ["“The dwelling place of God is with man”","That people had finally climbed up to God","That angels would now rule the earth","That God would visit once a year"],
    "Revelation 21:3. This is where the whole story has been heading: Eden, the tabernacle, the temple, Jesus who “made His dwelling among us” (John 1:14). Now God lives with His people for good."),
  order("Put the opening of Revelation 21 in order.",
    ["John sees a new heaven and a new earth","The holy city, the new Jerusalem, comes down from God","A voice says God will dwell with His people","The One on the throne says, “Behold, I make all things new”"],
    "Revelation 21:1; 21:2; 21:3; 21:5. Notice the direction: the city comes down out of heaven. People do not build their way up to God; God brings His home to them."),
  step({scene:'light', ch:'japost', role:'You are John, watching the holy city come down out of heaven.',
    setup:'Everything around you is shining. Then the One seated on the throne speaks: “Behold, I make all things new.” And He gives you something to do.',
    choices:[
      {t:'Write it down, as He tells you', r:'Yes. He said, “Write this down, for these words are faithful and true.”'},
      {t:'Keep it to yourself; it is too wonderful to share', r:'It is wonderful, but God wanted every church and every generation to hear it.'},
      {t:'Ask whether it can really be true', r:'An honest question, and God answered it: these words are faithful and true.'}],
    ref:'Revelation 21:5-6',
    happened:'He said, “Write this down, for these words are faithful and true.” Then, “It is done! I am the Alpha and the Omega,” and He promised, “To the thirsty I will give freely from the spring of the water of life” (Revelation 21:5–6). John wrote it all, and that is why we can read it today.'}),
  mc("Revelation 21:4 lists things that will be gone forever. Which are they?",
    ["Death, mourning, crying and pain","Joy and singing","Work and worship","Friends and family"],
    "Revelation 21:4. God Himself “will wipe away every tear from their eyes,” keeping a promise made in Isaiah 25:8. Every sadness you have ever felt has an end date."),
  tf("Revelation 21:22 says the new Jerusalem has the most magnificent temple ever built.", false,
    "Revelation 21:22: “I saw no temple in the city, because the Lord God Almighty and the Lamb are its temple.” No building, no curtain, no distance. The whole city is filled with God’s presence."),
  mc("What gives light to the holy city in Revelation 21:23?",
    ["The glory of God, and the Lamb is its lamp","A sun twice as bright as ours","Twelve great lamps on its walls","The shining crowns of the saints"],
    "Revelation 21:23. Jesus once said, “I am the light of the world” (John 8:12). In the new creation that is true in every way, and its gates are never shut, “because there will be no night there” (21:25)."),
  mcN("According to Revelation 21:27, who will enter the holy city?",
    ["Those whose names are written in the Lamb’s Book of Life","Everyone, whatever they believed","Only those who never sinned","Only those born in Jerusalem"],
    "Revelation 21:27. Entry is not earned. The names are written in the Lamb’s book because the Lamb was slain for them and bought them with His blood (Revelation 5:9).",
    ["Revelation 21:27 says “nothing unclean will ever enter it,” and Revelation 22:15 says those who love and practice falsehood remain outside.",
     "No one could enter that way, “for all have sinned and fall short of the glory of God” (Romans 3:23).",
     "Revelation 7:9 shows a multitude “from every nation and tribe and people and tongue” before the throne."]),
  build("Revelation 21:4"),
  whereJesus("Revelation 21:2 says the holy city comes down “prepared as a bride adorned for her husband.” Who is the Bridegroom?",
    ["Jesus, the Lamb","Abraham, father of many nations","Moses, the lawgiver","The angel who showed John the city"],
    "Revelation 21:9 calls the city “the bride, the wife of the Lamb.” Jesus loved His people and gave Himself for them, and the story of the Bible ends with a wedding (Revelation 19:7).")
]},

// ───────────────────────── 585 ─────────────────────────
{ id:585, title:"Eden Restored", sub:"The river, the tree and the invitation",
  tier:TIER, verses:["Revelation 22:20"], items:[
  mc("After Adam and Eve sinned, what guarded the way to the tree of life?",
    ["Cherubim and a whirling sword of flame","A high stone wall","A flood of rushing water","A locked golden gate"],
    "Genesis 3:24. Act 1 ended with the way to the tree of life shut. The last chapter of the Bible opens with that same tree standing in the open, by a river, in the middle of God’s city (Revelation 22:2)."),
  mc("In Revelation 22:1, where does the river of the water of life flow from?",
    ["The throne of God and of the Lamb","A spring in the desert","The old temple in Jerusalem","The four rivers of Eden"],
    "Revelation 22:1. In the beginning “a river flowed out of Eden to water the garden” (Genesis 2:10). In the end the river flows from God’s own throne, and everything it touches lives."),
  tf("Revelation 22:3 says, “No longer will there be any curse.”", true,
    "Revelation 22:3. The curse that fell on the ground in Genesis 3:17 is gone for good. It was lifted because “Christ redeemed us from the curse of the law by becoming a curse for us” (Galatians 3:13)."),
  mcN("Revelation 22:4 says of God’s servants, “They will see His face.” Why is that astonishing?",
    ["Sinners could not see God’s face and live, but His people will","No one had ever wanted to see God","God’s face had always been easy to see","Only angels will get to see Him"],
    "God told Moses, “You cannot see My face, for no one can see Me and live” (Exodus 33:20). Jesus promised, “Blessed are the pure in heart, for they will see God” (Matthew 5:8). Washed clean by the Lamb, His people will look on Him at last.",
    ["Moses begged, “Please show me Your glory” (Exodus 33:18). Seeing God is the deepest longing of the human heart.",
     "God told Moses, “You cannot see My face” (Exodus 33:20). Seeing Him face to face is a gift of grace.",
     "Revelation 22:4 is about His servants, His people, who bear “His name on their foreheads.”"]),
  step({scene:'newcreation', ch:'japost', role:'You are John, now very old, at the end of everything you have been shown.',
    setup:'You have seen the river of life, the tree of life and the throne of God and of the Lamb. Overwhelmed, you fall down at the feet of the angel who showed you all of it.',
    choices:[
      {t:'Stay there and worship the angel', r:'John did exactly this, and the angel stopped him at once.'},
      {t:'Get up and worship God alone', r:'That is right, and it is what the angel told John to do.'},
      {t:'Thank the angel, then praise God', r:'Gratitude is good, but the angel pointed John past himself, straight to God.'}],
    ref:'Revelation 22:8-9',
    happened:'The angel said, “Do not do that! I am a fellow servant with you,” and then, “Worship God!” (Revelation 22:8–9). Even the brightest messenger of heaven points away from himself. All worship belongs to God and to the Lamb.'}),
  mc("In Revelation 22:13, Jesus says, “I am the Alpha and the Omega.” What does that mean?",
    ["He is the Beginning and the End of all things","He is the first of many saviors","He speaks only in Greek","He came late into the story"],
    "Alpha and Omega are the first and last letters of the Greek alphabet. Jesus adds, “the First and the Last, the Beginning and the End” (Revelation 22:13). He was there when the world was made (John 1:3), and He will be there when it is made new."),
  order("The whole Bible, from first act to last. Put these in order.",
    ["God plants a garden with the tree of life in the middle","Adam and Eve sin and are sent out of Eden","God promises Abraham that all nations will be blessed through him","Jesus bears our sins on the cross and rises again","The tree of life stands beside the river in the new creation"],
    "Genesis 2:9; Genesis 3:23–24; Genesis 12:3; 1 Peter 2:24; Revelation 22:2. Paradise lost, a promise kept, and paradise restored, all through one Savior."),
  mc("Revelation 22:17 is one of the Bible’s last invitations. Who says, “Come!”?",
    ["The Spirit and the bride","Only the angels","Only the twenty-four elders","No one, because the gate is shut"],
    "Revelation 22:17: “The Spirit and the bride say, ‘Come!’ … let the one who is thirsty come, and the one who desires the water of life drink freely.” The Bible ends with the door wide open, just as Jesus said, “If anyone is thirsty, let him come to Me and drink” (John 7:37)."),
  build("Revelation 22:20"),
  whereJesus("In Eden people were barred from the tree of life. According to Revelation 22:14, who has the right to it now?",
    ["Those who wash their robes, made white in the Lamb’s blood","Those who climb back over Eden’s wall","Those who wait until the cherubim grow tired","Those who earn it by good deeds"],
    "Revelation 22:14; 7:14. Jesus “bore our sins in His body on the tree” (1 Peter 2:24), so that sinners washed in His blood can eat from the tree of life. The story that began in a garden ends in a garden city, with Jesus at the center.")
]}
];

const reads = {
  581:{ ref:"Revelation 5:1–14", book:"Revelation", why:"No one in all creation can open God’s scroll, until the Lamb who was slain steps forward and heaven bursts into song." },
  582:{ ref:"1 Thessalonians 4:13–5:11", book:"1 Thessalonians", why:"Paul comforts grieving believers with the certain return of Jesus and calls them to stay awake and encourage one another." },
  583:{ ref:"1 Corinthians 15:50–58", book:"1 Corinthians", why:"In the twinkling of an eye the dead will be raised and death will be swallowed up in victory, so our work for the Lord is never wasted." },
  584:{ ref:"Revelation 21:1–7", book:"Revelation", why:"God brings His home down to His people, wipes away every tear, and says, “Behold, I make all things new.”" },
  585:{ ref:"Revelation 22:1–21", book:"Revelation", why:"The river and the tree of life return, the curse is gone, and the Bible closes with an invitation and a promise: “I am coming soon.”" }
};

const responds = {
  581:{ q:"When you think of Jesus, do you picture Him still on the cross, or alive and reigning on the throne?",
    pray:["the Lamb who was slain and now reigns","fear about death and the future","joining heaven’s song of worship"],
    acts:["Read Revelation 5:9–14 aloud as praise","Sing a song of worship to Jesus today","Thank Jesus that He holds the keys of Death"] },
  582:{ q:"If Jesus came back today, what would He find you doing?",
    pray:["the King who is coming again","living as if He will never return","friends who are not yet ready to meet Him"],
    acts:["Read Acts 1:9–11 and imagine standing there","Encourage someone grieving with 1 Thessalonians 4:13–14","Pray for one friend by name to come to repentance while there is time"] },
  583:{ q:"Are you resting on your own record, or on your name being written in the Lamb’s Book of Life?",
    pray:["Christ, the firstfruits of the resurrection","trusting good deeds to save","boldness to share the hope of the resurrection"],
    acts:["Read John 11:25–26 and answer Jesus’ question: “Do you believe this?”","Thank God for a believer you love who has died, and for the day they will rise","Memorize 1 Corinthians 15:57 and say it when you think about death"] },
  584:{ q:"Which tear or sorrow are you most looking forward to God wiping away?",
    pray:["the God who makes all things new","sadness that feels like it will never end","longing for His home"],
    acts:["Read Revelation 21:1–5 slowly and picture it","Write down one sorrow and the promise of Revelation 21:4 beside it","Comfort someone who is hurting with the hope of the new creation"] },
  585:{ q:"The Spirit and the bride say, “Come!” Have you come to Jesus, and whom will you invite?",
    pray:["Jesus, the Alpha and the Omega","settling for less than God Himself","eagerness for His return"],
    acts:["Pray Revelation 22:20 today: “Come, Lord Jesus!”","Invite one person to church or to read the Bible with you","Read Genesis 2 and Revelation 22 side by side and spot what returns"] }
};

const verses = {
  "Revelation 5:12":"In a loud voice they were saying: “Worthy is the Lamb who was slain, to receive power and riches and wisdom and strength and honor and glory and blessing!”",
  "Matthew 24:44":"For this reason, you also must be ready, because the Son of Man will come at an hour you do not expect.",
  "1 Corinthians 15:57":"But thanks be to God, who gives us the victory through our Lord Jesus Christ!",
  "Revelation 21:4":"‘He will wipe away every tear from their eyes,’ and there will be no more death or mourning or crying or pain, for the former things have passed away.”",
  "Revelation 22:20":"He who testifies to these things says, “Yes, I am coming soon.” Amen. Come, Lord Jesus!"
};

const verseNotes = {
  "Revelation 5:12":"Heaven’s loudest song is about the cross. Jesus is worthy of every good thing because He was slain to buy people for God.",
  "Matthew 24:44":"Jesus did not tell us when He will return; He told us to be ready. Being ready means trusting Him and living for Him today.",
  "1 Corinthians 15:57":"Death is the last enemy, but it is a defeated one. The victory is a gift from God, won by Jesus and shared with all who belong to Him.",
  "Revelation 21:4":"God Himself will wipe away His people’s tears. Death, mourning, crying and pain belong to the “former things” that will pass away forever.",
  "Revelation 22:20":"These are nearly the last words of the Bible: Jesus promises to come, and His people answer with a prayer. Every believer can pray it: Come, Lord Jesus!"
};

const scenes = { 581:'star', 582:'mount', 583:'tomb', 584:'light', 585:'newcreation' };

const cast = { japost:[581,584,585], peter:[582], martha:[583], lazarus:[583], adam:[585], eve:[585] };

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();
mergeModule(STORY2);for(const c of STORY2.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);Object.assign(LOOK,STORY2.looks||{});for(const [k,v] of Object.entries(STORY2.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
for(const r of Object.keys(STORY2.verses||{})){const t=VERSES[r];if(t&&(t.match(/“/g)||[]).length<(t.match(/”/g)||[]).length)VERSES[r]=t.replace(/”([^”]*)$/,"$1")}
TRACK_UNITS.promise=()=>[{n:1,cls:'s2',title:'Act 2 · The Promise',sub:'Abraham, Isaac, Jacob and Joseph: God chooses a family to bless the world',tier:'The Story',levels:lvIds(STORY2),chest:{id:'a2',tier:'gold'}}];
TRACK_NAMES.promise='The Promise';TRACK_FINAL.promise={scene:'star',title:'Act 2 complete',line:'God chose one family, kept every promise, and turned evil into good.',places:()=>[]};
{const t=TRACKS.find(x=>x.era==='Act 2');if(t)t.play='promise'}
mergeModule(STORY4);for(const c of STORY4.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);Object.assign(LOOK,STORY4.looks||{});for(const [k,v] of Object.entries(STORY4.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
for(const r of Object.keys(STORY4.verses||{})){const t=VERSES[r];if(t&&(t.match(/“/g)||[]).length<(t.match(/”/g)||[]).length)VERSES[r]=t.replace(/”([^”]*)$/,"$1")}
TRACK_UNITS.kingdom=()=>[{n:1,cls:'s4',title:'Act 4 · The Kingdom',sub:'David, the temple and the promise of a forever King',tier:'The Story',levels:lvIds(STORY4),chest:{id:'a4',tier:'gold'}}];
TRACK_NAMES.kingdom='The Kingdom';TRACK_FINAL.kingdom={scene:'palace',title:'Act 4 complete',line:'God gave His people a king and promised David a throne that would last forever.',places:()=>[]};
{const t=TRACKS.find(x=>x.era==='Act 4');if(t)t.play='kingdom'}
mergeModule(STORY5);for(const c of STORY5.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);Object.assign(LOOK,STORY5.looks||{});for(const [k,v] of Object.entries(STORY5.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
for(const r of Object.keys(STORY5.verses||{})){const t=VERSES[r];if(t&&(t.match(/“/g)||[]).length<(t.match(/”/g)||[]).length)VERSES[r]=t.replace(/”([^”]*)$/,"$1")}
TRACK_UNITS.exile=()=>[{n:1,cls:'s5',title:'Act 5 · Exile and Hope',sub:"Judgment, exile and the prophets' promise of a new covenant",tier:'The Story',levels:lvIds(STORY5),chest:{id:'a5',tier:'gold'}}];
TRACK_NAMES.exile='Exile and Hope';TRACK_FINAL.exile={scene:'exile',title:'Act 5 complete',line:'Even in exile God kept a remnant and promised a new heart and a coming King.',places:()=>[]};
{const t=TRACKS.find(x=>x.era==='Act 5');if(t)t.play='exile'}
mergeModule(STORY7);for(const c of STORY7.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);Object.assign(LOOK,STORY7.looks||{});for(const [k,v] of Object.entries(STORY7.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
for(const r of Object.keys(STORY7.verses||{})){const t=VERSES[r];if(t&&(t.match(/“/g)||[]).length<(t.match(/”/g)||[]).length)VERSES[r]=t.replace(/”([^”]*)$/,"$1")}
TRACK_UNITS.church=()=>[{n:1,cls:'s7',title:'Act 7 · The Church',sub:'The Spirit comes and the good news spreads to the nations',tier:'The Story',levels:lvIds(STORY7),chest:{id:'a7',tier:'gold'}}];
TRACK_NAMES.church='The Church';TRACK_FINAL.church={scene:'pentecost',title:'Act 7 complete',line:'The Spirit came, and the good news went from Jerusalem to the ends of the earth.',places:()=>[]};
{const t=TRACKS.find(x=>x.era==='Act 7');if(t)t.play='church'}
mergeModule(STORY8);for(const c of STORY8.chars||[])if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);Object.assign(LOOK,STORY8.looks||{});for(const [k,v] of Object.entries(STORY8.profiles||{}))if(!PROFILES[k])PROFILES[k]=v;
for(const r of Object.keys(STORY8.verses||{})){const t=VERSES[r];if(t&&(t.match(/“/g)||[]).length<(t.match(/”/g)||[]).length)VERSES[r]=t.replace(/”([^”]*)$/,"$1")}
TRACK_UNITS.newcreation=()=>[{n:1,cls:'s8',title:'Act 8 · New Creation',sub:'Jesus returns and makes all things new',tier:'The Story',levels:lvIds(STORY8),chest:{id:'a8',tier:'gold'}}];
TRACK_NAMES.newcreation='New Creation';TRACK_FINAL.newcreation={scene:'newcreation',title:'The Story is complete',line:'“Behold, I make all things new” (Revelation 21:5).',places:()=>[]};
{const t=TRACKS.find(x=>x.era==='Act 8');if(t)t.play='newcreation'}

for(const sh of BELIEF_SHELVES)for(const t of sh.topics){if(t.n==='Salvation')t.key='salvation';if(t.n==='Is the Bible Reliable?')t.key='bible'}
BELIEF_KEYS.push('salvation','bible');
TROPHIES.push({sh:'Journeys',id:'act3',n:'Out of Egypt',d:'Finish Act 3 of the Story path',ref:'Exodus 20:2',c:'s',ic:'star',t:()=>trackDone('rescue')},
 {sh:'Journeys',id:'exodusbk',n:'The Glory Filled the Tabernacle',d:'Finish the book of Exodus',ref:'Exodus 40:34',c:'g',ic:'book',t:()=>trackDone('exodus')},
 {sh:'Journeys',id:'grace',n:'By Grace',d:'Finish the Salvation topic',ref:'Ephesians 2:8',c:'s',ic:'book',t:()=>trackDone('salvation')},
 {sh:'Journeys',id:'lamp',n:'A Lamp to My Feet',d:'Finish Is the Bible Reliable?',ref:'Psalm 119:105',c:'s',ic:'book',t:()=>trackDone('bible')});

