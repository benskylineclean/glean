/* ============ STATE ============ */
let KEY=(()=>{try{const f=JSON.parse(localStorage.getItem('barley-family')||'null');const c=f&&f.list&&f.list.find(x=>x.id===f.cur);return c?c.key:'manna-proto-v1'}catch(e){return 'manna-proto-v1'}})();
function fresh(){return {xp:0,weekXp:0,gems:120,hearts:5,streak:0,lastDay:null,dayOffset:0,done:[],chests:[],verses:{},cards:{},scrolls:0,boost:0,unlockAll:false,lessons:0,dayXp:0,dayXpDay:null,goal:30,metBarley:false,srs:{},cardLv:{},mem:{},memSets:[],starSets:[],lib:{},drillDaily:null,q:null,freezes:0,restDay:null,lostStreak:null,journal:[],group:null,setsClaimed:[],drillBest:0,seenBook:{},memCustom:{},memNew:{d:null,n:0},days:[],graceDays:[],best:0,hl:{},bibleAt:null,track:'creation',stamps:{},fold:{},gifts:{sent:{},gotDemo:false},cq:{}}}
let S=load(); let tab='learn';
if(!S.days.length&&S.streak&&S.lastDay!=null)for(let k=0;k<S.streak;k++)S.days.push(S.lastDay-k);
S.best=Math.max(S.best||0,S.streak||0);
function load(){try{const r=localStorage.getItem(KEY);if(r){const o=JSON.parse(r);if(o&&!('track' in o))o.track='jesus';return Object.assign(fresh(),o)}}catch(e){}return fresh()}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}}
const DAY=864e5;
const now=()=>Date.now()+S.dayOffset*DAY;
// a Glean day runs 4am to 4am local time, so late-night study still counts for the day before
const DAY_START=4*36e5;
const dayNum=t=>Math.floor((t-new Date(t).getTimezoneOffset()*6e4-DAY_START)/DAY);
/* ============ SPACED REVIEW ============
   Every lesson question (and every memory verse) becomes a review card.
   New cards come back the next day (after sleep). Each correct review on a new day
   moves a card up a stage and pushes the next review out: 3, 7, 16, 35, 75, then 150 days.
   A miss drops it two stages and brings it back tomorrow. A card counts as mastered
   after correct recalls on 3 different days (stage 3+). Only the first attempt per day counts. */
const INTS=[1,3,7,16,35,75,150];
const MASTER=3;
function schedule(rec,ok){
  const today=dayNum(now());
  if(rec.last===today)return;            // same-day repeats don't count
  if(ok&&rec.due>now())return;           // early practice doesn't advance a card
  rec.last=today;
  if(ok){rec.s=Math.min(INTS.length-1,(rec.s||0)+1);rec.due=now()+INTS[rec.s]*DAY}
  else{rec.s=Math.max(0,(rec.s||0)-2);rec.lapses=(rec.lapses||0)+1;rec.due=now()+DAY}
}
const factIds=lv=>LEVELS.find(l=>l.id===lv).items.map((x,i)=>(x.t==='mc'||x.t==='tf')?`${lv}-${i}`:null).filter(Boolean);
function srsItem(id){const [lv,i]=id.split('-').map(Number);const base=LEVELS.find(l=>l.id===lv).items[i];
  return {...base,...(DEEP[base.q]||{}),srsId:id,recall:base.t==='mc'&&(S.srs[id]?.s||0)>=2}}
function verseItem(ref){const s=S.verses[ref].s||0;const it=s<=1?autoBlank(ref):s===2?build(ref):typ(ref);if(s===3)it.hintOn=true;it.vref=ref;return it}
function dueFactIds(lv){const t=now(),pre=lv?`${lv}-`:'';return Object.entries(S.srs).filter(([id,r])=>id.startsWith(pre)&&r.due<=t).map(([id])=>id)}
function dueVerseRefs(lv){const t=now();return Object.entries(S.verses).filter(([ref,r])=>r.due<=t&&(!lv||LEVELS.find(l=>l.id===lv).verses.includes(ref))).map(([r])=>r)}
const dueCount=lv=>dueFactIds(lv).length+dueVerseRefs(lv).length;
function mastery(lv){const ids=factIds(lv),vs=LEVELS.find(l=>l.id===lv).verses;
  const m=ids.filter(id=>(S.srs[id]?.s||0)>=MASTER).length+vs.filter(r=>(S.verses[r]?.s||0)>=MASTER).length;return {m,n:ids.length+vs.length}}

