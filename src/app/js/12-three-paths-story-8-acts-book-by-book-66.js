/* ============ THREE PATHS: Story (8 acts), Book by Book (66 books), Beliefs (theology + apologetics) ============ */
function mergeModule(M){
  LEVELS.push(...M.lessons.filter(l=>!LEVELS.some(x=>x.id===l.id)));
  Object.assign(READS,M.reads||{});Object.assign(RESPONDS,M.responds||{});Object.assign(VERSES,M.verses||{});Object.assign(VERSE_NOTES,M.verseNotes||{});Object.assign(SCENE_X,M.scenes||{});
  for(const [ch,ids] of Object.entries(M.cast||{}))if(PROFILES[ch])PROFILES[ch].lv=[...new Set(PROFILES[ch].lv.concat(ids))];
}
mergeModule(STORY1);mergeModule(BELIEFS);
const lvIds=M=>M.lessons.map(l=>l.id);
Object.assign(TRACK_UNITS,{
 creation:()=>[{n:1,cls:'s1',title:'Act 1 · Creation and Fall',sub:'A good world, a broken world, and the first promise',tier:'The Story',levels:lvIds(STORY1),chest:{id:'a1',tier:'gold'}}],
 trinity:()=>[{n:1,cls:'b1',title:'The Trinity',sub:'One God, three persons: Father, Son and Holy Spirit',tier:'What We Believe',levels:lvIds(BELIEFS).filter(i=>i<700),chest:{id:'bt',tier:'gold'}}],
 resurrection:()=>[{n:1,cls:'b2',title:'The Resurrection',sub:'Did Jesus really rise? The evidence and the hope',tier:"Why It's True",levels:lvIds(BELIEFS).filter(i=>i>=700),chest:{id:'br',tier:'gold'}}]
});
Object.assign(TRACK_NAMES,{creation:'Creation and Fall',trinity:'The Trinity',resurrection:'The Resurrection'});
Object.assign(TRACK_FINAL,{
 creation:{scene:'garden',title:'Act 1 complete',line:'A very good world, a broken one, and a promise that a Rescuer would come.',places:()=>[]},
 trinity:{scene:'light',title:'The Trinity',line:'One God, eternally Father, Son and Holy Spirit.',places:()=>[]},
 resurrection:{scene:'tomb',title:'He is risen indeed',line:'You can give a reason for the hope you have (1 Peter 3:15).',places:()=>[]}
});
const STORY_TRACKS=()=>TRACKS.filter(t=>t.play).map(t=>t.play);
const trackFirst=id=>Object.keys(TRACK_UNITS).some(k=>trackLevels(k)[0]===id);
/* Beliefs shelves. Topics without a key are still being written. */
const BELIEF_SHELVES=[
 {id:'believe',n:'What We Believe',d:'The core of Christian theology, with where Christians agree and differ',col:'#2F5FA8',topics:[
   {key:'trinity',n:'The Trinity',d:'One God in three persons'},{n:'The Bible',d:'Inspired, true and enough'},{n:'Jesus: God and Man',d:'Fully God, fully human'},
   {n:'The Holy Spirit',d:'Who He is and what He does'},{n:'People and Sin',d:'Made in God’s image, fallen'},{n:'Salvation',d:'By grace, through faith'},
   {n:'The Church',d:'God’s people together'},{n:'Baptism and the Lord’s Supper',d:'The two ordinances'},{n:'Last Things',d:'Christ’s return and the new creation'}]},
 {id:'true',n:"Why It's True",d:'Honest answers to honest questions. “Always be prepared to give a defense” (1 Peter 3:15).',col:'#B5473A',topics:[
   {key:'resurrection',n:'The Resurrection',d:'Did Jesus really rise?'},{n:'Does God Exist?',d:'Creation, conscience and reason'},{n:'Is the Bible Reliable?',d:'Manuscripts, history and archaeology'},
   {n:'Why Is There Suffering?',d:'Evil, pain and a good God'},{n:'Isn’t Faith Blind?',d:'Faith and evidence'},{n:'What About Other Religions?',d:'Is Jesus the only way?'},{n:'Science and Faith',d:'Friends, not enemies'}]}
];
const BELIEF_KEYS=BELIEF_SHELVES.flatMap(s=>s.topics.filter(t=>t.key).map(t=>t.key));
const curBelief=()=>BELIEF_KEYS.includes(S.belief)?S.belief:'trinity';
function openBeliefs(){
  const old=$('#beliefs');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay shelf-ov';ov.id='beliefs';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow=''};const cur=curBelief();
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="blx" aria-label="Close">${I.x}</button><span class="label" style="flex:1">Beliefs</span></div>
   <div class="lesson-body shelf-body"><h1 class="h-sec" style="margin:0">What we believe, and why</h1>
   <p class="sub" style="margin:0">Pick any topic. Each one shows the key verses, what Baptists hold, where other Christians differ, and how much the difference matters.</p>
   ${BELIEF_SHELVES.map(sh=>`<div class="bk-sec" style="--sc:${sh.col}"><span class="bk-sec-h">${esc(sh.n)}</span><p class="sub" style="margin:0;font-size:13.5px">${esc(sh.d)}</p>
     ${sh.topics.map(t=>{const ready=!!t.key,lv=ready?trackLevels(t.key):[],dn=lv.filter(i=>S.done.includes(i)).length,st=!ready?'soon':dn===lv.length?'done':dn?'going':'open';
       return `<button class="bk ${st} ${t.key===cur?'cur':''}" data-topic="${t.key||''}" data-name="${esc(t.n)}"><span class="bk-t"><b>${esc(t.n)}</b><small>${esc(t.d)} · ${!ready?'Coming soon':st==='done'?'Finished':t.key===cur?'You are here':`${dn}/${lv.length} lessons`}</small></span><span class="bk-ic">${st==='done'?I.check:ready?I.star:I.lock}</span></button>`}).join('')}</div>`).join('')}
   </div>`;
  $('#blx').onclick=close;
  $$('.bk',ov).forEach(b=>b.onclick=()=>{SFX.tap();const k=b.dataset.topic;
    if(!k)return sheet(`<div class="center" style="gap:8px"><h2 style="margin:0">${esc(b.dataset.name)}</h2><p class="sub" style="margin:0">This topic is still being written. The Trinity, Salvation, the Resurrection and Is the Bible Reliable? are ready now.</p><button class="btn block" data-close>OK</button></div>`);
    S.belief=k;S.path='beliefs';save();close();tab='learn';learnView='beliefs';render();scrollTo(0,0)});
}

/* ============ LEARN TAB v2: today strip, continue card, sticky path bar, per-path layouts ============ */
const PATH_LABEL={events:'Story',books:'Books',beliefs:'Beliefs'};
const unfolded=fn=>{const f=S.fold;S.fold={};const h=fn();S.fold=f;return h};
const adventLive=()=>now()<ADVENT_END+7*DAY;
function todayStrip(){
  const q=quests(),nd=q.list.filter(it=>it.p>=qdef(it.id).goal).length,ready=questsDone()&&!q.claimed,g=todayXp();
  const pills=[
   `<button class="tp ${S.streak?'flame':''}" data-tp="streak">${I.flame}<b>${S.streak}</b><small>day streak</small></button>`,
   `<button class="tp ${g>=S.goal?'ok':''}" data-tp="xp">${I.bolt}<b>${Math.min(g,S.goal)}/${S.goal}</b><small>XP today</small></button>`,
   S.scrolls>0?`<button class="tp gold" data-tp="scroll">${I.scroll}<b>×${S.scrolls}</b><small>Golden Scroll</small></button>`:'',
   S.boost>0?`<button class="tp" data-tp="boost">${I.bolt}<b>2× XP</b><small>${S.boost} lesson${S.boost>1?'s':''}</small></button>`:''];
  return `<div class="today" role="list" aria-label="Today">${pills.join('')}</div>`;
}
function bindToday(){$$('.tp').forEach(b=>b.onclick=()=>{SFX.tap();const k=b.dataset.tp;
  if(k==='streak')return streakPage();
  if(k==='xp')return sheet(homeCard()+'<div class="list" style="margin-top:12px"><button class="btn block" data-close>OK</button></div>');
  if(k==='quests')return sheet(unfolded(questCard),()=>homeBind());
  if(k==='lent')return sheet(unfolded(lentCard),()=>homeBind());
  if(k==='advent')return sheet(unfolded(adventCard),()=>homeBind());
  if(k==='scroll'){if(!S.done.length)return toast('Finish a lesson first so the scroll has material to draw from.');
    return sheet(`<div class="center" style="gap:8px"><span class="c-gold" style="width:56px;display:block">${I.scroll}</span><h2 style="margin:0">Golden Scroll × ${S.scrolls}</h2><p class="sub" style="margin:0">A bonus lesson from what you've learned, worth double XP.</p><div class="list" style="width:100%"><button class="btn gold block" id="scGo">Play a Golden Scroll</button><button class="btn ghost block" data-close>Not now</button></div></div>`,
      sc=>{$('#scGo',sc).onclick=()=>{closeSheet();S.scrolls--;save();startLesson({bonus:true})}})}
  if(k==='boost')return toast(`Double XP is on for your next ${S.boost} lesson${S.boost>1?'s':''}.`)})}
