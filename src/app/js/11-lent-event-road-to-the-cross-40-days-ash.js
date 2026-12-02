/* ============ LENT EVENT: Road to the Cross (40 days, Ash Wednesday to Holy Saturday) ============ */
const LENT_START=new Date(2027,1,10).getTime(),LENT_EASTER=new Date(2027,2,28).getTime();
const LENT_WK=Object.keys(LENT.weeks);
const LENT_IDS=LENT.days.map(d=>300+d.d);
for(const a of LENT.days){const id=300+a.d;
  LEVELS.push({id,event:true,lent:true,day:a.d,wk:a.wk,title:`Day ${a.d} · ${a.title}`,short:LENT.weeks[a.wk],sub:a.why,tier:`Lent · ${LENT.weeks[a.wk]}`,verses:a.key?[a.verse]:[],
    items:[...a.q,blank(a.verse,a.blank[0],a.blank[1])]});
  READS[id]={ref:a.read,book:a.read.replace(/ \d+:.*$/,''),why:a.why};RESPONDS[id]={...a.r,acts:LENT.acts[a.wk]};}
Object.assign(VERSES,LENT.verses);
const lent=()=>S.lent||(S.lent={start:null,onTime:[],prized:false});
const lentDay=id=>lent().start==null?null:lent().start+(id-301);
const lentUnlocked=id=>id===301||(lent().start!=null&&dayNum(now())>=lentDay(id));
function lentLockText(id){if(lent().start==null)return 'Start Road to the Cross with Day 1. After that, one new lesson unlocks each day.';
  const d=lentDay(id)-dayNum(now());return d===1?'Unlocks tomorrow.':`Unlocks in ${d} days.`}
function lentScene(id){const d=id-300,wk=LENT.days[d-1].wk,i=LENT_WK.indexOf(wk);
  if(i===LENT_WK.length-1){return d>=40?'tomb':d>=39?'golgotha':d>=37?'upper':'temple'}
  return ['desert','hills','village','lake','light','temple'][i]||'hills'}
const lentShow=()=>S.lentPreview||(now()>=LENT_START-21*DAY&&now()<LENT_EASTER+7*DAY);
function lentNext(){const t=dayNum(now());const open=LENT_IDS.filter(id=>!S.done.includes(id)&&unlocked(id));return open.find(id=>lentDay(id)==null||lentDay(id)===t)||open[0]}
function lentCard(){
  if(!lentShow())return '';
  const a=lent(),t=dayNum(now()),done=LENT_IDS.filter(i=>S.done.includes(i)).length,next=lentNext(),before=now()<LENT_START&&!S.lentPreview;
  const fold=!!(S.fold||{}).lent;
  const stone=id=>{const L0=levelOf(id),d=S.done.includes(id),u=unlocked(id),day=lentDay(id),on=a.onTime.includes(id);
    const st=d?'walked':(u&&(day==null||day===t))?'today':u?'catch':'locked';
    return `<button class="ls ${st} ${on?'on':''}" data-level="${id}" aria-label="${esc(L0.title)}${d?', done':st==='locked'?', locked':''}"><span>${L0.day}</span></button>`};
  const left=Math.ceil((LENT_START-now())/DAY);
  return `<div class="event lent ${fold?'folded':''}"><button class="fold-h ev-h" data-fold="lent" aria-expanded="${!fold}"><span class="ev-tag">Limited event</span><small>${before?`Starts in ${left} days · Ash Wednesday`:done===40?'Road walked. He is risen!':`${done} of 40 days walked`}</small><svg class="fold-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button>
   <h2>Lent: Road to the Cross</h2>${fold?`<p class="ev-sum">${done} of 40 days walked · Easter is March 28</p>`:`<p>Forty days with Jesus on the road to Jerusalem, from the wilderness to the empty tomb. One step a day. Walk all 40 to win <b>Took Up the Cross</b>: a Legendary Chest, 200 talents and a gold trophy.</p>
   ${before?`<div class="adv-streak"><b>Begins Ash Wednesday, February 10, 2027.</b><span>Come back then for Day 1.</span></div>`:`<div class="road">${LENT_WK.map(w=>`<div class="road-row"><span class="road-lab">${esc(LENT.weeks[w])}</span><div class="road-st">${LENT_IDS.filter(id=>levelOf(id).wk===w).map(stone).join('')}</div></div>`).join('')}
     <div class="road-end"><svg viewBox="0 0 40 48" aria-hidden="true"><path d="M17 2h6v12h12v6H23v26h-6V20H5v-6h12z" fill="${done===40?'#FFE38A':'rgba(255,255,255,.35)'}"/></svg><span>Easter · March 28</span></div></div>
   ${next?`<button class="btn gold block" id="lentGo" data-level="${next}">${lentDay(next)==null||lentDay(next)===t?`Take today's step · Day ${levelOf(next).day}`:`Catch up · Day ${levelOf(next).day}`}</button>`:done<40?`<p class="adv-next">The next step unlocks tomorrow.</p>`:''}`}`}</div>`;
}
function lentPrizeScreen(){setTimeout(()=>{SFX.fanfare();confetti(['#FFE38A','#F3B12B','#FFFFFF','#B5473A'],{y:innerHeight*.3,n:220,spread:18,up:15,star:true})},400);
  return `<div style="width:140px">${trophySVG(TROPHIES.find(t=>t.id==='lent'),true)}</div><h1>Took Up the Cross</h1><p class="sub" style="margin:0">You walked all 40 days of Lent. +200 talents and a Legendary Chest.</p>
   <div class="say-row">${barley('','proud')}<div class="bubble">“If anyone wants to come after Me, he must deny himself and take up his cross daily and follow Me.” Luke 9:23</div></div>`}
TROPHIES.push({sh:'Journeys',id:'answer',n:'Ready to Give an Answer',d:'Finish the Resurrection topic',ref:'1 Peter 3:15',c:'g',ic:'book',t:()=>trackDone('resurrection')},{sh:'Journeys',id:'act1',n:'Very Good',d:'Finish Act 1 of the Story path',ref:'Genesis 1:31',c:'s',ic:'star',t:()=>trackDone('creation')});
TROPHIES.push({sh:'Journeys',id:'lent',n:'Took Up the Cross',d:'Walk all 40 days of Road to the Cross',ref:'Luke 9:23',c:'g',ic:'cross',t:()=>!!lent().prized});

const BOOKS66=[["Genesis",50],["Exodus",40],["Leviticus",27],["Numbers",36],["Deuteronomy",34],["Joshua",24],["Judges",21],["Ruth",4],["1 Samuel",31],["2 Samuel",24],["1 Kings",22],["2 Kings",25],["1 Chronicles",29],["2 Chronicles",36],["Ezra",10],["Nehemiah",13],["Esther",10],["Job",42],["Psalm",150],["Proverbs",31],["Ecclesiastes",12],["Song of Solomon",8],["Isaiah",66],["Jeremiah",52],["Lamentations",5],["Ezekiel",48],["Daniel",12],["Hosea",14],["Joel",3],["Amos",9],["Obadiah",1],["Jonah",4],["Micah",7],["Nahum",3],["Habakkuk",3],["Zephaniah",3],["Haggai",2],["Zechariah",14],["Malachi",4],["Matthew",28],["Mark",16],["Luke",24],["John",21],["Acts",28],["Romans",16],["1 Corinthians",16],["2 Corinthians",13],["Galatians",6],["Ephesians",6],["Philippians",4],["Colossians",4],["1 Thessalonians",5],["2 Thessalonians",3],["1 Timothy",6],["2 Timothy",4],["Titus",3],["Philemon",1],["Hebrews",13],["James",5],["1 Peter",5],["2 Peter",3],["1 John",5],["2 John",1],["3 John",1],["Jude",1],["Revelation",22]];
/* ============ TWO PATHS: Story path (events, the island map) and Book by Book (all 66 books in order) ============ */
// Which book modules are built so far. Lessons are shared, so progress counts on both paths.
const BOOK_TRACK={Genesis:'genesis'};
const curPath=()=>['books','beliefs'].includes(S.path)?S.path:'events';
const curBook=()=>BOOKS66.some(b=>b[0]===S.book)?S.book:'Genesis';
const bookIdx=b=>BOOKS66.findIndex(x=>x[0]===b);
const bookDone=b=>!!BOOK_TRACK[b]&&trackDone(BOOK_TRACK[b]);
// books are side quests off the Story now: a book opens once its act is finished (22-one-path-branches.js)
const bookOpen=b=>S.unlockAll||bookBranchOpen(b);
function bookStatus(b){if(bookDone(b))return 'done';if(!BOOK_TRACK[b])return 'soon';if(!bookOpen(b))return 'locked';
  return trackLevels(BOOK_TRACK[b]).some(i=>S.done.includes(i))?'going':'open'}
function learnChip(){
  if(curPath()==='beliefs'){const k=curBelief(),sh=BELIEF_SHELVES.find(s=>s.topics.some(t=>t.key===k));return `<button class="track-chip learn-track" id="trackBtn" aria-label="Choose a topic">${I.book}<span>${esc(TRACK_NAMES[k])} <em class="chip-n">${esc(sh.n)}</em></span><small>All topics</small>${I.down}</button>`}
  if(curPath()==='books'){const b=curBook();return `<button class="track-chip learn-track" id="trackBtn" aria-label="Choose a book">${I.book}<span>${esc(appName(b))} <em class="chip-n">Book ${bookIdx(b)+1} of 66</em></span><small>All 66 books</small>${I.down}</button>`}
  return `<button class="track-chip learn-track" id="trackBtn" aria-label="Choose a track">${I.book}<span>${esc(TRACK_NAMES[curTrack()])}</span><small>Change track</small>${I.down}</button>`}
function pathSwitch(){const p=curPath(),b=(k,t,s)=>`<button role="tab" aria-selected="${p===k}" class="${p===k?'on':''}" data-path="${k}"><b>${t}</b><small>${s}</small></button>`;
  return `<div class="path-sw" role="tablist" aria-label="Choose a path">${b('events','Story','Big events')}${b('books','Books','All 66 in order')}${b('beliefs','Beliefs','Faith and reasons')}</div>`}
function bindPathSwitch(){$$('.path-sw [data-path]').forEach(b=>b.onclick=()=>{const p=b.dataset.path;if(p===curPath())return;SFX.tap();
  S.path=p;if(p==='books'&&!S.book)S.book='Genesis';save();render();scrollTo(0,0);
  toast(p==='books'?`Book by Book: ${appName(curBook())}, book ${bookIdx(curBook())+1} of 66.`:p==='beliefs'?`Beliefs: ${TRACK_NAMES[curTrack()]}.`:`Story path: ${TRACK_NAMES[curTrack()]}.`)})}