/* ============ HELPERS ============ */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const rand=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const norm=s=>s.toLowerCase().replace(/[‘’`]/g,"'").replace(/[^a-z0-9' ]+/g,' ').replace(/\s+/g,' ').trim();
const strip=w=>w.replace(/^[^A-Za-z0-9']+|[^A-Za-z0-9']+$/g,'');
function lev(a,b){const d=Array.from({length:a.length+1},(_,i)=>[i]);for(let j=1;j<=b.length;j++)d[0][j]=j;for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++)d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1));return d[a.length][b.length]}
function accuracy(typed,target){const a=norm(typed).split(' ').filter(Boolean),b=norm(target).split(' ');return Math.max(0,1-lev(a,b)/b.length)}
function chunks(v){const w=v.split(' ');const size=w.length>20?3:w.length>11?2:1;const out=[];for(let i=0;i<w.length;i+=size)out.push(w.slice(i,i+size).join(' '));return out}
const snippet=v=>v.split(' ').slice(0,7).join(' ')+'…';
const owned=()=>CHARS.filter(c=>S.cards[c.id]);
const xpMult=()=>1+owned().reduce((s,c)=>s+cardPerk(c),0)+CARD_SETS.filter(setDone).reduce((s,x)=>s+x.bonus,0);
/* Story acts open in order: a built act unlocks once the previous built act is finished (or once you've started it) */
let ACT_OF=null;
function actOfLevel(id){if(!ACT_OF){ACT_OF={};try{TRACKS.filter(t=>t.play).forEach(t=>trackLevels(t.play).forEach(i=>{ACT_OF[i]=t.play}))}catch(e){ACT_OF=null;return null}}return ACT_OF[id]||null}
function actPrev(k){const seq=TRACKS.filter(t=>t.play).map(t=>t.play),i=seq.indexOf(k);return i>0?seq[i-1]:null}
function actLocked(k){if(!k||S.unlockAll)return false;const pv=actPrev(k);if(!pv)return false;try{return !trackDone(pv)&&!trackLevels(k).some(x=>S.done.includes(x))}catch(e){return false}}
const unlocked=id=>S.unlockAll||(!actLocked(actOfLevel(id))&&(trackPrevOK(id)??(id>=500?(trackFirst(id)||S.done.includes(id-1)):id>300?lentUnlocked(id):id>200?(id===201?genesisOpen():S.done.includes(id-1)):id>100?advUnlocked(id):(id===1||S.done.includes(id-1)))));
/* Advent unlocks one lesson per day. Day 1 is the day you start “Hope”; each later lesson opens the next calendar day.
   Finishing a lesson on its own day keeps your Advent streak. All four on their day wins the grand prize. */
const ADV_IDS=Array.from({length:25},(_,i)=>101+i);
const adv=()=>S.adv||(S.adv={start:null,onTime:[],prized:false});
const advDay=id=>adv().start==null?null:adv().start+(id-101);
const advUnlocked=id=>id===101||(adv().start!=null&&dayNum(now())>=advDay(id));
function advStreak(){const a=adv();let n=0;for(const id of ADV_IDS){if(a.onTime.includes(id))n++;else break}return n}
const advMissed=()=>{const a=adv(),t=dayNum(now());return a.start!=null&&ADV_IDS.some(id=>!a.onTime.includes(id)&&advDay(id)<t)};
function advLockText(id){const a=adv();if(a.start==null)return 'Start Advent with “Hope.” After that, one new lesson unlocks each day.';
  const d=advDay(id)-dayNum(now());return d===1?'Unlocks tomorrow. Come back then and finish it the same day to keep your Advent streak.':`Unlocks in ${d} days.`}
function dueVerses(){return dueVerseRefs()}
function levelOf(id){return LEVELS.find(l=>l.id===id)}

/* ============ SHELL ============ */
function render(){
  narrStop();
  if(tab==='verses'){tab='review';SUB.review='verses'}
  if(tab==='profile'){if(SUB.profile==='league')tab='league';else{tab='collection';SUB.collection='me'}SUB.profile='me'}
  if(tab==='collection'&&SUB.collection==='league')SUB.collection='me';
  trophyTick();
  const app=$('#app');
  const due=dueCount();
  app.innerHTML=`
  <header class="top"><div class="top-in">
    <button class="me-av ${tab==='collection'?'on':''}" id="logoBtn" aria-label="Your profile, cards and trophies">${portrait(myLookId())}</button>
    <div class="stats">
      <button class="stat c-flame ${S.streak?'':'dim'}" id="stStreak" title="Day streak">${I.flame}<span>${S.streak}</span></button>
      <button class="stat c-gem" id="stGems" title="Talents">${I.gem}<span>${S.gems}</span></button>
      <button class="stat c-heart" id="stHearts" title="Hearts">${I.heart}<span>${S.hearts}</span></button>
    </div></div></header>
  <main class="main" id="main"></main>
  <nav class="tabs"><div class="tabs-in">
    ${[['learn','Learn',I.book],['review','Practice',I.bolt],['league','League',`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21v-4M7 4c-3 3-3.5 8-.5 11.5S12 18 12 18M17 4c3 3 3.5 8 .5 11.5S12 18 12 18"/><path d="M5.2 8.5 3 7.6M4.8 12.3 2.6 12.6M6.5 15.8l-1.7 1.5M18.8 8.5l2.2-.9M19.2 12.3l2.2.3M17.5 15.8l1.7 1.5"/><circle cx="12" cy="9" r="2.6"/></svg>`],['bible','Bible',I.bible]].map(([k,l,ic])=>{const n=k==='review'?due+memDue().length:0;return `<button class="tab ${tab===k?'on':''}" data-tab="${k}">${ic}${l}${n?`<span class="dot">${n}</span>`:''}</button>`}).join('')}
  </div></nav>`;
  $$('.tab').forEach(b=>b.onclick=()=>{if(b.dataset.tab==='learn')learnView=null;tab=b.dataset.tab;render();scrollTo(0,0)});
  $('#logoBtn').onclick=()=>{SFX.tap();tab='collection';SUB.collection='me';render();scrollTo(0,0)};
  $('#stHearts').onclick=heartsSheet;
  $('#stStreak').onclick=streakPage;
  $('#stGems').onclick=()=>sheet(`<div class="row" style="gap:12px"><span class="c-gem" style="width:48px;flex:none;display:block">${I.gem}</span><h2 style="margin:0">${S.gems} talents</h2></div><p class="sub">In Jesus' parable, a master trusts his servants with talents and praises the ones who put them to work (Matthew 25:14–30). Earn talents from chests, quests and verses you memorize. Spend them on hearts and Mercy Days.</p><p class="sub">Talents are never sold for money.</p><button class="btn block" data-close>Got it</button>`);
  ({learn:renderLearn,review:renderSub,collection:renderSub,profile:renderSub,bible:renderBible,league:renderLeague})[tab]();
}
function barleyMini(){return `<svg class="mascot-mini" width="26" height="26" viewBox="24 0 92 96" aria-hidden="true">${dEars(false)}<ellipse cx="70" cy="58" rx="29" ry="27" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="3"/><ellipse cx="70" cy="79" rx="23" ry="15" fill="var(--d-muzzle)"/>${dMane}<circle cx="59" cy="55" r="6" fill="#fff"/><circle cx="81" cy="55" r="6" fill="#fff"/><circle cx="60" cy="56" r="3.4" fill="#2A2420"/><circle cx="82" cy="56" r="3.4" fill="#2A2420"/></svg>`}

/* ============ LEARN ============ */
/* ============ JOURNEY START: a painted scene for each lesson, with its characters ============ */
const SCENE_OF=id=>(typeof SCENE_X!=='undefined'&&SCENE_X[id])||(typeof GEN!=='undefined'&&GEN.scenes&&GEN.scenes[id])||({1:'nativity',2:'river',3:'lake',4:'mount',5:'wedding',6:'hills',7:'light',8:'upper',9:'golgotha',10:'tomb',
  109:'river',111:'temple',112:'temple',113:'village',114:'nativity',115:'village',116:'village',117:'village',118:'village',119:'village',
  120:'nativity',121:'nativity',122:'temple',123:'star',124:'light',125:'light'})[id]||(id>300&&id<400?lentScene(id):id>100&&id<=110?'prophecy':'hills');
function sceneSVG(k){
  const stars=n=>Array.from({length:n},(_,i)=>{const x=(i*97+31)%400,y=(i*53+11)%120,r=i%3?1.1:1.8;return `<circle class="j-tw" style="animation-delay:${(i%7)*.4}s" cx="${x}" cy="${y}" r="${r}" fill="#FFF7D6"/>`}).join('');
  const sky=(a,b)=>`<defs><linearGradient id="jsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient><radialGradient id="jglow"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="240" fill="url(#jsky)"/>`;
  const sheep=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="0" rx="11" ry="7" fill="#F4F1EA"/><circle cx="-10" cy="-2" r="4" fill="#4A423B"/><path d="M-6 6v5M5 6v5" stroke="#4A423B" stroke-width="2"/></g>`;
  const rays=(x,y,c='#FFF4C8')=>`<g class="j-rays" style="transform-origin:${x}px ${y}px">${Array.from({length:12},(_,i)=>`<path d="M${x} ${y}L${x+Math.cos(i*Math.PI/6)*220} ${y+Math.sin(i*Math.PI/6)*220}L${x+Math.cos(i*Math.PI/6+.12)*220} ${y+Math.sin(i*Math.PI/6+.12)*220}Z" fill="${c}" opacity=".13"/>`).join('')}</g>`;
  const S={
   nativity:sky('#101A3C','#3A4A8C')+stars(40)+rays(300,46)+`<circle cx="300" cy="46" r="26" fill="url(#jglow)"/><path class="j-star" d="M300 30l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" fill="#FFF2B0"/>
     <path d="M0 190Q90 150 190 176T400 168V240H0Z" fill="#26305E"/><path d="M0 214Q120 186 240 206T400 200V240H0Z" fill="#1C2448"/>
     <g transform="translate(250 150)"><path d="M0 40V10L32 -8L64 10V40Z" fill="#6B4A2E"/><path d="M-6 12L32 -12L70 12" stroke="#8A6A3A" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="18" y="16" width="28" height="24" fill="#FFD27A" opacity=".85"/><ellipse cx="32" cy="34" rx="20" ry="6" fill="#FFE9A8" opacity=".7"/></g>`+sheep(90,206,.9)+sheep(122,212,.8),
   river:sky('#9ED4F0','#F6E7C8')+`<circle cx="320" cy="44" r="22" fill="#FFF4C8"/>`+rays(200,0,'#FFFFFF')+`<path d="M0 150Q80 120 160 140T400 128V240H0Z" fill="#D9B98A"/><path d="M0 176Q100 150 210 168T400 160V240H0Z" fill="#C9A06A"/>
     <path d="M-10 214Q90 190 200 206T420 196" stroke="#5FB0D8" stroke-width="22" fill="none"/><path d="M40 206q20-6 40 0M240 202q20-6 40 0" stroke="#BFE6F7" stroke-width="2" fill="none"/>
     <g class="j-dove" transform="translate(200 56)"><path d="M0 0q-14-12-26-4q12 2 18 10zM0 0q14-12 26-4q-12 2-18 10z" fill="#FFFFFF"/><ellipse cx="0" cy="4" rx="7" ry="5" fill="#FFFFFF"/></g>`,
   lake:sky('#FFC9A0','#8FC4E8')+`<circle cx="90" cy="70" r="26" fill="#FFF1C9"/><path d="M0 120Q100 96 200 112T400 104V140H0Z" fill="#7C9A6A"/>
     <rect y="130" width="400" height="110" fill="#4F9CC8"/><path d="M0 150h400M20 176h360M60 204h300" stroke="#8AC6E6" stroke-width="2" opacity=".6"/>
     <g class="j-boat" transform="translate(250 150)"><path d="M-40 0h80l-12 16h-56z" fill="#8A5A2B"/><path d="M0 0V-48" stroke="#5E3E1E" stroke-width="3"/><path d="M2-46L32-6H2z" fill="#F4EBDD"/><path d="M-30 4q-10 20 10 30" stroke="#C9A46B" stroke-width="1.5" fill="none" stroke-dasharray="3 3"/></g>`,
   mount:sky('#8FD0F2','#E9F6FF')+`<circle cx="330" cy="40" r="20" fill="#FFF4C8"/><path d="M0 150Q140 60 280 120T400 140V240H0Z" fill="#7BBF6A"/><path d="M0 190Q160 150 400 176V240H0Z" fill="#5EA352"/>
     ${Array.from({length:22},(_,i)=>`<circle cx="${60+(i*37)%300}" cy="${176+(i*13)%30}" r="3.4" fill="${['#E0794C','#2F7FB8','#F3B12B','#9A5CE0','#C8643B'][i%5]}"/>`).join('')}
     ${Array.from({length:9},(_,i)=>`<g transform="translate(${30+i*44} ${222+(i%2)*6})"><circle r="3" fill="#FFFFFF"/><circle r="1.4" fill="#F3B12B"/></g>`).join('')}
     <path class="j-bird" d="M80 60q6-6 12 0q6-6 12 0" stroke="#2A2420" stroke-width="2" fill="none"/>`,
   wedding:sky('#2A1F4A','#7A4A7A')+stars(22)+`${[60,140,220,300].map((x,i)=>`<g class="j-lantern" style="animation-delay:${i*.3}s"><path d="M${x} 0V30" stroke="#C9A46B"/><ellipse cx="${x}" cy="40" rx="9" ry="12" fill="#FFB84D"/><ellipse cx="${x}" cy="40" rx="16" ry="18" fill="#FFB84D" opacity=".25"/></g>`).join('')}
     <rect y="170" width="400" height="70" fill="#5A3A2A"/>${[0,1,2,3,4,5].map(i=>`<g transform="translate(${70+i*52} 132)"><path d="M-14 0h28l-4 46h-20z" fill="#C9B8A0" stroke="#8A7A62" stroke-width="2"/><ellipse cx="0" cy="0" rx="14" ry="4" fill="#7A2E4A"/></g>`).join('')}`,
   hills:sky('#FFB37A','#FFE3B8')+`<circle cx="200" cy="150" r="40" fill="#FFF0C8"/><path d="M0 160Q80 110 170 150T400 130V240H0Z" fill="#8DBF6A"/><path d="M0 196Q120 160 260 188T400 180V240H0Z" fill="#6DA552"/>`+sheep(70,184,.9)+sheep(104,192,.8)+sheep(136,186,.85)+sheep(330,138,.7)+`<path d="M300 236Q330 190 330 142" stroke="#C9A46B" stroke-width="3" stroke-dasharray="4 5" fill="none"/>`,
   light:sky('#0E1830','#22355E')+stars(26)+rays(200,120)+`<circle cx="200" cy="120" r="60" fill="url(#jglow)"/><g transform="translate(200 126)"><path d="M-30 6c0-10 14-14 30-14h22l-8 12c-4 6-14 8-24 8-12 0-20-2-20-6z" fill="#C98A2E"/><path class="j-flame" d="M18-14c-5-8-3-16 3-22 1 8 8 11 6 19-1 3-5 5-9 3z" fill="#FFB84D"/></g>
     <path d="M0 240C40 200 30 160 70 150M400 240C360 200 370 160 330 150" stroke="#3E7A3A" stroke-width="6" fill="none"/>${[[54,166],[40,190],[346,166],[360,190]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle r="5" fill="#7B3FA0"/><circle cx="6" cy="4" r="5" fill="#6B2E90"/><circle cx="-2" cy="9" r="5" fill="#7B3FA0"/></g>`).join('')}`,
   upper:sky('#3A2416','#6B3E22')+`<rect x="150" y="22" width="100" height="80" rx="50" fill="#1A2448"/>`+`<circle cx="226" cy="48" r="10" fill="#F4EBDD"/>${stars(6).replace(/cx="(\d+)"/g,(m,x)=>`cx="${155+(+x%90)}"`).replace(/cy="(\d+)"/g,(m,y)=>`cy="${30+(+y%60)}"`)}
     <rect y="170" width="400" height="70" fill="#4A2E1C"/><rect x="60" y="160" width="280" height="22" rx="6" fill="#8A5A2B"/>
     <g transform="translate(170 150)"><ellipse cx="0" cy="8" rx="18" ry="6" fill="#E3C38A"/><path d="M-12 6q12-12 24 0" fill="#D9A45A"/></g><g transform="translate(232 140)"><path d="M-8 0h16l-3 14h-10z" fill="#B23A3A"/><rect x="-2" y="14" width="4" height="8" fill="#C9A46B"/><ellipse cx="0" cy="23" rx="8" ry="2.5" fill="#C9A46B"/></g>
     ${[90,310].map((x,i)=>`<g class="j-lantern" style="animation-delay:${i*.5}s"><ellipse cx="${x}" cy="150" rx="10" ry="4" fill="#C98A2E"/><path d="M${x+8} 146c-3-5-1-9 2-12 0 4 4 6 3 10-1 2-3 3-5 2z" fill="#FFB84D"/><circle cx="${x+9}" cy="140" r="14" fill="#FFB84D" opacity=".18"/></g>`).join('')}`,
   golgotha:sky('#2B1B3A','#9A4A4A')+`<path class="j-cloud" d="M-20 50q40-20 80 0q30-24 70 0q40-16 80 4" stroke="#3A2440" stroke-width="16" fill="none" stroke-linecap="round" opacity=".8"/>`+rays(200,90,'#FFD9A0')+`
     <path d="M250 196V170h20v-10h16v10h24v26z" fill="#4A2E3A" opacity=".8"/><path d="M290 196V176h14v-8h10v8h20v20z" fill="#3E2632" opacity=".8"/>
     <path d="M0 240V200Q110 120 200 120T400 200V240Z" fill="#3A2A2A"/>
     <g fill="#1E1418"><rect x="196" y="58" width="8" height="66"/><rect x="180" y="72" width="40" height="7"/><rect x="138" y="94" width="6" height="40"/><rect x="128" y="102" width="26" height="5"/><rect x="256" y="94" width="6" height="40"/><rect x="246" y="102" width="26" height="5"/></g>`,
   tomb:sky('#FFB27A','#FFE7B0')+`<circle cx="120" cy="150" r="34" fill="#FFF4C8"/>`+rays(250,150,'#FFFFFF')+`<path d="M0 170Q120 140 240 158T400 150V240H0Z" fill="#8CC06A"/>
     <path d="M200 200V140Q200 96 250 96T300 140V200Z" fill="#9A8A7A"/><ellipse cx="250" cy="170" rx="22" ry="30" fill="#2A2420"/><ellipse cx="250" cy="170" rx="18" ry="26" fill="url(#jglow)"/><circle cx="322" cy="182" r="26" fill="#B0A090" stroke="#8A7A6A" stroke-width="3"/>
     ${[[40,206,'#F28B8B'],[70,214,'#FFFFFF'],[100,204,'#F3B12B'],[350,214,'#FFFFFF'],[380,206,'#F28B8B']].map(([x,y,c])=>`<g transform="translate(${x} ${y})"><path d="M0 0v12" stroke="#3E7A3A" stroke-width="2"/><circle r="4" fill="${c}"/></g>`).join('')}`,
   prophecy:sky('#1A1430','#3E2E5E')+stars(36)+`<circle cx="200" cy="118" r="70" fill="url(#jglow)" opacity=".7"/>
     <g transform="translate(200 150)"><rect x="-90" y="-26" width="180" height="52" rx="6" fill="#F3E7C8"/><rect x="-100" y="-32" width="16" height="64" rx="8" fill="#C9A46B"/><rect x="84" y="-32" width="16" height="64" rx="8" fill="#C9A46B"/>${[-14,-4,6,16].map(y=>`<path d="M-70 ${y}h${110+(y%7)}" stroke="#A8864E" stroke-width="2"/>`).join('')}</g>
     <path d="M0 220Q200 196 400 220V240H0Z" fill="#120E22"/>`,
   temple:sky('#F6D9A0','#FFF2D6')+`<circle cx="70" cy="50" r="22" fill="#FFF4C8"/><rect x="80" y="86" width="240" height="20" fill="#E3C38A"/><path d="M70 86L200 46L330 86Z" fill="#D9B070"/>
     ${[100,140,180,220,260,300].map(x=>`<rect x="${x-7}" y="106" width="14" height="94" fill="#F1E2C0" stroke="#C9A46B" stroke-width="2"/>`).join('')}<rect x="70" y="200" width="260" height="14" fill="#C9A46B"/><rect y="214" width="400" height="26" fill="#B89A6A"/>
     <g class="j-smoke"><path d="M200 190q-8-14 0-28q8-14 0-28" stroke="#FFFFFF" stroke-width="4" fill="none" opacity=".6"/></g><path d="M192 200h16l-3-10h-10z" fill="#B97A0C"/>`,
   village:sky('#2E3A6E','#E8A06A')+stars(14)+`<circle cx="320" cy="60" r="14" fill="#FFF1C9"/><path d="M0 180Q200 150 400 176V240H0Z" fill="#5A4A3E"/>
     ${[[60,140,70,44],[150,128,80,56],[250,144,64,40],[320,136,60,48]].map(([x,y,w,hh],i)=>`<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#C9A47A"/><rect x="${x-3}" y="${y-6}" width="${w+6}" height="7" fill="#8A6A4A"/><rect class="j-window" style="animation-delay:${i*.6}s" x="${x+w/2-8}" y="${y+12}" width="16" height="14" fill="#FFD27A"/>`).join('')}
     <path d="M30 240q10-40 0-70q14 10 20 20q6-30 26-36q-8 22 0 40" fill="#3E5A3A"/>`,
   star:sky('#0E1530','#3A2E5E')+stars(44)+rays(280,40)+`<circle cx="280" cy="40" r="30" fill="url(#jglow)"/><path class="j-star" d="M280 22l5 13 13 5-13 5-5 13-5-13-13-5 13-5z" fill="#FFF2B0"/>
     <path d="M0 196Q100 168 200 186T400 176V240H0Z" fill="#C9A06A"/><path d="M0 220Q140 200 400 214V240H0Z" fill="#B88A54"/>
     ${[[80,186],[130,190],[180,188]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.8)" fill="#3A2416"><ellipse cx="0" cy="-14" rx="18" ry="9"/><circle cx="2" cy="-24" r="7"/><path d="M14 -16q10-14 8-24h5q2 14-8 26z"/><rect x="18" y="-46" width="8" height="8" rx="3"/><path d="M-12-8v14M-4-8v14M6-8v14M14-8v14" stroke="#3A2416" stroke-width="3"/></g>`).join('')}`,
   creation:sky('#05081C','#2A2060')+stars(50)+rays(200,120,'#FFE9A8')+`<circle cx="200" cy="120" r="80" fill="url(#jglow)"/><circle cx="200" cy="120" r="18" fill="#FFF4C8"/>
     <g class="j-cloud"><path d="M0 200Q100 170 200 196T400 188V240H0Z" fill="#1E3A6E"/><path d="M0 222Q120 204 260 218T400 214V240H0Z" fill="#2E5A8E"/></g>
     <circle cx="70" cy="60" r="12" fill="#E8E2CC"/><circle cx="76" cy="56" r="11" fill="#1A1A40"/>
     <path d="M60 210q8-4 16 0M300 222q10-5 20 0" stroke="#8FC7E0" stroke-width="2" fill="none"/>`,
   garden:sky('#BFE6F7','#F2FBE8')+`<circle cx="330" cy="46" r="22" fill="#FFF4C8"/><path d="M0 160Q100 130 200 150T400 140V240H0Z" fill="#7BC06A"/><path d="M0 200Q140 170 400 194V240H0Z" fill="#5AA852"/>
     <path d="M-10 226Q100 210 200 222T410 214" stroke="#6FB3D2" stroke-width="10" fill="none"/>
     <g transform="translate(200 150)"><rect x="-6" y="-10" width="12" height="56" fill="#7A5232"/><circle cy="-34" r="40" fill="#3E8A4A"/><circle cx="-26" cy="-20" r="22" fill="#4E9A52"/><circle cx="26" cy="-22" r="22" fill="#4E9A52"/>
       ${[[-20,-40],[14,-46],[-30,-14],[28,-16],[0,-22],[8,-60]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="4.5" fill="#E0484A"/>`).join('')}</g>
     ${[[60,176],[96,186],[310,182],[350,190]].map(([x,y],i)=>`<g transform="translate(${x} ${y})"><path d="M0 0v12" stroke="#3E7A3A" stroke-width="2"/><circle r="4" fill="${['#F28B8B','#FFFFFF','#F3B12B','#B08CF0'][i]}"/></g>`).join('')}
     <path class="j-bird" d="M90 70q6-6 12 0q6-6 12 0" stroke="#2A2420" stroke-width="2" fill="none"/>`,
   flood:sky('#5A6A8A','#C8D6E6')+`<path d="M60 90q60-60 120-10" stroke="#E0484A" stroke-width="7" fill="none" opacity=".75"/><path d="M60 98q60-60 120-10" stroke="#F3B12B" stroke-width="7" fill="none" opacity=".75"/><path d="M60 106q60-60 120-10" stroke="#3E8A5A" stroke-width="7" fill="none" opacity=".75"/><path d="M60 114q60-60 120-10" stroke="#2F5FA8" stroke-width="7" fill="none" opacity=".75"/><path d="M60 122q60-60 120-10" stroke="#7B3FA0" stroke-width="7" fill="none" opacity=".75"/>
     <rect y="160" width="400" height="80" fill="#3A6E9A"/><path d="M0 172q25-8 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" stroke="#8AC6E6" stroke-width="3" fill="none"/>
     <g class="j-boat" transform="translate(240 150)"><path d="M-70 0h140l-18 26h-104z" fill="#7A4E26"/><rect x="-44" y="-24" width="88" height="24" fill="#9A6A3A"/><path d="M-50-24L0-44L50-24Z" fill="#6A421E"/><rect x="-6" y="-16" width="12" height="12" fill="#FFD27A"/></g>
     <g class="j-dove" transform="translate(120 60)"><path d="M0 0q-14-12-26-4q12 2 18 10zM0 0q14-12 26-4q-12 2-18 10z" fill="#FFFFFF"/><ellipse cx="0" cy="4" rx="7" ry="5" fill="#FFFFFF"/><path d="M6 6q8 2 10 8" stroke="#3E8A4A" stroke-width="2" fill="none"/></g>`,
   babel:sky('#E8A06A','#FFE3B8')+`<circle cx="70" cy="60" r="22" fill="#FFF4C8"/><path d="M0 196Q200 176 400 196V240H0Z" fill="#C9A06A"/>
     <g transform="translate(220 0)">${[0,1,2,3,4,5].map(i=>`<rect x="${-70+i*11}" y="${190-(i+1)*26}" width="${140-i*22}" height="26" fill="${i%2?'#B9875A':'#C99868'}" stroke="#8A6A4A" stroke-width="2"/>`).join('')}
       <path d="M-70 190L-4 34" stroke="#8A6A4A" stroke-width="2" stroke-dasharray="4 4"/><rect x="-6" y="18" width="12" height="16" fill="#8A6A4A" opacity=".6"/></g>
     ${[[60,196],[90,200],[330,198]].map(([x,y])=>`<g transform="translate(${x} ${y})"><circle cy="-22" r="5" fill="#6B4A2E"/><path d="M-5-16h10l2 16h-14z" fill="#8A5A3A"/></g>`).join('')}`,
   tent:sky('#0E1530','#2E2A5E')+stars(60)+`<circle cx="320" cy="40" r="12" fill="#FFF1C9"/>
     <path d="M0 196Q200 172 400 196V240H0Z" fill="#7A5A3A"/>
     <g transform="translate(130 160)"><path d="M-50 40L0-20L50 40Z" fill="#9A6A3A"/><path d="M0-20V40" stroke="#5E3E1E" stroke-width="3"/><path d="M-12 40L0 8L12 40Z" fill="#FFD27A" opacity=".85"/></g>
     <g transform="translate(270 196)"><circle cy="-30" r="7" fill="#4A3A2A"/><path d="M-8-22h16l4 22h-24z" fill="#6A4A2E"/><path d="M6-30l14-16" stroke="#4A3A2A" stroke-width="3"/></g>`,
   well:sky('#FFC97A','#FFF0D0')+`<circle cx="320" cy="60" r="24" fill="#FFF4C8"/><path d="M0 170Q200 146 400 170V240H0Z" fill="#D9B98A"/>
     <g transform="translate(200 176)"><ellipse cx="0" cy="0" rx="44" ry="12" fill="#8A7A6A"/><rect x="-44" y="0" width="88" height="34" fill="#A8988A"/><ellipse cx="0" cy="0" rx="34" ry="8" fill="#3A5A7A"/><path d="M-30-40v40M30-40v40M-36-40h72" stroke="#6B4A2E" stroke-width="5"/><path d="M0-40v30" stroke="#C9A46B" stroke-width="2"/></g>
     ${[[70,176],[110,182]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.75)" fill="#8A6A4A"><ellipse cx="0" cy="-14" rx="18" ry="9"/><circle cx="2" cy="-24" r="7"/><path d="M14 -16q10-14 8-24h5q2 14-8 26z"/><path d="M-12-8v14M-4-8v14M6-8v14M14-8v14" stroke="#8A6A4A" stroke-width="3"/></g>`).join('')}
     <path d="M320 236q10-40 0-70q14 10 20 20q6-30 26-36q-8 22 0 40" fill="#5E8A3A"/>`,
   ladder:sky('#0E1530','#3A2E6E')+stars(40)+rays(220,0,'#FFF4C8')+`<circle cx="220" cy="10" r="60" fill="url(#jglow)"/>
     <g transform="translate(200 0) rotate(8)"><path d="M-14 0V220M14 0V220" stroke="#FFE9A8" stroke-width="4" opacity=".9"/>${Array.from({length:12},(_,i)=>`<path d="M-14 ${10+i*18}h28" stroke="#FFE9A8" stroke-width="3" opacity=".85"/>`).join('')}
       ${[30,90,150].map((y,i)=>`<circle class="j-tw" style="animation-delay:${i*.5}s" cx="${i%2?8:-6}" cy="${y}" r="6" fill="#FFF7D6"/>`).join('')}</g>
     <path d="M0 210Q200 190 400 210V240H0Z" fill="#2A2040"/><g transform="translate(120 206)"><ellipse rx="18" ry="6" fill="#6A6A7A"/><ellipse cx="34" cy="2" rx="24" ry="6" fill="#4A3A5A"/></g>`,
   egypt:sky('#F6C97A','#FFF0D0')+`<circle cx="80" cy="56" r="26" fill="#FFF4C8"/>
     <path d="M190 190L260 70L330 190Z" fill="#E0B870"/><path d="M260 70L330 190H280Z" fill="#C99858"/><path d="M110 190L160 110L210 190Z" fill="#E8C480"/><path d="M160 110L210 190H180Z" fill="#CFA060"/>
     <rect y="186" width="400" height="20" fill="#D9B070"/><path d="M-10 222Q100 206 200 218T410 212" stroke="#4F9CC8" stroke-width="18" fill="none"/>
     <g transform="translate(40 190)">${[0,1,2].map(i=>`<path d="M${i*12} 0q-4-24 4-40M${i*12} -40q-10-4-14 4M${i*12} -40q10-4 14 4" stroke="#5E8A3A" stroke-width="3" fill="none"/>`).join('')}</g>`,
   desert:sky('#FF9A6A','#FFE3B8')+`<circle cx="200" cy="140" r="44" fill="#FFF0C8"/><path d="M0 170Q100 140 200 166T400 156V240H0Z" fill="#E0A868"/><path d="M0 206Q140 180 400 202V240H0Z" fill="#C98A4E"/>
     ${[[90,196],[140,202],[190,198]].map(([x,y])=>`<g transform="translate(${x} ${y}) scale(.8)" fill="#5A3A22"><ellipse cx="0" cy="-14" rx="18" ry="9"/><circle cx="2" cy="-24" r="7"/><path d="M14 -16q10-14 8-24h5q2 14-8 26z"/><path d="M-12-8v14M-4-8v14M6-8v14M14-8v14" stroke="#5A3A22" stroke-width="3"/></g>`).join('')}
     <path d="M230 236Q300 210 380 214" stroke="#B87A3E" stroke-width="3" stroke-dasharray="4 5" fill="none"/>`,
   storm:sky('#1A2230','#4A5A6E')+`<path class="j-cloud" d="M-20 40q40-24 90 0q30-26 80 0q40-20 90 2q30-18 90 0" stroke="#2A3240" stroke-width="22" fill="none" stroke-linecap="round"/>
     <path d="M300 20l-12 30h10l-14 30" stroke="#FFF2B0" stroke-width="3" fill="none" class="j-tw"/>
     <rect y="140" width="400" height="100" fill="#26506E"/>
     ${[150,176,204].map((y,i)=>`<path d="M0 ${y}${Array.from({length:10},(_,k)=>`q20 -${10-i*2} 40 0`).join('')}" stroke="#8AB8D6" stroke-width="3" fill="none" opacity=".7"/>`).join('')}
     <g class="j-boat" transform="translate(290 146) rotate(-8)"><path d="M-40 0h80l-12 16h-56z" fill="#6A4A2B"/><path d="M0 0V-44" stroke="#4E2E1E" stroke-width="3"/><path d="M2-42L26-8H2z" fill="#C8C0B0"/></g>
     <g transform="translate(110 150)" opacity=".9"><circle r="34" fill="url(#jglow)"/></g>`,
   passover:sky('#0B1030','#2A2350')+stars(26)+`<circle cx="334" cy="44" r="16" fill="#F4EBC8" opacity=".9"/>
     <rect y="192" width="400" height="48" fill="#2B2230"/>
     <g transform="translate(150 82)"><rect width="150" height="112" fill="#B89A72"/><rect x="-8" y="-10" width="166" height="14" fill="#8A6A48"/>
       <circle cx="75" cy="72" r="70" fill="url(#jglow)" opacity=".55"/><rect x="52" y="36" width="46" height="76" fill="#FFCF7A"/>
       <path d="M46 28h58v9H46z" fill="#A3231F"/><rect x="45" y="37" width="7" height="75" fill="#A3231F" opacity=".85"/><rect x="98" y="37" width="7" height="75" fill="#A3231F" opacity=".85"/>
       <rect x="12" y="30" width="22" height="20" fill="#3A2A40"/><rect x="116" y="30" width="22" height="20" fill="#3A2A40"/></g>
     <g transform="translate(92 198)"><ellipse rx="22" ry="13" fill="#F4F0E6"/><circle cx="21" cy="-8" r="8" fill="#F4F0E6"/><circle cx="24" cy="-9" r="1.4" fill="#333"/><rect x="-14" y="9" width="4" height="12" fill="#5A4A3A"/><rect x="10" y="9" width="4" height="12" fill="#5A4A3A"/></g>`,
   redsea:sky('#5FA8D8','#CFE8F2')+`<rect y="140" width="400" height="100" fill="#D9C08A"/>
     <path d="M0 30C70 40 130 60 160 240H0z" fill="#1F5F8B"/><path d="M0 70C60 80 112 96 134 240H0z" fill="#2F7FB0" opacity=".85"/>
     <path d="M400 30C330 40 270 60 240 240H400z" fill="#1F5F8B"/><path d="M400 70C340 80 288 96 266 240H400z" fill="#2F7FB0" opacity=".85"/>
     ${[60,100,140].map((y,i)=>`<path d="M${10+i*8} ${y}q20-8 40 0" stroke="#BFE3F5" stroke-width="3" fill="none" opacity=".7"/><path d="M${350-i*8} ${y}q20-8 40 0" stroke="#BFE3F5" stroke-width="3" fill="none" opacity=".7"/>`).join('')}
     <path d="M200 8q-16 34 0 66q16 32 0 64" stroke="#FFFFFF" stroke-width="20" opacity=".55" fill="none" stroke-linecap="round"/>
     ${[[186,226,1,'#8A3B2E'],[214,214,.9,'#3F6A8F'],[194,198,.8,'#6F8F4E'],[208,184,.7,'#C08A3E'],[198,170,.6,'#7B2E3A'],[204,158,.5,'#3F4F7A']].map(([x,y,s,c])=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-18" r="5" fill="#B07A50"/><path d="M-6 -13h12l4 16h-20z" fill="${c}"/></g>`).join('')}`,
   sinai:sky('#241E3A','#6A4A5A')+`<g opacity=".8">${[[150,78,40],[200,66,52],[252,80,40],[178,92,34],[228,94,34]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#5A5268"/>`).join('')}</g>
     <path d="M30 240L200 70L370 240z" fill="#4A3A3A"/><path d="M120 240L200 70L252 150L310 240z" fill="#5C4842"/>
     <path class="j-flame" d="M200 64c-22-12-16-44 0-58 4 20 26 24 18 48-4 7-11 11-18 10z" fill="#FF8A2A"/><path class="j-flame" d="M198 64c-9-7-7-22 4-29 2 11 11 15 7 24z" fill="#FFE08A"/>
     <path class="j-tw" d="M306 14l-14 30h12l-16 34" stroke="#FFF3B0" stroke-width="3" fill="none"/><path class="j-tw" style="animation-delay:1.3s" d="M96 24l-10 22h9l-12 26" stroke="#FFF3B0" stroke-width="3" fill="none"/>
     <rect y="214" width="400" height="26" fill="#3A2E2A"/>${[30,70,330,370].map(x=>`<path d="M${x-14} 222l14-18 14 18z" fill="#C8B48A"/>`).join('')}`,
   tabernacle:sky('#F2B66A','#F7DFA8')+`<rect y="172" width="400" height="68" fill="#D8B577"/>
     <g opacity=".85">${[[210,62,26],[210,40,22],[210,20,18]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`).join('')}</g>
     <rect x="60" y="150" width="280" height="36" fill="#F4F0E4"/>${Array.from({length:15},(_,i)=>`<rect x="${60+i*20-1}" y="146" width="3" height="42" fill="#A88A5A"/>`).join('')}
     <path d="M166 150v-44h92v44z" fill="#6A3A2A"/><path d="M160 108l52-20 52 20z" fill="#4A2A20"/>
     <rect x="190" y="160" width="10" height="26" fill="#2F4F9A"/><rect x="200" y="160" width="10" height="26" fill="#6A3A8A"/><rect x="210" y="160" width="10" height="26" fill="#B5302A"/><rect x="220" y="160" width="10" height="26" fill="#F4F0E4"/>
     ${[24,52,348,376].map(x=>`<path d="M${x-14} 214l14-18 14 18z" fill="#B89A62"/>`).join('')}`,
   courtyard:sky('#0C1020','#24203A')+stars(18)+`<path d="M0 60h400v120H0z" fill="#2E2838"/>${[40,120,200,280,360].map(x=>`<rect x="${x-10}" y="60" width="20" height="120" fill="#3A3346"/>`).join('')}
     <rect y="176" width="400" height="64" fill="#3A2E28"/>
     <g transform="translate(200 196)"><circle r="70" fill="#FF9A3A" opacity=".14"/><circle r="40" fill="#FFB84D" opacity=".2"/>
       <path d="M-22 10h44M-18 4l36 10M18 4l-36 10" stroke="#5A3A22" stroke-width="5" stroke-linecap="round"/>
       <path class="j-flame" d="M0 4c-14-8-10-26 0-36 2 12 14 16 10 30-2 4-6 7-10 6z" fill="#FFB84D"/><path class="j-flame" d="M-2 4c-6-4-4-14 2-18 2 8 6 10 4 16z" fill="#FFF0A8"/></g>`
  };
  const kk=S[k]?k:'hills';return `<svg class="j-scene-svg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${S[kk].replace(/jsky/g,'jsky-'+kk).replace(/jglow/g,'jglow-'+kk)}</svg>`;
}
function journeyCast(id){const ids=Object.keys(PROFILES).filter(k=>PROFILES[k].lv.includes(id));const pr={legendary:0,epic:1,rare:2,common:3};return ids.sort((a,b)=>pr[CHARS.find(c=>c.id===a).r]-pr[CHARS.find(c=>c.id===b).r]).slice(0,3)}
function openJourney(id){
  const Lv=levelOf(id),done=S.done.includes(id),cast=journeyCast(id),k=SCENE_OF(id);
  const old=$('#journey');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay journey';ov.id='journey';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow=''};
  const items=Lv.items||[],nq=items.filter(i=>!['read','respond','persp','step'].includes(i.t)).length;
  const has=t=>items.some(i=>i.t===t)||(t==='read'&&READS[id]);
  const steps=[has('read')&&['Read the passage',I.book],[`${nq} questions`,I.bolt],has('step')&&['Step into the story',I.user],has('map')&&['Map',I.star],has('order')&&['Timeline',I.repeat],RESPONDS[id]&&['Respond and pray',I.heart]].filter(Boolean);
  const pos=cast.length===1?[50]:cast.length===2?[34,66]:[22,50,78];
  const label=id>=500?`${TRACK_NAMES[trackOf(id)]||''} · Lesson ${trackLevels(trackOf(id)).indexOf(id)+1}`:id>300?`Lent · Day ${Lv.day}`:id>200?`Genesis · Lesson ${id-200} · ${Lv.tier||''}`:id>100?`Advent · Day ${Lv.day}`:`Lesson ${id} · ${Lv.tier}`;
  ov.innerHTML=`<div class="j-scene s-${k}">${sceneSVG(k)}
     <div class="j-cast">${cast.map((c,i)=>`<div class="j-ch" style="left:${pos[i]}%;animation-delay:${.35+i*.18}s">${charFull(c,'')}</div>`).join('')}${cast.length?'':`<div class="j-ch" style="left:50%;animation-delay:.35s">${barley('','happy')}</div>`}</div>
     <button class="x j-x" id="jx" aria-label="Close">${I.x}</button>
     <div class="j-fade"></div></div>
   <div class="j-body">
     <span class="j-tag">${esc(label)}</span>
     <h1 class="j-title">${esc(Lv.title)}</h1>
     <p class="j-sub">${esc(Lv.sub||'')}</p>
     ${cast.length?`<div class="j-meet"><span class="label">You'll meet</span><div class="j-meet-row">${cast.map(c=>`<button class="j-who" data-id="${c}">${charMedal(c)}<span>${esc(charName(c))}</span></button>`).join('')}</div></div>`:''}
     ${(Lv.verses||[]).length?`<div class="verse-row j-verse"><span class="label">Memory verse</span>${Lv.verses.map(r=>`<div class="ref">${r}</div><p>${esc(VERSES[r]||memText(r))}</p>`).join('')}</div>`:''}
     ${done?(()=>{const x=mastery(id);return `<div class="panel"><div class="row" style="justify-content:space-between"><span class="label">Mastery</span><b>${x.m}/${x.n}</b></div><div class="xpbar" style="margin-top:6px"><i style="width:${x.n?x.m/x.n*100:0}%;background:${x.m===x.n?'var(--gold)':'var(--primary)'}"></i></div></div>`})():''}
     ${done&&dueCount(id)?`<button class="btn gold block" id="jrev">Review ${dueCount(id)} due card${dueCount(id)>1?'s':''}</button>`:''}
     <button class="btn block j-go" id="jgo"><span>${done?'Walk this journey again':'Begin the journey'}</span></button>
   </div>`;
  if(typeof SND!=='undefined')SND.play('open',.3);
  $('#jx').onclick=()=>{close();SFX.tap()};
  $$('.j-who',ov).forEach(b=>b.onclick=()=>{if(!S.cards[b.dataset.id])return toast('Find this character in chests to meet them.');openProfile(b.dataset.id)});
  const rv=$('#jrev');if(rv)rv.onclick=()=>{close();startReview(id)};
  $('#jgo').onclick=()=>{close();if(S.hearts<=0)return heartsSheet();startLesson({level:id})};
}

function levelSheet(id){
  const L=levelOf(id);
  if(!unlocked(id)) return sheet(`<span class="label">Locked</span><h2>${esc(L.title)}</h2><p class="sub">${id>300&&id<400?lentLockText(id):id===201?'Finish Unit 1 of Life of Jesus to open Genesis.':id>100&&id<200?advLockText(id):`Finish “${esc(levelOf(id-1).title)}” to unlock this lesson.`}</p><button class="btn block" data-close>OK</button>`);
  return openJourney(id);
  const done=S.done.includes(id);
  sheet(`<span class="label">Lesson ${id} · ${L.tier}</span><h2 style="margin:4px 0">${esc(L.title)}</h2><p class="sub">${esc(L.sub)}</p>
   <div class="verse-row" style="margin-bottom:16px"><span class="label">Memory verse</span>${L.verses.map(r=>`<div class="ref">${r}</div><p>${esc(VERSES[r])}</p>`).join('')}</div>
   ${done?(()=>{const x=mastery(id);return `<div class="panel" style="margin-bottom:16px"><div class="row" style="justify-content:space-between"><span class="label">Mastery</span><b>${x.m}/${x.n}</b></div><div class="xpbar" style="margin-top:6px"><i style="width:${x.n?x.m/x.n*100:0}%;background:${x.m===x.n?'var(--gold)':'var(--primary)'}"></i></div><small style="display:block;margin-top:6px;color:var(--muted);font-weight:700;font-size:13px">A question counts as mastered after you get it right on 3 different days.</small></div>`})():''}
   <div class="list">${done&&dueCount(id)?`<button class="btn gold block" id="rvl">Review ${dueCount(id)} due card${dueCount(id)>1?'s':''}</button>`:''}
   <button class="btn ${done?'ghost':''} block" id="go">${done?'Replay the whole lesson':'Start lesson'}</button></div>`, s=>{
    const rvl=$('#rvl',s); if(rvl)rvl.onclick=()=>{closeSheet();startReview(id)};
    $('#go',s).onclick=()=>{closeSheet();if(S.hearts<=0)return heartsSheet();startLesson({level:id})};
  });
}
function openTracks(){openWorlds()}
function heartsSheet(){
  sheet(`<div class="row"><span class="c-heart" style="width:56px">${I.heart}</span><div><h2>${S.hearts} of 5 hearts</h2><p class="sub" style="margin:0">You lose a heart for each wrong answer. Reviews never cost hearts and earn one back.</p></div></div><br>
  <div class="list"><button class="btn block" id="hReview">Review to earn a heart</button><button class="btn ghost block" id="hRefill" ${S.hearts>=5?'disabled':''}>Refill hearts · ${I.gem.replace('<svg','<svg width="18" height="18"')} 350</button></div>`, s=>{
    $('#hReview',s).onclick=()=>{closeSheet();startReview()};
    $('#hRefill',s).onclick=()=>{if(S.gems<350)return toast('Not enough talents yet. Open chests to earn more.');S.gems-=350;S.hearts=5;save();closeSheet();render();toast('Hearts refilled')};
  });
}