function trackLabel(){const p=curPath();return p==='books'?`${appName(curBook())} · Book ${bookIdx(curBook())+1} of 66`:p==='beliefs'?TRACK_NAMES[curBelief()]:(()=>{const t=TRACKS.find(x=>x.play===curTrack());return t?`${t.era}: ${t.name}`:TRACK_NAMES[curTrack()]})()}
function pathBar(){const lv=trackLevels(curTrack()),dn=lv.filter(i=>S.done.includes(i)).length;
  return `<div class="lbar-wrap"><button class="lbar" id="trackBtn" aria-label="Change what you're learning"><span class="lb-path">${PATH_LABEL[curPath()]}</span><span class="lb-t">${esc(trackLabel())}</span><span class="lb-p">${dn}/${lv.length}</span>${I.down}</button></div>`}
function continueCard(first){
  const k=curTrack();
  if(!first){const fin=(S.finals||{})[k];return `<button class="cont fin-c" id="contGo">${sceneSVG(TRACK_FINAL[k]?TRACK_FINAL[k].scene:'hills')}<span class="cont-in"><span class="cont-l">${esc(TRACK_NAMES[k])} · complete</span><b>${fin?'Walk the Final Journey again':'The Final Journey awaits'}</b><span class="cont-btn">${fin?`Best ${fin.best}%`:'See your recap'}</span></span></button>`}
  const lv=trackLevels(k),n=lv.indexOf(first.id)+1,started=lv.some(i=>S.done.includes(i));
  return `<button class="cont" id="contGo" data-level="${first.id}">${sceneSVG(SCENE_OF(first.id))}<span class="cont-in"><span class="cont-l">${started?'Continue':'Start here'} · ${PATH_META[curPath()].t} · Lesson ${n} of ${lv.length}</span><b>${esc(first.title)}</b><span class="cont-btn">${started?'Continue':'Start'} ${I.star}</span></span></button>`}
