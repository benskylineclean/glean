/* ============ REVIEW ============ */
function renderReview(){
  const m=$('#main'); const t=now(); const vrefs=Object.keys(S.verses); const doneLv=LEVELS.filter(l=>S.done.includes(l.id));
  if(!doneLv.length&&!vrefs.length){m.innerHTML=`<h1 class="h-sec">Practice</h1><p class="sub">Everything you learn comes back for review just before you'd forget it.</p><div class="panel" style="text-align:center">${barley()}<p><b>Nothing to review yet.</b><br>Finish “The Birth of Jesus” and its questions and verse start coming back tomorrow.</p><button class="btn" id="toLearn">Go to lessons</button></div>${gamesHTML()}`;$('#toLearn').onclick=()=>{tab='learn';render()};bindGames();return}
  const due=dueCount();
  const tot=doneLv.reduce((a,l)=>{const x=mastery(l.id);return {m:a.m+x.m,n:a.n+x.n}},{m:0,n:0});
  m.innerHTML=`<h1 class="h-sec">Practice</h1>
   <div class="say-row" style="margin:6px 0 14px">${barley('',due?'wow':'proud')}<div class="bubble">${due?`${due} card${due>1?'s are':' is'} ready. Reviewing right before you'd forget is how things stick for good!`:typeof reviewsWaiting==='function'&&reviewsWaiting()?`That's today's reviews done! ${reviewsWaiting()} more ${reviewsWaiting()>1?'are':'is'} waiting for tomorrow.`:'All caught up! New review cards show up each day.'}</div></div>
   <button class="btn block ${due?'gold':'ghost'}" id="rv">${due?`Review ${Math.min(due,13)} due card${due>1?'s':''}`:'Extra practice (weakest cards)'}</button>
   <p class="sub" style="margin:10px 0 0;font-size:14px">Each lesson saves its 3 key questions as review cards, starting with any you missed (up to 4 new cards a day). They come back after about 1, 3, 7, 16, 35, 75 and 150 days, and you get at most 20 reviews a day. A card counts as mastered after you get it right on 3 different days. Misses come back tomorrow.</p>
   ${gamesHTML()}
   <h3 class="label" style="margin:22px 0 8px">Your progress</h3>
   <div class="panel" style="margin-bottom:18px"><div class="row" style="justify-content:space-between"><span class="label">Overall mastery</span><b>${tot.m}/${tot.n}</b></div><div class="xpbar" style="margin-top:6px"><i style="width:${tot.n?tot.m/tot.n*100:0}%;background:var(--primary)"></i></div></div>
   <h3 class="label" style="margin:0 0 8px">Lessons</h3>
   <div class="list">${doneLv.map(l=>{const x=mastery(l.id),d=dueCount(l.id);return `<button class="verse-row lesson-row" data-lv="${l.id}"><div class="row"><span class="ref">${esc(l.title)}</span>${d?`<span class="due">${d} due</span>`:x.m===x.n?'<span class="due ok">Mastered</span>':'<span class="due ok">Up to date</span>'}</div><div class="xpbar" style="margin-top:8px"><i style="width:${x.n?x.m/x.n*100:0}%;background:${x.m===x.n?'var(--gold)':'var(--primary)'}"></i></div><small style="margin-top:4px;font-size:12px;display:block;color:var(--muted);font-weight:700">${x.m}/${x.n} mastered</small></button>`}).join('')}</div>
   <h3 class="label" style="margin:22px 0 8px">Memory verses</h3>
   <div class="list">${vrefs.map(r=>{const v=S.verses[r];const d=Math.ceil((v.due-t)/DAY);const st=v.s||0;return `<div class="verse-row"><div class="row"><span class="ref">${r}</span>${v.due<=t?'<span class="due">Due now</span>':`<span class="due ok">In ${d} day${d>1?'s':''}</span>`}</div><p>${esc(VERSES[r])}</p><div class="row"><div class="strength" aria-label="Stage ${st}">${[1,2,3,4,5,6].map(i=>`<i class="${i<=st?'on':''}"></i>`).join('')}</div><small style="margin-left:auto;font-size:12px;color:var(--muted);font-weight:700">Next: ${['Fill in the blanks','Fill in the blanks','Put in order','First letters','Type it','Type it','Type it','Type it'][st]}</small></div></div>`}).join('')}</div>`;
  $('#rv').onclick=()=>startReview();
  $$('.lesson-row').forEach(b=>b.onclick=()=>levelSheet(+b.dataset.lv));
  bindGames();
}
function startReview(lv){
  let facts=dueFactIds(lv), verses=dueVerseRefs(lv), practice=false;
  if(!facts.length&&!verses.length){practice=true;
    const pre=lv?`${lv}-`:'';
    facts=Object.entries(S.srs).filter(([id])=>id.startsWith(pre)).sort((a,b)=>a[1].s-b[1].s||Math.random()-.5).slice(0,6).map(([id])=>id);
    verses=Object.keys(S.verses).filter(r=>!lv||levelOf(lv).verses.includes(r)).sort((a,b)=>S.verses[a].s-S.verses[b].s).slice(0,3)}
  if(!facts.length&&!verses.length)return toast('Finish a lesson to unlock reviews.');
  // interleave questions from different lessons with verses
  const items=shuffle([...shuffle(facts).slice(0,9).map(srsItem),...shuffle(verses).slice(0,4).map(verseItem)]);
  const refs=Object.keys(S.verses); if(!lv&&refs.length>=3)items.push(match(shuffle(refs).slice(0,Math.min(4,refs.length))));
  // map and timeline questions from finished lessons come back in practice too
  const mapsTl=LEVELS.filter(l=>S.done.includes(l.id)&&(!lv||l.id===lv)).flatMap(l=>l.items.filter(i=>i.t==='map'||i.t==='order'));
  if(mapsTl.length)items.splice(rand(1,Math.max(1,items.length-1)),0,...shuffle(mapsTl).slice(0,2).map(x=>({...x,shuf:null})));
  startLesson({review:true,items,practice});
}
function autoBlank(ref){const w=VERSES[ref].split(' ').map(strip).filter(x=>x.length>3);const pick=shuffle([...new Set(w)]).slice(0,2);const order=VERSES[ref].split(' ').map(strip).filter(x=>pick.includes(x));return blank(ref,[...new Set(order)],shuffle(['grace','heaven','spirit','kingdom','peace','glory']).slice(0,3))}

/* ============ VERSE MEMORY ============
   Learn a verse in four rounds: type the first letter of every word while more and more words disappear.
   Then review it on later days from memory. A verse is memorized after perfect recitations on 3 different days.
   Only 2 new verses can be started per day, so memorizing can't be rushed. */
// Verse text: Berean Standard Bible (public domain). Verify every verse against the BSB source before launch.
const MEM_VERSES = {
 "Romans 3:23":"for all have sinned and fall short of the glory of God,",
 "Romans 6:23":"For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",
 "Romans 5:8":"But God proves His love for us in this: While we were still sinners, Christ died for us.",
 "John 3:16":"For God so loved the world that He gave His one and only Son, that everyone who believes in Him shall not perish but have eternal life.",
 "Ephesians 2:8–9":"For it is by grace you have been saved through faith, and this not from yourselves; it is the gift of God, not by works, so that no one can boast.",
 "Romans 10:9":"That if you confess with your mouth, “Jesus is Lord,” and believe in your heart that God raised Him from the dead, you will be saved.",
 "Philippians 4:6–7":"Be anxious for nothing, but in everything, by prayer and petition, with thanksgiving, present your requests to God. And the peace of God, which surpasses all understanding, will guard your hearts and your minds in Christ Jesus.",
 "Isaiah 41:10":"Do not fear, for I am with you; do not be afraid, for I am your God. I will strengthen you; I will surely help you; I will uphold you with My righteous right hand.",
 "Matthew 11:28":"Come to Me, all you who are weary and burdened, and I will give you rest.",
 "1 Peter 5:7":"Cast all your anxiety on Him, because He cares for you.",
 "John 14:27":"Peace I leave with you; My peace I give to you. I do not give to you as the world gives. Do not let your hearts be troubled; do not be afraid.",
 "Proverbs 3:5–6":"Trust in the LORD with all your heart, and lean not on your own understanding; in all your ways acknowledge Him, and He will make your paths straight.",
 "Joshua 1:9":"Have I not commanded you to be strong and courageous? Do not be afraid; do not be discouraged, for the LORD your God is with you wherever you go.",
 "Isaiah 40:31":"But those who wait upon the LORD will renew their strength; they will mount up with wings like eagles; they will run and not grow weary, they will walk and not faint.",
 "Philippians 4:13":"I can do all things through Christ who gives me strength.",
 "Psalm 46:1":"God is our refuge and strength, an ever-present help in times of trouble.",
 "2 Timothy 3:16–17":"All Scripture is God-breathed and is useful for instruction, for conviction, for correction, and for training in righteousness, so that the man of God may be complete, fully equipped for every good work.",
 "Psalm 119:105":"Your word is a lamp to my feet and a light to my path.",
 "Psalm 119:11":"I have hidden Your word in my heart that I might not sin against You.",
 "Hebrews 4:12":"For the word of God is living and active. Sharper than any double-edged sword, it pierces even to dividing soul and spirit, joints and marrow. It judges the thoughts and intentions of the heart.",
 "John 1:1":"In the beginning was the Word, and the Word was with God, and the Word was God.",
 "Hebrews 13:8":"Jesus Christ is the same yesterday and today and forever.",
 "Colossians 2:9":"For in Christ all the fullness of the Deity dwells in bodily form.",
};
const MEM_SETS = [
 {id:'gospel',name:'The Gospel',desc:'The good news from start to finish. A classic first set.',color:'var(--primary)',refs:['Romans 3:23','Romans 6:23','Romans 5:8','John 3:16','Ephesians 2:8–9','Romans 10:9']},
 {id:'peace',name:'Peace for Anxious Days',desc:'Promises to hold onto when you worry.',color:'var(--sky-d)',refs:['Philippians 4:6–7','Isaiah 41:10','Matthew 11:28','1 Peter 5:7','John 14:27']},
 {id:'strength',name:'Strength and Trust',desc:'For hard days and big decisions.',color:'var(--coral-d)',refs:['Proverbs 3:5–6','Joshua 1:9','Isaiah 40:31','Philippians 4:13','Psalm 46:1']},
 {id:'word',name:'Hidden in My Heart',desc:'Why God’s Word is worth memorizing.',color:'var(--gold-d)',refs:['Psalm 119:11','Psalm 119:105','2 Timothy 3:16–17','Hebrews 4:12']},
 {id:'jesus',name:'Who Jesus Is',desc:'Verses on the person of Christ.',color:'var(--violet-d)',refs:['John 1:1','John 14:6','Colossians 2:9','Hebrews 13:8','John 11:25']},
 {id:'track',name:'Life of Jesus Verses',desc:'The memory verses from your lessons.',color:'#3E4E52',refs:Object.keys(VERSES)},
];
const NEW_PER_DAY=2, MEM_DONE=3, HIDE=[0,.34,.67,1];
const memText=ref=>MEM_VERSES[ref]||VERSES[ref]||(S.memCustom||{})[ref]||'';
function memStatus(ref){const r=S.mem[ref];if(!r)return 'new';if(r.due<=now())return 'due';return r.s>=MEM_DONE?'memorized':'learning'}
const memorizedCount=()=>Object.values(S.mem||{}).filter(r=>r.s>=MEM_DONE).length;
function newLeft(){const d=dayNum(now());return S.memNew.d!==d?NEW_PER_DAY:Math.max(0,NEW_PER_DAY-S.memNew.n)}
const memDue=()=>Object.keys(S.mem).filter(r=>S.mem[r].due<=now());
const allSets=()=>[...S.memSets.map(s=>({...s,custom:true,color:'var(--primary-d)'})),...MEM_SETS];
function awardActivity(xp){S.xp+=xp;S.weekXp+=xp;const dn=dayNum(now());if(S.dayXpDay!==dn){S.dayXpDay=dn;S.dayXp=0}S.dayXp+=xp;
  return bumpStreak(dn)}

function renderVerses(){
  const m=$('#main'), due=memDue(), mc=memorizedCount(), learning=Object.keys(S.mem).length-mc, nl=newLeft();
  const line=due.length?`${due.length} verse${due.length>1?'s are':' is'} ready for review. Recite with no mistakes to move ${due.length>1?'them':'it'} closer to memorized!`:mc?`${mc} verse${mc>1?'s':''} hidden in your heart. Keep going!`:'Pick a set and learn your first verse. I’ll help you remember it for good.';
  m.innerHTML=`<h1 class="h-sec">Verse memory</h1>
   <div class="say-row" style="margin:6px 0 14px">${barley('',due.length?'wow':'happy')}<div class="bubble">${esc(line)}</div></div>
   <div class="grid3"><div class="tile"><div><b class="c-gold">${mc}</b><small>Memorized</small></div></div><div class="tile"><div><b style="color:var(--sky)">${learning}</b><small>Learning</small></div></div><div class="tile"><div><b style="color:var(--primary)">${nl}/${NEW_PER_DAY}</b><small>New today</small></div></div></div>
   ${due.length?`<button class="btn gold block" id="memRev">Review ${due.length} verse${due.length>1?'s':''}</button>`:''}
   <details class="how"><summary>How it works</summary><p>Learn a verse in four rounds. Type the first letter of each word while more words disappear each round. After that, the verse comes back on later days to recite from memory. It counts as <b>memorized</b> when you recite it with no mistakes on 3 different days. You can start ${NEW_PER_DAY} new verses a day. Each verse you memorize earns 40 talents, refills your hearts and counts toward unlocking new tracks.</p></details>
   ${(()=>{const st=allSets().filter(s=>S.starSets.includes(s.id));return st.length?`<h3 class="label" style="margin:18px 0 8px">Starred</h3><div class="list">${st.map(setCard).join('')}</div>`:''})()}
   ${(()=>{const mine=allSets().filter(s=>s.custom&&!S.starSets.includes(s.id));return mine.length?`<h3 class="label" style="margin:18px 0 8px">My sets</h3><div class="list">${mine.map(setCard).join('')}</div>`:''})()}
   <button class="btn ghost block" id="newSet" style="margin-top:14px">Create your own set</button>
   ${(()=>{const rec=MEM_SETS.filter(s=>!S.starSets.includes(s.id));return rec.length?`<h3 class="label" style="margin:22px 0 8px">Recommended sets</h3><div class="list">${rec.map(setCard).join('')}</div>`:''})()}`;
  const r=$('#memRev');if(r)r.onclick=()=>memSession(shuffle(due).slice(0,6),'review');
  $('#newSet').onclick=createSetSheet;
  $$('.set-card').forEach(b=>b.onclick=()=>setSheet(b.dataset.set));
}
function setCard(s){const done=s.refs.filter(r=>memStatus(r)==='memorized').length;
  return `<button class="set-card" data-set="${s.id}"><span class="set-ico" style="background:${s.color}">${I.scroll}</span><span style="min-width:0;flex:1"><b>${esc(s.name)}</b><p>${s.refs.length} verse${s.refs.length===1?'':'s'} · ${done} memorized</p><span class="dots">${s.refs.map(r=>`<i class="${memStatus(r)}"></i>`).join('')}</span></span>${S.starSets.includes(s.id)?`<span class="star-on" aria-label="Starred">${I.star}</span>`:''}</button>`}
function setSheet(id){
  const set=allSets().find(s=>s.id===id); if(!set)return;
  const nl=newLeft();
  const rows=set.refs.map(ref=>{const st=memStatus(ref), r=S.mem[ref];
    const btn=st==='new'?`<button class="btn small" data-learn="${esc(ref)}">Learn</button>`:st==='due'?`<button class="btn gold small" data-review="${esc(ref)}">Review</button>`:`<button class="btn ghost small" data-practice="${esc(ref)}">Practice</button>`;
    const chip={new:'New',due:'Due now',learning:`Review in ${Math.max(1,Math.ceil(((r&&r.due)-now())/DAY))}d`,memorized:'Memorized'}[st];
    return `<div class="mem-row"><div class="row"><b class="mref2">${esc(ref)}</b><span class="chip-s st-${st}">${chip}</span><span style="margin-left:auto">${btn}</span></div><p>${esc(memText(ref))}</p>${r?`<div class="strength">${[1,2,3].map(i=>`<i class="${i<=Math.min(r.s,3)?'on':''}"></i>`).join('')}</div>`:''}</div>`}).join('');
  const starred=S.starSets.includes(id), learned=set.refs.filter(r=>S.mem[r]), dueIn=learned.filter(r=>S.mem[r].due<=now()).length;
  sheet(`<span class="label">${set.custom?'My set':'Recommended set'}</span><div class="row" style="justify-content:space-between;align-items:flex-start"><h2 style="margin:4px 0">${esc(set.name)}</h2><button class="star-btn ${starred?'on':''}" id="starSet" aria-pressed="${starred}" aria-label="${starred?'Unstar this set':'Star this set'}">${I.star}</button></div>${set.desc?`<p class="sub" style="margin:0 0 6px">${esc(set.desc)}</p>`:''}${(()=>{const nw=set.refs.filter(r=>memStatus(r)==='new');return nw.length?`<button class="btn block" id="learnSet">Learn the whole set · ${nw.length} new verse${nw.length>1?'s':''}</button><p class="sub" style="font-size:13px;margin:6px 0 12px;text-align:center">Go through every verse in one sitting, four rounds each. Or tap Learn on any single verse.</p>`:`<p class="sub" style="font-size:13px;margin:0 0 10px">You’ve started every verse in this set. Reviews bring each one back until it’s memorized.</p>`})()}
   ${learned.length?`<button class="btn gold block" id="revSet">Review whole set · ${learned.length} verse${learned.length>1?'s':''}</button><p class="sub" style="font-size:13px;margin:6px 0 4px;text-align:center">${dueIn?`${dueIn} due today ${dueIn>1?'count':'counts'} toward memorized. The rest are extra practice.`:'None are due today, so this is extra practice.'}</p>`:`<button class="btn block" disabled>Review whole set (learn a verse first)</button>`}
   ${rows||'<p class="sub">No verses yet. Add one below.</p>'}
   ${set.custom?'<button class="btn ghost block" id="addV" style="margin-top:14px">Add a verse</button>':''}<button class="btn block" data-close style="margin-top:12px">Done</button>`,s=>{
    $$('[data-learn]',s).forEach(b=>b.onclick=()=>{closeSheet();memSession([b.dataset.learn],'learn')});
    {const ls=$('#learnSet',s);if(ls)ls.onclick=()=>{SFX.tap();const nw=set.refs.filter(r=>memStatus(r)==='new');closeSheet();memSession(nw,'learn');MV.setName=set.name}}
    $$('[data-review]',s).forEach(b=>b.onclick=()=>{closeSheet();memSession([b.dataset.review],'review')});
    $$('[data-practice]',s).forEach(b=>b.onclick=()=>{closeSheet();memSession([b.dataset.practice],'practice')});
    const a=$('#addV',s);if(a)a.onclick=()=>addVerseSheet(id);
    $('#starSet',s).onclick=()=>{S.starSets=starred?S.starSets.filter(x=>x!==id):[id,...S.starSets];save();render();setSheet(id);if(!starred)SFX.coin()};
    const rs=$('#revSet',s);if(rs)rs.onclick=()=>{closeSheet();memSession(learned,'set')};
  });
}
function createSetSheet(){
  sheet(`<h2>New verse set</h2><p class="sub">Name your set, then add the verses you want to memorize.</p><form id="fs" class="list"><label class="label" for="setName">Set name</label><input class="field" id="setName" maxlength="40" placeholder="For example: Verses for my family" required><button class="btn block" type="submit">Create set</button></form>`,s=>{
    $('#setName',s).focus();
    $('#fs',s).onsubmit=e=>{e.preventDefault();const n=$('#setName',s).value.trim();if(!n)return;const id='c'+Date.now();S.memSets.push({id,name:n,refs:[]});save();render();addVerseSheet(id)};
  });
}
// The full Berean Standard Bible (public domain) ships beside the page as bsb.json and loads only when the picker opens.
let BIBLE=null;
// one download at a time, and never wait forever: give up after 20 s so the screen can offer a retry
let BIBLE_P=null;
function loadBible(){if(BIBLE)return Promise.resolve(BIBLE);if(BIBLE_P)return BIBLE_P;
  const ctl=typeof AbortController!=='undefined'?new AbortController():null,timer=setTimeout(()=>ctl&&ctl.abort(),20000);
  BIBLE_P=fetch('bsb.json',ctl?{signal:ctl.signal}:{}).then(r=>{if(!r.ok)throw new Error('Bible text not found');return r.json()})
    .then(b=>{BIBLE=b;return b}).finally(()=>{clearTimeout(timer);BIBLE_P=null});
  return BIBLE_P}
function addVerseSheet(id){
  sheet(`<h2>Add a verse</h2><p class="sub">Pick the book, chapter and verses. The text fills in from the Berean Standard Bible.</p><div id="pick" class="list"><p class="sub" style="margin:0">Loading the Bible…</p></div>`,async s=>{
    let B; try{B=await loadBible()}catch(e){const p=$('#pick',s);if(p)p.innerHTML='<p class="sub" style="color:var(--coral-d);margin:0">Couldn’t load the Bible text. Close this and try again.</p>';return}
    const p=$('#pick',s); if(!p||!s.isConnected)return;
    p.innerHTML=`<label class="label" for="pBook">Book</label><select class="field" id="pBook"><optgroup label="Old Testament">${B.books.map((b,i)=>`${i===39?'</optgroup><optgroup label="New Testament">':''}<option value="${i}">${esc(b[0])}</option>`).join('')}</optgroup></select>
     <div class="pick-row"><div><label class="label" for="pCh">Chapter</label><select class="field" id="pCh"></select></div><div><label class="label" for="pV1">Verse</label><select class="field" id="pV1"></select></div><div><label class="label" for="pV2">Through</label><select class="field" id="pV2"></select></div></div>
     <div class="pick-preview"><b class="mref2" id="pRef"></b><textarea class="field" id="vText" rows="5" aria-label="Verse text"></textarea><small style="font-size:12px;color:var(--muted);font-weight:700">You can edit the text, for example to trim a psalm heading or “Jesus said.”</small></div>
     <p class="sub" id="vErr" style="margin:0;color:var(--coral-d)" hidden></p>
     <button class="btn block" id="pAdd">Add verse</button>`;
    const bk=$('#pBook',p),ch=$('#pCh',p),v1=$('#pV1',p),v2=$('#pV2',p),ta=$('#vText',p);
    const chapter=()=>B.books[bk.value][1][ch.value-1];
    const opts=(to,from=1)=>Array.from({length:to-from+1},(_,k)=>`<option value="${k+from}">${k+from}</option>`).join('');
    const ref=()=>{const a=+v1.value,z=+v2.value;return `${B.books[bk.value][0]} ${ch.value}:${a}${z>a?'–'+z:''}`};
    const fill=()=>{ta.value=chapter().slice(v1.value-1,+v2.value).join(' ');$('#pRef',p).textContent=ref()};
    const setV2=()=>{const a=+v1.value;v2.innerHTML=opts(Math.min(chapter().length,a+7),a);v2.value=a;fill()};
    const setV1=()=>{v1.innerHTML=opts(chapter().length);setV2()};
    const setCh=()=>{ch.innerHTML=opts(B.books[bk.value][1].length);setV1()};
    bk.onchange=setCh;ch.onchange=setV1;v1.onchange=setV2;v2.onchange=fill;
    bk.value=String(B.books.findIndex(b=>b[0]==='John'));setCh();ch.value='3';setV1();v1.value='16';setV2();
    $('#pAdd',p).onclick=()=>{const r=ref(),txt=ta.value.trim().replace(/\s+/g,' ');
      if(txt.split(' ').length<3){const er=$('#vErr',p);er.hidden=false;er.textContent='The verse text needs at least three words.';return}
      S.memCustom[r]=txt;const set=S.memSets.find(x=>x.id===id);if(set&&!set.refs.includes(r))set.refs.push(r);save();render();setSheet(id);toast(`Added ${r}`)};
  });
}

/* ---- memorizing session ---- */
let MV=null;
function memSession(queue,mode){
  MV={queue,qi:0,mode,xp:0,gems:0,memorized:[],perfect:0};
  const old=$('#memov');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay';ov.id='memov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  memStartVerse();
}
function memStartVerse(){
  const ref=MV.queue[MV.qi], body=memText(ref).split(/\s+/).filter(Boolean);
  // The reference is part of the verse: book words by first letter, chapter and verse numbers typed in full.
  const refToks=ref.replace(/([:–-])/g,'$1 ').split(/\s+/).filter(Boolean);
  MV.v={ref,words:body.concat(refToks),nBody:body.length,order:shuffle(body.map((_,i)=>i)),stages:MV.mode==='learn'?[0,1,2,3]:MV.mode==='practice'?[1,2,3]:[3],si:0};
  memRound();
}
const firstChar=w=>{const m=w.match(/[A-Za-z0-9]/);return m?m[0].toLowerCase():''};
function memRound(){
  const v=MV.v, stage=v.stages[v.si];
  v.hidden=new Set(v.order.slice(0,Math.round(v.nBody*HIDE[stage])));if(stage>=2){for(let i=v.nBody;i<v.words.length;i++)v.hidden.add(i);v.hidden.delete(0);v.hidden.delete(1)}v.pos=0;v.buf='';v.typos=0;v.mist=0;v.state=v.words.map(()=>'');
  const ov=$('#memov');
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="mquit" aria-label="Quit">${I.x}</button><div class="stages">${v.stages.map((_,i)=>`<i class="${i<v.si?'done':i===v.si?'on':''}"></i>`).join('')}</div><span class="mref">${MV.queue.length>1?`${MV.qi+1}/${MV.queue.length}`:''}</span></div>
   <div class="lesson-body"><span class="kicker">${MV.mode==='review'||MV.mode==='set'?'Review · From memory':['Round 1 · All words showing','Round 2 · Some words hidden','Round 3 · Most words hidden','Round 4 · From memory'][stage]}</span>
   <div class="q">${stage>=2?'Recite the verse and its reference':esc(v.ref)}</div>
   <div class="mem-verse" id="mv"></div>
   <label class="label" for="mk">Type the first letter of each word, then the reference (numbers in full)</label>
   <textarea id="mk" class="mem-input" rows="1" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" aria-label="Type the first letter of each word"></textarea>
   <div class="row" style="justify-content:space-between"><span class="sub mscore" style="margin:0;font-weight:700" id="mmist">100% correct</span><button class="btn ghost small" id="mhint">Show next word</button></div></div>`;
  memPaint();const inp=$('#mk');setTimeout(()=>inp.focus(),60);
  inp.addEventListener('input',()=>{const val=inp.value;inp.value='';for(const ch of val)memKey(ch)});
  $('#mv').onclick=()=>inp.focus();
  $('#mhint').onclick=()=>{memAdvance(false);inp.focus()};
  $('#mquit').onclick=()=>sheet(`<h2>Stop memorizing?</h2><p class="sub">Progress on this verse won’t be saved.</p><div class="list"><button class="btn block" data-close>Keep going</button><button class="btn coral block" id="mq">Stop</button></div>`,s=>{$('#mq',s).onclick=()=>{closeSheet();$('#memov').remove();document.body.style.overflow='';render()}});
}
function memPaint(){const v=MV.v;
  const tok=(w,i)=>{const st=v.state[i],shown=st||!v.hidden.has(i),cur=i===v.pos,typing=cur&&v.buf&&!shown;
    return `<span data-i="${i}" class="mw ${st} ${cur?'cur':''} ${shown||typing?'':'hid'}">${esc(typing?v.buf:w)}</span>`};
  const refHtml=v.words.slice(v.nBody).map((w,j)=>tok(w,v.nBody+j)+(/[:–-]$/.test(w)||j===v.words.length-v.nBody-1?'':' ')).join('');
  $('#mv').innerHTML=v.words.slice(0,v.nBody).map(tok).join(' ')+`<span class="mem-refline">— ${refHtml}</span>`;
  const sc=memScore(v), gate=MV.mode==='learn'||MV.mode==='practice';
  const el=$('#mmist');el.textContent=`${sc}% correct${gate?` · need ${PASS}%`:''}${v.typos?` · ${v.typos} typo${v.typos>1?'s':''} forgiven`:''}`;el.classList.toggle('below',gate&&sc<PASS);}