function openShelf(){
  const old=$('#shelf');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay shelf-ov';ov.id='shelf';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow=''};
  const cur=curBook(),doneN=BOOKS66.filter(b=>bookDone(b[0])).length,builtN=Object.keys(BOOK_TRACK).length;
  const lab={done:'Finished',going:'In progress',open:'Ready',locked:'Finish the book before',soon:'Coming soon'};
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="shx" aria-label="Close">${I.x}</button><span class="label" style="flex:1">Book by Book</span></div>
   <div class="lesson-body shelf-body"><h1 class="h-sec" style="margin:0">Walk through all 66 books</h1>
    <p class="sub" style="margin:0">One module per book, walking through its chapters in order. Finish a book to open the next. ${doneN} of 66 finished · ${builtN} ready to play so far.</p>
    ${BOOK_SECTIONS.map(([name,a,z,col])=>`<div class="bk-sec" style="--sc:${col}"><span class="bk-sec-h">${esc(name)} <small>${z-a+1} book${z>a?'s':''}</small></span>
      ${BOOKS66.slice(a,z+1).map(([b,ch],k)=>{const st=bookStatus(b),i=a+k;return `<button class="bk ${st} ${b===cur?'cur':''}" data-book="${esc(b)}"><span class="bk-n">${i+1}</span><span class="bk-t"><b>${esc(appName(b))}</b><small>${ch} chapter${ch>1?'s':''} · ${b===cur&&st!=='done'?'You are here':lab[st]}</small></span><span class="bk-ic">${st==='done'?I.check:st==='soon'||st==='locked'?I.lock:I.star}</span></button>`}).join('')}</div>`).join('')}
   </div>`;
  $('#shx').onclick=close;
  $$('.bk',ov).forEach(b=>b.onclick=()=>{const bk=b.dataset.book,st=bookStatus(bk),i=bookIdx(bk);SFX.tap();
    if(st==='soon')return sheet(`<div class="center" style="gap:8px"><span class="bk-big" style="--sc:${bookSection(i)[3]}">${i+1}</span><h2 style="margin:0">${esc(appName(bk))}</h2><p class="sub" style="margin:0">${BOOKS66[i][1]} chapters · ${esc(bookSection(i)[0])}</p>${BOOK_INFO[appName(bk)]?`<p style="margin:0">${esc(BOOK_INFO[appName(bk)])}</p>`:''}<p class="sub" style="margin:0">This module is still being written. When it's ready it opens right after ${esc(BOOKS66[i-1]?BOOKS66[i-1][0]:'the book before it')}.</p><button class="btn block" data-close>OK</button></div>`);
    if(st==='locked')return toast(`Finish ${BOOKS66[i-1][0]} first to open ${bk}.`);
    S.book=bk;S.path='books';save();close();tab='learn';learnView='books';render();scrollTo(0,0)});
  const c=$('.bk.cur',ov);if(c)setTimeout(()=>c.scrollIntoView({block:'center'}),60);
}