let jumpObs=null;
function renderPathPage(){
  const m=$('#main'),p=curPath();
  const offsets=[0,52,72,52,0,-52,-72,-52];
  if(p==='events'&&typeof actLocked==='function'&&actLocked(S.track)){const fo=STORY_TRACKS().find(k=>!actLocked(k)&&trackLevels(k).some(i=>!S.done.includes(i)));if(fo)S.track=fo}
  const firstOpen = (p==='events'?STORY_TRACKS().flatMap(k=>trackLevels(k)):trackLevels(curTrack())).map(levelOf).find(l=>l&&!S.done.includes(l.id)&&unlocked(l.id));
  let k=0, html=pathHeader(p)+pathChooser(p);
  let n=0;
  const H={ico:x=>x.done?(x.full?I.star:I.check):x.open?I.star:I.lock,badge:x=>x.hd?`<span class="badge">${x.hd}</span>`:'',
    aria:x=>`${esc(x.L.title)}${x.done?(x.hd?` (${x.hd} to review)`:' (complete)'):x.open?'':' (locked)'}`};
  const ACTS=p==='events'?TRACKS.map((t,ai)=>({t,ai,tk:t.play||null})):[{t:null,ai:0,tk:curTrack()}];
  for(const A of ACTS){const tk=A.tk;
  if(A.t)html+=actBand(A.t,A.ai);
  if(!tk){html+=actSoon(A.t,A.ai);continue}
  for(const u of trackUnits(tk)){
    const dn=u.levels.filter(i=>S.done.includes(i)).length;
    html+=`<section class="usec p-${p}" data-act="${tk}"><div class="unit ${u.cls}"><div class="u-txt"><h2>${esc(u.title)}</h2><p>${esc(u.sub)}</p><div class="u-prog"><i style="width:${dn/u.levels.length*100}%"></i></div></div><button class="u-guide" data-guide="${u.n}" data-gt="${tk}" aria-label="Unit guide">${I.book}<small>Guide</small></button></div>`;
    const items=u.levels.map(id=>{const L=levelOf(id),done=S.done.includes(id),open=unlocked(id),cur=!!(firstOpen&&firstOpen.id===id);n++;
      const hd=done?dueCount(id):0,ms=done?mastery(id):null,full=!!(ms&&ms.n&&ms.m===ms.n);return {id,L,done,open,cur,n,hd,full,state:done?'done':open?'current':'locked'}});
    const last=u.levels[u.levels.length-1], ready=S.done.includes(last)||S.unlockAll, opened=S.chests.includes(u.chest.id);
    const chest=`<button class="chest-node ${opened?'opened':ready?'ready':'locked'}" data-chest="${u.chest.id}" data-tier="${u.chest.tier}" aria-label="${CHEST_COLORS[u.chest.tier].name}">${chestSVG(u.chest.tier,opened)}</button>`;
    const chLabel=opened?'Opened':CHEST_COLORS[u.chest.tier].name;
    html+=(p==='events'?storyMap:p==='books'?bookTimeline:caseBoard)(u,items,chest,H,chLabel)+`</section>`;
  }
  {const rd=trackDone(tk)||S.unlockAll,fj=(S.finals||{})[tk],nm=A.t?A.t.name:'';
   html+=`<div class="final-wrap" data-act="${tk}"><button class="final-node ${rd?'ready':'locked'} ${fj?'won':''}" data-final="${tk}" aria-label="Final Journey${nm?': '+esc(nm):''}">${rd?I.trophy:I.lock}</button><b>Final Journey${nm?`<span class="fw-act">${esc(nm)}</span>`:''}</b><small>${fj?`Best ${fj.best}%`:rd?'Your recap and final round':'Finish every lesson to unlock'}</small></div>`}
  }

  html+=`<button class="jump" id="jumpBtn" hidden aria-label="Jump to your lesson">${I.down}<span>My lesson</span></button>`;
  m.innerHTML=html;
  const setH=()=>{const t=$('.top'),b=$('.lbar-wrap');if(t)document.documentElement.style.setProperty('--hdr',t.offsetHeight+'px');if(b)document.documentElement.style.setProperty('--lbar',b.offsetHeight+'px')};setH();
  bindPathPage(p);
  $$('.final-node[data-final]').forEach(b=>b.onclick=()=>{SFX.tap();openFinale(b.dataset.final)});
  $$('#main .lp[data-level]').forEach(b=>b.onclick=()=>{SFX.tap();levelSheet(+b.dataset.level)});
  {const cc=$('#closeCase');if(cc)cc.onclick=()=>{SFX.tap();closeCase(cc.dataset.case)}}
  $$('.u-guide').forEach(b=>b.onclick=()=>{SFX.tap();unitGuide(trackUnits(b.dataset.gt||curTrack()).find(u=>u.n===+b.dataset.guide))});
  if(justDone){const nd=$(`[data-level="${justDone}"]`);if(nd)nd.classList.add('just');const cur=$('.is-cur')||nd;justDone=null;
    if(cur)setTimeout(()=>cur.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'center'}),400)}
  $$('.chest-node').forEach(b=>b.onclick=()=>{
    const id=b.dataset.chest;
    if(S.chests.includes(id))return toast('You already opened this chest.');
    if(b.classList.contains('locked'))return toast('Finish the unit to unlock this chest.');
    S.chests.push(id);save();openChest(b.dataset.tier,()=>render());
  });
  homeBind();
  if(jumpObs){jumpObs.disconnect();jumpObs=null}
  const cur=$('.is-cur'),jb=$('#jumpBtn');
  if(cur&&jb&&'IntersectionObserver' in window){jumpObs=new IntersectionObserver(es=>{if(!jb.isConnected)return;jb.hidden=es[0].isIntersecting||scrollY<200});jumpObs.observe(cur);
    jb.onclick=()=>{SFX.tap();cur.scrollIntoView({behavior:'smooth',block:'center'})}}
}
function unitGuide(u){if(!u)return;
  const lv=u.levels.map(levelOf).filter(Boolean),vs=[...new Set(lv.flatMap(l=>l.verses||[]))];
  const cast=[...new Set(u.levels.flatMap(id=>journeyCast(id)))];
  const AP=ALL_PLACES(),places=[...new Set(lv.flatMap(l=>l.items.filter(i=>i.t==='map').map(i=>i.ans)))].filter(x=>AP[x]);
  sheet(`<span class="label">Unit guide</span><h2 style="margin:2px 0 0">${esc(u.title)}</h2><p class="sub" style="margin:0 0 6px">${esc(u.sub)}</p>
   <div class="guide">
    <span class="label">Lessons</span><ol class="g-ls">${lv.map(l=>`<li class="${S.done.includes(l.id)?'done':''}">${esc(l.title)}${READS[l.id]?`<small>${esc(READS[l.id].ref)}</small>`:''}</li>`).join('')}</ol>
    ${vs.length?`<span class="label">Memory verses</span>${vs.map(r=>`<div class="g-v"><b>${esc(r)}</b><p>${esc(VERSES[r]||memText(r)||'')}</p></div>`).join('')}`:''}
    ${cast.length?`<span class="label">Who you'll meet</span><div class="j-meet-row">${cast.map(c=>`<button class="j-who" data-id="${c}">${charMedal(c,'',!S.cards[c])}<span>${S.cards[c]?esc(charName(c)):'?'}</span></button>`).join('')}</div>`:''}
    ${places.length?`<span class="label">Places on the map</span><div class="g-pl">${places.map(x=>`<span class="${(S.stamps||{})[x]?'got':''}">${esc(AP[x].n)}</span>`).join('')}</div>`:''}
   </div><button class="btn block" data-close style="margin-top:12px">OK</button>`,
   sc=>$$('.j-who',sc).forEach(b=>b.onclick=()=>{if(!S.cards[b.dataset.id])return toast('Find this card in a chest to meet them.');closeSheet();openProfile(b.dataset.id)}));
}
function openWhere(start){
  let tabk=start||curPath();
  const storyList=()=>TRACKS.map(t=>{const lv=t.play?trackLevels(t.play):[],dn=lv.filter(i=>S.done.includes(i)).length,st=!t.play?'soon':dn===lv.length?'done':dn?'going':'open';
     return `<button class="bk ${st} ${curPath()==='events'&&t.play===curTrack()?'cur':''}" data-story="${t.play||''}" style="--sc:#13A398"><span class="bk-n">${esc(t.era.replace('Act ',''))}</span><span class="bk-t"><b>${esc(t.name)}</b><small>${t.play?`${dn}/${lv.length} lessons`:'Coming soon'}</small></span><span class="bk-ic">${st==='done'?I.check:t.play?I.star:I.lock}</span></button>`}).join('');
  const beliefList=()=>BELIEF_SHELVES.map(sh=>`<span class="bk-sec-h" style="--sc:${sh.col}">${esc(sh.n)}</span>${sh.topics.map(t=>{const lv=t.key?trackLevels(t.key):[],dn=lv.filter(i=>S.done.includes(i)).length;
     return `<button class="bk ${t.key?(dn===lv.length?'done':dn?'going':'open'):'soon'} ${curPath()==='beliefs'&&t.key===curBelief()?'cur':''}" data-belief="${t.key||''}" style="--sc:${sh.col}"><span class="bk-t"><b>${esc(t.n)}</b><small>${t.key?`${dn}/${lv.length} lessons`:'Coming soon'}</small></span><span class="bk-ic">${t.key?I.star:I.lock}</span></button>`}).join('')}`).join('');
  const bookPane=()=>{const b=curBook(),i=bookIdx(b),sec=bookSection(i),lv=BOOK_TRACK[b]?trackLevels(BOOK_TRACK[b]):[],dn=lv.filter(x=>S.done.includes(x)).length;
     return `<p class="sub" style="margin:0">Walk through all 66 books in order, one module per book, chapter by chapter.</p>
      <button class="bk going cur" data-book-cur style="--sc:${sec[3]}"><span class="bk-n">${i+1}</span><span class="bk-t"><b>${esc(appName(b))}</b><small>${BOOKS66[i][1]} chapters · ${dn}/${lv.length} lessons</small></span><span class="bk-ic">${I.star}</span></button>
      <button class="btn ghost block" id="wOpenShelf">Open the bookshelf · all 66</button>`};
  const pane=()=>tabk==='events'?`<p class="sub" style="margin:0">The Bible's one big story in 8 acts.</p>${storyList()}<button class="btn ghost block" id="wOpenMap">Open the island map</button>`:tabk==='books'?bookPane():`<p class="sub" style="margin:0">What Christians believe, and why it's true.</p>${beliefList()}`;
  const paint=sc=>{$('#wPane',sc).innerHTML=pane();$$('.path-sw button',sc).forEach(b=>{const on=b.dataset.ptab===tabk;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
    $$('[data-story]',sc).forEach(b=>b.onclick=()=>{const k=b.dataset.story;if(!k)return toast('This act is still being written.');S.path='events';S.track=k;save();closeSheet();render();scrollTo(0,0);SFX.tap()});
    $$('[data-belief]',sc).forEach(b=>b.onclick=()=>{const k=b.dataset.belief;if(!k)return toast('This topic is still being written.');S.path='beliefs';S.belief=k;save();closeSheet();render();scrollTo(0,0);SFX.tap()});
    const bc=$('[data-book-cur]',sc);if(bc)bc.onclick=()=>{S.path='books';if(!S.book)S.book='Genesis';save();closeSheet();render();scrollTo(0,0);SFX.tap()};
    const os=$('#wOpenShelf',sc);if(os)os.onclick=()=>{closeSheet();S.path='books';save();openShelf()};
    const om=$('#wOpenMap',sc);if(om)om.onclick=()=>{closeSheet();openWorlds()}};
  sheet(`<h2 style="margin:0">What do you want to learn?</h2>
    <div class="path-sw" role="tablist">${['events','books','beliefs'].map(k=>`<button role="tab" data-ptab="${k}"><b>${PATH_LABEL[k]}</b><small>${{events:'Big events',books:'All 66 in order',beliefs:'Faith and reasons'}[k]}</small></button>`).join('')}</div>
    <div class="where" id="wPane"></div>`,
   sc=>{$$('.path-sw button',sc).forEach(b=>b.onclick=()=>{tabk=b.dataset.ptab;SFX.tap();paint(sc)});paint(sc)});
}
/* ---- sub-tabs inside Practice, Collection and Me ---- */
const SUB={review:'review',collection:'cards',profile:'me'};
const SUBTABS={review:[['review','Review'],['verses','Memory verses']],collection:[['me','Profile'],['cards','Cards'],['trophies','Trophies'],['passport','Passport']],profile:[['me','Me'],['league','League']]};
function renderSub(){
  const g=tab,s=SUB[g];
  if(g==='review')(s==='verses'?renderVerses:renderReview)();
  else if(g==='collection'){if(s==='me')renderProfile();else if(s==='trophies'){$('#main').innerHTML=`<h1 class="h-sec">Trophies</h1><p class="sub">Story-themed achievements. Tap one to see its verse.</p>${trophyHTML()}`;bindTrophies()}
    else if(s==='passport')$('#main').innerHTML=`<h1 class="h-sec">Pilgrim Passport</h1><p class="sub">Get a map question right to stamp that place.</p>${passportHTML()}`;
    else renderCollection()}
  else if(g==='profile')(s==='league'?renderLeague:renderProfile)();
  const due=g==='review'?{review:dueCount(),verses:memDue().length}:{};
  $('#main').insertAdjacentHTML('afterbegin',`<div class="subtabs" role="tablist">${SUBTABS[g].map(([k,l])=>`<button role="tab" aria-selected="${s===k}" class="${s===k?'on':''}" data-sub="${k}">${l}${due[k]?`<span class="sdot">${due[k]}</span>`:''}</button>`).join('')}</div>`);
  $$('.subtabs [data-sub]').forEach(b=>b.onclick=()=>{SUB[g]=b.dataset.sub;SFX.tap();render();scrollTo(0,0)});
}

/* ============ PATH LAYOUTS: storybook map (Story), timeline (Books), temple (Beliefs) ============ */
const SB_GROUND={nativity:'#1C2448',river:'#C9A06A',lake:'#4F9CC8',mount:'#5EA352',wedding:'#5A3A2A',hills:'#6DA552',light:'#1E2A44',upper:'#4A2E1C',golgotha:'#3A2A2A',tomb:'#8CC06A',
 prophecy:'#120E22',temple:'#B89A6A',village:'#5A4A3E',star:'#B88A54',creation:'#2E5A8E',garden:'#5AA852',flood:'#3A6E9A',babel:'#C9A06A',tent:'#7A5A3A',well:'#D9B98A',ladder:'#2A2040',
 egypt:'#D9B070',desert:'#C98A4E',storm:'#26506E',courtyard:'#3A2E28'};
const SB_DECO={
 tree:'<svg viewBox="0 0 34 40"><rect x="15" y="22" width="4" height="16" fill="#5A3A22"/><circle cx="17" cy="16" r="13" fill="#3E7A3A"/><circle cx="11" cy="12" r="5" fill="#4E9A52"/></svg>',
 bush:'<svg viewBox="0 0 34 40"><ellipse cx="17" cy="30" rx="15" ry="9" fill="#4E8A42"/><ellipse cx="11" cy="26" rx="8" ry="7" fill="#5EA352"/><circle cx="22" cy="27" r="2" fill="#E0484A"/></svg>',
 rock:'<svg viewBox="0 0 34 40"><path d="M3 38L9 24 17 20 27 25 31 38Z" fill="#8A8278"/><path d="M9 24L17 20 20 30Z" fill="#A39A8E"/></svg>',
 house:'<svg viewBox="0 0 34 40"><rect x="6" y="20" width="22" height="18" fill="#C9A47A"/><rect x="4" y="16" width="26" height="5" fill="#8A6A4A"/><rect x="14" y="26" width="7" height="7" fill="#FFD27A"/></svg>',
 palm:'<svg viewBox="0 0 34 40"><path d="M17 38Q15 26 18 14" stroke="#7A5232" stroke-width="3" fill="none"/><path d="M18 14Q8 8 3 14M18 14Q28 8 32 14M18 14Q14 4 8 4M18 14Q22 4 28 5" stroke="#3E8A4A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>'};
function storyMap(u,items,chest,H,chLabel){
  const k=SCENE_OF(u.levels[0]),g=SB_GROUND[k]||'#6DA552',gap=120,top=205,xs=[54,74,62,42,40,50,68,76,58,42];
  const pts=items.map((x,i)=>[xs[i%xs.length],top+24+i*gap]),cy=top+24+items.length*gap,h=cy+120;
  let d=`M50 ${top-40}`,pv=[50,top-40];
  for(const [x,y] of pts.concat([[50,cy]])){const m=(pv[1]+y)/2;d+=` C${pv[0]} ${m} ${x} ${m} ${x} ${y}`;pv=[x,y]}
  const kinds=['tree','bush','rock','tree','palm','house'],deco=pts.map(([x,y],i)=>{const dx=x>=50?8+(i*7)%14:78+(i*5)%12;return `<span class="sb-deco" style="left:${dx}%;top:${y-6}px">${SB_DECO[kinds[(i+u.n)%kinds.length]]}</span>`}).join('');
  return `<div class="sb" style="--g:${g};height:${h}px"><div class="sb-sky">${sceneSVG(k)}</div><div class="sb-fade"></div>
   <svg class="sb-road" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" stroke="rgba(255,236,200,.5)" stroke-width="30" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round"/><path d="${d}" stroke="rgba(255,255,255,.6)" stroke-width="2" stroke-dasharray="6 9" vector-effect="non-scaling-stroke" fill="none"/></svg>
   ${deco}
   ${items.map((x,i)=>`<div class="sb-stop" style="left:${pts[i][0]}%;top:${pts[i][1]}px">${x.cur?'<span class="start-bubble">START</span>':''}<button class="node lp ${x.state} ${x.hd?'fading':''} ${x.full?'mastered':''} ${x.cur?'is-cur':''}" data-level="${x.id}" aria-label="${H.aria(x)}">${H.ico(x)}${H.badge(x)}</button><span class="sb-lab">${esc(x.L.title)}</span></div>`).join('')}
   <div class="sb-stop" style="left:50%;top:${cy}px">${chest}<span class="sb-lab">${chLabel}</span></div></div>`;
}
function bookTimeline(u,items,chest,H,chLabel){
  return `<div class="tlr">${items.map(x=>{const ch=(x.L.chapters||'').replace(/^.*?\s(?=\d)/,'');
    return `<div class="tlr-row ${x.state} ${x.cur?'is-cur':''}"><span class="tlr-when">${ch?`Ch.<b>${esc(ch)}</b>`:''}</span><span class="tlr-dot">${H.ico(x)}</span><button class="tlr-card lp" data-level="${x.id}" aria-label="${H.aria(x)}"><small>Lesson ${x.n}</small><b>${esc(x.L.title)}</b>${x.L.sub?`<em>${esc(x.L.sub)}</em>`:''}${x.hd?`<span class="badge">${x.hd}</span>`:x.cur?'<span class="lr-go">Start</span>':''}</button></div>`}).join('')}
   <div class="tlr-row tlr-end"><span class="tlr-when"></span><span class="tlr-dot"></span><div class="tlr-chest">${chest}<b>${chLabel}</b></div></div></div>`;
}
function templeBuild(u,items,chest,H,chLabel){
  const N=items.length,base=items[0],roof=N>1?items[N-1]:null,mid=items.slice(1,Math.max(1,N-1));
  const role=i=>i===0?'Foundation':i===N-1?'Roof':`Pillar ${i}`;
  const piece=(x,cls,inner)=>`<button class="${cls} lp ${x.state} ${x.cur?'is-cur':''}" data-level="${x.id}" aria-label="${role(items.indexOf(x))}: ${H.aria(x)}">${inner}</button>`;
  return `<div class="tb"><div class="tb-bld">
     ${roof?piece(roof,'tb-roof',`<span>${H.ico(roof)}</span>`):''}
     ${mid.length?`<div class="tb-cols">${mid.map(x=>piece(x,'tb-col',H.ico(x))).join('')}</div>`:''}
     ${piece(base,'tb-base',`${H.ico(base)}<span>${esc(base.L.title)}</span>`)}
   </div>
   <div class="tb-list">${items.map((x,i)=>`<button class="tb-row lp ${x.state}" data-level="${x.id}"><span class="tb-role">${role(i)}</span><b>${esc(x.L.title)}</b>${x.hd?`<span class="badge">${x.hd}</span>`:x.cur?'<span class="lr-go">Start</span>':''}</button>`).join('')}</div>
   <div class="tb-chest">${chest}<span class="sb-lab">${chLabel}</span></div></div>`;
}

/* ============ BELIEFS: evidence board (case file per topic, verdict in the middle, close the case at the end) ============ */
const CASES={
 trinity:{file:'Deut 6:4',q:'Who is the one true God?',verdict:'One God, three persons',theory:[],
   sentence:['There is ',{w:'one',lv:601},' God. Jesus is fully ',{w:'God',lv:602},', and the Holy Spirit is a ',{w:'person',lv:603},', not a force. So the one God is ',{w:'three',lv:604},' persons: Father, Son and Holy Spirit.'],
   decoys:['two','angel','power']},
 resurrection:{file:'1 Cor 15',q:'Did Jesus rise from the dead?',verdict:'He is risen',theory:[703],
   sentence:['If Christ has not been raised, your faith is ',{w:'futile',lv:701},' (1 Corinthians 15:17). But the tomb was ',{w:'empty',lv:702},', and every other theory ',{w:'fails',lv:703},'. So we have a ',{w:'living',lv:704},' hope (1 Peter 1:3).'],
   decoys:['stolen','hidden','blind']}
};
const caseClosed=k=>!!(S.cases||{})[k];
const caseWord=(k,id)=>{const C=CASES[k];const b=C&&C.sentence.find(s=>typeof s!=='string'&&s.lv===id);return b?b.w:''};
const EXL='ABCDEFGHIJ';
function caseBoard(u,items,chest,H,chLabel){
  const k=trackOf(u.levels[0]),C=CASES[k]||{file:'',q:TRACK_NAMES[k],verdict:'',theory:[],sentence:[]},closed=caseClosed(k),allDone=items.every(x=>x.done);
  const N=items.length,above=Math.ceil(N/2),rowsA=Math.ceil(above/2),rowsB=Math.ceil((N-above)/2),RH=170,top=52;
  const cy=top+rowsA*RH+70,h=cy+80+rowsB*RH+16;
  const pos=items.map((x,i)=>{const a=i<above,j=a?i:i-above,row=Math.floor(j/2),left=j%2===0;
    return {x:left?6:52,y:a?top+row*RH:cy+86+row*RH,rot:[-4,3,2,-3,-2,4][i%6]}});
  const strings=items.map((x,i)=>{const p=pos[i],px=p.x+21,py=p.y+4,ey=py<cy?cy-34:cy+34,st=closed?'gold':x.done?'red':'grey';
    return `<path class="cs ${st}" d="M${px} ${py} Q${(px+50)/2} ${(py+ey)/2+(py<cy?-10:10)} 50 ${ey}" vector-effect="non-scaling-stroke"/>`}).join('');
  const card=(x,i)=>{const p=pos[i],th=C.theory.includes(x.id),lab=th?'Theories':`Exhibit ${EXL[i]}`;
    const photo=x.state==='locked'?`<span class="cb-photo sealed">Sealed</span>`:`<span class="cb-photo">${sceneSVG(SCENE_OF(x.id))}${x.done&&th?'<i class="cb-x">×</i>':''}</span>`;
    const stamp=x.done?`<span class="cb-stamp ${th?'out':'ok'}">${th?'Ruled out':'Verified'}</span>`:'';
    return `<button class="cb-card lp ${x.state} ${x.cur?'is-cur':''}" data-level="${x.id}" style="left:${p.x}%;top:${p.y}px;--r:${p.rot}deg" aria-label="${lab}: ${H.aria(x)}"><span class="cb-pin"></span>${photo}<b>${lab}</b><span class="cb-t">${esc(x.L.title)}</span>${x.cur?'<span class="cb-go">Investigate</span>':''}${stamp}${x.hd?H.badge(x):''}</button>`};
  const verdict=`<div class="cb-verdict ${closed?'closed':''}" style="top:${cy-62}px"><span class="cb-pin gold"></span><small>The question</small><b>${esc(C.q)}</b>
     ${closed?`<span class="cb-v-stamp">${esc(C.verdict)}</span>`:allDone&&C.sentence.length?`<button class="cb-close" id="closeCase" data-case="${k}">Close the case</button>`:`<span class="cb-pending">Verdict pending</span>`}</div>`;
  const notes=items.map((x,i)=>{const th=C.theory.includes(x.id),w=caseWord(k,x.id);
    return `<button class="ev-row lp ${x.state}" data-level="${x.id}"><span class="ev-k">${th?'Theories':'Exhibit '+EXL[i]}</span><b>${esc(x.L.title)}</b>${x.done&&w?`<span class="ev-clue">Clue: ${esc(w)}</span>`:x.cur?'<span class="lr-go">Start</span>':x.state==='locked'?'<span class="ev-seal">Sealed</span>':''}</button>`}).join('');
  return `<div class="cb-wrap"><div class="cb" style="height:${h}px">
     <div class="cb-tab">Case file ${esc(C.file)} · ${items.filter(x=>x.done).length} of ${N} exhibits</div>
     <svg class="cb-str" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true">${strings}</svg>
     ${items.map(card).join('')}${verdict}</div>
   <div class="ev-notes"><span class="label">Case notes</span>${notes}</div>
   <div class="tb-chest">${chest}<span class="sb-lab">${chLabel}</span></div></div>`;
}
function closeCase(k){
  const C=CASES[k];if(!C)return;
  const blanks=C.sentence.filter(s=>typeof s!=='string'),bank=shuffle(blanks.map(b=>b.w).concat(C.decoys)),fill=Array(blanks.length).fill(null);
  sheet(`<span class="label">Close the case · ${esc(TRACK_NAMES[k])}</span><h2 style="margin:2px 0 4px">${esc(C.q)}</h2>
    <p class="sub" style="margin:0 0 10px">Fill in the verdict with the clues from your exhibits.</p>
    <div class="cc-sent" id="ccS"></div><div class="bank" id="ccB"></div><p class="cc-msg" id="ccM"></p>
    <div class="list" style="margin-top:10px"><button class="btn gold block" id="ccGo">Make the verdict</button><button class="btn ghost block" data-close>Not yet</button></div>`,
  sc=>{
    const paint=()=>{let bi=0;$('#ccM',sc).textContent='';$('#ccS',sc).innerHTML=C.sentence.map(s=>{if(typeof s==='string')return esc(s);const k2=bi++;return `<button class="slot cc-slot ${fill.indexOf(null)===k2?'next':''}" data-k="${k2}">${fill[k2]!=null?esc(bank[fill[k2]]):'&nbsp;'}</button>`}).join('');
      $('#ccB',sc).innerHTML=bank.map((w,i)=>`<button class="chip ${fill.includes(i)?'used':''}" data-b="${i}">${esc(w)}</button>`).join('');
      $$('#ccB .chip',sc).forEach(c=>c.onclick=()=>{const i=fill.indexOf(null);if(i<0||fill.includes(+c.dataset.b))return;fill[i]=+c.dataset.b;SFX.tap();paint()});
      $$('.cc-slot',sc).forEach(s=>s.onclick=()=>{fill[+s.dataset.k]=null;SFX.tap();paint()})};
    paint();
    $('#ccGo',sc).onclick=()=>{
      if(fill.includes(null)){$('#ccM',sc).textContent='Fill every blank first.';return}
      const ok=fill.every((b,i)=>bank[b]===blanks[i].w);
      if(!ok){SFX.wrong();$('#ccM',sc).textContent='Not quite. Check your case notes: each exhibit gave you one clue.';$$('.cc-slot',sc).forEach((s,i)=>{if(bank[fill[i]]!==blanks[i].w){s.classList.add('bad');setTimeout(()=>s.classList.remove('bad'),600)}});return}
      S.cases=S.cases||{};S.cases[k]=dayNum(now());S.gems+=50;save();closeSheet();render();
      SFX.fanfare();confetti(['#F3B12B','#FFE38A','#E24B4A','#FFFFFF'],{y:innerHeight*.35,n:200,spread:16,up:14,star:true});
      sheet(`<div class="center" style="gap:10px"><span class="cc-big">${esc(C.verdict)}</span><h2 style="margin:0">Case closed</h2><p class="sub" style="margin:0">${esc(C.sentence.map(s=>typeof s==='string'?s:s.w).join(''))}</p><p style="margin:0;font-weight:800">+50 talents</p><button class="btn block" data-close>Amen</button></div>`)};
  });
}
TROPHIES.push({sh:'Journeys',id:'casecl',n:'Case Closed',d:'Close the case on a Beliefs topic',ref:'1 Peter 3:15',c:'s',ic:'book',t:()=>Object.keys(S.cases||{}).length>=1});