// Score = share of words (and reference parts) typed correctly. Learning rounds need PASS% to move on.
const PASS=90;
const memScore=v=>Math.round((v.words.length-v.mist)/v.words.length*100);
function memKey(ch){const v=MV.v;if(!v||v.pos>=v.words.length||!/[a-z0-9]/i.test(ch))return;
  const w=v.words[v.pos], digits=v.pos>=v.nBody&&/^\d/.test(w)?w.replace(/\D/g,''):null;
  if(digits){ // chapter/verse numbers are typed digit by digit
    if(ch===digits[v.buf.length]){v.buf+=ch;if(v.buf===digits)memAdvance(true);else{SFX.tap();memPaint()}}else memAdvance(false);return}
  const c=ch.toLowerCase(), want=firstChar(w);
  if(c===want)memAdvance(true);
  else if(S.typoForgive!==false&&nearKey(c,want))memAdvance(true,true); // a neighboring key is a typing slip, not a memory slip
  else memAdvance(false)}
// QWERTY layout with real row stagger. Keys count as neighbors if they sit beside each other in a row,
// or in the row above/below within half a key (so G accepts F, H, T, V and B).
const KB=['qwertyuiop','asdfghjkl','zxcvbnm'], KBX=[0,.25,.75], KEYPOS={};
KB.forEach((r,ri)=>[...r].forEach((k,i)=>KEYPOS[k]=[ri,i+KBX[ri]]));
function nearKey(a,b){const p=KEYPOS[a],q=KEYPOS[b];if(!p||!q||a===b)return false;const dr=Math.abs(p[0]-q[0]),dx=Math.abs(p[1]-q[1]);return dr===0?dx===1:dr===1&&dx<=.5}
function memAdvance(ok,typo){const v=MV.v;if(v.pos>=v.words.length)return;v.buf='';v.state[v.pos]=typo?'typo':ok?'ok':'bad';if(typo)v.typos++;if(ok)SFX.tap();else{v.mist++;SFX.thunk(0)}v.pos++;memPaint();
  if(v.pos>=v.words.length){$('#mk').disabled=true;setTimeout(memRoundDone,450)}}