/* ---- question helpers used by the Story and Beliefs paths ---- */
const whereJesus=(q,opts,ex)=>({...mc(q,opts,ex),kick:'Where is Jesus in this?'});
const objQ=(obj,q,opts,ex)=>({...mc(q,opts,ex),obj:String(obj).replace(/^[“"]+|[”"]+$/g,''),kick:'Answer the objection'});
const explainQ=(q,opts,ex)=>({...mc(q,opts,ex),kick:'Explain it to a friend'});
const SCENE_X={};
// Barley · Story Path · ACT 1: Creation and Fall (episodes 501–505)
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, blank, build, step, whereJesus, persp.
const STORY1 = (() => {

const TIER = "Act 1 · Creation and Fall";

const lessons = [
// ───────────────────────── 501 ─────────────────────────
{ id:501, title:"In the Beginning", sub:"God made all things through His Son",
  tier:TIER, verses:["John 1:3"], items:[
  mc("John’s Gospel opens with the same three words as Genesis. What are they?",
    ["In the beginning","God said, “Let”","Now the earth","The Word became"],
    "Genesis 1:1 and John 1:1 both begin “In the beginning.” John takes us straight back to creation to show that the Word was already there, with God and fully God."),
  mcN("According to Colossians 1:16, all things were created through the Son and for whom?",
    ["For the Son Himself","For the angels","For Adam and Eve","For the earth itself"],
    "Colossians 1:16: “All things were created through Him and for Him.” The whole universe exists to display the glory of Jesus.",
    ["Colossians 1:16 lists thrones, dominions, rulers and authorities among the things He made, so angels are creatures, not the goal.",
     "People were given rule over creation (Genesis 1:28), but creation’s final purpose is Christ (Colossians 1:16).",
     "The earth is part of the “all things” made through Him; it does not exist for itself (Colossians 1:16)."]),
  tf("Colossians 1:17 teaches that once God made the world, He left it to run on its own.", false,
    "Colossians 1:17 says “in Him all things hold together,” and Hebrews 1:3 says the Son is “upholding all things by His powerful word.” Every sunrise is His ongoing work."),
  mc("Hebrews 11:3 says the universe was formed at God’s command. How do believers understand this?",
    ["By faith","By careful measurement","By having watched it happen","By the testimony of angels"],
    "Hebrews 11:3: “By faith we understand that the universe was formed at God’s command.” God did not reshape old material; He spoke, and what is seen came from what was not visible."),
  mc("Psalm 19:1 says the heavens declare what?",
    ["The glory of God","The fate of the nations","The age of the universe","The day of judgment"],
    "Psalm 19:1–4 says the skies speak “without speech or language” to the ends of the world. Romans 1:20 adds that God’s eternal power and divine nature are clearly seen in what He made."),
  mc("Genesis 1:2 shows the Spirit hovering over the waters, and John 1:3 says all things were made through the Son. What does this teach about creation?",
    ["Father, Son and Holy Spirit were all at work","Only the Spirit made the world","The Son was made on the first day","The Spirit arrived after creation was finished"],
    "The one true God is Father, Son and Holy Spirit, and all three were active in creation (Genesis 1:1–2; John 1:3). Psalm 104:30 says, “When You send Your Spirit, they are created.”"),
  order("Follow the light from creation to new creation. Put these in order, earliest first.",
    ["God says, “Let there be light”","The Word, the light of men, becomes flesh","God shines His light into believers’ hearts","No more night: the Lord God is their light"],
    "Genesis 1:3; John 1:4, 14; 2 Corinthians 4:6; Revelation 22:5. The God who spoke light on the first day shines in the face of Jesus Christ, and one day there will be no darkness at all."),
  Object.assign(persp("How old is the earth?",
    "Christians agree that God created everything out of nothing (Hebrews 11:3), that creation was “very good” (Genesis 1:31), and that Adam and Eve were real people. Bible-believing Christians differ on how old the earth and universe are.",
    [
      { name:"Young earth", held:"Many Baptists and evangelicals", home:true,
        why:"Adding up the family lines of Genesis 5 and 11 points to thousands of years, not billions, and Jesus spoke of “the beginning of creation” when God made male and female (Mark 10:6). This view holds that death and decay entered the world through the Fall (Romans 8:20–22). It explains apparent age by God creating a mature, working world, just as Adam was made a grown man.",
        texts:"Genesis 5:3–32 · Mark 10:6 · Romans 8:20–22" },
      { name:"Old earth", held:"Some evangelicals (old-earth creation)",
        why:"Bible genealogies sometimes skip generations, as Matthew 1:8 passes over several kings, so they may not be a complete timeline. Reading the days as long ages, or allowing time before the first day (Genesis 1:1–2), fits the testimony of creation itself, which Psalm 19 says truly speaks. On this view Romans 5:12 is about human death entering through Adam.",
        texts:"Genesis 1:1–2 · Psalm 19:1–2 · Matthew 1:8" },
      { name:"Literary framework", held:"Some evangelical scholars",
        why:"Genesis 1 tells true events in a carefully patterned way, arranged to teach who made the world and why, rather than to date it. Genesis 2:4 can describe the whole creation week as “the day” God made the heavens and earth. On this view the Bible does not settle the earth’s age, so believers may study it freely while holding firmly to everything Genesis teaches.",
        texts:"Genesis 1:1–31 · Genesis 2:4" }
    ],
    "All three views affirm that God alone is Creator, that He made everything from nothing, that Adam and Eve and the Fall were real, and that all things were made through Christ (John 1:3)."),
    { weight:'secondary', weightNote:"Faithful Christians differ on the earth’s age; the essential truth is that God made all things through His Son." }),
  build("John 1:3"),
  whereJesus("John 1:14 says the Word, through whom the world was made, did what?",
    ["Became flesh and made His dwelling among people","Stayed far above the world He made","Became one of the angels","Wrote a new law on stone tablets"],
    "John 1:10–11 says the world was made through Him, yet it did not recognize Him. Then John 1:14: “The Word became flesh and made His dwelling among us.” The Creator stepped into His own creation to save it.")
]},

// ───────────────────────── 502 ─────────────────────────
{ id:502, title:"Made in God’s Image", sub:"Image-bearers, made for God and each other",
  tier:TIER, verses:["Genesis 1:27"], items:[
  mc("Psalm 8 asks, “What is man that You are mindful of him?” What answer does the psalm give?",
    ["God crowned him with glory and honor","Man is only dust and nothing more","Man is greater than the angels","God has forgotten him"],
    "Psalm 8:3–5: next to the moon and stars people seem tiny, yet God made them “a little lower than the angels” and crowned them with glory and honor. Hebrews 2:9 says we see that crown worn perfectly by Jesus."),
  mc("What work did God give humanity in Genesis 1:28?",
    ["Fill the earth and rule over it under God","Build a tower that reaches heaven","Guard the gates of Eden","Offer sacrifices every morning"],
    "Genesis 1:28 tells people to be fruitful, fill the earth and rule over the creatures. Psalm 8:6 calls this ruling over “the works of Your hands,” a caring stewardship under God, not a license to waste."),
  tf("Work began after the Fall, as part of the curse.", false,
    "Genesis 2:15: before sin entered, God placed the man in the garden “to cultivate and keep it.” The Fall made work hard (Genesis 3:17–19), but work itself is a gift, to be done “as for the Lord” (Colossians 3:23)."),
  step({scene:'garden', ch:'adam', role:'You are Adam in the garden of Eden.',
    setup:'God is bringing every animal to you to see what you will name it. Cattle, birds and wild beasts pass by, each with a mate of its own. You begin to notice there is no one like you.',
    choices:[
      {t:'Keep naming. This is good work.', r:'It was good work, given by God Himself.'},
      {t:'Ask God why there is no one like you', r:'An honest question, and God had already said it was not good for you to be alone.'},
      {t:'Decide the animals are company enough', r:'They are wonderful creatures, but none of them was a suitable helper for you.'}],
    ref:'Genesis 2:19-23',
    happened:'Adam named every creature, but no suitable helper was found. God put him into a deep sleep, made the woman from his rib and brought her to him, and Adam said, “This is now bone of my bones and flesh of my flesh.”'}),
  mc("When Jesus was asked about marriage in Matthew 19, where did He go to show God’s design?",
    ["Back to the beginning, in Genesis 1 and 2","To the customs of Rome","To the rulings of the Pharisees","To the laws of Egypt"],
    "Matthew 19:4–6: Jesus quoted Genesis 1:27 (“male and female”) and Genesis 2:24 (“one flesh”), then said, “What God has joined together, let man not separate.” God’s first design still shapes marriage today."),
  mc("Ephesians 5:31–32 quotes Genesis 2:24 and says marriage points to what greater mystery?",
    ["Christ and the church","Adam and the animals","Heaven and earth","Israel and the nations"],
    "Ephesians 5:32: “This mystery is profound, but I am speaking about Christ and the church.” From the very first wedding in Eden, marriage was meant to picture Jesus’ love for His people."),
  mcN("James 3:9 warns against cursing people. What reason does it give?",
    ["They have been made in God’s likeness","They might curse back","Words can never be taken back","Only kings may curse others"],
    "James 3:9 says people “have been made in God’s likeness,” and he wrote this long after the Fall. Sin has marred God’s image in us, but it has not erased it, so every person deserves honor.",
    ["James is not concerned with getting even; his reason is who people are (James 3:9).",
     "Words are powerful (James 3:6–8), but the reason James gives in James 3:9 is God’s likeness.",
     "James forbids cursing anyone made in God’s likeness, which is everyone (James 3:9–10)."]),
  mc("After the flood, why did God say taking a human life is so serious?",
    ["God made mankind in His own image","So few people were left","Noah asked for a new law","The animals were now afraid of people"],
    "Genesis 9:6: “for in His own image God has made mankind.” Every human life, born or unborn, young or old, strong or weak, carries that worth."),
  blank("Genesis 1:27", ["image","male","female"], ["likeness","dust","glory"]),
  whereJesus("Colossians 1:15 calls the Son “the image of the invisible God.” How does that connect to people made in God’s image?",
    ["Jesus is the perfect image of God, and He renews that image in His people","Jesus is one more image-bearer, just like Adam","Jesus replaced every other image-bearer","Jesus shows the image in people was never damaged"],
    "Adam’s image-bearing was spoiled by sin, but Jesus shows us God perfectly (Colossians 1:15). Believers are “being renewed in knowledge in the image of its Creator” (Colossians 3:10), conformed to the image of the Son (Romans 8:29).")
]},

// ───────────────────────── 503 ─────────────────────────
{ id:503, title:"The Fall", sub:"One man’s disobedience, one Man’s obedience",
  tier:TIER, verses:["Romans 5:19"], items:[
  order("Genesis 3 shows how temptation works. Put the serpent’s steps in order.",
    ["Doubt: “Did God really say…?”","Denial: “You will not surely die”","Desire: the fruit looked good and pleasing","Disobedience: she took and ate, and gave to Adam"],
    "Genesis 3:1, 4, 6. James 1:14–15 traces the same path: desire conceives and gives birth to sin, and sin, when full-grown, gives birth to death."),
  mc("Genesis 3:6 says the fruit was good for food, pleasing to the eyes and desirable for wisdom. Which three pulls does 1 John 2:16 name?",
    ["Desires of the flesh, desires of the eyes, pride of life","Fear, anger and sadness","Money, power and fame","Hunger, thirst and weariness"],
    "1 John 2:16 says these three pulls are “not from the Father but from the world.” The same old temptations still work today, which is why we need a Savior who has faced them and won."),
  step({scene:'garden', ch:'eve', role:'You are Eve, standing near the tree in the middle of the garden.',
    setup:'A crafty serpent has just told you that you will not die if you eat, and that God is keeping something good from you: you would be like God. The fruit looks delicious.',
    choices:[
      {t:'Answer with exactly what God said', r:'That is a good instinct, and it is just how Jesus answered when He was tempted.'},
      {t:'Take a closer look at the fruit first', r:'Many of us would; the longer she looked, the better it seemed.'},
      {t:'Turn to Adam and ask what he thinks', r:'Talking it over can help, and Genesis says Adam was right there with her.'}],
    ref:'Genesis 3:1-6',
    happened:'Eve repeated God’s command, adding “or touch it,” and then listened to the serpent. She saw that the fruit was good and desirable, took it and ate, and gave some to Adam, who was with her, and he ate.'}),
  mcN("Romans 5:12 explains why death came to everyone. What does it say?",
    ["Sin entered through one man, and death through sin","Human death was part of God’s very good design","Each person starts fresh, untouched by Adam","Death came through the serpent alone"],
    "Romans 5:12: sin entered the world through one man, and death through sin, “so also death was passed on to all men, because all sinned.” Romans 6:23 sums it up: “the wages of sin is death.”",
    ["God called His creation “very good” (Genesis 1:31), and Paul says death came through sin (Romans 5:12).",
     "Paul traces the problem back to one man, Adam, whose sin affected all who came after him (Romans 5:12).",
     "The serpent tempted, but Paul says sin entered “through one man” (Romans 5:12)."]),
  mc("In Romans 5:18, what did Jesus’ one act of righteousness bring?",
    ["Justification and life","A new list of rules","A second garden to live in","An end to all hardship in this life"],
    "Romans 5:18: “just as one trespass brought condemnation for all men, so also one act of righteousness brought justification and life for all men.” Romans 5:17 says this gift is received by those who receive “the abundance of grace.”"),
  mc("When the devil tempted Jesus in the wilderness, how did Jesus answer each time?",
    ["“It is written,” quoting Scripture","By arguing about the devil’s motives","By calling down fire from heaven","By saying nothing at all"],
    "Matthew 4:4, 7, 10. The serpent began by twisting God’s word; Jesus won by trusting it. That is our pattern too."),
  tf("Hebrews 4:15 says Jesus was tempted in every way, just as people are, yet was without sin.", true,
    "Hebrews 4:15. He understands our weakness from the inside, and 1 Corinthians 10:13 promises that God will provide a way of escape when we are tempted."),
  mapQ("Adam failed in a garden. Jesus prayed “not My will, but Yours” in the garden of Gethsemane, just outside which city?", "jerusalem",
    "Gethsemane lay on the Mount of Olives, across the valley from Jerusalem (Matthew 26:36; Luke 22:39). Where Adam grasped at his own will, Jesus surrendered His to the Father (Luke 22:42)."),
  blank("Romans 5:19", ["disobedience","obedience","righteous"], ["faith","law","forgiven"]),
  whereJesus("1 John 3:8 gives one reason the Son of God appeared. What is it?",
    ["To destroy the works of the devil","To give Adam a second try in Eden","To prove the serpent was only an animal","To remove all temptation from the world"],
    "1 John 3:8: “This is why the Son of God was revealed, to destroy the works of the devil.” Christ is “the last Adam” (1 Corinthians 15:45), and through His obedience the many will be made righteous (Romans 5:19).")
]},

// ───────────────────────── 504 ─────────────────────────
{ id:504, title:"Sin Spreads", sub:"From one brother to the whole world",
  tier:TIER, verses:["Romans 3:23"], items:[
  order("Sin spreads fast after Eden. Put these in order, earliest first.",
    ["Cain kills his brother Abel","Lamech boasts of killing a young man","God sees every heart is evil all the time","The flood covers the earth","Builders try to make a name for themselves"],
    "Genesis 4:8; Genesis 4:23–24; Genesis 6:5; Genesis 7:17–24; Genesis 11:4. In a few chapters sin grows from one murder, to boasting about revenge, to a whole world gone wrong, to a whole people proudly reaching for heaven."),
  mc("Hebrews 12:24 says Jesus’ sprinkled blood speaks a better word than whose blood?",
    ["Abel’s","Adam’s","Noah’s","Cain’s"],
    "Genesis 4:10: Abel’s blood cried out from the ground for justice. Jesus’ blood speaks a better word: forgiveness and peace with God for all who come to Him (Hebrews 12:24)."),
  mc("Romans 3:23 says how many people have sinned?",
    ["All","Most","Only those who know the law","Only the very wicked, like Cain"],
    "Romans 3:23: “all have sinned and fall short of the glory of God.” Even Noah, who found favor with God, later got drunk in his tent (Genesis 9:21). No one but Jesus is the exception."),
  step({scene:'flood', ch:'noah', role:'You are Noah.',
    setup:'God has told you a flood is coming and that you must build a huge ark on dry ground. It will take years. Your neighbors carry on eating, drinking and marrying as if nothing will ever change.',
    choices:[
      {t:'Start building, exactly as God said', r:'That is the way of faith, even when no one else can see why.'},
      {t:'Wait for a sign that rain is really coming', r:'That is very human, and Noah had only God’s word to go on.'},
      {t:'Spend time warning your neighbors first', r:'A loving thought, and Scripture calls Noah “a preacher of righteousness.”'}],
    ref:'Genesis 6:13-22',
    happened:'Noah did everything precisely as God had commanded him (Genesis 6:22). Hebrews 11:7 says that by faith, when warned about things not yet seen, he built an ark to save his family, and 2 Peter 2:5 calls him a preacher of righteousness.'}),
  tf("1 Peter 3:21 says the water of baptism saves by washing dirt off the body.", false,
    "Peter says baptism is “not the removal of dirt from the body, but the pledge of a clear conscience toward God,” and it saves “through the resurrection of Jesus Christ” (1 Peter 3:21). Baptists see baptism as a believer’s public picture and pledge of that rescue; Christians differ on how baptism and grace relate, but all agree the saving power is Christ’s."),
  mapQ("At Pentecost, God reversed the confusion of one place by letting people from every nation hear the gospel in their own languages. Which place?", "babel",
    "At Babel the LORD confused the language of the whole world and scattered the people (Genesis 11:9). At Pentecost the Spirit came, and each person heard the apostles “in his own native language” (Acts 2:6–8)."),
  mc("At Babel people said, “Let us make a name for ourselves.” At Pentecost, what were the crowds hearing about?",
    ["The wonders of God","The names of the apostles","The greatness of Jerusalem","The power of Rome"],
    "Genesis 11:4 shows people chasing their own glory; Acts 2:11 shows people hearing “the wonders of God” in their own tongues. The gospel turns us from making our name great to praising His."),
  tf("At Pentecost, God gave everyone one language again, just as before Babel.", false,
    "Each person heard “in his own native language” (Acts 2:8). God did not erase the languages; He began to gather people from every tongue, and Revelation 7:9 shows a multitude “from every nation and tribe and people and tongue” before the Lamb."),
  build("Romans 3:23"),
  whereJesus("Romans 3:23 says all have sinned. What does the very next verse say about how sinners are made right with God?",
    ["They are justified freely by His grace through Christ Jesus","They must try harder than Cain did","They must build a better tower","They are accepted for not being as bad as others"],
    "Romans 3:24: all who fall short “are justified freely by His grace through the redemption that is in Christ Jesus.” The spreading flood of sin is met by a greater flood of grace (Romans 5:20).")
]},

// ───────────────────────── 505 ─────────────────────────
{ id:505, title:"The First Promise", sub:"The crushing seed, from Eden to new Eden",
  tier:TIER, verses:["Galatians 4:4"], items:[
  mc("Why is it significant that Galatians 4:4 says God’s Son was “born of a woman”?",
    ["It echoes God’s promise about the woman’s seed","It shows He had no human mother","It means His mother was a queen","It explains why He was born in Egypt"],
    "In Genesis 3:15 God promised that the woman’s seed would crush the serpent. Galatians 4:4 says that “when the time had fully come,” God sent His Son, born of a woman, right on schedule."),
  order("Trace the promise of Genesis 3:15 through the Bible. Put these in order.",
    ["God promises the woman’s seed will crush the serpent","God sends His Son, born of a woman","By His death Jesus destroys the devil’s power","God will soon crush Satan under believers’ feet","The devil is thrown into the lake of fire"],
    "Genesis 3:15; Galatians 4:4; Hebrews 2:14; Romans 16:20; Revelation 20:10. One promise, spoken in Eden, runs through the whole Bible to the very end."),
  mc("According to Hebrews 2:14, how did Jesus destroy the one who holds the power of death?",
    ["By His death","By an army of angels","By avoiding death altogether","By out-arguing Satan"],
    "Hebrews 2:14 says He shared our flesh and blood “so that by His death He might destroy him who holds the power of death, that is, the devil.” The serpent struck His heel at the cross, and that very wound crushed the serpent’s head (Colossians 2:15)."),
  mcN("Revelation 12:9 names “that ancient serpent.” Who is he?",
    ["The devil and Satan, the deceiver of the whole world","An ordinary snake that lived only in Eden","An earthly king who opposed Israel","Death itself"],
    "Revelation 12:9 connects the last book of the Bible to the first: the serpent of Eden is “the devil and Satan.” Revelation 12:11 says believers conquer him “by the blood of the Lamb.”",
    ["Revelation 12:9 calls him far more than an animal: the devil and Satan himself.",
     "Revelation 12:9 names him plainly as the devil, not any human ruler.",
     "Death is a separate enemy, the last to be destroyed (1 Corinthians 15:26); the devil is the one who held its power (Hebrews 2:14)."]),
  mapQ("The promised Son, born of a woman, was born in which town?", "bethlehem",
    "Micah 5:2 foretold a ruler from Bethlehem, “whose origins are of old.” Luke 2:4–7 tells how Mary gave birth to her firstborn Son there and laid Him in a manger."),
  tf("In Romans 16:20, Paul promises that God will crush Satan under the feet of believers.", true,
    "Romans 16:20: “The God of peace will soon crush Satan under your feet.” The victory is Christ’s, and He shares it with His people."),
  mc("Revelation 22 shows Eden restored. What is there that Adam and Eve were shut out from?",
    ["The tree of life","The tree of the knowledge of good and evil","The serpent","The whirling sword of flame"],
    "After the Fall, a whirling sword of flame guarded the way to the tree of life (Genesis 3:24). In the new creation the tree of life stands beside the river, and its leaves are “for the healing of the nations” (Revelation 22:2)."),
  mc("According to Revelation 22:3, what will be gone in the new creation?",
    ["The curse","Work and service","Worship","The river"],
    "Revelation 22:3: “No longer will there be any curse.” The curse of Genesis 3:17 ends, yet God’s servants still serve and worship Him, beside the river of the water of life (Revelation 22:1)."),
  blank("Galatians 4:4", ["time","Son","woman"], ["hour","prophet","virgin"]),
  whereJesus("Jesus was buried in a garden tomb, and Mary Magdalene first took the risen Jesus for the gardener. Why do many Christians find that fitting?",
    ["The last Adam won back in a garden what the first Adam lost in one","Jesus had worked as a gardener before His ministry","Eden had been moved to Jerusalem","It shows the resurrection happened by accident"],
    "John 19:41 places the tomb in a garden, and John 20:15 records Mary’s mistake. The first Adam brought death in a garden; the last Adam (1 Corinthians 15:45) walked out of a garden tomb alive.")
]}
];

const reads = {
  501:{ ref:"John 1:1–18", book:"John", why:"John retells the first page of Genesis and reveals that the Word who spoke creation into being became flesh." },
  502:{ ref:"Genesis 2:4–25", book:"Genesis", why:"A close-up of the sixth day: God forms the man, plants a garden, gives good work, and brings the first bride to the first husband." },
  503:{ ref:"Romans 5:12–21", book:"Romans", why:"Paul sets two men side by side: Adam, whose disobedience brought death, and Jesus, whose obedience brings life." },
  504:{ ref:"Acts 2:1–21", book:"Acts", why:"At Babel sin scattered the nations; at Pentecost God’s Spirit begins to gather them, and every language hears the wonders of God." },
  505:{ ref:"Revelation 22:1–17", book:"Revelation", why:"The Bible ends where it began, in a garden with the tree of life, and with an open invitation to come." }
};

const responds = {
  501:{ q:"Where did you notice the Son holding your world together this week?",
    pray:["the Son who made all things","taking creation for granted","wonder at His glory"],
    acts:["Look at the sky tonight and read Psalm 19:1 aloud","Thank God before a meal for something He made and still sustains","Tell someone that Jesus made the world and holds it together"] },
  502:{ q:"Who in your life is hardest to treat as someone made in God’s image?",
    pray:["the dignity of every person","words that tear others down","faithful work as His gift"],
    acts:["Speak a word of blessing to someone you usually criticize","Do one task at work, school or home as if for the Lord","Pray by name for a marriage you know, maybe your own"] },
  503:{ q:"Which step of temptation, doubt, denial or desire, catches you most often?",
    pray:["Jesus, the obedient last Adam","doubting what God has said","a way of escape when tempted"],
    acts:["Memorize one verse to answer a temptation you often face","Pray right away when you notice yourself doubting God’s goodness","Thank Jesus that His obedience counts for you"] },
  504:{ q:"Do you ever compare yourself with people who seem worse, instead of remembering that all have sinned?",
    pray:["grace for all who fall short","pride that looks down on others","every nation hearing the gospel"],
    acts:["Pray for one people group that speaks another language","Confess one sin you have been excusing","Thank God for your baptism, or ask your pastor about being baptized"] },
  505:{ q:"How does knowing the serpent is already defeated change the way you face fear or temptation?",
    pray:["Christ’s victory over the serpent","fear of the enemy","longing for Eden restored"],
    acts:["Read Revelation 22:1–5 and thank God for what is coming","Share Romans 16:20 with a believer who is struggling","Trace the promise of Genesis 3:15 for a child or friend"] }
};

const verses = {
  "John 1:3":"Through Him all things were made, and without Him nothing was made that has been made.",
  "Genesis 1:27":"So God created man in His own image; in the image of God He created him; male and female He created them.",
  "Romans 5:19":"For just as through the disobedience of the one man the many were made sinners, so also through the obedience of the one man the many will be made righteous.",
  "Romans 3:23":"for all have sinned and fall short of the glory of God,",
  "Galatians 4:4":"But when the time had fully come, God sent His Son, born of a woman, born under the law,"
};

const verseNotes = {
  "John 1:3":"Nothing exists that Jesus did not make. The One who saves us is the same One who made us.",
  "Genesis 1:27":"Every person, male and female, bears God’s image. That gives each human life worth that no one can take away.",
  "Romans 5:19":"Adam’s disobedience made us sinners; Christ’s obedience makes believers righteous. Our hope rests on what Jesus did, not on what we do.",
  "Romans 3:23":"This verse levels everyone: all have sinned. It is bad news that prepares us for the good news of the next verse, justification by grace (Romans 3:24).",
  "Galatians 4:4":"God kept His Eden promise on His own timetable, sending His Son as the woman’s seed. He is never late."
};

const scenes = { 501:'creation', 502:'garden', 503:'garden', 504:'flood', 505:'garden' };

const cast = { adam:[502,503,505], eve:[502,503,505], noah:[504] };

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();

// Barley · Beliefs path · THE TRINITY (601–604) and THE RESURRECTION (701–704)
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, blank, build, order, persp, objQ, explainQ.
const BELIEFS = (() => {

const T1 = "What We Believe · The Trinity";
const T2 = "Why It’s True · The Resurrection";

const lessons = [
// ───────────────────────── 601 ─────────────────────────
{ id:601, title:"One God", sub:"There is only one true and living God",
  tier:T1, verses:["Deuteronomy 6:4"], items:[
  mc("What does Deuteronomy 6:4 declare about God?",
    ["The LORD is One","The LORD is the greatest of many gods","God is too far away to be known","God is one of the forces of nature"],
    "Deuteronomy 6:4 is called the Shema, from its first Hebrew word, “Hear.” Israel lived among nations with many gods, but the LORD alone is God (Exodus 20:3)."),
  mcN("A scribe asked Jesus which commandment is most important. Where did Jesus begin?",
    ["With “Hear, O Israel, the Lord our God, the Lord is One”","With “You shall not murder”","With “Remember the Sabbath day”","With “Honor your father and mother”"],
    "Mark 12:29. Jesus quoted the Shema and then the command to love God with all your heart (12:30). Jesus Himself taught that there is one God.",
    ["That is one of the Ten Commandments (Exodus 20:13), but Jesus started with the Shema (Mark 12:29).","The Sabbath command is in Exodus 20:8, but it is not where Jesus began.","Honoring parents matters (Exodus 20:12), but Jesus began with who God is (Mark 12:29)."]),
  tf("Isaiah 45:5 teaches that the LORD is the strongest of many real gods.", false,
    "Isaiah 45:5: “I am the LORD, and there is no other; there is no God but Me.” Other so-called gods are not gods at all (Isaiah 44:6)."),
  mc("What does Paul say about idols in 1 Corinthians 8:4?",
    ["An idol is nothing at all, and there is no God but one","Idols are weaker gods who should be respected","Idols are real but only in other countries","Idols are fine as long as they are beautiful"],
    "1 Corinthians 8:4. Idols have no real power, because there is only one God. The New Testament keeps the Old Testament’s belief in one God."),
  mc("In 1 Corinthians 8:6, Paul speaks of one God, the Father, and one Lord. Who is the one Lord?",
    ["Jesus Christ","Moses","Caesar","The angel Gabriel"],
    "1 Corinthians 8:6. Many scholars note that Paul takes the words “God” and “Lord” from the Shema and places Jesus inside that confession of the one God. Through Jesus “all things came,” which is the work of the Creator."),
  tf("Believing in one God is something Christians share with the Old Testament, and the church never gave it up when it worshiped Jesus.", true,
    "Christians are monotheists: there is one God (James 2:19; 1 Corinthians 8:4). The church came to confess the Trinity not by adding gods, but by learning who the one God is from Jesus and the Spirit."),
  objQ("The word Trinity isn’t even in the Bible.",
    "What is the strongest response?",
    ["The word is a summary of what the Bible clearly teaches: there is one God, and the Father, the Son and the Spirit are each God","That is true, so the idea must have been invented later by church councils","Actually, the word Trinity appears in the original Greek of 1 John 5:7","Words do not matter in theology, so it is fine either way"],
    "The word “Bible” is not in the Bible either! Christians use the word Trinity as shorthand for what Scripture teaches in many places: one God (Deuteronomy 6:4) who is Father, Son and Holy Spirit (Matthew 28:19). The extra words some old English Bibles have in 1 John 5:7 are not found in the early Greek manuscripts, and even they do not use the word Trinity."),
  explainQ("Which sentence best explains the Christian belief about God to a friend?",
    ["There is only one God, who eternally exists as three Persons: the Father, the Son and the Holy Spirit","There is one God who shows up in three different roles, first as Father, then as Son, then as Spirit","There are three gods who work together so closely that they act like one","The Father is the one true God, and the Son and Spirit are the first beings He created"],
    "The first sentence keeps both truths: one God, and three distinct Persons who are each fully God (Matthew 3:16–17). The second describes modalism (one Person changing masks), the third tritheism (three gods), and the fourth Arianism (a created Son). Each was rejected by the early church because it does not fit Scripture."),
  mc("Why did God’s people need to hear “the LORD is One” so often?",
    ["They were surrounded by nations that worshiped many gods","God had once had a partner god","They kept forgetting how to count","Their kings asked to be worshiped as gods"],
    "Israel’s neighbors worshiped many gods, and Israel was often tempted to join them (Exodus 20:3; Deuteronomy 6:14). The Shema called them back to love the one true God with their whole heart (Deuteronomy 6:5)."),
  build("Deuteronomy 6:4")
]},

// ───────────────────────── 602 ─────────────────────────
{ id:602, title:"Jesus Is God", sub:"The eternal Word became flesh",
  tier:T1, verses:["John 1:1"], items:[
  mcN("John 1:1 says, “In the beginning was the Word, and the Word was with God, and the Word was ___.”",
    ["God","a god","an angel","a prophet"],
    "John 1:1. The Word was with God (a distinct Person) and was God (fully divine). John 1:14 tells us who the Word is: He “became flesh,” Jesus Christ.",
    ["Nearly every translation reads “the Word was God.” The Jehovah’s Witnesses’ translation reads “a god,” but most Greek scholars reject that, and John 1:3 says all things were made through Him.","Hebrews 1:4–6 says the Son is far greater than the angels, who worship Him.","Jesus was a prophet, but John 1:1 says much more: the Word was God."]),
  mc("According to John 1:14, what did the Word do?",
    ["Became flesh and made His dwelling among people","Stayed in heaven and sent a messenger","Wrote the Law for Moses","Turned into an angel"],
    "John 1:14. The eternal Son became a real human being without stopping being God. John 1:18 calls Him “the one and only Son, who is Himself God.”"),
  mcN("Jesus said, “Before Abraham was born, I am!” (John 8:58). Why did the crowd pick up stones?",
    ["They understood Him to be claiming God’s own name and eternal life","He had insulted Abraham’s tomb","He said He was taller than Moses","He had broken a rule about washing"],
    "John 8:58–59. Jesus did not say “I was,” but “I am,” echoing God’s name, “I AM WHO I AM” (Exodus 3:14). His hearers took it as a claim to be God, which is why they tried to stone Him.",
    ["Jesus said nothing against Abraham’s tomb; He said Abraham rejoiced to see His day (John 8:56).","Height and Moses are not mentioned in John 8:58.","The anger in John 8:59 was about His “I am” claim, not a washing rule."]),
  mc("When Thomas saw the risen Jesus, what did he say?",
    ["“My Lord and my God!”","“Teacher, You are a good man!”","“You must be a ghost!”","“Now I know You are an angel!”"],
    "John 20:28. Jesus did not correct Thomas. Instead He blessed everyone who would believe the same thing without seeing (John 20:29)."),
  tf("Colossians 2:9 says that only part of God’s nature lived in Christ.", false,
    "Colossians 2:9: “In Christ all the fullness of the Deity dwells in bodily form.” Jesus is not part God; He is fully God and fully man."),
  mc("In Hebrews 1:8, what does the Father call the Son?",
    ["“O God”","“My servant”","“Mighty angel”","“Second Adam”"],
    "Hebrews 1:8 quotes Psalm 45:6: “Your throne, O God, endures forever and ever.” Hebrews 1:6 adds that all God’s angels worship Him, and only God may be worshiped."),
  mcN("Jesus is fully God. What else does the Bible teach about Him?",
    ["He is also fully human","He stopped being God when He became a baby","He only seemed to have a real body","He became God for the first time at His baptism"],
    "Jesus is one Person with two natures, truly God and truly man (John 1:14; Hebrews 2:17). That is why He can stand in our place and also bring us to God.",
    ["Philippians 2:7 says He “emptied Himself” by taking the form of a servant, not by ceasing to be God (Colossians 2:9).","1 John 4:2 says the Spirit of God confesses that Jesus Christ has come in the flesh.","John 1:1 says the Word was God “in the beginning,” long before His baptism."]),
  objQ("Jesus never actually said, ‘I am God.’",
    "What is the strongest response?",
    ["He claimed things only God can claim: to forgive sins, to share God’s name “I am,” and to receive worship","Actually He said those exact words in John 10:30","It does not matter what Jesus claimed, only what the church later decided","Jesus kept His divinity a secret from everyone"],
    "When Jesus forgave sins, people said, “Who can forgive sins but God alone?” (Mark 2:7). He said “before Abraham was born, I am” (John 8:58) and accepted worship (Matthew 28:17; John 20:28). John 10:30 says “I and the Father are one,” which points the same way but is not the exact words “I am God.”"),
  explainQ("Which sentence best explains who Jesus is?",
    ["Jesus is the eternal Son of God who became a man, so He is fully God and fully human in one Person","Jesus was a good man whom God adopted and raised to divine status at His baptism","Jesus is God the Father Himself, who came down and used the name Son for a while","Jesus is a mighty spirit, the first and greatest thing God ever created"],
    "The first sentence matches John 1:1, 14. The second is adoptionism (but He was God from the beginning), the third is modalism (but the Son prays to the Father, John 17:5), and the fourth makes Him a creature (but all things were made through Him, John 1:3)."),
  blank("John 1:1", ["beginning","with","God"], ["light","from","Lord"])
]},

// ───────────────────────── 603 ─────────────────────────
{ id:603, title:"The Holy Spirit Is God", sub:"A divine Person, not just a power",
  tier:T1, verses:["2 Corinthians 13:14"], items:[
  mcN("Peter told Ananias he had lied to the Holy Spirit. Then Peter said, “You have not lied to men, but to ___.”",
    ["God","the apostles","the church","the temple"],
    "Acts 5:3–4. Lying to the Holy Spirit is lying to God, because the Holy Spirit is God.",
    ["Peter says the opposite: “You have not lied to men” (Acts 5:4).","Ananias did deceive the church, but Peter names the One he really lied to: God (Acts 5:4).","The temple is not mentioned; Peter names the Holy Spirit and God (Acts 5:3–4)."]),
  mc("1 Corinthians 2:10–11 says the Spirit searches “the deep things of God.” What does this show?",
    ["The Spirit knows God completely, as only God can","The Spirit is a messenger who overheard God","The Spirit is God’s memory, not a person","The Spirit is still learning God’s plans"],
    "1 Corinthians 2:11: “No one knows the thoughts of God except the Spirit of God.” Only someone who is God can know God fully."),
  tf("Jesus spoke of the Holy Spirit as “He,” who teaches, reminds and testifies.", true,
    "John 14:26 and 15:26. A force cannot teach or testify. The Spirit is a Person who can even be grieved (Ephesians 4:30)."),
  mc("What does Ephesians 4:30 tell believers not to do?",
    ["Grieve the Holy Spirit of God","Speak the Holy Spirit’s name","Ask the Holy Spirit for help","Read about the Holy Spirit"],
    "Ephesians 4:30. You can only grieve someone who has a heart and can be hurt by love that is rejected. The Spirit is not an “it,” but a Person."),
  mc("In 2 Corinthians 13:14, Paul blesses the church with the grace of Jesus, the love of God, and the fellowship of whom?",
    ["The Holy Spirit","The apostles","The angels","The elders"],
    "2 Corinthians 13:14 names Jesus, God the Father, and the Holy Spirit side by side as the source of every blessing. Paul would never put a mere power or creature alongside God like this."),
  mc("Where does the Holy Spirit live today, according to 1 Corinthians 3:16?",
    ["In believers, who are God’s temple","Only in the temple in Jerusalem","Only in church buildings","In nature, as the spirit of the world"],
    "1 Corinthians 3:16. God’s Spirit dwells in His people. Calling believers “God’s temple” because the Spirit lives in them shows that the Spirit is God."),
  objQ("The Holy Spirit is just God’s power, like electricity. It’s not a person.",
    "What is the strongest response?",
    ["Scripture shows the Spirit speaking, teaching, choosing and being grieved, which a force cannot do","The Spirit is a person, but a lesser kind of being than the Father","Electricity is mysterious too, so the comparison works well","Only a few churches believe the Spirit is a person"],
    "In Acts 13:2 “the Holy Spirit said, ‘Set apart for Me Barnabas and Saul.’” He teaches (John 14:26), guides into truth (John 16:13) and can be grieved (Ephesians 4:30). The Spirit has power, but He is a Person, fully God, not less than the Father."),
  Object.assign(persp("Does the Spirit proceed from the Father “and the Son”?",
    "All historic churches confess that the Holy Spirit is fully God, worshiped and glorified with the Father and the Son. Western and Eastern churches have long differed over one phrase about how the Spirit relates to the Father and the Son.",
    [
      { name:"From the Father and the Son", held:"Roman Catholics and most Protestants, including most Baptists",
        why:"Jesus says He will send the Spirit from the Father (John 15:26), and the Spirit is called “the Spirit of His Son” (Galatians 4:6). Western churches added “and the Son” (Latin filioque) to the Nicene Creed to stress that the Son is fully equal with the Father.",
        texts:"John 15:26 · John 16:14 · Galatians 4:6" },
      { name:"From the Father (through the Son)", held:"Eastern Orthodox Christians",
        why:"John 15:26 says the Spirit “proceeds from the Father,” and the creed agreed at Constantinople in 381 said only that. Orthodox Christians believe the West should not have changed a shared creed without a council, and many say the Spirit proceeds from the Father through the Son.",
        texts:"John 15:26 · Romans 8:9" }
    ],
    "Both sides worship one God in three Persons and confess that the Spirit is fully God. Scripture says the Spirit is sent by both the Father and the Son (John 14:26; 15:26), but it does not clearly settle how to describe His eternal relationship to them, so the question may never be fully resolved."),
    { weight:'secondary', weightNote:"Both sides confess the full Trinity, though Eastern Orthodox Christians treat this difference more seriously than most Western Christians do." }),
  explainQ("Which sentence best explains who the Holy Spirit is?",
    ["The Holy Spirit is a divine Person, fully God, who lives in believers and makes them more like Jesus","The Holy Spirit is the energy God sends out, the way the sun sends out light","The Holy Spirit is the Father acting in a new role now that Jesus has gone back to heaven","The Holy Spirit is the highest angel, sent to help the church"],
    "The first sentence fits Acts 5:3–4 and 1 Corinthians 3:16. The second makes the Spirit an impersonal force, the third is modalism (the Father sends the Spirit, John 14:26), and the fourth makes Him a creature, though no angel knows the depths of God (1 Corinthians 2:10–11)."),
  blank("2 Corinthians 13:14", ["grace","love","fellowship"], ["peace","mercy","power"])
]},

// ───────────────────────── 604 ─────────────────────────
{ id:604, title:"Three Persons, One God", sub:"Father, Son and Spirit together",
  tier:T1, verses:["Matthew 28:19"], items:[
  mcN("At Jesus’ baptism (Matthew 3:16–17), what did the Father do?",
    ["Spoke from heaven: “This is My beloved Son”","Came down like a dove","Came up out of the water","Baptized John"],
    "Matthew 3:16–17. All three Persons are present at once: the Son is baptized, the Spirit descends, and the Father speaks. This is not one Person changing roles, but three Persons together.",
    ["The Spirit of God descended like a dove (Matthew 3:16).","Jesus, the Son, came up out of the water (Matthew 3:16).","John said he needed to be baptized by Jesus (Matthew 3:14), but the text does not say it happened."]),
  order("Put these moments at Jesus’ baptism in order.",
    ["Jesus comes from Galilee to the Jordan","John tries to stop Him","Jesus is baptized and comes up out of the water","The Spirit descends like a dove","A voice from heaven speaks"],
    "Matthew 3:13–17. The scene ends with the Father’s words, “This is My beloved Son, in whom I am well pleased!”"),
  mc("Jesus said, “I will ask the Father, and He will give you another Advocate” (John 14:16). How many divine Persons are in that sentence?",
    ["Three: the Son asks, the Father gives, the Spirit comes","One, using three different names","Two: the Father and the Son","None; the Advocate is an angel"],
    "John 14:16–17, 26. The Son speaks to the Father, the Father sends the Spirit, and the Spirit teaches. Jesus’ last teaching in John 14–16 shows three Persons working together."),
  objQ("Three in one is a contradiction, like saying 1 + 1 + 1 = 1.",
    "What is the strongest response?",
    ["It would be, if Christians said three Gods are one God; they say God is one in being and three in Persons, so the “one” and “three” count different things","Logic does not apply to God, so contradictions are fine","Most Christians treat the Trinity as optional, so it does not matter","God is one Person who wears three masks, so there is no real three"],
    "Christians never say “one God and three Gods” or “one Person and three Persons.” God is one “what” (one divine being) and three “whos” (Father, Son and Spirit). It is a mystery beyond us, but not a contradiction (Deuteronomy 6:4; Matthew 28:19)."),
  mcN("Why do many teachers avoid saying the Trinity is like water (ice, liquid and steam)?",
    ["It suggests one God changing forms, which is the error called modalism","Water is too ordinary to talk about","Steam was unknown in Bible times","It makes the Trinity too easy to remember"],
    "Water changes from one form to another, but the Father, Son and Spirit exist at the same time, as at Jesus’ baptism (Matthew 3:16–17). The Father is never the Son, and the Son is never the Spirit.",
    ["Jesus used ordinary things like bread and water to teach (John 4:14), so being ordinary is not the problem.","People boiled water in Bible times; the problem is the idea of one Person changing forms.","Remembering truth is good; the danger is remembering something untrue."]),
  mc("What goes wrong when the Trinity is compared to an egg (shell, white and yolk) or a three-leaf clover?",
    ["Each part is only a third of the whole, but each Person is fully God","Eggs and clovers are different colors","Eggs break too easily","Some clovers have four leaves"],
    "A shell is not a whole egg, but the Father is fully God, the Son is fully God (Colossians 2:9) and the Spirit is fully God (Acts 5:3–4). Every picture from creation falls short, because nothing in creation is quite like the Creator."),
  mc("The Nicene Creed (AD 325, expanded at Constantinople in 381) says the Son is “of one ___ with the Father.”",
    ["Being","Mind only","Purpose only","Family"],
    "Some taught that the Son was a created being. The council answered that the Son is “of one being” with the Father, true God from true God. The creed was a summary of Scripture such as John 1:1 and Colossians 2:9."),
  tf("Most Baptists affirm what the Nicene Creed teaches about the Trinity, while holding that Scripture alone is the final authority.", true,
    "Baptist confessions, old and new, teach one God in three Persons. Baptists test every creed by the Bible (2 Timothy 3:16), and they find the Nicene teaching on the Trinity faithful to it."),
  explainQ("Which sentence best explains why the Trinity matters for salvation?",
    ["The Father sends the Son to save sinners, the Son dies and rises for them, and the Spirit gives them new life, so salvation is God’s own work from start to finish","The Trinity is a puzzle for scholars and makes no difference to how anyone is saved","Jesus could save people even if He were only a very great created being","The Father, Son and Spirit each save a different group of people"],
    "Titus 3:4–6 shows all three Persons at work: God our Savior saves through the renewal of the Holy Spirit, poured out through Jesus Christ. Only God can save, so a Savior who is less than God could not bear the sins of the world (Isaiah 43:11; John 1:29)."),
  build("Matthew 28:19")
]},

// ───────────────────────── 701 ─────────────────────────
{ id:701, title:"Why the Resurrection Matters", sub:"Everything stands on the empty tomb",
  tier:T2, verses:["1 Corinthians 15:17"], items:[
  mc("What did Paul pass on “as of first importance” in 1 Corinthians 15:3–4?",
    ["That Christ died for sins, was buried, and was raised on the third day","That Christ was a wise teacher of love","That the church should meet on Sundays","That Paul had seen a vision in Damascus"],
    "1 Corinthians 15:3–4. The heart of the gospel is a death, a burial and a resurrection, all “according to the Scriptures.” The burial matters because it shows Jesus really died and that the body was raised."),
  order("Put the events Paul lists in 1 Corinthians 15:3–8 in order.",
    ["Christ died for sins","He was buried","He was raised on the third day","He appeared to Peter, then to the Twelve","He appeared to more than five hundred, then to James, and last of all to Paul"],
    "1 Corinthians 15:3–8. Paul names witnesses, and he says most of the five hundred were “still living” (15:6), as if to say, “Go and ask them.”"),
  mcN("According to 1 Corinthians 15:17, what would be true if Christ has not been raised?",
    ["Faith is futile, and believers are still in their sins","Christianity would still be a helpful way to live","Only the miracle stories would be in doubt","Paul’s preaching would still be true"],
    "1 Corinthians 15:17. Without the resurrection there is no forgiveness and no hope. Jesus “was raised to life for our justification” (Romans 4:25).",
    ["Paul says Christians would be “pitied more than all men” (1 Corinthians 15:19), not helped.","Paul says everything would collapse, not just the miracles: “your faith is futile” (1 Corinthians 15:17).","Paul says the apostles would be “false witnesses about God” (1 Corinthians 15:15)."]),
  tf("Paul wrote that if Christian hope is for this life alone, Christians are to be pitied more than all men.", true,
    "1 Corinthians 15:19. Paul did not see Christianity as a nice idea for a happier life. If the resurrection is false, it is a tragic mistake; if it is true, it changes everything (15:20)."),
  objQ("It doesn’t matter whether it really happened. The message of love is what counts.",
    "What is the strongest response?",
    ["Paul disagrees: he says the faith stands or falls on whether Christ was actually raised","That is right; the resurrection is mostly a picture of spring and new beginnings","Christians believe it only because the church says so","No message can matter unless science can test it"],
    "1 Corinthians 15:14–17. The apostles did not say, “Here is a nice idea.” They said, “God raised this Jesus to life, to which we are all witnesses” (Acts 2:32). Love matters greatly, and the resurrection shows that God’s love really did conquer sin and death."),
  objQ("Dead people don’t rise. Everyone knows that.",
    "What is the strongest response?",
    ["Christians agree dead people do not rise on their own; the claim is that God raised Jesus, so the real questions are whether God exists and what the evidence shows","Science has never studied death, so it cannot say anything","Jesus was not really dead, so no miracle was needed","People rise from the dead every day, so this was ordinary"],
    "The first Christians knew dead people stay dead; that is why the resurrection was so shocking (Luke 24:11). Paul asked, “Why would any of you consider it incredible that God raises the dead?” (Acts 26:8). If God made life, raising the dead is not too hard for Him (Acts 2:24)."),
  objQ("The resurrection was added to Christianity much later.",
    "What is the strongest response?",
    ["It was at the center from the start: Paul passes on a summary he had received, which many scholars date to within a few years of Jesus’ death","Right, it first appears in writings from the Middle Ages","It was added by the emperor Constantine at Nicaea in 325","Only the Gospel of John mentions the resurrection"],
    "Paul wrote 1 Corinthians in the 50s AD, and he says he “received” the summary in 15:3–7 earlier, likely in the first few years after the crucifixion. All four Gospels and the sermons in Acts center on the resurrection (Acts 2:32)."),
  mcN("1 Corinthians 15:20 calls Jesus “the firstfruits of those who have fallen asleep.” What does that mean?",
    ["His resurrection is the first of a great harvest; His people will be raised too","He was the first person ever brought back to life","His resurrection is mainly a symbol of the spring season","Only the very first Christians will be raised"],
    "Firstfruits were the first part of the harvest, a promise that the rest was coming (Leviticus 23:10). Jesus rose never to die again, and all who belong to Him will follow (1 Corinthians 15:23).",
    ["Others, like Lazarus, were raised before Jesus but later died again (John 11:43–44). Jesus was the first to rise to a body that never dies (Romans 6:9).","Paul is talking about a real event that guarantees a real future, not a symbol (1 Corinthians 15:20–22).","1 Corinthians 15:23 says “those who belong to Him” will be raised at His coming."]),
  explainQ("Which sentence best explains why the resurrection matters?",
    ["If Jesus really rose, His death truly paid for sin, death is defeated, and His promises can be trusted","It shows that the human spirit lives on after death, whatever happened to Jesus’ body","It matters mostly as a beautiful story, whether or not the tomb was empty","It proved that Jesus had finally become God"],
    "Romans 4:25 and 1 Corinthians 15:54–57 tie the resurrection to forgiveness and victory over death. The second and third options drop the bodily resurrection Paul insists on (1 Corinthians 15:4, 17). The fourth is subtly wrong: the resurrection declared Jesus to be the Son of God (Romans 1:4); it did not make Him God."),
  build("1 Corinthians 15:17")
]},

// ───────────────────────── 702 ─────────────────────────
{ id:702, title:"The Evidence", sub:"An empty tomb and changed lives",
  tier:T2, verses:["Matthew 28:6"], items:[
  order("Put the events of the first Easter morning in John 20 in order.",
    ["Mary Magdalene comes to the tomb while it is still dark","She sees the stone removed and runs to tell Peter","Peter and the other disciple run to the tomb and see the linen cloths","Jesus speaks to Mary by name in the garden","That evening Jesus stands among the disciples"],
    "John 20:1–19. The tomb is found empty first, and the appearances follow. The empty tomb alone confused Mary; meeting Jesus changed everything (20:16)."),
  mcN("In John 20, who is the first person to see the risen Jesus?",
    ["Mary Magdalene","Peter","Pilate","Joseph of Arimathea"],
    "John 20:14–16; Mark 16:9. Jesus said, “Mary,” and she knew Him at once. The Lord chose a woman healed from seven demons to be the first witness.",
    ["Peter saw the empty tomb and the linen cloths (John 20:6–7), but Mary saw Jesus first (John 20:14–16).","Pilate never saw the risen Jesus in the Gospels.","Joseph of Arimathea buried Jesus (John 19:38–42), but he is not named as a witness of the risen Jesus."]),
  mc("Why do many historians think the women at the tomb are unlikely to have been made up?",
    ["In that culture women’s testimony was often taken less seriously, so an invented story would more likely have featured men","Women were the only people allowed near tombs","Roman law required women to report every death","All the Gospel writers were women"],
    "Even the disciples first thought the women’s report “seemed like nonsense” (Luke 24:11). Many scholars reason that early Christians would not have chosen witnesses their culture often doubted, unless that is what really happened."),
  objQ("Of course Christians said they saw Jesus. James and Paul were on Jesus’ side from the start.",
    "What is the strongest response?",
    ["James did not believe in Jesus during His ministry, and Paul was persecuting the church; both changed after Jesus appeared to them","James and Paul were Jesus’ closest disciples from the beginning","It does not matter whether any skeptics saw Jesus","Paul only heard about Jesus secondhand from Peter"],
    "John 7:5 says Jesus’ own brothers did not believe in Him, and Paul “severely persecuted the church” (Galatians 1:13). Yet 1 Corinthians 15:7–8 says Jesus appeared to James and to Paul, and James became a leader of the Jerusalem church (Galatians 1:19)."),
  objQ("Lots of people die for things that aren’t true. Martyrs don’t prove anything.",
    "What is the strongest response?",
    ["True, but the apostles were not repeating something they heard secondhand; they were in a position to know whether they had seen Jesus alive, and people rarely suffer for what they know is a lie","Every apostle’s martyrdom is recorded in the Bible","Suffering for a belief always proves the belief is true","The apostles never suffered for their message at all"],
    "Being willing to suffer does not prove a belief is true, but it does show the apostles sincerely believed it. They were beaten and rejoiced (Acts 5:41), and James son of Zebedee was killed (Acts 12:2); other deaths, like Peter’s, come from early church history rather than the Bible."),
  objQ("The Gospels were written decades later. That’s plenty of time for legends to grow.",
    "What is the strongest response?",
    ["Before the Gospels, Paul passed on a summary of the death, burial, resurrection and appearances that many scholars date to within a few years of the crucifixion, while eyewitnesses were still alive","The Gospels were written the same week as the resurrection","No one knows when anything was written, so dates do not matter","Legends can never grow, no matter how much time passes"],
    "1 Corinthians 15:3–7 is very early, and Paul says most of the five hundred witnesses were “still living” (15:6). Most scholars date the Gospels within the lifetime of people who knew Jesus, which is early for ancient biographies."),
  mc("After denying Jesus three times, what did Peter do a few weeks later?",
    ["Boldly preached in Jerusalem that God had raised Jesus","Went back to fishing for the rest of his life","Hid in Galilee for many years","Wrote the Gospel of Luke"],
    "Acts 2:14, 32. The same Peter who was afraid of a servant girl (Mark 14:66–72) stood before crowds and rulers (Acts 4:13). Most historians, including many skeptics, accept that the disciples sincerely believed they had seen Jesus alive."),
  mc("On the day of Pentecost, about how many people were added to the believers in Jerusalem?",
    ["About three thousand","Twelve","About five hundred","About a hundred and twenty"],
    "Acts 2:41, and soon the men alone numbered about five thousand (Acts 4:4). This happened in the very city where Jesus had been buried, where anyone could have checked the tomb. A hundred and twenty was the size of the group before Pentecost (Acts 1:15)."),
  explainQ("Which sentence best sums up the evidence for the resurrection?",
    ["The tomb was found empty, many people, including former skeptics, said they saw Jesus alive, and His followers were changed and willing to suffer for it","The resurrection can be proved with the same certainty as a math equation","The only evidence is that Christians today feel Jesus in their hearts","Every historian agrees that Jesus rose from the dead"],
    "History cannot be proved like math, and not every historian accepts the resurrection, so honest Christians do not overclaim. But the facts together point strongly to it (1 Corinthians 15:3–8; Acts 2:32), and the Spirit uses them to help people trust Jesus."),
  blank("Matthew 28:6", ["here","risen","said"], ["gone","awake","promised"])
]},

// ───────────────────────── 703 ─────────────────────────
{ id:703, title:"Other Explanations", sub:"Why the alternatives fall short",
  tier:T2, verses:["Acts 2:32"], items:[
  objQ("The women were upset and went to the wrong tomb.",
    "What is the strongest response?",
    ["The women had watched where Jesus was laid, and the authorities could have pointed to the right tomb and shown the body","No one in Jerusalem knew where Jesus was buried","Angels moved the body to a different tomb","The women went to the wrong tomb, but the disciples never checked"],
    "Mary Magdalene and Mary the mother of Joseph “saw where His body was placed” (Mark 15:47). It was the tomb of a known man, Joseph of Arimathea (Matthew 27:57–60), and Peter and John checked it for themselves (John 20:3–8)."),
  objQ("The disciples stole the body. Even Matthew admits people said that.",
    "What is the strongest response?",
    ["Matthew says that story was spread by guards paid by the chief priests; it admits the tomb was empty, and it cannot explain why the disciples would suffer for a lie they invented","The guards stayed awake all night, so nothing could have happened","Matthew made up the stolen-body story himself","The body was stolen, but by the Romans"],
    "Matthew 28:11–15. The earliest counter-story did not deny the empty tomb; it tried to explain it. Thieves rarely become joyful preachers willing to be beaten for their theft (Acts 5:40–41)."),
  order("Put the events of Matthew 28:11–15 in order.",
    ["Some guards report to the chief priests","The chief priests meet with the elders","They give the soldiers a large sum of money","The soldiers are told to say the disciples stole the body","The story spreads, still told when Matthew wrote"],
    "Matthew 28:11–15. If the guards really slept, how could they know who took the body? The story shows that everyone agreed the tomb was empty."),
  objQ("Jesus didn’t really die. He fainted on the cross and woke up in the cool tomb.",
    "What is the strongest response?",
    ["Roman soldiers were expert executioners, a spear was thrust into His side, and a half-dead, wounded man could not have convinced anyone He had conquered death","The Bible never says that Jesus died","Even if He only fainted, that would still be a miracle, so it does not matter","Pilate personally checked Jesus’ pulse"],
    "John 19:34 says blood and water flowed when the soldier pierced His side, and Pilate confirmed the death with the centurion (Mark 15:44–45). Nearly all historians, including skeptics, accept that Jesus died by crucifixion. A barely surviving Jesus would have needed a doctor, not worship."),
  objQ("The disciples just wanted to believe it, so they saw what they wanted to see.",
    "What is the strongest response?",
    ["Hallucinations happen inside one person’s mind, but Jesus appeared to groups and to skeptics like James and Paul, and hallucinations cannot empty a tomb","The disciples expected Him to rise, so they were ready to imagine it","Hallucinations are impossible for anyone","Only Peter ever claimed to see Jesus"],
    "Jesus appeared to more than five hundred at once (1 Corinthians 15:6), ate with His disciples, and invited them to touch Him (Luke 24:39–43). And they were not expecting it: the women’s report “seemed like nonsense” to them (Luke 24:11)."),
  tf("Thomas said he would not believe unless he saw and touched the nail marks.", true,
    "John 20:25. The disciples were not gullible. Thomas believed only when Jesus appeared and said, “Put your finger here” (John 20:27–28)."),
  mcN("Why is it hard to explain the resurrection as a legend that grew over time?",
    ["It was preached right away in Jerusalem, and the earliest summary names witnesses who were still living","Legends never appear in ancient history","Roman officials wrote the resurrection in their records","Every Gospel was written within a week"],
    "Legends usually need time and distance from the facts. The resurrection was proclaimed within weeks, in the same city, while witnesses could be questioned (Acts 2:32; 1 Corinthians 15:6).",
    ["Ancient history has plenty of legends, which is exactly why it matters that this claim is so early.","No Roman record of the resurrection is known; the evidence comes from early Christian writings.","The Gospels were written decades later; the earlier evidence is Paul’s summary in 1 Corinthians 15:3–7."]),
  mc("What did the guards say the disciples did, according to the story in Matthew 28:13?",
    ["Came by night and stole Him away while the guards were asleep","Bribed the soldiers to open the tomb","Moved the body to Galilee in daylight","Hid the body in the temple"],
    "Matthew 28:13. The chief priests paid for this story (28:12). Notice what it quietly admits: the body was gone."),
  explainQ("Which sentence best explains why the resurrection is the best explanation?",
    ["The resurrection explains all the facts together, the empty tomb, the appearances to friends and skeptics, and the birth of the church, while each alternative explains only part","Every alternative has been proved impossible, so no faith is needed at all","No one has ever offered any other explanation","Christians accept the resurrection only because it makes them feel hopeful"],
    "Good historians look for the explanation that fits all the facts best. The stolen-body theory leaves the appearances unexplained; the hallucination theory leaves the tomb unexplained. Only “God raised this Jesus to life” (Acts 2:32) fits everything, though trusting Christ is still an act of faith."),
  build("Acts 2:32")
]},

// ───────────────────────── 704 ─────────────────────────
{ id:704, title:"Living Resurrection Hope", sub:"A living hope for today and forever",
  tier:T2, verses:["1 Peter 1:3"], items:[
  mc("According to 1 Peter 1:3, believers have been given new birth into a living hope through what?",
    ["The resurrection of Jesus Christ from the dead","Their own good works","Being born into a Christian family","Keeping the law of Moses"],
    "1 Peter 1:3. Peter, who once denied Jesus, calls this hope “living” because it rests on a living Savior. Christian hope is not wishful thinking but confidence grounded in a real event."),
  objQ("If Christians really believed in the resurrection, they wouldn’t cry at funerals.",
    "What is the strongest response?",
    ["Paul says believers grieve, but not like those who are without hope; even Jesus wept at Lazarus’s tomb","Christians should never feel sad when someone dies","Crying shows that a person has weak faith","Only pastors are allowed to grieve"],
    "1 Thessalonians 4:13–14. Death is still an enemy (1 Corinthians 15:26), and Jesus wept (John 11:35). But Christians grieve with hope, because God will bring with Jesus those who have fallen asleep in Him."),
  mc("Jesus said, “I am the resurrection and the life.” When did He say this?",
    ["Before raising Lazarus from the dead","At the empty tomb on Easter morning","At His trial before Pilate","At the Last Supper"],
    "John 11:25. Jesus spoke these words to Martha before calling Lazarus out of the tomb (11:43–44). He showed that He has power over death, and His own resurrection a few weeks later proved it."),
  mcN("Romans 6:4 says believers were buried with Christ so that they may walk in newness of life. What does that mean?",
    ["The resurrection changes how believers live now, not only someday","The resurrection only matters after death","Baptism makes a person unable to sin","Christians will never face hard times"],
    "Romans 6:4. Baptism pictures dying and rising with Christ. Because Jesus lives, His people can turn from sin and live a new life today by His Spirit (Romans 6:11; 8:11).",
    ["Romans 6:4 speaks of walking in newness of life now, as well as being raised in the future (Romans 6:5).","Believers still fight sin (1 John 1:8); baptism pictures new life but does not make anyone sinless.","Jesus said, “In the world you will have tribulation” (John 16:33), but He has overcome the world."]),
  order("Put these events from 1 Thessalonians 4:16–17 in order.",
    ["The Lord Himself descends from heaven with a loud command","The dead in Christ rise first","Believers still alive are caught up together with them","They meet the Lord in the air","They are always with the Lord"],
    "1 Thessalonians 4:16–17. Paul wrote this to comfort grieving Christians (4:18). Jesus’ resurrection is the guarantee of theirs."),
  objQ("If heaven is so great, why would Christians care about bodies or this world?",
    "What is the strongest response?",
    ["Christian hope is not escape from the body but resurrection of it: Jesus rose bodily, and His people will be raised with new, imperishable bodies","Christians do not care about bodies; only the soul matters","The body is evil, so it is good to be rid of it","Christians believe the world will last forever unchanged"],
    "1 Corinthians 15:42–44 and Philippians 3:21 promise bodies like Christ’s glorious body. God made the body good (Genesis 1:31), and He will make all things new (Revelation 21:5)."),
  objQ("I’d like to believe it, but I can’t believe something I haven’t seen.",
    "What is the strongest response?",
    ["Most of what anyone knows about history rests on trustworthy testimony, and the Gospels were written so that readers who have not seen may believe","Faith means believing without any reasons at all","No one should believe until they see Jesus with their own eyes","It is best to stop thinking about it"],
    "John 20:29–31. Jesus said, “Blessed are those who have not seen and yet have believed,” and John wrote “so that you may believe.” Christians trust the testimony of eyewitnesses, as everyone does for most of history."),
  Object.assign(persp("What happens between death and the resurrection?",
    "Christians agree that Jesus will return and that the dead will be raised bodily. They describe the time between a person’s death and that future resurrection in different ways.",
    [
      { name:"Consciously with the Lord", held:"Most Baptists and evangelicals, and many other Protestants", home:true,
        why:"Jesus told the thief, “Today you will be with Me in Paradise” (Luke 23:43). Paul said that to be away from the body is to be at home with the Lord, which is “far better” (2 Corinthians 5:8; Philippians 1:23). Believers wait with Christ, awake and at rest, for the resurrection of their bodies.",
        texts:"Luke 23:43 · 2 Corinthians 5:8 · Philippians 1:23" },
      { name:"Soul sleep", held:"Seventh-day Adventists and some other Christians",
        why:"The Bible often calls death “sleep” (1 Thessalonians 4:13; John 11:11). This view holds that the dead are unconscious until the resurrection, so the next thing they know is the return of Christ. Most Christians answer that “sleep” describes how death looks from the outside, not that the person stops existing.",
        texts:"1 Thessalonians 4:13–14 · John 11:11–14 · Ecclesiastes 9:5" },
      { name:"Purification before heaven (purgatory)", held:"Roman Catholics",
        why:"Catholic teaching holds that those who die in God’s grace but are not yet fully purified are made holy before entering heaven. It points to the fire that tests each one’s work (1 Corinthians 3:15) and to prayer for the dead in 2 Maccabees, one of the Apocrypha, which Protestants do not accept as Scripture. Baptists and other Protestants answer that 1 Corinthians 3 tests works, not sin, and that Christ’s finished work fully cleanses believers (Hebrews 10:14; 1 John 1:7).",
        texts:"1 Corinthians 3:13–15 · Hebrews 10:14 · 1 John 1:7" }
    ],
    "All three views look forward to the same great day: the bodily resurrection when Christ returns (1 Thessalonians 4:16)."),
    { weight:'mixed', weightNote:"Christians agree on the future bodily resurrection; soul sleep is a secondary difference, while purgatory touches how Christ’s work cleanses sin, which Baptists see as more serious." }),
  explainQ("Which sentence would best explain the resurrection to a friend?",
    ["Jesus died for sins and was buried, and on the third day God raised Him bodily from the dead, and many people saw Him alive","Jesus’ spirit lived on after He died, and His followers felt Him with them in a spiritual way","Jesus’ body stayed in the tomb, but His message of love came back to life in the disciples","Jesus came back as a ghost to comfort His friends before going to heaven"],
    "The first sentence follows 1 Corinthians 15:3–6. The others sound gentle but deny a bodily resurrection. The risen Jesus said, “Touch Me and see—for a spirit does not have flesh and bones” (Luke 24:39)."),
  blank("1 Peter 1:3", ["mercy","living","resurrection"], ["grace","certain","return"])
]}
];

const reads = {
  601:{ ref:"Deuteronomy 6:1–9", book:"Deuteronomy", why:"The Shema: Israel’s great confession that the LORD is One, and the call to love Him with everything." },
  602:{ ref:"John 1:1–18", book:"John", why:"John’s opening tells who Jesus really is: the eternal Word who was God and became flesh." },
  603:{ ref:"1 Corinthians 2:6–16", book:"1 Corinthians", why:"The Spirit searches the deep things of God and reveals them to believers, something only God can do." },
  604:{ ref:"Matthew 3:13–17", book:"Matthew", why:"At Jesus’ baptism, the Son, the Spirit and the Father all appear in one scene." },
  701:{ ref:"1 Corinthians 15:1–20", book:"1 Corinthians", why:"Paul explains the gospel of first importance and why everything depends on the resurrection." },
  702:{ ref:"John 20:1–18", book:"John", why:"An empty tomb, folded grave cloths, and Mary Magdalene meeting the risen Jesus by name." },
  703:{ ref:"Matthew 28:1–15", book:"Matthew", why:"The women find the tomb empty, and the guards are paid to spread a different story." },
  704:{ ref:"1 Thessalonians 4:13–18", book:"1 Thessalonians", why:"Paul comforts grieving Christians with the hope that Jesus’ resurrection guarantees theirs." }
};

const responds = {
  601:{ q:"Is there anything competing with God for first place in your heart right now?",
    pray:["the one true God","idols in my heart","love with all my heart"],
    acts:["Say Deuteronomy 6:4 out loud each morning this week","Name one thing that tends to take God’s place and give it back to Him","Talk about God at home or while out walking, as Deuteronomy 6:7 says"] },
  602:{ q:"How does it change your prayers to know that Jesus is fully God and fully human?",
    pray:["Jesus my Lord and God","the Word made flesh","worship like Thomas"],
    acts:["Read John 1:1–18 and underline every phrase about who Jesus is","Thank Jesus that He understands being human (Hebrews 4:15)","Tell someone one reason you believe Jesus is God"] },
  603:{ q:"Do you think of the Holy Spirit as a Person who is with you, or as a distant power?",
    pray:["the Spirit within me","not grieving the Spirit","help to understand Scripture"],
    acts:["Before reading the Bible, ask the Spirit to help you understand it","Notice one attitude that might grieve the Spirit and turn from it","Thank God that His Spirit lives in His people (1 Corinthians 3:16)"] },
  604:{ q:"Which Person of the Trinity do you tend to forget when you pray?",
    pray:["the Father’s love","the Son’s grace","the Spirit’s fellowship"],
    acts:["Pray once this week to the Father, through the Son, by the Spirit","Pray 2 Corinthians 13:14 as a blessing over your family","Explain to a friend or child why water and egg pictures fall short"] },
  701:{ q:"If the resurrection were not true, what would change in your life? What does that show about how much rests on it?",
    pray:["forgiveness through the risen Christ","faith built on truth","boldness to share the gospel"],
    acts:["Memorize 1 Corinthians 15:3–4 as the gospel in a sentence","Write down three things that depend on Jesus being alive","Ask a friend what they think happened to Jesus’ body"] },
  702:{ q:"Which piece of evidence for the resurrection strengthens your faith the most, and why?",
    pray:["the witness of Mary Magdalene","courage like Peter’s","faith grounded in truth"],
    acts:["Read John 20 slowly and picture each scene","List the witnesses Paul names in 1 Corinthians 15:5–8","Share one piece of evidence with someone this week"] },
  703:{ q:"When someone challenges your faith, do you feel threatened, or curious to look for answers?",
    pray:["honest answers to doubts","gentleness and respect","friends with questions"],
    acts:["Practice explaining why the stolen-body story does not work","Read 1 Peter 3:15 and ask God for gentleness and respect","Ask a skeptical friend which explanation they find most convincing, and listen well"] },
  704:{ q:"Whose death or what loss do you need to bring to God with resurrection hope?",
    pray:["the living hope","grief with hope","newness of life today"],
    acts:["Read 1 Thessalonians 4:13–18 to someone who is grieving","Choose one habit to leave behind as you walk in newness of life","Explain the resurrection to a friend in two or three sentences"] }
};

const verses = {
  "Deuteronomy 6:4":"Hear, O Israel: The LORD our God, the LORD is One.",
  "John 1:1":"In the beginning was the Word, and the Word was with God, and the Word was God.",
  "2 Corinthians 13:14":"The grace of the Lord Jesus Christ, and the love of God, and the fellowship of the Holy Spirit be with all of you.",
  "Matthew 28:19":"Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit,",
  "1 Corinthians 15:17":"And if Christ has not been raised, your faith is futile; you are still in your sins.",
  "Matthew 28:6":"He is not here; He has risen, just as He said! Come, see the place where He lay.",
  "Acts 2:32":"God has raised this Jesus to life, to which we are all witnesses.",
  "1 Peter 1:3":"Blessed be the God and Father of our Lord Jesus Christ! By His great mercy He has given us new birth into a living hope through the resurrection of Jesus Christ from the dead,"
};

const verseNotes = {
  "Deuteronomy 6:4":"The Shema was prayed daily by faithful Israelites, and Jesus called it the beginning of the greatest commandment (Mark 12:29). Christians still confess it: there is one God.",
  "John 1:1":"John echoes Genesis 1:1 to show that the Word was already there in the beginning. The Word was with God and was God, and John 1:14 reveals Him as Jesus.",
  "2 Corinthians 13:14":"Paul closes his letter by naming the Son, the Father and the Spirit side by side. Many churches still use these words as a blessing at the end of worship.",
  "Matthew 28:19":"Jesus sends His followers to baptize in the “name” (one name, not three names) of the Father, the Son and the Holy Spirit. One God, three Persons, sharing one name.",
  "1 Corinthians 15:17":"Paul is honest: if the resurrection did not happen, Christianity is empty. But he goes on to declare that Christ has indeed been raised (15:20).",
  "Matthew 28:6":"The angel’s words to the women at the tomb. Jesus had predicted His resurrection, and He kept His word.",
  "Acts 2:32":"Peter’s first sermon, preached in Jerusalem only weeks after the crucifixion. The apostles staked everything on being eyewitnesses.",
  "1 Peter 1:3":"Peter, who had denied Jesus, praises God for the living hope the resurrection brings. The sentence continues with an inheritance kept in heaven (1:4)."
};

const scenes = {
  601:'hills', 602:'light', 603:'upper', 604:'river',
  701:'light', 702:'tomb', 703:'hills', 704:'star'
};

const cast = {
  thomas:[602,703],
  peter:[603,702,704],
  magd:[702,703],
  japost:[702],
  jbapt:[604],
  lazarus:[704]
};

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();