function memMsg(mood,h,p,btn,fn,burst){
  $('#memov').innerHTML=`<div class="center">${barley('pop-in',mood)}<h1>${esc(h)}</h1>${p?`<div class="bubble big">${p}</div>`:''}<button class="btn block" id="mgo2">${esc(btn)}</button></div>`;
  if(burst){SFX.correct();confetti(undefined,{n:burst,spread:14,up:13})}
  const b=$('#mgo2');b.onclick=fn;b.focus();
}
function memRoundDone(){
  const v=MV.v, sc=memScore(v), last=v.si===v.stages.length-1;
  if(MV.mode!=='review'&&MV.mode!=='set'&&sc<PASS)return memMsg('kind','Let’s try that round again',`You got <b>${sc}%</b> correct. You need at least ${PASS}% to move on to the next round. Repetition is how it sticks!`,'Try again',()=>memRound());
  if(!last)return memMsg('cheer',pick(['Nice round!','Great job!','You’re getting it!']),`<b>${sc}% correct.</b> ${v.si===0?'Now some words will disappear. Keep typing first letters.':'Even fewer words this time. You’ve got this!'}`,'Next round',()=>{v.si++;memRound()},60);
  memFinishVerse();
}
function memFinishVerse(){
  const v=MV.v, ref=v.ref, perfect=v.mist===0; let h,p,mood='cheer',burst=120;
  // A whole-set review counts due verses as real reviews and the rest as practice.
  const mode=MV.mode==='set'?(S.mem[ref]&&S.mem[ref].due<=now()?'review':'practice'):MV.mode;
  if(mode==='learn'){
    if(!S.mem[ref]){S.mem[ref]={s:0,due:now()+DAY,last:dayNum(now())};const d=dayNum(now());if(S.memNew.d!==d)S.memNew={d,n:0};S.memNew.n++}
    MV.xp+=15;MV.gems+=10;questEvent('verse');h='Verse learned!';p='It comes back tomorrow. Recite it with no mistakes on 3 different days and it’s memorized.';
  }else if(mode==='review'){
    const rec=S.mem[ref], before=rec.s||0; schedule(rec,perfect); questEvent('verse');
    if(perfect){MV.xp+=5;MV.gems+=3;MV.perfect++;h='Perfect recall!';p=rec.s>=MEM_DONE&&before<MEM_DONE?'That’s the third perfect day…':`Next review in ${INTS[rec.s]} days.`}
    else{mood='kind';burst=0;h='So close!';p=`${v.mist} mistake${v.mist>1?'s':''}. It comes back tomorrow. Mistakes now mean it’ll stick better later.`}
    if(before<MEM_DONE&&rec.s>=MEM_DONE){MV.memorized.push(ref);MV.gems+=40;S.hearts=5}
  }else{MV.xp+=3;h=perfect?'Flawless practice!':'Good practice!';p='Practice keeps it fresh. Reviews on scheduled days are what count toward memorized.'}
  save();
  const more=MV.qi<MV.queue.length-1;
  const nxt=more?MV.queue[MV.qi+1]:null,prog=MV.queue.length>1?`<span class="set-prog">${MV.setName?esc(MV.setName)+' · ':''}${MV.qi+1} of ${MV.queue.length} done</span>`:'';
  memMsg(mood,h,prog+esc(p)+(nxt?`<span class="set-next">Up next: <b>${esc(nxt)}</b></span>`:''),more?'Next verse':'Finish',()=>{if(more){MV.qi++;memStartVerse()}else memEnd()},burst);
}
function memEnd(){
  const xp=Math.round(MV.xp*xpMult()); const up=awardActivity(xp); S.gems+=MV.gems; questEvent('xp',xp); save();
  const ov=$('#memov'); const screens=[];
  screens.push(()=>`${barley('hop','cheer')}<h1>Session complete!</h1><div class="res-tiles"><div class="res" style="border-color:var(--gold)"><div class="rh" style="background:var(--gold)">XP</div><b class="c-gold">+${xp}</b></div><div class="res" style="border-color:var(--talent-rim)"><div class="rh" style="background:var(--talent-rim)">Talents</div><b class="c-gem">+${MV.gems}</b></div><div class="res" style="border-color:#F08A24"><div class="rh" style="background:#F08A24">Streak</div><b style="color:#F08A24">${S.streak}${up?' ↑':''}</b></div></div>`);
  for(const ref of MV.memorized)screens.push(()=>{setTimeout(()=>{SFX.reveal('legendary');confetti(['#F3B12B','#FFE38A','#FFFFFF','#13A398'],{y:innerHeight*.3,n:220,spread:18,up:16,star:true})},300);
    return `<div class="mem-badge">${I.scroll}</div><h1>Memorized!</h1><div class="bubble big">“${esc(memText(ref))}”<br><b>${esc(ref)}</b></div><p class="sub" style="margin:0">+40 talents · hearts refilled · ${memorizedCount()} verse${memorizedCount()>1?'s':''} memorized</p>`});
  let i=0; const show=()=>{ov.innerHTML=`<div class="center">${screens[i]()}<button class="btn block" id="mnext">${i<screens.length-1?'Continue':'Done'}</button></div>`;
    if(i===0){SFX.fanfare();confetti(undefined,{n:150,spread:16,up:15})}
    $('#mnext').onclick=()=>{i++;if(i<screens.length)show();else{ov.remove();document.body.style.overflow='';render()}}};
  show();
}

