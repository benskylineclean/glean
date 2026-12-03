/* ============ LEARN HOME: Start here + three path cards; each path gets its own page ============ */
let learnView=null;
const PATH_META={
 events:{t:'Story',d:'The Bible’s big story in 8 acts'},
 books:{t:'Books',d:'All 66 books, in order'},
 beliefs:{t:'Beliefs',d:'What we believe, and why it’s true'}};
function pathKey(p){return p==='books'?(BOOK_TRACK[curBook()]||'genesis'):p==='beliefs'?curBelief():(STORY_TRACKS().includes(S.track)?S.track:'creation')}
function pathNow(p,k){return p==='books'?`${appName(curBook())} · Book ${bookIdx(curBook())+1} of 66`:p==='beliefs'?`${TRACK_NAMES[k]}${caseClosed(k)?' · case closed':''}`:(()=>{const t=TRACKS.find(x=>x.play===k);return t?`${t.era}: ${t.name}`:TRACK_NAMES[k]})()}
function pathArt(p,k){
  if(p==='events'){const f=trackLevels(k).find(i=>!S.done.includes(i))||trackLevels(k)[0];return sceneSVG(SCENE_OF(f))}
  if(p==='books')return `<span class="pa-books">${BOOK_SECTIONS.map(s=>`<i style="background:${s[3]};height:${54+((s[1]*7)%30)}%"></i>`).join('')}</span>`;
  return `<span class="pa-cork"><i style="left:12%;top:16%;--r:-6deg"></i><i style="left:56%;top:12%;--r:5deg"></i><i style="left:30%;top:54%;--r:3deg"></i><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M26 22 L50 70 L74 20" stroke="#D63A3A" stroke-width="2" fill="none" vector-effect="non-scaling-stroke"/></svg></span>`;
}
function pathCard(p){const k=pathKey(p),lv=trackLevels(k),dn=lv.filter(i=>S.done.includes(i)).length,M=PATH_META[p];
  return `<button class="pcard p-${p} ${curPath()===p?'last':''}" data-go="${p}"><span class="pc-art">${pathArt(p,k)}</span><span class="pc-txt"><b>${M.t}</b><small>${esc(M.d)}</small><em>${esc(pathNow(p,k))} · ${dn}/${lv.length}</em></span><span class="pc-arrow" aria-hidden="true">›</span></button>`}
function renderLearn(){if(learnView){S.path=learnView;return renderPathPage()}renderLearnHome()}
function renderLearnHome(){
  const m=$('#main');
  const firstOpen=trackLevels(curTrack()).map(levelOf).find(l=>l&&!S.done.includes(l.id)&&unlocked(l.id));
  m.innerHTML=`${continueCard(firstOpen)}${eventBanners()}
   <span class="label lh-lab">Choose a path</span>
   <div class="pcards">${['events','books','beliefs'].map(pathCard).join('')}</div>
   ${homeExtras(true)}
   ${questsHome()}
   <span class="label lh-lab">Today</span>${todayStrip()}`;
  $('#contGo').onclick=()=>{SFX.tap();const id=+$('#contGo').dataset.level;id?levelSheet(id):openFinale(curTrack())};
  $$('.pcard').forEach(b=>b.onclick=()=>{SFX.tap();const p=b.dataset.go;S.path=p;if(p==='books'&&!S.book)S.book='Genesis';save();learnView=p;render();scrollTo(0,0)});
  bindToday();bindEventBanners();homeBind();
}
function pathHeader(p){const k=curTrack(),lv=trackLevels(k),dn=lv.filter(i=>S.done.includes(i)).length;
  return `<div class="lbar-wrap"><div class="ph-head"><button class="ph-back" id="phBack" aria-label="Back to Learn">‹</button><div class="ph-t"><small>${esc(PATH_META[p].d)}</small><b>${PATH_META[p].t}</b></div><span class="lb-p">${dn}/${lv.length}</span></div></div>`}
function pathChooser(p){
  if(p==='events')return `<div class="pc-row" id="pcRow">${TRACKS.map(t=>`<button class="pchip ${t.play===curTrack()?'on':''} ${t.play?'':'soon'}" data-act="${t.play||''}"><small>${esc(t.era)}</small><b>${esc(t.name)}</b></button>`).join('')}</div><button class="pc-link" id="pcMap">${I.star} See all 8 acts on the island map</button>`;
  if(p==='books'){const b=curBook(),i=bookIdx(b),sec=bookSection(i);
    return `<div class="pc-book" style="--sc:${sec[3]}"><span class="bk-n">${i+1}</span><div class="pc-bt"><b>${esc(appName(b))}</b><small>${BOOKS66[i][1]} chapters · ${esc(sec[0])}</small></div><button class="btn small ghost" id="pcShelf">All 66 books</button></div>`}
  return BELIEF_SHELVES.map(sh=>`<span class="label" style="color:${sh.col}">${esc(sh.n)}</span><div class="pc-row">${sh.topics.map(t=>`<button class="pchip ${t.key&&t.key===curBelief()?'on':''} ${t.key?'':'soon'}" data-topic="${t.key||''}" style="--sc:${sh.col}"><b>${esc(t.n)}</b>${t.key?'':'<small>Coming soon</small>'}</button>`).join('')}</div>`).join('');
}
function bindPathPage(p){
  $('#phBack').onclick=()=>{SFX.tap();learnView=null;render();scrollTo(0,0)};
  $$('.pchip[data-act]').forEach(b=>b.onclick=()=>{const k=b.dataset.act;if(!k)return toast('This act is still being written.');SFX.tap();S.track=k;save();render();scrollTo(0,0)});
  $$('.pchip[data-topic]').forEach(b=>b.onclick=()=>{const k=b.dataset.topic;if(!k)return toast('This topic is still being written.');SFX.tap();S.belief=k;save();render();scrollTo(0,0)});
  const mp=$('#pcMap');if(mp)mp.onclick=()=>{SFX.tap();openWorlds()};
  const sh=$('#pcShelf');if(sh)sh.onclick=()=>{SFX.tap();openShelf()};
  const on=$('.pc-row .pchip.on');if(on)on.scrollIntoView({block:'nearest',inline:'center'});
}

/* ============ LEARN HOME: event banners + daily quests card ============ */
function wreathSVG(lit){const cs=[['#7B3FA0',0],['#7B3FA0',1],['#E77FB0',2],['#7B3FA0',3]];
  return `<svg viewBox="0 0 80 64" aria-hidden="true"><ellipse cx="40" cy="50" rx="34" ry="11" fill="#2E6B3A"/><ellipse cx="40" cy="48" rx="26" ry="7" fill="#3E8A4A"/>
   ${[10,20,32,44].map(()=>'').join('')}${[[14,0],[30,1],[50,2],[66,3]].map(([x,i])=>`<rect x="${x-4}" y="${22+(i%2)*4}" width="8" height="${24-(i%2)*4}" rx="2" fill="${cs[i][0]}"/>${i<lit?`<g class="evb-flame"><ellipse cx="${x}" cy="${17+(i%2)*4}" rx="3.4" ry="5.6" fill="#FFB52E"/><ellipse cx="${x}" cy="${18.5+(i%2)*4}" rx="1.5" ry="2.8" fill="#FFF3B0"/></g>`:''}`).join('')}
   ${[[8,52],[22,58],[40,60],[58,58],[72,52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.6" fill="#D63A3A"/>`).join('')}</svg>`}
function crossSVG(on){return `<svg viewBox="0 0 80 64" aria-hidden="true"><circle cx="40" cy="26" r="24" fill="#FFB27A" opacity="${on?.35:.15}"/><path d="M0 64Q40 40 80 64Z" fill="#3A2028"/><path d="M36 8h8v14h12v8H44v26h-8V30H24v-8h12z" fill="${on?'#FFE38A':'#F4EBDD'}"/></svg>`}
function eventBanners(){
  let h='';const t=dayNum(now());
  if(lentShow()){const dn=LENT_IDS.filter(i=>S.done.includes(i)).length,nx=lentNext(),before=now()<LENT_START&&!S.lentPreview,left=Math.ceil((LENT_START-now())/DAY);
    h+=`<div class="evb lent" data-ev="lent" role="button" tabindex="0"><span class="evb-art">${crossSVG(dn===40)}</span><span class="evb-t"><small>${before?`Starts in ${left} days`:'Lent 2027'}</small><b>Road to the Cross</b><span class="evb-bar"><i style="width:${dn/40*100}%"></i></span><em>${dn} of 40 days walked · Easter is March 28</em></span>
      ${!before&&nx?`<button class="evb-go" data-level="${nx}">${lentDay(nx)==null||lentDay(nx)===t?`Take today’s step · Day ${levelOf(nx).day}`:`Catch up · Day ${levelOf(nx).day}`}</button>`:''}</div>`}
  if(xmasLive())h+=xmasBanner();else if(adventLive()){const a=adv(),dn=ADV_IDS.filter(i=>S.done.includes(i)).length,nx=advNext(),left=Math.ceil((ADVENT_END-now())/DAY);
    const wk=[[1,7],[8,14],[15,21],[22,25]].filter(([s,e])=>ADV_IDS.some(id=>{const d=levelOf(id).day;return d>=s&&d<=e&&S.done.includes(id)})).length;
    h+=`<div class="evb adv" data-ev="advent" role="button" tabindex="0"><span class="evb-art">${wreathSVG(wk)}</span><span class="evb-t"><small>${left>0?`${left} day${left>1?'s':''} to Christmas`:'Merry Christmas!'}</small><b>Advent: The Coming King</b><span class="evb-bar"><i style="width:${dn/25*100}%"></i></span><em>${a.onTime.length} of 25 candles lit on time · ${dn} done</em></span>
      ${nx?`<button class="evb-go" data-level="${nx}">${advDay(nx)==null||advDay(nx)===t?`Light today’s candle · Day ${levelOf(nx).day}`:`Catch up · Day ${levelOf(nx).day}`}</button>`:''}</div>`}
  return h;
}
function bindEventBanners(){
  $$('.evb').forEach(b=>{const open=()=>{SFX.tap();if(b.dataset.ev==='xmas')return openXmas();sheet(unfolded(b.dataset.ev==='lent'?lentCard:adventCard),()=>homeBind())};
    b.onclick=e=>{if(e.target.closest('.evb-go'))return;open()};b.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();open()}}});
  $$('.evb-go').forEach(g=>g.onclick=()=>{SFX.tap();g.dataset.xmas?openXmas():levelSheet(+g.dataset.level)});
}
function questsHome(){return `<div class="hq">${unfolded(questCard)}</div>`}

/* ============ CHRISTMAS DAY: the Advent finale (Dec 25 – Jan 5, the twelve days of Christmas) ============ */
const XMAS_DAY=new Date(2026,11,25).getTime();
const xmasLive=()=>!!S.xmasPreview||(dayNum(now())>=dayNum(XMAS_DAY)&&dayNum(now())<dayNum(XMAS_DAY)+12);
const advVerses=()=>ADV_IDS.map(id=>{const L0=levelOf(id);return {id,day:L0.day,ref:(L0.verses||[])[0],done:S.done.includes(id)}}).filter(x=>x.ref);
function mangerSVG(){return `<svg viewBox="0 0 80 64" aria-hidden="true"><circle cx="40" cy="12" r="14" fill="#FFE38A" opacity=".3"/><path class="evb-flame" d="M40 2l2.6 6.8 7.2.4-5.6 4.6 1.9 7-6.1-4-6.1 4 1.9-7-5.6-4.6 7.2-.4z" fill="#FFE38A"/><path d="M40 20v14" stroke="#FFE38A" stroke-width="1.5" stroke-dasharray="2 3" opacity=".8"/><path d="M14 40l8 20M66 40l-8 20M18 40h44" stroke="#8A5A32" stroke-width="5" stroke-linecap="round"/><path d="M20 40q20 12 40 0" fill="#E8C060"/><path d="M24 36q16-8 32 0v6H24z" fill="#F4EBDD"/><circle cx="40" cy="34" r="5" fill="#E8B48A"/></svg>`}
function xmasBanner(){const a=adv(),dn=ADV_IDS.filter(i=>S.done.includes(i)).length,cl=S.xmas&&S.xmas.claimed,isDay=dayNum(now())===dayNum(XMAS_DAY);
  return `<div class="evb xmas" data-ev="xmas" role="button" tabindex="0"><span class="evb-art">${mangerSVG()}</span><span class="evb-t"><small>${isDay?'Merry Christmas!':'The 12 days of Christmas'}</small><b>The King Has Come</b><span class="evb-bar"><i style="width:${dn/25*100}%"></i></span><em>${a.onTime.length} candles lit on time · ${dn} of 25 Advent lessons</em></span>
   <button class="evb-go" data-xmas="1">${cl?'See your Christmas recap':'Open the Christmas finale'}</button></div>`}
function openXmas(){
  const old=$('#xmasov');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay shelf-ov';ov.id='xmasov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow='';render()};
  const draw=()=>{const a=adv(),vs=advVerses(),dn=ADV_IDS.filter(i=>S.done.includes(i)).length,kept=vs.filter(v=>S.verses[v.ref]).length,cl=S.xmas&&S.xmas.claimed,lentIn=Math.ceil((LENT_START-now())/DAY);
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="xmx" aria-label="Close">${I.x}</button><span class="label" style="flex:1">Christmas</span></div>
   <div class="lesson-body shelf-body xm-body">
    <div class="fin-scene">${sceneSVG('nativity')}</div>
    <h1 class="fin-title">The King has come</h1>
    <blockquote class="xm-verse"><p>“${esc(VERSES['John 1:14'])}”</p><cite>John 1:14</cite></blockquote>
    <div class="fin-stats"><div><b>${a.onTime.length}</b><small>Candles on time</small></div><div><b>${dn}/25</b><small>Advent lessons</small></div><div><b>${kept}</b><small>Verses kept</small></div></div>
    ${cl?`<div class="xm-stamp"><span>Emmanuel</span><small>God with us · Matthew 1:23</small></div>`:`<button class="btn gold block" id="xmClaim">Come and worship · claim your stamp</button>`}
    <span class="label" style="margin-top:6px">The promise, all the way to Bethlehem</span>
    <p class="sub" style="margin:0">Your Advent memory verses, one for each candle. Tap one to read it in context.</p>
    <div class="xm-list">${vs.map(v=>`<button class="xm-v ${v.done?'done':''}" data-ref="${esc(v.ref)}"><span class="xm-d">${v.day}</span><span class="xm-t"><b>${esc(appName(v.ref))}</b><small>${esc(snippet(VERSES[v.ref]||''))}</small></span>${S.verses[v.ref]?`<span class="xm-ok" title="In your verse box">${I.check}</span>`:''}</button>`).join('')}</div>
    <div class="xm-lent"><span class="evb-art">${crossSVG(false)}</span><div><b>See you at Lent</b><p>The baby in the manger came to give His life. Road to the Cross begins on Ash Wednesday, February 10, 2027${lentIn>0?`, ${lentIn} days from now`:''}: 40 days walking with Jesus to the cross and the empty tomb.</p></div></div>
   </div>`;
  $('#xmx',ov).onclick=close;
  $$('.xm-v',ov).forEach(b=>b.onclick=()=>{SFX.tap();refOpen(b.dataset.ref)});
  const c=$('#xmClaim',ov);if(c)c.onclick=()=>{S.xmas={claimed:dayNum(now())};S.gems+=100;save();SFX.fanfare();
    confetti(['#F3B12B','#FFE38A','#FFFFFF','#C8372D','#2E6B3A'],{y:innerHeight*.3,n:220,spread:18,up:16,star:true});draw();
    sheet(`<div class="center" style="gap:10px"><div class="xm-stamp big"><span>Emmanuel</span><small>God with us</small></div><h2 style="margin:0">Merry Christmas!</h2><p style="margin:0">“They will call Him Immanuel” (which means, “God with us”). Matthew 1:23</p><p class="sub" style="margin:0">+100 talents · Emmanuel trophy</p><button class="btn block" data-close>Amen</button></div>`)}};
  draw();
}
TROPHIES.push({sh:'Journeys',id:'xmas',n:'Emmanuel',d:'Celebrate Christmas Day with Barley',ref:'Matthew 1:23',c:'g',ic:'star',t:()=>!!(S.xmas&&S.xmas.claimed)});

/* ============ FIRST RUN: three quick questions ============ */
function onboard(){
  if(S.onboarded||$('#onboard'))return;
  try{if(onCatalyst()&&!ACCT.ready){ACCT.obWait=true;return}}catch(e){}
  if(S.done.length||S.lessons){S.onboarded=true;save();return}
  const ov=document.createElement('div');ov.className='overlay ob';ov.id='onboard';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const A={who:null,path:null,goal:null};let step=0;
  const steps=[
   {k:'who',q:'Hi, I’m Barley! Welcome to Glean.',sub:'You don’t have to swallow the whole Bible in one sitting. We’re just here to glean a little bit each day, like Ruth in the barley harvest (Ruth 2). So, who’s learning today?',opts:[['adult','A grown-up','Teens and adults'],['kid','A kid','Ages 6 to 12, with questions read aloud']]},
   {k:'goal',q:'How much time each day?',sub:'A small daily habit beats a big weekly push.',opts:[['10','5 minutes','Casual · 10 XP a day'],['20','10 minutes','Regular · 20 XP a day'],['30','15 minutes','Serious · 30 XP a day'],['50','20 minutes','Intense · 50 XP a day']]}];
  const finish=()=>{S.learner=A.who||'adult';S.autoRead=S.learner==='kid';S.path=A.path||'events';if(S.path==='books'&&!S.book)S.book='Genesis';
    if(A.goal)S.goal=+A.goal;S.onboarded=true;save();ov.remove();document.body.style.overflow='';learnView=null;tab='learn';render();scrollTo(0,0);SFX.fanfare();
    toast(`You’re all set. Start here: ${PATH_META[S.path].t}.`)};
  const draw=()=>{const s=steps[step];
    ov.innerHTML=`<div class="lesson-top">${step?`<button class="x" id="obBack" aria-label="Back">‹</button>`:'<span style="width:38px;flex:none"></span>'}<div class="bar"><i style="width:${(step+1)/3*100}%"></i></div><button class="ob-skip" id="obSkip">Skip</button></div>
     <div class="lesson-body ob-body"><div class="ask-row">${barley('ask-b',step===0?'cheer':'happy')}<div class="bubble ask-bubble"><div class="q">${esc(s.q)}</div></div></div>
      <p class="sub" style="margin:0">${esc(s.sub)}</p>
      <div class="ob-opts" role="radiogroup">${s.opts.map(([v,t,d])=>`<button class="ob-o ${A[s.k]===v?'on':''}" role="radio" aria-checked="${A[s.k]===v}" data-v="${v}"><b>${esc(t)}</b><small>${esc(d)}</small></button>`).join('')}</div></div>
     <div class="ob-foot"><button class="btn block" id="obNext" ${A[s.k]==null?'disabled':''}>${step===steps.length-1?'Start learning':'Continue'}</button></div>`;
    $$('.ob-o',ov).forEach(b=>b.onclick=()=>{SFX.tap();A[s.k]=b.dataset.v;draw()});
    $('#obNext',ov).onclick=()=>{if(A[s.k]==null)return;SFX.tap();if(step<steps.length-1){step++;draw()}else finish()};
    const bk=$('#obBack',ov);if(bk)bk.onclick=()=>{step--;draw()};
    $('#obSkip',ov).onclick=finish};
  draw();
}

/* ============ KIDS + READ-ALOUD ============ */
const SAY_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
function sayText(t){if(!ttsOK())return toast('Read-aloud needs a voice on this device.');ttsStop();
  const u=new SpeechSynthesisUtterance(String(t).replace(/[“”]/g,'"'));const vo=bestVoice();if(vo){u.voice=vo;u.lang=vo.lang}else u.lang='en-US';
  u.rate=(+(localStorage.getItem('barley-rate')||1)||1)*(S.learner==='kid'?.92:1);speechSynthesis.speak(u)}
const sayFor=it=>[it.q,...(it.t==='mc'&&it.opts?['Is it: '+it.opts.join('? Or, ')+'?']:[])].join(' ');
document.addEventListener('click',e=>{const b=e.target.closest('.say-btn');if(!b)return;e.preventDefault();e.stopPropagation();SFX.tap();sayText(b.dataset.say)},true);
{const s0=showItem;showItem=function(){const r=s0.apply(this,arguments);if(S.autoRead){const b=$('#lesson .say-btn');if(b)setTimeout(()=>{if(b.isConnected)sayText(b.dataset.say)},350)}return r}}
{const e0=endOverlay;endOverlay=function(){ttsStop();return e0.apply(this,arguments)}}
{const r0=render;render=function(){document.body.classList.toggle('kid',S.learner==='kid');return r0.apply(this,arguments)}}
function learnerCard(){const k=S.learner==='kid';
  return `<div class="panel lrn"><span class="label" style="margin:0">Who’s learning</span>
   <div class="seg" role="radiogroup" aria-label="Learner"><button class="${!k?'on':''}" role="radio" aria-checked="${!k}" data-lrn="adult">Grown-up</button><button class="${k?'on':''}" role="radio" aria-checked="${k}" data-lrn="kid">Kid</button></div>
   <button class="row lrn-row" id="lrnRead" role="switch" aria-checked="${!!S.autoRead}"><span style="flex:1;text-align:left"><b>Read questions aloud</b><small>Barley reads each question and its answers. Tap ${'the speaker'} on any question to hear it again.</small></span><span class="sw ${S.autoRead?'on':''}"><i></i></span></button></div>`}
function bindLearner(){
  $$('[data-lrn]').forEach(b=>b.onclick=()=>{SFX.tap();S.learner=b.dataset.lrn;if(S.learner==='kid')S.autoRead=true;save();render();toast(S.learner==='kid'?'Kid mode on: bigger text and questions read aloud.':'Grown-up mode on.')});
  const r=$('#lrnRead');if(r)r.onclick=()=>{SFX.tap();S.autoRead=!S.autoRead;save();render()};
  const o=$('#famOv');if(o)o.onclick=()=>{SFX.tap();openFamOverview()};
}

/* ============ FAMILY OVERVIEW: a simple parent view ============ */
function famAgo(d){if(d==null)return 'Not started yet';const n=dayNum(now())-d;return n<=0?'Played today':n===1?'Played yesterday':`Last played ${n} days ago`}
function openFamOverview(){
  const f=famLoad(),t=dayNum(now()),wk=Array.from({length:7},(_,i)=>t-6+i),dn=['S','M','T','W','T','F','S'];
  const rows=f.list.map(m=>{const st=famState(m),days=new Set(st.days||[]),act=wk.filter(d=>days.has(d)).length,
      verses=Object.keys(st.verses||{}).length,kid=st.learner==='kid',path=PATH_META[['books','beliefs'].includes(st.path)?st.path:'events'].t;
    return `<div class="fo-m"><div class="row" style="gap:10px"><span class="fam-av">${portrait(lookIdFor(m))}</span><div style="flex:1;min-width:0"><b>${esc(m.name)}</b><small>${kid?'Kid':'Grown-up'} · ${path} path · ${famAgo(st.lastDay)}</small></div>
      <span class="fo-streak ${st.streak?'on':''}">${I.flame}<b>${st.streak}</b></span></div>
      <div class="fo-week" aria-label="${act} of the last 7 days">${wk.map((d,i)=>`<span class="${days.has(d)?'on':''} ${d===t?'today':''}"><i></i><small>${dn[new Date(now()-DAY_START-(t-d)*DAY).getDay()]}</small></span>`).join('')}</div>
      <div class="fo-stats"><div><b>${st.weekXp||0}</b><small>XP this week</small></div><div><b>${(st.done||[]).length}</b><small>Lessons</small></div><div><b>${verses}</b><small>Verses</small></div></div></div>`}).join('');
  const fs=famStreak();
  sheet(`<h2 style="margin:0">How everyone is doing</h2><p class="sub" style="margin:0">Family streak: <b>${fs.n} day${fs.n===1?'':'s'}</b>${fs.today?' · someone played today':''}. Everything stays on this device.</p>
   <div class="fo-list">${rows}</div><p class="sub" style="margin:0;font-size:13px">To play as someone, tap their picture under “Family on this device.”</p><button class="btn block" data-close>Done</button>`);
}
setTimeout(()=>onboard(),60);

// Barley · Walk Through the Bible · EXODUS module (lessons 801–812)
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, blank, build, order, mapQ, persp.
// No mapQ items: the app's map places do not yet include Exodus sites (Goshen, Red Sea, Sinai).
const EXO = (() => {

const lessons = [
// ───────────────────────── 801 ─────────────────────────
{ id:801, title:"Slaves in Egypt", sub:"A cruel king and a baby in a basket",
  chapters:"Exodus 1–2", tier:"Foundations", verses:["Exodus 2:24"], items:[
  mc("Why did the new king of Egypt fear the Israelites?",
    ["They had become too numerous and too powerful","They refused to pay taxes","They worshiped Egypt’s gods","They had stolen Pharaoh’s grain"],
    "Exodus 1:8–10. This king “did not know Joseph,” so he forgot how God had used Joseph to save Egypt. God’s promise to make Abraham’s family numerous was coming true (1:7)."),
  mc("Which store cities did the Israelite slaves build for Pharaoh?",
    ["Pithom and Rameses","Babel and Ur","Shechem and Bethel","Goshen and Midian"],
    "Exodus 1:11. Yet “the more they were oppressed, the more they multiplied and flourished” (1:12). No king can stop what God has promised."),
  mcN("What were the names of the two Hebrew midwives who feared God?",
    ["Shiphrah and Puah","Miriam and Zipporah","Rachel and Leah","Jochebed and Elisheba"],
    "Exodus 1:15–17. They refused the king’s order to kill the baby boys, because they feared God more than Pharaoh. God was good to them and gave them families of their own (1:20–21).",
    ["Miriam was Aaron’s sister (Exodus 15:20), and Zipporah became Moses’ wife (Exodus 2:21).","Rachel and Leah were Jacob’s wives, centuries earlier (Genesis 29:28).","Jochebed was Moses’ mother (Exodus 6:20), and Elisheba was Aaron’s wife (Exodus 6:23)."]),
  tf("Pharaoh commanded that every Hebrew baby boy be thrown into the Nile.", true,
    "Exodus 1:22. Centuries later King Herod killed the baby boys of Bethlehem (Matthew 2:16), but God protected Jesus just as He protected Moses."),
  mc("How did Moses’ mother protect him when she could no longer hide him?",
    ["She placed him in a papyrus basket among the reeds of the Nile","She sent him to Midian with traders","She hid him in Pharaoh’s palace","She gave him to the midwives"],
    "Exodus 2:2–3. She coated the basket with tar and pitch. Hebrews 11:23 says Moses’ parents hid him “by faith,” unafraid of the king’s edict."),
  mc("Who found baby Moses and raised him as her son?",
    ["Pharaoh’s daughter","Pharaoh’s wife","One of the midwives","A daughter of the priest of Midian"],
    "Exodus 2:5–10. His sister offered to find a Hebrew nurse, and Moses’ own mother was paid to nurse him. Pharaoh’s daughter named him Moses, saying, “I drew him out of the water.”"),
  mcN("Why did Moses flee from Egypt to Midian?",
    ["He had killed an Egyptian, and Pharaoh sought to kill him","Pharaoh’s daughter sent him away","God told him to go to Midian","A famine struck Egypt"],
    "Exodus 2:11–15. Moses tried to rescue his people his own way, and it failed. Acts 7:25 says he assumed his brothers would understand that God was using him, but they did not.",
    ["Pharaoh’s daughter had adopted him as her own son (Exodus 2:10).","God did not call Moses until the burning bush, years later (Exodus 3:10).","Famine brought Jacob’s family to Egypt (Genesis 46:3), not Moses to Midian."]),
  mc("Whom did Moses marry in Midian?",
    ["Zipporah, a daughter of the priest of Midian","Miriam","Pharaoh’s daughter","Shiphrah"],
    "Exodus 2:21. Her father is called Reuel here (2:18) and Jethro later (3:1). Moses named his son Gershom, saying, “I have become a foreigner in a foreign land” (2:22)."),
  order("Put these events in order, earliest first.",
    ["A new king rises who does not know Joseph","The midwives let the boys live","Moses is placed in a basket on the Nile","Moses kills an Egyptian","Moses settles in Midian"],
    "Exodus 1:8; 1:17; 2:3; 2:12; 2:15. Moses was forty when he went out to visit his people (Acts 7:23)."),
  blank("Exodus 2:24", ["groaning","remembered","covenant"], ["prayers","forgot","promise"])
]},

// ───────────────────────── 802 ─────────────────────────
{ id:802, title:"The Burning Bush", sub:"God calls Moses and reveals His name",
  chapters:"Exodus 3–4", tier:"Foundations", verses:["Exodus 3:14"], items:[
  mc("Where was Moses when the angel of the LORD appeared to him in a burning bush?",
    ["At Horeb, the mountain of God","By the Nile in Egypt","In Pharaoh’s palace","At the well in Midian"],
    "Exodus 3:1–2. Moses was shepherding Jethro’s flock, forty years after leaving Egypt (Acts 7:30). God promised that Israel would one day worship Him on this very mountain (3:12)."),
  mc("What was strange about the bush?",
    ["It was on fire but not consumed","It spoke in many languages","It grew up to the sky","It bore fruit in the desert"],
    "Exodus 3:2–3. Moses said, “I must go over and see this marvelous sight.” The fire pictured God’s holy presence, which needs nothing to keep it burning."),
  mc("Why did God tell Moses to take off his sandals?",
    ["The place where he stood was holy ground","The sand was too hot","Shepherds always went barefoot","He was about to enter a tent"],
    "Exodus 3:5. God’s presence made ordinary ground holy. Moses hid his face, “for he was afraid to look at God” (3:6)."),
  mc("What had God seen and heard, according to Exodus 3:7?",
    ["The affliction of His people and their cries","The wealth of Egypt","The songs of the Egyptians","The prayers of Pharaoh"],
    "Exodus 3:7–8: “I have come down to rescue them.” God promised a land flowing with milk and honey. The rescue began with God, not with Moses."),
  mcN("What did God say when Moses asked His name?",
    ["“I AM WHO I AM”","The God of Egypt","A name too holy to speak","God Most High"],
    "Exodus 3:14. God depends on no one and never changes. Jesus said, “before Abraham was born, I am!” (John 8:58), claiming this very name for Himself.",
    ["God named Himself the God of Abraham, Isaac and Jacob (Exodus 3:15), not of Egypt.","God gladly gave His name and said it is His name forever (Exodus 3:15).","God Most High is a true title (Genesis 14:19), but it is not the name God gave Moses here."]),
  mc("What first sign did God give Moses with his staff?",
    ["It became a snake, then a staff again","It blossomed with almonds","It split a rock","It turned into gold"],
    "Exodus 4:2–4. God also made Moses’ hand leprous and then healed it (4:6–7). Aaron’s staff budding with almonds came much later (Numbers 17:8)."),
  tf("Moses eagerly agreed to go to Pharaoh as soon as God called him.", false,
    "Moses asked, “Who am I?” (3:11), worried they would not believe him (4:1), and finally said, “Please, Lord, send someone else” (4:13). God answered with His presence: “I will surely be with you” (3:12)."),
  mc("Whom did God appoint to speak for Moses?",
    ["His brother Aaron","His sister Miriam","His father-in-law Jethro","Joshua son of Nun"],
    "Exodus 4:14–16. God was angry at Moses’ reluctance, yet graciously gave him Aaron, who “can speak well.” Aaron met Moses at the mountain of God and kissed him (4:27)."),
  order("Put these events in order, earliest first.",
    ["Moses shepherds Jethro’s flock","God calls from the burning bush","God reveals His name","Moses’ staff becomes a snake","Aaron meets Moses at the mountain of God"],
    "Exodus 3:1; 3:4; 3:14; 4:3; 4:27. Then Aaron told the elders everything, and Moses performed the signs (4:30)."),
  blank("Exodus 3:14", ["WHO","say","sent"], ["WAS","hide","called"])
]},

// ───────────────────────── 803 ─────────────────────────
{ id:803, title:"Let My People Go", sub:"Pharaoh says no, and God makes promises",
  chapters:"Exodus 5–6", tier:"Foundations", verses:["Exodus 6:7"], items:[
  mc("What did Pharaoh answer when Moses and Aaron first asked him to let Israel go?",
    ["“Who is the LORD that I should obey His voice and let Israel go?”","“Go, worship the LORD as you have requested.”","“This time I have sinned.”","“This is the finger of God.”"],
    "Exodus 5:2. Pharaoh did not know the LORD, but by the end he would (7:5). The other words come later, from Pharaoh after the last plague (12:31) and the hail (9:27), and from his magicians (8:19)."),
  mcN("How did Pharaoh make the slaves’ work harder?",
    ["He stopped giving them straw but kept the same quota of bricks","He doubled their working hours","He took away their homes in Goshen","He sent them to dig new canals"],
    "Exodus 5:7–8. Pharaoh called the people lazy. Obeying God at first made life harder, and the foremen blamed Moses and Aaron (5:21).",
    ["The text names straw and bricks, not longer hours (Exodus 5:7–8).","Israel was still living in Goshen during the plagues (Exodus 8:22).","Canals appear only in the plague of frogs (Exodus 8:5)."]),
  mc("What did Moses ask the LORD after the people suffered more?",
    ["“Lord, why have You brought trouble upon this people?”","“Who am I, that I should go to Pharaoh?”","“Please show me Your glory.”","“What are we to drink?”"],
    "Exodus 5:22. Moses brought his honest complaint straight to God. The other questions come at the burning bush (3:11), at Sinai (33:18) and from the people at Marah (15:24)."),
  mc("God answered, “Now you will see what I will do to Pharaoh.” What would force Pharaoh to let Israel go?",
    ["God’s mighty hand","Moses’ army","A treaty with Midian","Aaron’s speeches"],
    "Exodus 6:1. The rescue would come by God’s strength, not by human plans. Pharaoh would not only let them go, he would drive them out."),
  mc("How had God appeared to Abraham, Isaac and Jacob, according to Exodus 6:3?",
    ["As God Almighty","As the Judge of Egypt","As a pillar of fire","As the angel at the bush"],
    "Exodus 6:3–4. The patriarchs trusted God’s promises. Now Israel would know Him by His name, the LORD, as He kept those promises before their eyes."),
  mc("Which of these did God promise in Exodus 6:6–8?",
    ["To redeem them with an outstretched arm","To make them rulers over Egypt","To give them Pharaoh’s throne","To keep them from every hardship"],
    "Exodus 6:6. To redeem means to buy back from slavery. Peter says believers were redeemed “with the precious blood of Christ, a lamb without blemish or spot” (1 Peter 1:19)."),
  tf("When Moses told the Israelites God’s promises, they listened gladly.", false,
    "Exodus 6:9: “on account of their broken spirit and cruel bondage, they did not listen to him.” God kept His promises anyway; His faithfulness did not depend on their feelings."),
  mcN("Who were the parents of Moses and Aaron?",
    ["Amram and Jochebed","Jethro and Zipporah","Levi and Leah","Nun and Miriam"],
    "Exodus 6:20. Both came from the tribe of Levi, the family God would later set apart to serve at the tabernacle.",
    ["Jethro was Moses’ father-in-law and Zipporah his wife (Exodus 3:1; 2:21).","Levi and Leah were ancestors many generations earlier (Genesis 29:34).","Nun was Joshua’s father (Exodus 33:11), and Miriam was Aaron’s sister (Exodus 15:20)."]),
  order("Put these events in order, earliest first.",
    ["Moses and Aaron ask Pharaoh to let Israel go","Pharaoh takes away the straw","The foremen blame Moses and Aaron","Moses complains to the LORD","God promises to redeem Israel"],
    "Exodus 5:1; 5:7; 5:21; 5:22; 6:6. Things got worse before God acted, but His answer came right away: “Now you will see” (6:1)."),
  blank("Exodus 6:7", ["own","God","know"], ["chosen","King","hear"])
]},

// ───────────────────────── 804 ─────────────────────────
{ id:804, title:"The Plagues of Egypt", sub:"Signs and wonders against proud Pharaoh",
  chapters:"Exodus 7–10", tier:"Foundations", verses:["Exodus 9:16"], items:[
  mc("How old was Moses when he and Aaron spoke to Pharaoh?",
    ["Eighty","Forty","Thirty","One hundred twenty"],
    "Exodus 7:7: Moses was eighty and Aaron eighty-three. Moses had spent forty years in Egypt and forty in Midian (Acts 7:23, 30)."),
  mc("What happened to the staffs of Pharaoh’s magicians?",
    ["Aaron’s staff swallowed them up","They turned to dust","They burst into flames","They became frogs"],
    "Exodus 7:10–12. The magicians copied the sign by their magic arts, but Aaron’s staff swallowed theirs, a clue to who was really in charge."),
  order("Put these plagues in order, earliest first.",
    ["Blood","Frogs","Gnats","Hail","Darkness"],
    "Exodus 7:20; 8:6; 8:17; 9:23; 10:22. The full order is blood, frogs, gnats, flies, livestock, boils, hail, locusts and darkness, with the death of the firstborn still to come (12:29)."),
  mcN("At which plague did the magicians say, “This is the finger of God”?",
    ["Gnats","Frogs","Blood","Boils"],
    "Exodus 8:18–19. The magicians could not make gnats from dust. Even so, Pharaoh’s heart was hardened and he would not listen.",
    ["The magicians copied the frogs by their magic arts (Exodus 8:7).","They copied turning water to blood as well (Exodus 7:22).","By the boils the magicians could not even stand before Moses (Exodus 9:11)."]),
  mc("Starting with the flies, how did God show that Israel was His people?",
    ["He spared the land of Goshen where they lived","He gave them Egyptian armor","He moved them to Midian","He made them rulers over Egypt"],
    "Exodus 8:22–23: “I will make a distinction between My people and your people.” Israel’s livestock lived (9:6), no hail fell in Goshen (9:26), and Israel had light in the darkness (10:23)."),
  tf("Exodus says that Pharaoh hardened his own heart and also that the LORD hardened Pharaoh’s heart.", true,
    "Both are in the text: “Pharaoh hardened his heart” (8:32) and “the LORD hardened Pharaoh’s heart” (9:12). Pharaoh truly chose, and God worked out His purposes through it."),
  Object.assign(persp("Who hardened Pharaoh’s heart?",
    "Exodus says both that Pharaoh hardened his heart (8:15, 32) and that the LORD hardened it (4:21; 9:12). Christians agree that Pharaoh was truly guilty and that God was truly just, but they explain how these fit together in different ways.",
    [
      { name:"God’s sovereign purpose", held:"Many Baptists and Reformed Christians", home:true,
        why:"God announced the hardening before the first plague (4:21; 7:3) and said He raised Pharaoh up to display His power (9:16). Paul draws the lesson that God “hardens whom He wants to harden” (Romans 9:18). Yet Pharaoh also hardened his own heart (8:32), so he was fully responsible for his choices.",
        texts:"Exodus 4:21 · Exodus 9:16 · Romans 9:17–18" },
      { name:"God confirmed Pharaoh’s choice", held:"Many other Baptists, and Wesleyan and Arminian Christians",
        why:"In the early plagues Pharaoh hardens his own heart (8:15, 32), and the narrator first says the LORD hardened it at the boils (9:12). On this view God gave Pharaoh over to the path he had already chosen, much as Romans 1:24 says God “gave them over” to their desires. Later the Philistines were warned not to harden their hearts as Pharaoh did (1 Samuel 6:6).",
        texts:"Exodus 8:15 · Exodus 9:12 · 1 Samuel 6:6" }
    ],
    "Both views affirm that God is never the author of sin, that Pharaoh was guilty for his pride and cruelty, and that God used even Pharaoh’s stubbornness to rescue His people and make His name known (9:16)."),
    { weight:'secondary', weightNote:"Baptists themselves hold both views; all agree that God is sovereign and just, and that people are responsible for their choices." }),
  mc("What did Pharaoh say after the plague of hail?",
    ["“This time I have sinned”","“This is the finger of God”","“I will not let Israel go”","“Who is the LORD”"],
    "Exodus 9:27. But when the hail stopped, “he sinned again and hardened his heart” (9:34). Being sorry about consequences is not the same as turning from sin."),
  mc("Why did God say He had raised Pharaoh up?",
    ["To display His power and proclaim His name in all the earth","To make Egypt the greatest nation","To teach Moses patience","To punish Israel’s sins"],
    "Exodus 9:16, which Paul quotes in Romans 9:17. The plagues also brought judgment on all the gods of Egypt (12:12), showing that the LORD alone is God."),
  blank("Exodus 9:16", ["raised","power","proclaimed"], ["humbled","glory","hidden"])
]},

// ───────────────────────── 805 ─────────────────────────
{ id:805, title:"The Passover", sub:"The blood of the lamb on a night to remember",
  chapters:"Exodus 11–13", tier:"Deeper", verses:["Exodus 12:13"], items:[
  mc("What kind of lamb did each household choose for the Passover?",
    ["An unblemished year-old male","The smallest lamb in the flock","An old ram","Any animal they could find"],
    "Exodus 12:5. It was chosen on the tenth day and slaughtered at twilight on the fourteenth (12:3, 6). Peter says believers were redeemed by Christ, “a lamb without blemish or spot” (1 Peter 1:19)."),
  mc("Where were the Israelites told to put the lamb’s blood?",
    ["On the sides and tops of the doorframes","On their foreheads","On the altar at Sinai","On the banks of the Nile"],
    "Exodus 12:7, 22. They brushed it on with a cluster of hyssop. God said, “when I see the blood, I will pass over you” (12:13)."),
  mcN("What did they eat with the roasted lamb?",
    ["Unleavened bread and bitter herbs","Manna and quail","Honey and figs","Lentil stew"],
    "Exodus 12:8. The bitter herbs recalled the bitterness of slavery (1:14), and bread without yeast showed how quickly they had to leave (12:39).",
    ["Manna and quail came later, in the wilderness (Exodus 16:13–15).","Honey and figs are not part of the Passover meal in Exodus 12:8.","Lentil stew is what Esau traded his birthright for (Genesis 25:34)."]),
  tf("The Israelites were to eat the Passover relaxed and at leisure.", false,
    "Exodus 12:11: they ate dressed for travel, sandals on and staff in hand. “You are to eat in haste; it is the LORD’s Passover.”"),
  mc("What happened at midnight?",
    ["The LORD struck down every firstborn in Egypt","The Nile turned to blood","The sea parted","Pharaoh’s palace burned"],
    "Exodus 12:29–30. There was no Egyptian house without someone dead. Only the blood of the lamb stood between Israel’s homes and the same judgment."),
  mc("How long had the Israelites lived in Egypt?",
    ["430 years","40 years","70 years","400 days"],
    "Exodus 12:40–41. They left “to the very day,” about 600,000 men on foot besides women and children (12:37). God had told Abram his descendants would be enslaved and then leave with many possessions (Genesis 15:13–14)."),
  mc("Whose bones did Moses carry out of Egypt?",
    ["Joseph’s","Jacob’s","Abraham’s","Pharaoh’s"],
    "Exodus 13:19. Joseph had made Israel swear to do it (Genesis 50:25). After centuries, God kept the promise Joseph had trusted."),
  mcN("How does the New Testament describe Jesus in light of the Passover?",
    ["As the Passover lamb who has been sacrificed","As the firstborn of Pharaoh","As the destroyer who passed through Egypt","As a priest of Midian"],
    "1 Corinthians 5:7: “Christ, our Passover lamb, has been sacrificed.” John the Baptist called Him “the Lamb of God, who takes away the sin of the world” (John 1:29), and like the Passover lamb, not one of His bones was broken (Exodus 12:46; John 19:36).",
    ["Pharaoh’s firstborn died under judgment (Exodus 12:29); Jesus bore judgment in the place of others.","The destroyer brought death (Exodus 12:23); Jesus is the One whose blood shelters His people.","Jethro was the priest of Midian (Exodus 3:1)."]),
  order("Put these events in order, earliest first.",
    ["Each family chooses a lamb","Blood goes on the doorframes","The firstborn of Egypt die at midnight","Pharaoh tells Israel to leave","The LORD leads them in a pillar of cloud"],
    "Exodus 12:3; 12:7; 12:29; 12:31; 13:21. Neither the pillar of cloud by day nor the pillar of fire by night left its place before the people (13:22)."),
  blank("Exodus 12:13", ["blood","pass","plague"], ["water","hurry","famine"])
]},

// ───────────────────────── 806 ─────────────────────────
{ id:806, title:"Through the Red Sea", sub:"Stand firm and see the LORD’s salvation",
  chapters:"Exodus 14–15", tier:"Deeper", verses:["Exodus 14:14"], items:[
  mc("What did Pharaoh take with him to chase Israel?",
    ["600 of the best chariots and all the other chariots of Egypt","Ten thousand camels","A fleet of ships","Only his magicians"],
    "Exodus 14:6–7. Pharaoh and his officials changed their minds: “What have we done? We have released Israel from serving us” (14:5)."),
  mc("How did the frightened Israelites react when they saw the Egyptians coming?",
    ["They asked Moses if there were no graves in Egypt","They praised God for the coming victory","They offered to fight Pharaoh’s army","They asked to go back to Midian"],
    "Exodus 14:10–12. Fear made slavery look better than freedom. Moses answered, “Do not be afraid. Stand firm and you will see the LORD’s salvation” (14:13)."),
  mcN("What came between the camps of Egypt and Israel during the night?",
    ["The pillar of cloud","A wall of fire rising from the sea","A sandstorm","Twelve angels with swords"],
    "Exodus 14:19–20. The angel of God and the cloud moved behind Israel. The cloud lit up the night, and all night long neither camp went near the other.",
    ["The fire was in the pillar (Exodus 14:24), not a wall rising from the sea.","No sandstorm is mentioned; God sent a strong east wind on the sea (Exodus 14:21).","The angel of God moved behind them (Exodus 14:19), but no twelve angels with swords appear."]),
  mc("How did the LORD drive back the sea?",
    ["With a strong east wind all night","With an earthquake","By drying it with the sun","By freezing the water"],
    "Exodus 14:21–22. Israel went through on dry ground, with walls of water on their right and on their left. Hebrews 11:29 says they passed through the Red Sea “by faith.”"),
  tf("Some of Pharaoh’s soldiers survived the sea and returned to Egypt.", false,
    "Exodus 14:28: “Not one of them survived.” The Egyptians themselves had cried out, “the LORD is fighting for them against Egypt!” (14:25)."),
  mc("After seeing the LORD’s great power, what did the people do?",
    ["They feared the LORD and believed in Him and in Moses","They built a golden calf","They went back to Egypt","They asked for a king"],
    "Exodus 14:31. Paul looks back and says Israel was “baptized into Moses in the cloud and in the sea” (1 Corinthians 10:2). God had rescued them through the water and bound them to the leader He gave."),
  mcN("Who led the women with a tambourine in a song of praise?",
    ["Miriam the prophetess","Zipporah","Pharaoh’s daughter","Elisheba"],
    "Exodus 15:20–21: “Sing to the LORD, for He is highly exalted.” In Revelation 15:3 the redeemed sing “the song of God’s servant Moses and of the Lamb.”",
    ["Zipporah, Moses’ wife, is not mentioned at the sea; she rejoins Moses with Jethro later (Exodus 18:2–5).","Pharaoh’s daughter raised Moses in Egypt (Exodus 2:10).","Elisheba was Aaron’s wife (Exodus 6:23), but Exodus 15:20 names Miriam."]),
  mc("What made the bitter water at Marah sweet?",
    ["A log Moses threw into it","Salt from the sea","Moses’ staff striking it","Honey from Elim"],
    "Exodus 15:23–25. The people grumbled after only three days without water. God revealed Himself as “the LORD who heals you” (15:26) and led them to Elim, with twelve springs and seventy palm trees (15:27)."),
  order("Put these events in order, earliest first.",
    ["Pharaoh chases Israel with chariots","Moses stretches out his hand over the sea","Israel crosses on dry ground","Moses and Israel sing to the LORD","The water at Marah is made sweet"],
    "Exodus 14:7; 14:21; 14:22; 15:1; 15:25. The song celebrates that “The LORD will reign forever and ever!” (15:18)."),
  build("Exodus 14:14")
]},

// ───────────────────────── 807 ─────────────────────────
{ id:807, title:"Bread from Heaven", sub:"Manna, water from the rock, wise advice",
  chapters:"Exodus 16–18", tier:"Deeper", verses:["Exodus 16:4"], items:[
  mc("What did the people grumble about in the Desert of Sin?",
    ["They missed the pots of meat and bread in Egypt","They wanted a king","They feared the giants in Canaan","They were tired of manna"],
    "Exodus 16:1–3. About a month after leaving Egypt, they wished they had died there. God answered their grumbling with bread from heaven."),
  mc("When the Israelites first saw the manna, what did they ask one another?",
    ["“What is it?”","“Is the LORD among us or not?”","“What are we to drink?”","“Who is the LORD?”"],
    "Exodus 16:15. Moses answered, “It is the bread that the LORD has given you to eat.” It was white like coriander seed and “tasted like wafers made with honey” (16:31)."),
  mcN("What happened when people kept manna until the next morning?",
    ["It became infested with maggots and began to smell","It turned into gold","It doubled in size","It turned into quail"],
    "Exodus 16:19–20. God was teaching daily trust. On the sixth day they gathered twice as much, and the Sabbath portion stayed fresh (16:22–24).",
    ["Gold appears later, in the golden calf (Exodus 32:4), not in the manna.","Only on the sixth day was there twice as much (Exodus 16:22).","Quail came in the evening as a separate gift (Exodus 16:13)."]),
  tf("The Israelites ate manna for forty years.", true,
    "Exodus 16:35. Aaron placed a jar holding an omer of manna before the Testimony, so later generations could see the bread God gave (16:33–34)."),
  mc("What did Jesus teach about the manna?",
    ["His Father gives the true bread from heaven, and Jesus is the bread of life","Manna was only a legend","Moses made the manna himself","People should still gather manna"],
    "John 6:32–35. The manna fed bodies for a day, but Jesus said, “Whoever comes to Me will never hunger.” He is God’s greater provision from heaven."),
  mc("Where did God tell Moses to strike the rock for water?",
    ["At Horeb, while Israel camped at Rephidim","At Marah","In Pharaoh’s palace","By the Jordan River"],
    "Exodus 17:1–6. The place was named Massah and Meribah because the people asked, “Is the LORD among us or not?” (17:7). Paul writes that Israel drank from a spiritual rock, “and that rock was Christ” (1 Corinthians 10:4)."),
  mcN("During the battle with Amalek, what happened when Moses held up his hands?",
    ["Israel prevailed","The sun stood still","The sea parted again","Fire fell from heaven"],
    "Exodus 17:11–13. When his hands grew heavy, Aaron and Hur held them up until sunset while Joshua led the fighting. Moses built an altar and named it The LORD Is My Banner (17:15).",
    ["The sun stood still later, in Joshua’s battle in Canaan (Joshua 10:13).","The sea parted only at the crossing (Exodus 14:21).","Fire fell from heaven in Elijah’s day (1 Kings 18:38)."]),
  mc("What advice did Jethro give Moses?",
    ["Appoint capable, God-fearing men to judge the smaller cases","Return to Egypt","Make Aaron king","Stop teaching God’s laws"],
    "Exodus 18:17–22: “the task is too heavy for you. You cannot handle it alone.” Moses listened to his father-in-law (18:24), and even a great leader shared the load."),
  order("Put these events in order, earliest first.",
    ["Bitter water is made sweet at Marah","Manna first appears","Water flows from the rock","Joshua defeats Amalek","Jethro visits Moses"],
    "Exodus 15:25; 16:14; 17:6; 17:13; 18:5."),
  blank("Exodus 16:4", ["bread","enough","test"], ["manna","plenty","reward"])
]},

// ───────────────────────── 808 ─────────────────────────
{ id:808, title:"The Ten Commandments", sub:"God speaks from Sinai to a rescued people",
  chapters:"Exodus 19–20", tier:"Deeper", verses:["Exodus 20:2"], items:[
  mc("In which month after leaving Egypt did Israel reach the Wilderness of Sinai?",
    ["The third month","The first month","The seventh month","The twelfth month"],
    "Exodus 19:1. God reminded them, “I carried you on eagles’ wings and brought you to Myself” (19:4). He rescued them first, then gave them His law."),
  mc("What did God say Israel would be if they kept His covenant?",
    ["A kingdom of priests and a holy nation","The richest nation on earth","Rulers over Egypt","A people with no enemies"],
    "Exodus 19:5–6. Peter uses the same words for the church: “a royal priesthood, a holy nation” (1 Peter 2:9)."),
  mcN("What did the people see and hear when the LORD came down on Mount Sinai?",
    ["Thunder, lightning, a thick cloud and a loud ram’s horn","A still, small voice","A rainbow in the clouds","A multitude of angels praising God"],
    "Exodus 19:16–18. The mountain was wrapped in smoke and quaked violently, because the LORD descended on it in fire. Hebrews 12:18–24 contrasts this terrifying mountain with the joy of coming to Jesus.",
    ["A still, small voice came to Elijah at Horeb much later (1 Kings 19:12).","The rainbow was the sign of God’s covenant with Noah (Genesis 9:13).","A multitude of angels praised God at Jesus’ birth (Luke 2:13), not at Sinai."]),
  mc("How does God begin the Ten Commandments?",
    ["By reminding Israel that He brought them out of slavery","With a list of punishments","By describing the tabernacle","By naming Moses as king"],
    "Exodus 20:2. Grace comes before law: God had already saved Israel, and His commands showed them how to live as His people."),
  order("Put these commandments in the order God gave them.",
    ["No other gods","No idols","Do not take the LORD’s name in vain","Remember the Sabbath day","Honor your father and mother"],
    "Exodus 20:3–12. The commands begin with love for God and move to love for neighbor. Jesus said all the Law and the Prophets hang on these two commandments (Matthew 22:37–40)."),
  mc("Which commandment comes with a promise of long life in the land?",
    ["Honor your father and mother","You shall not steal","Remember the Sabbath day","You shall not covet"],
    "Exodus 20:12. Paul calls it “the first commandment with a promise” (Ephesians 6:2)."),
  tf("The people asked Moses to speak to them because they were afraid to hear God speak directly.", true,
    "Exodus 20:18–19. Moses told them, “Do not be afraid,” because God had come so that the fear of Him would keep them from sinning (20:20)."),
  Object.assign(persp("How should Christians keep the Sabbath?",
    "The Sabbath command says, “Remember the Sabbath day by keeping it holy” (Exodus 20:8). Christians agree that rest and worship are good gifts from God, but they differ on how this command applies after Jesus’ resurrection.",
    [
      { name:"The Lord’s Day for worship and rest", held:"Most Baptists (Baptist Faith and Message)", home:true,
        why:"The early church gathered “on the first day of the week” (Acts 20:7), the day Jesus rose, and John calls it “the Lord’s day” (Revelation 1:10). Paul says the Sabbath was “a shadow of the things to come,” fulfilled in Christ (Colossians 2:16–17), and Hebrews speaks of a rest God’s people enter (Hebrews 4:9–10). Believers set apart Sunday for worship, rest and devotion, guided by conscience (Romans 14:5).",
        texts:"Acts 20:7 · Colossians 2:16–17 · Revelation 1:10" },
      { name:"Sunday as the Christian Sabbath", held:"Presbyterian and Reformed Christians, and Baptists who hold the 1689 Confession",
        why:"The Sabbath is rooted in creation (Exodus 20:11) and stands among the Ten Commandments, which this view sees as God’s lasting moral law. With Christ’s resurrection the day moved from the seventh to the first day, and the whole day should be kept holy for worship, rest and works of mercy.",
        texts:"Exodus 20:8–11 · Mark 2:27–28" },
      { name:"The seventh day still binding", held:"Seventh-day Adventists and Seventh Day Baptists",
        why:"God blessed the seventh day itself (Exodus 20:11), and this view finds no command moving the Sabbath to Sunday. Jesus went to the synagogue on the Sabbath “as was His custom” (Luke 4:16). So Saturday remains the day of rest and worship.",
        texts:"Exodus 20:11 · Luke 4:16" }
    ],
    "All agree that “the Sabbath was made for man” (Mark 2:27), that Jesus is Lord of the Sabbath, that no one is saved by keeping a day, and that believers should not neglect meeting together (Hebrews 10:25)."),
    { weight:'secondary', weightNote:"Christians who trust Scripture differ here; the shared truth is that rest and worship are God’s gifts and Jesus is Lord of the Sabbath." }),
  mc("What did Jesus say about the Law?",
    ["He came not to abolish it but to fulfill it","He came to throw it away","It was only meant for Egypt","Only the Sabbath law still matters"],
    "Matthew 5:17. Jesus kept the law perfectly, and the law shows people their need of Him, leading them to Christ (Romans 3:20; Galatians 3:24)."),
  build("Exodus 20:2")
]},

// ───────────────────────── 809 ─────────────────────────
{ id:809, title:"The Book of the Covenant", sub:"Laws for daily life and a covenant in blood",
  chapters:"Exodus 21–24", tier:"Deeper", verses:["Exodus 23:9"], items:[
  mc("How long could a Hebrew servant be made to serve before going free?",
    ["Six years, then free in the seventh","For life","Forty years","Ten years"],
    "Exodus 21:2. The law set limits on how Israelites treated one another. God’s people had been slaves themselves and were not to forget it."),
  mcN("What was the purpose of “eye for eye, tooth for tooth” (Exodus 21:24)?",
    ["To make the penalty fit the harm, and no more","To encourage personal revenge","To demand harsh punishment for every mistake","To forbid all mercy"],
    "Exodus 21:23–25 gave judges a fair limit, so justice would not turn cruel. Jesus taught His followers not to take personal revenge (Matthew 5:38–39).",
    ["It guided judges, not personal revenge, and Jesus forbade revenge (Matthew 5:38–39).","Exodus 21:23 applies it to cases of serious injury, not every mistake.","The same God describes Himself as “forgiving iniquity, transgression, and sin” (Exodus 34:7)."]),
  mc("How were the Israelites to treat foreigners, widows and orphans?",
    ["They must not exploit or mistreat them","Send them out of the camp","Make them servants","Ignore them"],
    "Exodus 22:21–22: “you yourselves were foreigners in the land of Egypt.” James 1:27 says pure religion includes caring “for orphans and widows in their distress.”"),
  mc("What were the Israelites told to do if they found an enemy’s ox or donkey wandering off?",
    ["Return it to him","Keep it as payment","Leave it alone","Sell it at market"],
    "Exodus 23:4–5. Even an enemy was to be helped. Jesus went further: “love your enemies and pray for those who persecute you” (Matthew 5:44)."),
  tf("Israel was to celebrate three feasts to the LORD every year.", true,
    "Exodus 23:14–16: the Feast of Unleavened Bread, the Feast of Harvest and the Feast of Ingathering. Each one remembered God’s rescue and His gifts."),
  mc("What did the people say when Moses read the Book of the Covenant to them?",
    ["“All that the LORD has spoken we will do, and we will be obedient.”","“Speak to us yourself and we will listen.”","“Come, make us gods who will go before us.”","“What is it?”"],
    "Exodus 24:7. Within weeks they broke that promise at the golden calf (32:1). The old covenant showed how much God’s people needed a new one."),
  mcN("What did Moses splatter on the people to confirm the covenant?",
    ["Blood","Water from the rock","Anointing oil","Ashes"],
    "Exodus 24:8: “This is the blood of the covenant.” At the Last Supper Jesus said, “This cup is the new covenant in My blood” (Luke 22:20; Hebrews 9:18–20).",
    ["The water from the rock was for drinking (Exodus 17:6).","Anointing oil set apart Aaron and his sons as priests (Exodus 30:30).","Ashes are not part of this ceremony (Exodus 24:6–8)."]),
  Object.assign(persp("How does the law of Moses apply to Christians?",
    "Exodus 21–23 contains laws about servants, property, worship and justice. Christians agree that Jesus fulfilled the law (Matthew 5:17) and that no one is made right with God by keeping it (Galatians 2:16), but they differ on how its commands guide believers today.",
    [
      { name:"Moral, civil and ceremonial", held:"Many Baptists and Reformed Christians", home:true,
        why:"This view sorts the law into three kinds. Ceremonial laws about sacrifices and feasts were “a shadow of the good things to come” and are fulfilled in Christ (Hebrews 10:1). Civil laws governed Israel as a nation, though their principles of justice still teach. The moral law, summed up in the Ten Commandments, still shows how to love God and neighbor (Romans 13:8–10).",
        texts:"Hebrews 10:1 · Romans 13:8–10 · Matthew 22:37–40" },
      { name:"Fulfilled as a whole; the law of Christ now", held:"Some Baptists (New Covenant theology) and many dispensationalists",
        why:"The law of Moses was one covenant given to Israel, and the new covenant has made the first “obsolete” (Hebrews 8:13). The law was a guardian until Christ came (Galatians 3:24–25). Believers now fulfill “the law of Christ” (Galatians 6:2), which repeats and deepens many of the old commands.",
        texts:"Hebrews 8:13 · Galatians 3:24–25 · Galatians 6:2" },
      { name:"Law and gospel", held:"Lutheran Christians",
        why:"This view stresses that the law does different jobs: it restrains evil in society, shows people their sin so they run to Christ (Romans 3:20), and guides believers in grateful living. The gospel, not the law, gives life and forgiveness.",
        texts:"Romans 3:20 · Galatians 3:24" }
    ],
    "All agree that the law is holy and points to Christ, that salvation is by grace through faith, and that “love is the fulfillment of the law” (Romans 13:10)."),
    { weight:'secondary', weightNote:"These are differences in how to read the Bible’s storyline; all hold that Christ fulfilled the law and saves by grace." }),
  order("Put these events in order, earliest first.",
    ["Laws about Hebrew servants","Laws protecting foreigners, widows and orphans","Laws about the three yearly feasts","The covenant is sealed with blood","Moses stays on the mountain forty days"],
    "Exodus 21:2; 22:21–22; 23:14–16; 24:8; 24:18. Joshua went up the mountain with Moses as his attendant (24:13)."),
  blank("Exodus 23:9", ["oppress","foreigners","Egypt"], ["welcome","slaves","Canaan"])
]},

// ───────────────────────── 810 ─────────────────────────
{ id:810, title:"Plans for the Tabernacle", sub:"A holy tent where God would dwell",
  chapters:"Exodus 25–31", tier:"Theologian", verses:["Exodus 25:8"], items:[
  mc("Who was to bring the offering for the tabernacle?",
    ["Everyone whose heart compelled him","Only the priests","Only the rich","Pharaoh’s officials"],
    "Exodus 25:2. God wanted gifts given willingly. Paul says, “God loves a cheerful giver” (2 Corinthians 9:7)."),
  mc("Why did God tell Israel to build the sanctuary?",
    ["So that He could dwell among them","To store Egypt’s gold","To house the elders","To serve as a fortress"],
    "Exodus 25:8; 29:45–46. John 1:14 says the Word “made His dwelling among us.” In Jesus, God came to live with His people in person."),
  mcN("What was placed on top of the ark of the covenant?",
    ["The mercy seat with two gold cherubim","The golden lampstand","The bronze altar","The table for the bread"],
    "Exodus 25:17–22. God said, “I will meet with you there above the mercy seat.” Inside the ark went the Testimony, the tablets of the law (25:21).",
    ["The lampstand stood in the Holy Place, opposite the table (Exodus 26:35).","The bronze altar stood near the entrance for burnt offerings (Exodus 27:1–2; 40:29).","The table held the Bread of the Presence outside the veil (Exodus 25:30; 26:35)."]),
  mc("How many lamps were on the golden lampstand?",
    ["Seven","Twelve","Three","Ten"],
    "Exodus 25:31, 37. It was hammered from one piece of pure gold, with cups shaped like almond blossoms on its six branches (25:33)."),
  mc("What separated the Holy Place from the Most Holy Place?",
    ["A veil with cherubim worked into it","A stone wall","A bronze gate","A curtain of animal skins"],
    "Exodus 26:31–33. When Jesus died, the veil of the temple was torn in two from top to bottom (Matthew 27:51), opening “the new and living way” to God (Hebrews 10:20)."),
  mcN("What was engraved on the twelve stones of the high priest’s breastpiece?",
    ["The names of the twelve tribes of Israel","The Ten Commandments","The names of Egypt’s gods","The ten plagues"],
    "Exodus 28:21, 29. Aaron carried Israel’s names over his heart before the LORD. Jesus, the great high priest, is able to sympathize with the weaknesses of His people (Hebrews 4:14–15).",
    ["The commandments were written on the two stone tablets (Exodus 31:18).","Israel was to have no other gods (Exodus 20:3), let alone wear their names.","The plagues are not mentioned on the priestly garments (Exodus 28:15–21)."]),
  tf("A gold plate on the high priest’s turban was engraved “HOLY TO THE LORD.”", true,
    "Exodus 28:36–38. The priest stood before a holy God on behalf of the people. Peter calls all believers “a royal priesthood” (1 Peter 2:9)."),
  mc("Whom did God fill with His Spirit to lead the craftsmen?",
    ["Bezalel of the tribe of Judah","Aaron","Joshua","Jethro"],
    "Exodus 31:2–3. God gave him skill, ability and knowledge for artistic work. Oholiab of the tribe of Dan was chosen as his assistant (31:6)."),
  order("Put these in the order God described them, earliest first.",
    ["The ark","The table for the bread","The lampstand","The bronze altar","The priests’ holy garments"],
    "Exodus 25:10; 25:23; 25:31; 27:1; 28:2. God began with the ark, the place of His presence, and worked outward."),
  build("Exodus 25:8")
]},

// ───────────────────────── 811 ─────────────────────────
{ id:811, title:"The Golden Calf", sub:"Israel sins, Moses prays, God shows mercy",
  chapters:"Exodus 32–34", tier:"Theologian", verses:["Exodus 34:6"], items:[
  mc("Why did the people ask Aaron to make gods for them?",
    ["Moses was delayed in coming down from the mountain","Pharaoh commanded it","The manna had stopped","God told them to"],
    "Exodus 32:1. Impatience turned into idolatry. Only weeks earlier they had promised, “All that the LORD has spoken we will do” (24:7)."),
  mcN("What did Aaron make the calf from?",
    ["Gold earrings","Bronze mirrors","Acacia wood","Stones from the altar"],
    "Exodus 32:2–4. The people said, “These, O Israel, are your gods, who brought you up out of the land of Egypt!” Later Aaron claimed the calf simply came out of the fire (32:24).",
    ["Bronze mirrors were given later to make the basin (Exodus 38:8).","Acacia wood was used for the tabernacle furniture (Exodus 25:10).","The calf was molten gold (Exodus 32:4)."]),
  mc("How did Moses respond when God said He would destroy the people?",
    ["He pleaded for them, reminding God of His promises","He agreed they should be destroyed","He fled back to Midian","He blamed Aaron alone"],
    "Exodus 32:11–14. Moses appealed to God’s glory and His oath to Abraham, Isaac and Israel, and the LORD relented. Jesus is the greater intercessor, who “always lives to intercede” for His people (Hebrews 7:25)."),
  tf("When Moses saw the calf and the dancing, he threw down the stone tablets and broke them.", true,
    "Exodus 32:19. The shattered tablets pictured the broken covenant. Later God told Moses to chisel out two new tablets (34:1)."),
  mc("What did Moses ask God to do if He would not forgive the people?",
    ["Blot Moses out of the book God had written","Take all the gold in the camp","Send them back to Egypt","Choose a new leader"],
    "Exodus 32:32. Moses could not pay for their sin, but Jesus did: He “redeemed us from the curse of the law by becoming a curse for us” (Galatians 3:13)."),
  mc("How did the LORD speak with Moses at the Tent of Meeting?",
    ["Face to face, as a man speaks to his friend","Only through dreams","Only through Aaron","Through the magicians"],
    "Exodus 33:11. Young Joshua would not leave the tent. Moses still longed for more and asked, “Please show me Your glory” (33:18)."),
  mcN("Where did God place Moses when His glory passed by?",
    ["In a cleft of the rock","Inside the ark","On Pharaoh’s throne","In the burning bush"],
    "Exodus 33:20–23. God covered Moses with His hand, for “no one can see Me and live.” John 1:18 says the one and only Son has made God known.",
    ["Only the Testimony was placed inside the ark (Exodus 25:21).","Moses was on the mountain with the LORD (Exodus 34:2), far from Pharaoh.","The burning bush was at his first call, years earlier (Exodus 3:2)."]),
  mc("What happened to Moses’ face after he spoke with the LORD?",
    ["It became radiant","It turned pale","It was hidden in a cloud","It aged suddenly"],
    "Exodus 34:29–35. He put a veil over it. Paul says believers, “with unveiled faces,” are being transformed into the Lord’s image (2 Corinthians 3:18)."),
  order("Put these events in order, earliest first.",
    ["The people make a golden calf","Moses breaks the tablets","Moses asks to be blotted out for the people","The LORD passes in front of Moses","Moses comes down with a radiant face"],
    "Exodus 32:4; 32:19; 32:32; 34:6; 34:29."),
  blank("Exodus 34:6", ["compassionate","slow","faithfulness"], ["mighty","quick","judgment"])
]},

// ───────────────────────── 812 ─────────────────────────
{ id:812, title:"The Glory Fills the Tabernacle", sub:"Built as commanded and filled with glory",
  chapters:"Exodus 35–40", tier:"Theologian", verses:["Exodus 40:34"], items:[
  mc("What problem did the craftsmen report as the people kept bringing gifts?",
    ["The people were bringing more than enough","The gold had run out","No one would give anything","The wood had rotted"],
    "Exodus 36:5–7. Moses had to tell the people to stop giving. Everyone “whose heart stirred him” had brought an offering (35:21)."),
  mcN("Which two craftsmen did God gift to lead and teach the work?",
    ["Bezalel and Oholiab","Aaron and Hur","Nadab and Abihu","Joshua and Caleb"],
    "Exodus 35:30–35. God filled them with skill and gave them the ability to teach others. Skilled work can be done for God’s glory.",
    ["Aaron and Hur held up Moses’ hands (Exodus 17:12) and led while he was away (Exodus 24:14).","Nadab and Abihu were Aaron’s sons, chosen as priests (Exodus 28:1).","Joshua and Caleb were the two faithful spies, later on (Numbers 14:6)."]),
  mc("What was the bronze basin made from?",
    ["The mirrors of the women who served at the entrance","Melted-down weapons","Pharaoh’s chariots","The golden calf"],
    "Exodus 38:8. Everyday possessions were given up for worship. The priests washed their hands and feet there before serving (30:18–21)."),
  tf("The Israelites did all the work just as the LORD had commanded Moses.", true,
    "Exodus 39:42–43. Moses inspected it and blessed them. The phrase “as the LORD had commanded” rings out again and again through these chapters."),
  mc("When was the tabernacle first set up?",
    ["On the first day of the first month of the second year","On the night of the Passover","On the day they crossed the sea","Forty years after leaving Egypt"],
    "Exodus 40:17. Almost a year after the exodus, God’s dwelling place stood in the middle of the camp."),
  mc("What happened when Moses finished the work?",
    ["The cloud covered the tent and the glory of the LORD filled the tabernacle","Fire destroyed the tent","The people forgot about it","Pharaoh attacked the camp"],
    "Exodus 40:33–35. The glory was so great that even Moses could not enter. The book that began with slaves building cities for Pharaoh ends with God living among His people."),
  mcN("How did Israel know when to move on?",
    ["They set out when the cloud lifted from the tabernacle","Moses cast lots each morning","They followed the stars","Aaron blew a horn every seventh day"],
    "Exodus 40:36–38. When the cloud stayed, they stayed. God’s presence guided every stage of the journey, with fire in the cloud by night.",
    ["No lots are mentioned; the cloud led them (Exodus 40:36).","God led them by the pillar of cloud and fire, not the stars (Exodus 13:21).","They moved when the cloud lifted, not on a weekly schedule (Exodus 40:37)."]),
  mc("How does John’s Gospel connect Jesus with the tabernacle?",
    ["The Word “made His dwelling among us,” full of grace and truth","Jesus was born inside the tabernacle","Jesus rebuilt Moses’ tent","Jesus ended all worship"],
    "John 1:14. God’s glory once filled a tent; now it is seen in Jesus. Revelation 21:3 looks ahead to the day when “the dwelling place of God is with man.”"),
  order("Put these events in order, earliest first.",
    ["The people bring their offerings","Bezalel and Oholiab are named to lead the work","Moses inspects and blesses the work","Moses sets up the tabernacle","The glory of the LORD fills it"],
    "Exodus 35:21; 35:30–34; 39:43; 40:17–18; 40:34."),
  build("Exodus 40:34")
]}
];

const reads = {
  801:{ ref:"Exodus 2:1–15", book:"Exodus", why:"A brave mother, a watchful sister and a royal princess: God protects the baby who will one day lead His people out." },
  802:{ ref:"Exodus 3:1–15", book:"Exodus", why:"A bush that will not burn up, holy ground, and the name of God: “I AM WHO I AM.”" },
  803:{ ref:"Exodus 5:1–23", book:"Exodus", why:"Pharaoh says no, the work gets harder, and Moses brings his honest questions to God." },
  804:{ ref:"Exodus 9:13–35", book:"Exodus", why:"The terrible hail shows there is no one like the LORD in all the earth, yet Pharaoh hardens his heart again." },
  805:{ ref:"Exodus 12:1–28", book:"Exodus", why:"God gives the Passover: a spotless lamb, blood on the doorframes, and a meal eaten ready to leave." },
  806:{ ref:"Exodus 14:10–31", book:"Exodus", why:"Trapped between the army and the sea, Israel watches the LORD fight for them." },
  807:{ ref:"Exodus 16:1–21", book:"Exodus", why:"Grumbling people wake up to bread from heaven, enough for each day." },
  808:{ ref:"Exodus 20:1–21", book:"Exodus", why:"From a smoking, trembling mountain, God speaks the Ten Commandments to the people He rescued." },
  809:{ ref:"Exodus 24:1–18", book:"Exodus", why:"The people promise to obey, the covenant is sealed with blood, and the elders see the God of Israel." },
  810:{ ref:"Exodus 25:1–22", book:"Exodus", why:"God gives the pattern for His dwelling, starting with the ark and the mercy seat." },
  811:{ ref:"Exodus 32:1–20", book:"Exodus", why:"While Moses is on the mountain, the people dance around a golden calf." },
  812:{ ref:"Exodus 40:16–38", book:"Exodus", why:"Moses sets up the tabernacle exactly as commanded, and the glory of the LORD fills it." }
};

const responds = {
  801:{ q:"Where do you need to remember that God hears the cries of people who are suffering?",
    pray:["a God who hears and remembers","fear of powerful people","courage like the midwives"],
    acts:["Pray by name for someone who is being treated unfairly","Do one brave, right thing this week even if it costs you","Thank God for someone who protected you when you were young"] },
  802:{ q:"What excuse do you tend to give when God asks you to do something hard?",
    pray:["the great I AM","making excuses instead of obeying","trust that He is with me"],
    acts:["Write down one thing God may be asking of you and take a first step","Read Exodus 3:14 and John 8:58 side by side","Encourage someone who feels unqualified for what God has given them to do"] },
  803:{ q:"When obeying God makes things harder at first, where do you take your questions?",
    pray:["His mighty hand and sure promises","discouragement and complaining","faith to wait for His timing"],
    acts:["Bring one honest question to God in prayer this week","Memorize one of God’s promises from Exodus 6:6–8","Encourage someone whose situation got worse after they did the right thing"] },
  804:{ q:"Is there an area where you keep saying sorry to God but then go back to the same sin?",
    pray:["the LORD who has no equal","a stubborn, hardened heart","a soft heart that listens"],
    acts:["Name one area where your heart is stubborn and ask God to soften it","Turn away from a sin you keep returning to, not only from its consequences","Tell someone one way God has shown His power in your life"] },
  805:{ q:"Are you trusting the blood of Jesus, our Passover lamb, to shelter you from judgment?",
    pray:["the Lamb who was sacrificed","trusting anything but His blood","grateful, ready obedience"],
    acts:["Read 1 Corinthians 5:7 and John 1:29 and thank Jesus","Explain the Passover to a child or friend, as Exodus 12:26–27 says to","Take the Lord’s Supper this month with fresh thankfulness"] },
  806:{ q:"What situation feels like a sea in front of you and an army behind you right now?",
    pray:["the LORD who fights for me","panic and fear","stillness and trust"],
    acts:["Sit quietly for five minutes and pray Exodus 14:14","Sing or listen to a song of praise for God’s rescue","Write down a time God made a way when there seemed to be none"] },
  807:{ q:"Do you trust God for today’s needs, or do you worry and grumble about tomorrow?",
    pray:["daily bread from His hand","grumbling and ingratitude","trust for today"],
    acts:["Thank God at every meal this week, slowly and on purpose","Hold up a tired leader’s arms by encouraging your pastor or a parent","Ask for help with a task that is too heavy for you alone"] },
  808:{ q:"Which of the Ten Commandments do you most need God’s help to keep this week?",
    pray:["a God who rescues first","idols that crowd Him out","love for God and neighbor"],
    acts:["Read Exodus 20:1–17 slowly and pray through each command","Honor a parent or older person with a call, note or kind act","Set apart time this Sunday to worship and rest"] },
  809:{ q:"Who is the foreigner, widow or orphan near you that God wants you to notice?",
    pray:["His justice and mercy","ignoring people in need","a heart that treats others fairly"],
    acts:["Welcome someone new at church or school this week","Help someone you find difficult, as Exodus 23:4–5 says","Thank Jesus for His blood of the new covenant"] },
  810:{ q:"What would change if you really believed God wants to dwell with His people?",
    pray:["God who dwells with His people","half-hearted giving","a willing, generous heart"],
    acts:["Give something to God’s work this week cheerfully, not grudgingly","Use a skill you have to serve your church","Read Hebrews 4:14–16 and pray boldly"] },
  811:{ q:"What do you turn to when God seems slow, and how does Exodus 34:6 call you back?",
    pray:["the compassionate and gracious LORD","impatience that turns to idols","a heart that prays for others"],
    acts:["Pray for someone else’s sin and need, as Moses did","Get rid of something that has become a rival to God in your life","Memorize Exodus 34:6"] },
  812:{ q:"How does it change your day to know that God’s glory is seen in Jesus, who dwells with His people?",
    pray:["His glory dwelling with His people","doing things my own way","obedience just as He commands"],
    acts:["Do one task this week carefully, as if for the Lord","Give generously to a need at church","Read John 1:14 and Revelation 21:3 and thank God for His presence"] }
};

const verses = {
  "Exodus 2:24":"So God heard their groaning, and He remembered His covenant with Abraham, Isaac, and Jacob.",
  "Exodus 3:14":"God said to Moses, “I AM WHO I AM. This is what you are to say to the Israelites: ‘I AM has sent me to you.’”",
  "Exodus 6:7":"I will take you as My own people, and I will be your God. Then you will know that I am the LORD your God, who brought you out from under the yoke of the Egyptians.",
  "Exodus 9:16":"But I have raised you up for this very purpose, that I might display My power to you, and that My name might be proclaimed in all the earth.",
  "Exodus 12:13":"The blood on the houses where you are staying will be a sign; when I see the blood, I will pass over you. No plague will fall on you to destroy you when I strike the land of Egypt.",
  "Exodus 14:14":"The LORD will fight for you; you need only to be still.”",
  "Exodus 16:4":"Then the LORD said to Moses, “Behold, I will rain down bread from heaven for you. Each day the people are to go out and gather enough for that day. In this way I will test whether or not they will follow My instructions.",
  "Exodus 20:2":"“I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.",
  "Exodus 23:9":"Do not oppress a foreign resident, since you yourselves know how it feels to be foreigners; for you were foreigners in the land of Egypt.",
  "Exodus 25:8":"And they are to make a sanctuary for Me, so that I may dwell among them.",
  "Exodus 34:6":"Then the LORD passed in front of Moses and called out: “The LORD, the LORD God, is compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness,",
  "Exodus 40:34":"Then the cloud covered the Tent of Meeting, and the glory of the LORD filled the tabernacle."
};

const verseNotes = {
  "Exodus 2:24":"Israel’s cries did not vanish into the air. God heard, and He remembered the promises He had made to Abraham, Isaac and Jacob.",
  "Exodus 3:14":"God names Himself as the One who simply is, needing no one and never changing. Jesus took this name on His own lips (John 8:58).",
  "Exodus 6:7":"This is the heart of God’s covenant: “I will take you as My own people, and I will be your God.” The same promise echoes all the way to Revelation 21:3.",
  "Exodus 9:16":"Even a proud king who opposed God served God’s purpose. The LORD’s aim was that His name would be known in all the earth (Romans 9:17).",
  "Exodus 12:13":"Israel was safe not because they were better than the Egyptians, but because of the blood. Paul calls Jesus “Christ, our Passover lamb” (1 Corinthians 5:7).",
  "Exodus 14:14":"With the sea ahead and chariots behind, Israel could not save themselves. The LORD fought for them, and salvation is still His work.",
  "Exodus 16:4":"God gave just enough bread for each day so His people would learn to trust Him daily. Jesus calls Himself the true bread from heaven (John 6:32–35).",
  "Exodus 20:2":"Before God gave a single command, He reminded Israel that He had already rescued them. Obedience is the response of people God has saved.",
  "Exodus 23:9":"Israel knew what it felt like to be strangers and slaves, so they were to treat outsiders with kindness. God’s people remember His mercy by showing mercy.",
  "Exodus 25:8":"The whole tabernacle existed for one reason: so that God could dwell among His people. That longing is fulfilled in Jesus (John 1:14).",
  "Exodus 34:6":"Right after Israel’s worst sin, God revealed His character: compassionate, gracious, slow to anger, full of loving devotion and faithfulness. The rest of the Bible keeps returning to these words.",
  "Exodus 40:34":"Exodus ends with God’s glory filling the tent in the middle of His people’s camp. Slaves of Pharaoh had become the people with whom God lives."
};

const chars = [
  { id:"moses",  n:"Moses",  ini:"MO", r:"legendary", fact:"The LORD spoke to Moses face to face, as a man speaks to his friend (Exodus 33:11)." },
  { id:"aaron",  n:"Aaron",  ini:"AA", r:"epic",      fact:"Aaron spoke for Moses, and God chose him and his sons to serve as Israel’s first priests (Exodus 4:16; 28:1)." },
  { id:"miriam", n:"Miriam", ini:"MI", r:"rare",      fact:"After the Red Sea, Miriam the prophetess led the women with tambourines in a song to the LORD (Exodus 15:20–21)." },
  { id:"joshua", n:"Joshua", ini:"JS", r:"rare",      fact:"Joshua led Israel against Amalek while Moses held up his hands on the hill (Exodus 17:10–13)." }
];

const looks = {
  moses:  { skin:'b', hair:'wht', style:'long', beard:'long', age:'old', head:'cloth', headC:'#e3d6b8', band:'#7a4a2a', robe:'#9a4a2c', trim:'#e0c27a', acc:'crook' },
  aaron:  { skin:'b', hair:'gry', style:'long', beard:'long', age:'old', head:'turban', headC:'#f2ede0', band:'#24508f', robe:'#24508f', trim:'#d8b04a', acc:'star' },
  miriam: { skin:'b', hair:'gry', fem:1, head:'veil', headC:'#e9d9a8', joy:1, robe:'#a8436b', trim:'#e8c56a', acc:'gift' },
  joshua: { skin:'c', hair:'brn', style:'cap', beard:'short', age:'young', robe:'#5f6f2e', trim:'#b8893a', acc:'none' }
};

const profiles = {
  moses:{ title:"Prophet and deliverer",
    bio:"Moses was drawn out of the Nile as a baby, raised in Pharaoh’s palace, and spent forty years as a shepherd in Midian. God called him at the burning bush to lead Israel out of slavery, and through him God gave the law at Sinai. Hebrews says Moses was faithful as a servant in God’s house, while Christ is faithful as the Son (Hebrews 3:5–6).",
    story:[["Drawn out of the Nile","Exodus 2:10"],["Meets God at the burning bush","Exodus 3:4"],["Confronts Pharaoh","Exodus 5:1"],["Leads Israel through the sea","Exodus 14:21"],["Receives the tablets on Sinai","Exodus 31:18"],["Sees the LORD pass by","Exodus 34:6"]],
    said:"Exodus 14:13",
    links:[["aaron","brother"],["miriam","sister"],["joshua","assistant"]],
    lv:[801,802,803,804,805,806,807,808,809,810,811,812],
    ask:[
      ["Why did Pharaoh’s daughter name him Moses?","She drew him out of the water","He was born in Goshen","He was a shepherd","He was the son of a king","Exodus 2:10: “I drew him out of the water.”"],
      ["Where did Moses flee after killing an Egyptian?","Midian","Goshen","Canaan","Babylon","Exodus 2:15."],
      ["What did God tell Moses to take off at the burning bush?","His sandals","His cloak","His ring","His belt","Exodus 3:5: the place where he stood was holy ground."],
      ["How old was Moses when he spoke to Pharaoh?","Eighty","Forty","Sixty","One hundred twenty","Exodus 7:7. Aaron was eighty-three."],
      ["What did Moses stretch out over the sea?","His hand","A net","A torch","A banner","Exodus 14:21: the LORD drove back the sea with a strong east wind."],
      ["Who held up Moses’ hands during the battle with Amalek?","Aaron and Hur","Joshua and Caleb","Jethro and Zipporah","Nadab and Abihu","Exodus 17:12."],
      ["How long did Moses stay on the mountain after entering the cloud?","Forty days and forty nights","Seven days","Three days","One full year","Exodus 24:18."],
      ["What did Moses ask the LORD to show him?","His glory","The promised land","The future","Pharaoh’s plans","Exodus 33:18: “Please show me Your glory.”"]
    ]},
  aaron:{ title:"The first high priest",
    bio:"Aaron, Moses’ older brother, spoke for Moses before Israel and Pharaoh and stretched out his staff in the early plagues. God chose him and his sons as Israel’s priests and clothed him in holy garments. He failed badly when he made the golden calf, yet God kept him in His service.",
    story:[["Meets Moses at the mountain of God","Exodus 4:27"],["Speaks for Moses to the people","Exodus 4:30"],["His staff swallows the magicians’ staffs","Exodus 7:12"],["Holds up Moses’ hands","Exodus 17:12"],["Chosen with his sons as priests","Exodus 28:1"],["Makes the golden calf","Exodus 32:4"]],
    said:"Exodus 32:24",
    links:[["moses","brother"],["miriam","sister"]],
    lv:[802,803,804,805,807,809,810,811],
    ask:[
      ["How was Aaron related to Moses?","Older brother","Younger brother","Cousin","Father-in-law","Exodus 7:7: Aaron was eighty-three when Moses was eighty."],
      ["What role did God give Aaron when Moses said he could not speak well?","Spokesman for Moses","Captain of the army","Builder of the tabernacle","Judge over Midian","Exodus 4:14–16."],
      ["What happened to Aaron’s staff before Pharaoh?","It became a serpent and swallowed the magicians’ staffs","It burst into flames","It turned into gold","It grew leaves","Exodus 7:10–12."],
      ["Who helped Aaron hold up Moses’ hands?","Hur","Joshua","Jethro","Caleb","Exodus 17:12."],
      ["Which sons served as priests with Aaron?","Nadab, Abihu, Eleazar and Ithamar","Gershom and Eliezer","Reuben and Simeon","Joshua and Caleb","Exodus 28:1."],
      ["What did Aaron carry over his heart on the breastpiece?","The names of the sons of Israel","A scroll of the law","A jar of manna","A golden bell","Exodus 28:29."],
      ["What did Aaron make while Moses was on the mountain?","A golden calf","A bronze serpent","A stone pillar","A second ark","Exodus 32:4."],
      ["What excuse did Aaron give for the calf?","He threw the gold into the fire and out came the calf","Moses had told him to make it","The Egyptians made it","It fell from the sky","Exodus 32:24."]
    ]},
  miriam:{ title:"Prophetess and song leader",
    bio:"Miriam was the sister of Moses and Aaron (Numbers 26:59), and most readers see her as the sister who watched over baby Moses in the reeds. After the Red Sea she led the women in praise with tambourines and dancing. Centuries later the prophet Micah named her with Moses and Aaron among the leaders God sent to Israel.",
    story:[["Watches over her baby brother","Exodus 2:4"],["Offers to find a Hebrew nurse","Exodus 2:7"],["Leads the women with a tambourine","Exodus 15:20"],["Sings of God’s victory","Exodus 15:21"],["Remembered as a leader God sent","Micah 6:4"]],
    said:"Exodus 15:21",
    links:[["moses","brother"],["aaron","brother"]],
    lv:[801,806],
    ask:[
      ["What did Moses’ sister do while he lay in the basket?","Stood at a distance to see what would happen","Hid in the palace","Ran to Midian","Told Pharaoh","Exodus 2:4."],
      ["Whom did the sister offer to call to nurse the baby?","One of the Hebrew women","An Egyptian servant","Pharaoh’s wife","A priest of Midian","Exodus 2:7–8: she went and called the boy’s own mother."],
      ["What title does Exodus 15:20 give Miriam?","Prophetess","Queen","Judge","Priestess","Exodus 15:20."],
      ["What did Miriam take in her hand to lead the women?","A tambourine","A harp","A torch","A staff","Exodus 15:20."],
      ["What did Miriam sing had been thrown into the sea?","The horse and rider","Pharaoh’s crown","The golden calf","The magicians’ staffs","Exodus 15:21."],
      ["Exodus 15:20 calls Miriam the sister of which brother?","Aaron","Joshua","Hur","Jethro","Exodus 15:20: “Miriam the prophetess, Aaron’s sister.”"],
      ["Which prophet later named Miriam with Moses and Aaron as leaders God sent?","Micah","Jonah","Elijah","Daniel","Micah 6:4."],
      ["Who were Miriam’s parents, according to Numbers 26:59?","Amram and Jochebed","Jethro and Zipporah","Abraham and Sarah","Levi and Leah","Numbers 26:59."]
    ]},
  joshua:{ title:"Moses’ faithful assistant",
    bio:"Joshua son of Nun led Israel’s fighters against Amalek while Moses prayed on the hill. As Moses’ young assistant he went up the mountain of God with him and stayed near the Tent of Meeting. After Moses died, Joshua would lead Israel into the promised land.",
    story:[["Leads the fight against Amalek","Exodus 17:10"],["Overwhelms Amalek","Exodus 17:13"],["Goes up the mountain with Moses","Exodus 24:13"],["Hears the noise in the camp","Exodus 32:17"],["Stays at the Tent of Meeting","Exodus 33:11"],["Takes Moses’ place as leader","Deuteronomy 34:9"]],
    said:"Exodus 32:17",
    links:[["moses","mentor"]],
    lv:[807,809,811],
    ask:[
      ["Whom did Joshua lead Israel to fight at Rephidim?","The Amalekites","The Egyptians","The Philistines","The Midianites","Exodus 17:8–10."],
      ["What was Moses doing while Joshua fought?","Holding up his hands on the hilltop","Leading the chariots","Building the ark","Sleeping in his tent","Exodus 17:10–11."],
      ["What did God tell Moses to write on a scroll and recite to Joshua?","That He would blot out the memory of Amalek","The Ten Commandments","The plans for the tabernacle","The names of the twelve tribes","Exodus 17:14."],
      ["What is Joshua called when he goes up the mountain with Moses?","His attendant","His brother","His priest","His spokesman","Exodus 24:13."],
      ["What did Joshua think the noise from the camp was?","The sound of war","A wedding feast","Thunder","A ram’s horn","Exodus 32:17: “The sound of war is in the camp.”"],
      ["What did young Joshua do at the Tent of Meeting?","He would not leave the tent","He guarded the gold","He wrote down the law","He played the harp","Exodus 33:11."],
      ["Who was Joshua’s father?","Nun","Hur","Amram","Jethro","Exodus 33:11: “Joshua son of Nun.”"],
      ["What did God later command Joshua to be?","Strong and courageous","Silent and still","Rich and famous","Quick and clever","Joshua 1:9."]
    ]}
};

const scenes = {
  801:'egypt', 802:'light', 803:'egypt', 804:'egypt', 805:'passover', 806:'redsea',
  807:'desert', 808:'sinai', 809:'sinai', 810:'tabernacle', 811:'tent', 812:'tabernacle'
};

return { lessons, reads, responds, verses, verseNotes, chars, looks, profiles, scenes };
})();

// Barley · Story Path · ACT 3: Rescue (episodes 531–535)
// Act description: Passover, the Red Sea and Sinai: God saves His people and lives among them.
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, order, mapQ, blank, build, step, whereJesus, persp.
const STORY3 = (() => {

const TIER = "Act 3 · Rescue";

const lessons = [
// ───────────────────────── 531 ─────────────────────────
{ id:531, title:"Slaves in Egypt", sub:"God hears, remembers and comes down",
  tier:TIER, verses:["Exodus 2:24"], items:[
  mc("Genesis ends with Jacob’s family safe in Egypt. What does Exodus 1 say happened to them next?",
    ["They multiplied, then a new king enslaved them","They all returned home to Canaan","They forgot God and became Egyptians","They conquered Egypt and ruled it"],
    "Exodus 1:7–8: the Israelites became “exceedingly numerous,” and then “a new king, who did not know Joseph, came to power in Egypt.” Pharaoh tried to crush them, but the more they were oppressed, the more they multiplied (Exodus 1:12)."),
  tf("The slavery in Egypt took God by surprise.", false,
    "Centuries earlier God told Abram that his descendants would be “enslaved and mistreated four hundred years,” and promised, “I will judge the nation they serve as slaves” (Genesis 15:13–14). Even the darkest chapter was inside God’s plan."),
  mapQ("God told Jacob, “Do not be afraid to go down to Egypt,” and promised to make his family a great nation there. Find that land.", "egypt",
    "Genesis 46:3–4. God promised to go down with Jacob and to bring his family back again. Exodus is the story of God keeping the second half of that promise."),
  order("From promise to rescue: put these in order, earliest first.",
    ["God tells Abram his descendants will be slaves in a foreign land","Jacob’s family moves to Egypt to be with Joseph","A new king forces the Israelites into hard labor","God calls Moses from a burning bush"],
    "Genesis 15:13; Genesis 46:6–7; Exodus 1:8–11; Exodus 3:2–10. Hundreds of years passed, but God did not lose track of a single promise."),
  mc("Exodus 2:24 says God “remembered His covenant” with Abraham, Isaac and Jacob. What does that mean?",
    ["He was about to act on His promise","He had forgotten Israel until then","He decided to make a brand-new promise","He chose to overlook Egypt’s cruelty"],
    "God never forgets His people (Isaiah 49:15). In the Bible, when God remembers, He moves: He heard, remembered, saw and took notice (Exodus 2:24–25), and then said, “I have come down to rescue them” (Exodus 3:8)."),
  step({scene:'desert', ch:'moses', role:'You are Moses, a shepherd in the wilderness near Horeb.',
    setup:'Forty years ago you fled from Egypt. Now God is speaking to you from a bush that burns without burning up, telling you to go back to Pharaoh and bring His people out.',
    choices:[
      {t:'Ask God who you are to do such a thing', r:'An honest question, and Moses asked exactly that.'},
      {t:'Ask what name to give when people ask who sent you', r:'A wise question, and God answered with His own name.'},
      {t:'Beg God to send someone else', r:'Many would feel the same, and Moses did say it, though it made the LORD angry.'}],
    ref:'Exodus 3:10-14',
    happened:'Moses asked, “Who am I, that I should go to Pharaoh?” God did not answer by praising Moses but by promising, “I will surely be with you” (Exodus 3:12). Then He revealed His name: “I AM WHO I AM.”'}),
  mc("When God sent Moses to Pharaoh, what did He say the rescue was for?",
    ["So His people could worship Him","So Israel could become richer than Egypt","So Moses could become king","So Pharaoh could join Israel"],
    "God told Pharaoh to “let My son go so that he may worship Me” (Exodus 4:23), and promised Moses that the people would worship at the very mountain of the bush (Exodus 3:12). God rescues people from slavery to bring them to Himself."),
  mcN("What does Hebrews 11:26 say Moses valued above the treasures of Egypt?",
    ["Disgrace for Christ","The wisdom of the Egyptians","Flocks and land in Midian","The approval of Pharaoh"],
    "Hebrews 11:24–26 says Moses refused to be called the son of Pharaoh’s daughter and “valued disgrace for Christ above the treasures of Egypt.” Long before Bethlehem, Moses was trusting the promised Savior.",
    ["Acts 7:22 says Moses was educated in that wisdom, but Hebrews 11:26 says he looked ahead to a greater reward.",
     "Moses kept flocks in Midian (Exodus 3:1), but Hebrews 11:26 names a far greater treasure.",
     "Hebrews 11:27 says Moses left Egypt “not fearing the king’s anger.”"]),
  build("Exodus 2:24"),
  whereJesus("God told Moses His name is “I AM WHO I AM.” What did Jesus say in John 8:58 that made His hearers pick up stones?",
    ["“Before Abraham was born, I am!”","That He was a prophet like Moses","That He had grown up in Nazareth","That He would go back to Egypt"],
    "John 8:58–59. Jesus took God’s own name from the burning bush, and His hearers understood the claim. The God who came down to rescue Israel came down in person to rescue the world.")
]},

// ───────────────────────── 532 ─────────────────────────
{ id:532, title:"The Passover", sub:"Saved under the blood of the lamb",
  tier:TIER, verses:["1 Corinthians 5:7"], items:[
  mc("According to Exodus 7:5, why did God strike Egypt with plagues?",
    ["So the Egyptians would know that He is the LORD","To make Moses famous","To give Israel time to pack","To win Pharaoh’s friendship"],
    "Exodus 7:5: “the Egyptians will know that I am the LORD.” Exodus 12:12 adds that God would “execute judgment against all the gods of Egypt.” Each plague showed Egypt’s idols to be powerless before the one true God."),
  tf("Israelite homes were spared on Passover night because those families were better people than the Egyptians.", false,
    "Exodus 12:13: “when I see the blood, I will pass over you.” What made the difference was not the family inside but the blood on the door. That is still how God saves sinners."),
  mc("What kind of lamb did Exodus 12:5 require for the Passover?",
    ["An unblemished year-old male","The oldest animal in the flock","One bought from an Egyptian","Any animal the family could spare"],
    "Exodus 12:5. Peter says believers were redeemed “with the precious blood of Christ, a lamb without blemish or spot” (1 Peter 1:19). Only a sinless substitute could take a sinner’s place."),
  order("Follow the Passover lamb through the Bible. Put these in order, earliest first.",
    ["Blood on the doorframes in Egypt","Israel keeps the Passover at Gilgal in the land","Jesus eats His last Passover with His disciples","Paul calls Christ “our Passover lamb”","Heaven sings to the Lamb who was slain"],
    "Exodus 12:7, 13; Joshua 5:10; Luke 22:15; 1 Corinthians 5:7; Revelation 5:9. The meal that remembered one rescue was pointing all along to a greater one."),
  mc("John 19:36 says one detail of Jesus’ death fulfilled Scripture. Which Passover rule does it echo?",
    ["None of the lamb’s bones could be broken","The lamb was eaten with unleavened bread","The lamb was chosen on the tenth day","Bitter herbs were eaten with the lamb"],
    "Exodus 12:46 says “you may not break any of the bones.” The soldiers broke the legs of the men crucified beside Jesus but not His, and John writes, “Not one of His bones will be broken” (John 19:32–36)."),
  mcN("In Exodus 12:26–27, what were parents to answer when their children asked what the Passover meant?",
    ["That the LORD passed over Israel’s houses and spared them","That it was an old custom, not to be questioned","That it celebrated Israel’s victory in battle","That it marked the start of the harvest"],
    "Exodus 12:27: “It is the Passover sacrifice to the LORD, who passed over the houses of the Israelites in Egypt.” God wanted the rescue retold in every home, from one generation to the next.",
    ["Exodus 12:26 expects children to ask, and God gave parents an answer to give.",
     "Israel did not fight that night; the LORD struck Egypt and passed over His people (Exodus 12:27).",
     "Passover remembered a rescue, kept “as a feast to the LORD” in memory of that night (Exodus 12:14)."]),
  mc("At His last Passover meal, what did Jesus say about the cup?",
    ["“This cup is the new covenant in My blood”","That it was a reminder of the plagues","That it was only for the twelve apostles","That it should be poured on the doorposts"],
    "Luke 22:20. At the very meal that remembered the lamb’s blood in Egypt, Jesus said His own blood would be poured out for His people. Every time believers share the Lord’s Supper, they remember this greater Passover."),
  mapQ("Matthew 2:15 says Jesus, like Israel long before, was called out of which land?", "egypt",
    "Matthew 2:15 quotes Hosea 11:1: “Out of Egypt I called My Son.” Jesus relived Israel’s story, and where Israel failed, He stayed faithful."),
  blank("1 Corinthians 5:7", ["leaven","Christ","lamb"], ["yeast","Moses","priest"]),
  whereJesus("John the Baptist saw Jesus coming and said, “Look, the Lamb of God.” What did he say this Lamb would do?",
    ["Take away the sin of the world","Lead Israel out from under Rome","Judge Pharaoh’s descendants","Replace the temple priests"],
    "John 1:29. Each Passover lamb sheltered one household for one night; the Lamb of God “takes away the sin of the world.” For everyone who trusts in His blood there is “no condemnation” (Romans 8:1).")
]},

// ───────────────────────── 533 ─────────────────────────
{ id:533, title:"Through the Sea", sub:"The LORD fights for His people",
  tier:TIER, verses:["Exodus 15:2"], items:[
  mc("Trapped between the sea and Pharaoh’s army, what did Moses tell the frightened people?",
    ["Stand firm and see the LORD’s salvation","Run back to Egypt before it is too late","Build a wall and get ready to fight","Let each family find its own way out"],
    "Exodus 14:13: “Do not be afraid. Stand firm and you will see the LORD’s salvation.” Israel could not save itself; Exodus 14:14 promises, “The LORD will fight for you.”"),
  step({scene:'redsea', ch:'moses', role:'You are Moses at the edge of the Red Sea.',
    setup:'Pharaoh’s chariots are closing in, and the people are shouting that it would have been better to stay slaves in Egypt. God tells you to lift your staff and stretch out your hand over the sea.',
    choices:[
      {t:'Stretch out your hand, as God said', r:'That is trusting obedience, and it is just what Moses did.'},
      {t:'First calm the frightened people', r:'Moses did speak courage to them, telling them not to be afraid.'},
      {t:'Ask God why He led everyone into this trap', r:'An honest prayer, and God had in fact led them there on purpose to show His glory.'}],
    ref:'Exodus 14:15-22',
    happened:'Moses stretched out his hand, and all that night the LORD drove back the sea with a strong east wind. The Israelites “went through the sea on dry ground, with walls of water on their right and on their left” (Exodus 14:22).'}),
  tf("The Israelites got through the Red Sea because they were brave enough to try.", false,
    "Minutes earlier they were terrified and complaining (Exodus 14:10–12). Exodus 14:30 says, “That day the LORD saved Israel.” The rescue was God’s work from start to finish."),
  mc("What did the people do after they saw God’s great power at the sea?",
    ["They feared the LORD and believed in Him","They went back to collect Egypt’s treasure","They named the sea after Moses","They argued over who should lead"],
    "Exodus 14:31 says the people “feared the LORD and believed in Him and in His servant Moses.” Then they sang, and Miriam led the women with tambourines (Exodus 15:1, 20–21)."),
  order("After the sea, Israel traveled through the wilderness. Put these in order, earliest first.",
    ["Crossing the Red Sea on dry ground","Bitter water made sweet at Marah","Bread from heaven every morning","Water from the rock at Horeb","Arriving at the Wilderness of Sinai"],
    "Exodus 14:22; Exodus 15:23–25; Exodus 16:4; Exodus 17:6; Exodus 19:1. Rescued people still grumbled, yet God kept feeding, guiding and carrying them."),
  mc("1 Corinthians 10:4 says the rock that gave Israel water in the wilderness was whom?",
    ["Christ","Moses","An angel","Aaron"],
    "1 Corinthians 10:1–4 says Israel “passed through the sea” and drank from “the spiritual rock that accompanied them, and that rock was Christ.” The Son was with His people in the wilderness long before Bethlehem."),
  mcN("Isaiah 43:16 looks back to the Red Sea. How does it describe the LORD?",
    ["He makes a way in the sea and a path through the waters","He stays far away from His people’s troubles","He saves only those who are strong","He leaves people to find their own path"],
    "Isaiah 43:16 calls Him the LORD “who makes a way in the sea.” God pointed back to the Red Sea to promise new rescues, and Isaiah 43:2 adds, “When you pass through the waters, I will be with you.”",
    ["Isaiah 43:2 says the opposite: when His people pass through the waters, He is with them.",
     "At the sea God saved a weak and frightened people who could do nothing (Exodus 14:10–14).",
     "Psalm 77:20 says God led His people “like a flock by the hand of Moses and Aaron.”"]),
  mc("Revelation 15:3 shows the redeemed beside a sea in heaven. What song are they singing?",
    ["The song of Moses and of the Lamb","The song of Lamech","A song of mourning for Egypt","A song of their own victories"],
    "Revelation 15:3: “they sang the song of God’s servant Moses and of the Lamb.” The song by the Red Sea was a preview of the final victory song of everyone rescued by Jesus."),
  blank("Exodus 15:2", ["strength","song","salvation"], ["shield","shepherd","rock"]),
  whereJesus("On the mountain where Jesus was transfigured, Moses and Elijah spoke with Him about His “departure.” Luke’s Greek word is exodos. What exodus was Jesus about to accomplish?",
    ["His death and resurrection at Jerusalem","A journey back to Egypt","Leading Israel out of the Roman Empire","A trip across the Sea of Galilee"],
    "Luke 9:31 says they spoke of the departure “which He was about to accomplish at Jerusalem.” Through the cross and the empty tomb Jesus led the greatest exodus of all, rescuing His people “from the dominion of darkness” (Colossians 1:13).")
]},

// ───────────────────────── 534 ─────────────────────────
{ id:534, title:"Sinai and the Covenant", sub:"Rescued first, then taught to live",
  tier:TIER, verses:["Exodus 20:3"], items:[
  mc("Before God gave the Ten Commandments, what did He remind Israel of first?",
    ["That He had brought them out of slavery","That they had to earn His love","That Egypt was still watching them","That Moses had written the laws"],
    "Exodus 20:2: “I am the LORD your God, who brought you out of the land of Egypt, out of the house of slavery.” The law came to people God had already rescued; obedience was their thankful response, not the price of their rescue."),
  order("Put the events of Sinai in order. Notice what comes first.",
    ["God carries Israel out of Egypt “on eagles’ wings”","Israel arrives at the mountain of God","God speaks the Ten Commandments","The people promise to obey, and the covenant is sealed with blood","The people worship a golden calf"],
    "Exodus 19:4; Exodus 19:1–2; Exodus 20:1–17; Exodus 24:7–8; Exodus 32:4. Grace came first, then the law, and then a sad reminder that people cannot keep it in their own strength."),
  mc("According to Exodus 19:6, what was Israel to be among the nations?",
    ["A kingdom of priests and a holy nation","An empire stronger than Egypt","A people with no neighbors","A nation of slaves to the law"],
    "Exodus 19:6. Israel was rescued to show the world what God is like. Peter gives the same calling to the church: “a royal priesthood, a holy nation” (1 Peter 2:9)."),
  mcN("Galatians 3:17 says the law came 430 years after God’s promise to Abraham. What does Paul conclude?",
    ["The law does not cancel the promise","The promise expired when the law came","The law replaced faith with works","Abraham had to keep the law to be saved"],
    "Galatians 3:17: the law “does not revoke the covenant previously established by God.” God’s people have always been saved by grace through faith in His promise, just as Abraham was (Galatians 3:6).",
    ["Paul says the opposite: the law does not “nullify the promise” (Galatians 3:17).",
     "Romans 3:20 says “no one will be justified in His sight by works of the law.”",
     "Abraham lived centuries before Sinai, and he “believed God, and it was credited to him as righteousness” (Galatians 3:6)."]),
  tf("Romans 7:12 says the law is holy, righteous and good.", true,
    "Romans 7:12. The problem was never the law but the human heart. Romans 3:20 says the law “brings awareness of sin,” like a mirror that shows the dirt but cannot wash it away."),
  mc("While Moses was on the mountain receiving the law, what were the people doing below?",
    ["Worshiping a golden calf","Fasting and praying","Building the tabernacle","Waiting quietly for him"],
    "Exodus 32:1–4: they asked Aaron to make them gods, weeks after promising, “All that the LORD has spoken we will do” (Exodus 24:7). Sinai shows how deeply people need a new covenant and a new heart (Jeremiah 31:33)."),
  mc("After the golden calf, the LORD passed in front of Moses and proclaimed His name. How did He describe Himself in Exodus 34:6?",
    ["Compassionate and gracious, slow to anger","Harsh and quick to destroy","Distant and unconcerned","Pleased by gold and gifts"],
    "Exodus 34:6: “compassionate and gracious, slow to anger, abounding in loving devotion and faithfulness.” Yet He will “by no means leave the guilty unpunished” (Exodus 34:7). At the cross God is both just and the one who justifies (Romans 3:26)."),
  Object.assign(persp("How do the Ten Commandments apply to Christians?",
    "All Christians agree that no one is justified by works of the law (Galatians 2:16), that the law is holy and good (Romans 7:12), and that Christ came to fulfill it (Matthew 5:17). Baptists teach that believers obey God out of love because they have been saved, not in order to be saved. Bible-believing Christians differ on how the commandments given at Sinai carry over into the new covenant.",
    [
      { name:"Moral law for every age", held:"Many Baptists and Reformed churches (1689 Baptist Confession)",
        why:"The Ten Commandments sum up God’s unchanging moral will, which is why they were written on stone. Believers are not under the law to be saved, but it still shows the saved how to live, and Paul quotes the commandments to Christians in Romans 13:9. The Sabbath principle continues in the Lord’s Day, the first day of the week (Revelation 1:10).",
        texts:"Romans 7:12 · Romans 13:9 · Matthew 5:17" },
      { name:"Fulfilled in the law of Christ", held:"Many Baptists and other evangelicals (new covenant theology)",
        why:"The Sinai covenant was a guardian until Christ came, and the new covenant has made the first one “obsolete” (Hebrews 8:13). Believers live under “the law of Christ” (1 Corinthians 9:21), which repeats nine of the ten commandments and goes even deeper. The Sabbath was “a shadow of the things to come,” fulfilled in the rest Jesus gives.",
        texts:"Galatians 3:24–25 · Hebrews 8:13 · Colossians 2:16–17" },
      { name:"Seventh-day Sabbath", held:"Seventh-day Adventists and Seventh Day Baptists",
        why:"All ten commandments remain in force as God wrote them, including rest on the seventh day. The Sabbath was blessed at creation, before Israel existed (Genesis 2:3), and Jesus kept it “as was His custom” (Luke 4:16). On this view no later text moves the day of rest to Sunday.",
        texts:"Genesis 2:3 · Exodus 20:8–11 · Luke 4:16" }
    ],
    "Every view agrees that salvation is a gift of grace, not a reward for law-keeping, and that God’s people should love Him and their neighbor, which Jesus said sums up the whole law (Matthew 22:37–40)."),
    { weight:'secondary', weightNote:"Christians differ on how the commandments carry over; all agree salvation is by grace and that the redeemed should love God and neighbor." }),
  build("Exodus 20:3"),
  whereJesus("In Matthew 5:17 Jesus said He did not come to abolish the Law. What did He come to do?",
    ["To fulfill it","To add stricter rules","To prove it was mistaken","To keep it only for Israel"],
    "Matthew 5:17. Jesus kept the law perfectly in His people’s place, and Galatians 4:4–5 says He was “born under the law, to redeem those under the law.” The law shows the need; Christ meets it.")
]},

// ───────────────────────── 535 ─────────────────────────
{ id:535, title:"God Among His People", sub:"A tent, a long walk and a promised land",
  tier:TIER, verses:["John 1:14"], items:[
  mc("According to Exodus 25:8, why did God tell Israel to build the tabernacle?",
    ["So that He could dwell among them","So that Moses would have a house","To store the treasures of Egypt","To impress the nations nearby"],
    "Exodus 25:8: “make a sanctuary for Me, so that I may dwell among them.” Exodus 29:46 says God brought Israel out of Egypt for this very reason, “so that I might dwell among them.”"),
  mc("When the tabernacle was finished, what filled it?",
    ["The glory of the LORD","Gold from the Egyptians","Smoke from the altar","The voices of the priests"],
    "Exodus 40:34: “the glory of the LORD filled the tabernacle.” The God who once walked with Adam in Eden now lived in the middle of His people’s camp, leading them by cloud and fire (Exodus 40:38)."),
  tf("The tabernacle was the real dwelling of God, and heaven was only a copy of it.", false,
    "Hebrews 8:5 says the earthly sanctuary was “a copy and shadow of what is in heaven.” Every curtain, altar and lampstand pointed beyond itself to Christ, who entered “the greater and more perfect tabernacle” (Hebrews 9:11)."),
  mc("Moses told God that if His Presence would not go with Israel, “do not lead us up from here.” Why did God’s presence matter so much?",
    ["It was what set Israel apart from every other people","It meant Israel would never face trouble","It meant Moses could stop praying","It made the tabernacle unnecessary"],
    "Exodus 33:15–16. Without God, the promised land would only be good farmland. God answered, “My Presence will go with you, and I will give you rest” (Exodus 33:14)."),
  step({scene:'hills', ch:'joshua', role:'You are Joshua, one of twelve men sent to explore Canaan.',
    setup:'For forty days you have walked through a rich land full of fruit, but also of walled cities and powerful people. Now ten of the spies are telling the whole nation it cannot be done.',
    choices:[
      {t:'Speak up: the LORD will give the land', r:'That is faith, and Joshua and Caleb said exactly that.'},
      {t:'Stay quiet to avoid a fight', r:'Understandable, since the crowd grew angry enough to talk of stoning.'},
      {t:'Suggest a smaller, safer plan', r:'A practical thought, but the real question was whether to trust God’s promise.'}],
    ref:'Numbers 14:6-10',
    happened:'Joshua and Caleb tore their clothes and said, “If the LORD delights in us, He will bring us into this land.” The people refused to believe, and that generation wandered in the wilderness for forty years (Numbers 14:33–34).'}),
  order("Follow God’s dwelling place through the Bible. Put these in order, earliest first.",
    ["God’s glory fills the tabernacle","God’s glory fills Solomon’s temple","The Word becomes flesh and dwells among people","God’s Spirit lives in believers as His temple","God dwells with His people forever in the new creation"],
    "Exodus 40:34; 1 Kings 8:10–11; John 1:14; 1 Corinthians 3:16; Revelation 21:3. The whole Bible is the story of God making a way to live with His people."),
  mapQ("Under Joshua, Israel crossed which river on dry ground, just as their parents had crossed the Red Sea?", "jordan",
    "Joshua 3:17; Joshua 4:23. The priests carrying the ark of the covenant stood in the riverbed until the whole nation had crossed, and God’s promise of the land to Abraham’s family came true."),
  mcN("How does Joshua 21:45 sum up God’s promises about the land?",
    ["Not one of the LORD’s good promises had failed","Most of the promises were kept","The promises were kept because Israel earned them","The promises were lost in the wilderness"],
    "Joshua 21:45: “Not one of all the LORD’s good promises to the house of Israel had failed; everything was fulfilled.” Yet Hebrews 4:8–9 says Joshua did not give the final rest: “There remains, then, a Sabbath rest for the people of God.”",
    ["Joshua 21:45 says “everything was fulfilled,” with no exceptions.",
     "The land was a gift; Deuteronomy 9:6 says it was not given because of Israel’s righteousness.",
     "Forty years in the wilderness did not cancel God’s word; the next generation crossed into the land (Joshua 1:2)."]),
  blank("John 1:14", ["flesh","dwelling","glory"], ["spirit","temple","power"]),
  whereJesus("The name Joshua means the LORD saves. Its Greek form is the name Matthew 1:21 gives to Mary’s Son. What is it?",
    ["Jesus","Emmanuel","Moses","Israel"],
    "Matthew 1:21: “you are to give Him the name Jesus, because He will save His people from their sins.” Joshua led Israel into the land; Jesus leads His people into the true rest of God (Hebrews 4:8–9).")
]}
];

const reads = {
  531:{ ref:"Exodus 3:1–15", book:"Exodus", why:"At a burning bush God tells Moses His name and His plan: He has seen, heard and come down to rescue His people." },
  532:{ ref:"Luke 22:7–20", book:"Luke", why:"On Passover night Jesus takes the bread and the cup and shows that the old feast was always pointing to Him." },
  533:{ ref:"Exodus 14:10–31", book:"Exodus", why:"Trapped with nowhere to go, Israel watches the LORD fight for them and open a path through the sea." },
  534:{ ref:"Galatians 3:15–29", book:"Galatians", why:"Paul explains why the law came 430 years after the promise, and how it leads sinners to Christ." },
  535:{ ref:"Hebrews 9:1–14", book:"Hebrews", why:"The tabernacle’s rooms, curtains and sacrifices were shadows; Christ is the High Priest who brings people all the way into God’s presence." }
};

const responds = {
  531:{ q:"Where do you need to remember that God hears, sees and comes down?",
    pray:["the God who hears His people","doubting that God notices","courage to go where He sends"],
    acts:["Read Exodus 3:7–8 and thank God that He sees","Tell God honestly about a burden you carry","Pray for believers who are oppressed for their faith today"] },
  532:{ q:"Are you resting on the blood of the Lamb, or on being a better person than others?",
    pray:["Christ, the Passover Lamb","trusting in personal goodness","thanks for being passed over"],
    acts:["Explain the Passover to a child or friend using Exodus 12:13","Prepare your heart before the next Lord’s Supper","Thank Jesus by name that His blood covers you"] },
  533:{ q:"What feels like a sea in front of you and an army behind you right now?",
    pray:["the LORD who fights for His people","panic when there is no way out","a song of praise after rescue"],
    acts:["Sing or read Exodus 15:1–2 aloud","Write down one way God has rescued you before","Encourage a worried friend with Isaiah 43:2"] },
  534:{ q:"Do you obey God to earn His love, or because He has already rescued you?",
    pray:["the God who rescues first","trying to earn God’s favor","love for His commands"],
    acts:["Read Exodus 20:1–17 and thank God for the rescue in Exodus 20:2","Pick one commandment and think about how Jesus kept it perfectly","Obey God in one specific way today out of thankfulness"] },
  535:{ q:"How does knowing that God dwells with His people change the way you face a long wilderness season?",
    pray:["Jesus, God dwelling with His people","grumbling in the wilderness","faith to trust His promises"],
    acts:["Read Revelation 21:3–4 and thank God for what is coming","Gather with your church this week, remembering God dwells among His people","Share Joshua 21:45 with someone who is waiting on God"] }
};

const verses = {
  "Exodus 2:24":"So God heard their groaning, and He remembered His covenant with Abraham, Isaac, and Jacob.",
  "1 Corinthians 5:7":"Get rid of the old leaven, that you may be a new unleavened batch, as you really are. For Christ, our Passover lamb, has been sacrificed.",
  "Exodus 15:2":"The LORD is my strength and my song, and He has become my salvation. He is my God, and I will praise Him, my father’s God, and I will exalt Him.",
  "Exodus 20:3":"You shall have no other gods before Me.",
  "Galatians 3:24":"So the law became our guardian to lead us to Christ, that we might be justified by faith.",
  "John 1:14":"The Word became flesh and made His dwelling among us. We have seen His glory, the glory of the one and only Son from the Father, full of grace and truth."
};

const verseNotes = {
  "Exodus 20:3":"The first commandment comes right after “I am the LORD your God, who brought you out” (20:2). God rescued Israel first, then asked for their whole hearts. Jesus called loving God with all your heart the greatest commandment (Matthew 22:37).",
  "Exodus 2:24":"God’s rescue began with God’s promise. He heard His people’s cry and acted on the covenant He had made with Abraham, Isaac and Jacob.",
  "1 Corinthians 5:7":"Jesus is the true Passover Lamb. His blood shelters everyone who trusts in Him from the judgment their sins deserve.",
  "Exodus 15:2":"Israel’s first song after the rescue puts God Himself at the center: He is strength, song and salvation. Every believer can sing it about the cross.",
  "Galatians 3:24":"The law was never a ladder for climbing up to God. Like a guardian, it shows sinners their need and leads them to Christ, who justifies by faith.",
  "John 1:14":"John’s word for “made His dwelling” means to pitch a tent, like the tabernacle. In Jesus, God came to live among His people, full of grace and truth."
};

const scenes = { 531:'egypt', 532:'passover', 533:'redsea', 534:'sinai', 535:'tabernacle' };

const cast = { moses:[531,532,533,534,535], aaron:[534], miriam:[533], joshua:[535] };

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();

// Barley · Beliefs path · SALVATION (621–624) and IS THE BIBLE RELIABLE? (721–724)
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, blank, build, order, persp, objQ, explainQ.
const BELIEFS2 = (() => {

const T1 = "What We Believe · Salvation";
const T2 = "Why It’s True · Is the Bible Reliable?";

const lessons = [
// ───────────────────────── 621 ─────────────────────────
{ id:621, title:"Why We Need Saving", sub:"Sin, what it costs, and God’s gift",
  tier:T1, verses:["Romans 6:23"], items:[
  mc("According to Romans 3:23, who has sinned?",
    ["All people","Only very bad people","Only people who never go to church","Only grown-ups"],
    "Romans 3:23 says “all have sinned and fall short of the glory of God.” Sin is not only doing bad things; it is falling short of God’s perfect goodness. No one is left out: “There is no one righteous, not even one” (Romans 3:10)."),
  mcN("Romans 6:23 says, “The wages of sin is ___.”",
    ["death","sadness","bad luck","a warning"],
    "Romans 6:23. Wages are what someone has earned. Sin earns death, both the death of the body and separation from God, but the same verse offers eternal life as a free gift.",
    ["Sin does bring sadness, but Paul names something far more serious: death (Romans 6:23).","The Bible does not treat sin as bad luck; it is rebellion against God that earns death (Romans 6:23).","God does warn about sin, but Romans 6:23 says its wages are death, not just a warning."]),
  tf("Isaiah 64:6 says that people’s good deeds are enough to make up for their sins.", false,
    "Isaiah 64:6 says “all our righteous acts are like filthy rags.” Even good deeds cannot pay off a debt of sin before a holy God. That is why salvation has to be a gift (Romans 6:23)."),
  mc("How does Isaiah 59:2 describe what sin does?",
    ["It builds barriers between people and God","It makes God stop caring about people","It only hurts the person who sins","It disappears if people stop thinking about it"],
    "Isaiah 59:2 says iniquities “have built barriers between you and your God.” God still loves sinners (Romans 5:8), but sin breaks the friendship with God that people were made for."),
  mc("According to Romans 5:12, how did sin enter the world?",
    ["Through one man, Adam","Through the animals","Through God’s design","Through the stars"],
    "Romans 5:12 says sin entered the world “through one man, and death through sin.” Ever since Adam’s fall in Genesis 3, every person is born with a heart that turns away from God (Psalm 51:5; Jeremiah 17:9)."),
  mcN("What is the good news in the second half of Romans 6:23?",
    ["“The gift of God is eternal life in Christ Jesus our Lord”","People can earn eternal life by trying harder","Sin is not really a big problem","Everyone goes to heaven no matter what"],
    "Romans 6:23 sets two things side by side: wages and a gift. Sin pays what it has earned, but God gives what no one could earn. The gift is found only in Jesus.",
    ["Wages are earned, but eternal life is a gift that cannot be earned (Ephesians 2:8–9).","The first half of the verse says sin earns death, so it is a very big problem (Romans 6:23).","Eternal life is “in Christ Jesus,” received by trusting Him (John 3:36)."]),
  tf("Romans 5:8 says Christ died for people after they had cleaned up their lives.", false,
    "Romans 5:8: “While we were still sinners, Christ died for us.” God did not wait for anyone to get better first. His love came first."),
  objQ("I’m a good person. Surely God will let me in.",
    "What is the strongest response?",
    ["Next to other people that may seem true, but God’s standard is His own perfect glory, and Romans 3:23 says everyone falls short of it","Good people do not need God, so that is fine","God grades on a curve, so being better than most is enough","No one can know anything about what God thinks"],
    "Most people compare themselves with others, but God measures people by His own holiness (Romans 3:23). Jesus said, “No one is good except God alone” (Mark 10:18). The good news is that salvation is not a reward for good people but a gift for sinners (Romans 5:8)."),
  explainQ("Which sentence best explains why people need to be saved?",
    ["Everyone has sinned against a holy God, and sin earns death and separation from Him, so people need a rescue they cannot provide for themselves","People mainly need better education so they stop making mistakes","Sin is only a problem for people who commit crimes","People need saving because God is unkind and must be calmed down"],
    "The first fits Romans 3:23 and 6:23. Sin is a heart problem, not just a knowledge problem (Jeremiah 17:9), and it affects everyone, not only criminals. God is not unkind: He is the One who sent the rescue (Romans 5:8)."),
  build("Romans 6:23")
]},

// ───────────────────────── 622 ─────────────────────────
{ id:622, title:"The Great Exchange", sub:"Jesus took the place of sinners",
  tier:T1, verses:["2 Corinthians 5:21"], items:[
  mc("According to 2 Corinthians 5:21, what did God do with Jesus, who knew no sin?",
    ["Made Him to be sin on behalf of others","Made Him a great teacher and nothing more","Let Him escape all suffering","Gave Him a new set of rules to keep"],
    "2 Corinthians 5:21. Jesus never sinned, yet He carried the guilt of sinners. In exchange, those who trust Him receive His righteousness. This is often called the great exchange."),
  mcN("Isaiah 53:5 was written centuries before Jesus. It says the Servant was “pierced for our ___.”",
    ["transgressions","glory","nation","enemies"],
    "Isaiah 53:5–6. Transgressions are sins, times of crossing God’s line. Peter applies this chapter to Jesus: “By His stripes you are healed” (1 Peter 2:24).",
    ["Isaiah says the Servant was “despised and rejected by men” (Isaiah 53:3), not pierced for glory.","The Servant suffers for the sins of His people, not for a nation’s pride (Isaiah 53:6).","The Servant suffers for the wrongs of His people, not for His enemies’ sake alone (Isaiah 53:5–6)."]),
  tf("1 Peter 3:18 says Christ suffered for sins once for all, the righteous for the unrighteous.", true,
    "1 Peter 3:18. The Righteous One took the place of the unrighteous “to bring you to God.” His sacrifice never needs to be repeated (Hebrews 10:14)."),
  mc("What does it mean that believers are justified?",
    ["God declares them righteous because of Christ","They become perfect and never sin again","They prove they were right all along","They promise to do better from now on"],
    "Justification is God’s verdict, like a judge declaring someone not guilty. Romans 3:24 says sinners are “justified freely by His grace through the redemption that is in Christ Jesus.” Growing in holiness follows, but the verdict rests on Christ alone (Romans 5:1)."),
  mcN("Romans 3:26 says God is both “just” and the One who justifies. How does the cross make both true?",
    ["Sin is truly punished in Jesus, so God can forgive without pretending sin does not matter","God decided sin was not very serious after all","God lowered His standards for believers","Jesus’ death was only an example of love, with no payment made"],
    "Romans 3:25–26. A judge who ignored crime would not be just. At the cross God dealt with sin in His Son, so He can be just and still welcome sinners.",
    ["Romans 6:23 says sin earns death; God never treats it lightly.","God’s standard is perfect righteousness, and in Christ believers receive it rather than God lowering it (2 Corinthians 5:21).","The cross is a great example of love (1 John 3:16), but Scripture also calls it an “atoning sacrifice” (Romans 3:25)."]),
  mc("What did Jesus say just before He died, in John 19:30?",
    ["“It is finished.”","That half the work was done","That believers must finish the payment","That His mission had failed"],
    "John 19:30. The payment for sin was complete. Nothing needs to be added to what Jesus did (Hebrews 10:14)."),
  order("Put these events from John 19 in order.",
    ["Pilate hands Jesus over to be crucified","Jesus carries His own cross to the Place of the Skull","The soldiers divide His garments","Jesus says, “It is finished”","A soldier pierces His side with a spear"],
    "John 19:16–34. Even the dividing of His clothes fulfilled Scripture (Psalm 22:18). Jesus went to the cross willingly, to give His life as a ransom for many (Mark 10:45)."),
  objQ("It isn’t fair for an innocent person to be punished for someone else.",
    "What is the strongest response?",
    ["It would be unfair if Jesus were forced, but He gave His life willingly, and He is God Himself paying the debt, not an outsider dragged in","Fairness does not matter to God","Jesus was not really innocent","No one was punished at the cross"],
    "Jesus said, “No one takes it from Me, but I lay it down of My own accord” (John 10:18). The Judge Himself steps down to pay the fine. That is not injustice; it is love (Romans 5:8)."),
  explainQ("Which sentence best explains what Jesus did on the cross?",
    ["Jesus, who never sinned, took the punishment sinners deserve, so that all who trust Him are declared righteous before God","Jesus showed people how to be brave, but nothing changed between people and God","Jesus died because His plan went wrong","Jesus paid for some sins, and people must pay off the rest"],
    "The first fits 2 Corinthians 5:21 and 1 Peter 2:24. Jesus came on purpose (Mark 10:45), and His payment was complete (John 19:30). His courage is real, but the cross did far more than set an example."),
  blank("2 Corinthians 5:21", ["sin","behalf","righteousness"], ["law","account","holiness"])
]},

// ───────────────────────── 623 ─────────────────────────
{ id:623, title:"Grace Through Faith", sub:"A gift received, not a wage earned",
  tier:T1, verses:["Ephesians 2:8"], items:[
  mcN("Ephesians 2:8–9 says salvation is by grace through faith, and “not by ___, so that no one can boast.”",
    ["works","faith","grace","God"],
    "Ephesians 2:8–9. If salvation could be earned, people could boast about it. Because it is a gift, all the glory goes to God.",
    ["Faith is how salvation is received: “through faith” (Ephesians 2:8).","Grace is the very source of salvation: “by grace you have been saved” (Ephesians 2:8).","Salvation is “the gift of God” (Ephesians 2:8), so it comes from God, not apart from Him."]),
  mc("What is grace?",
    ["God’s undeserved kindness, giving what sinners could never earn","A reward for people who try hard","A warm feeling during church","A second chance to earn heaven by good deeds"],
    "Grace is God’s favor given freely to people who deserve the opposite. Romans 3:24 says sinners are “justified freely by His grace.” If it is by grace, “then it is no longer by works” (Romans 11:6)."),
  tf("Ephesians 2:10 says good works have no place at all in the Christian life.", false,
    "Ephesians 2:10 says believers are “created in Christ Jesus to do good works.” Good works are not the root of salvation but the fruit of it. Grace saves, and then grace changes how people live."),
  mc("In Mark 1:15, what two things did Jesus call people to do?",
    ["Repent and believe in the gospel","Fast and give money","Go to the temple and offer sacrifices","Keep quiet and wait"],
    "Mark 1:15. Repentance means turning from sin to God, and faith means trusting Christ. They are two sides of one turn (Acts 20:21)."),
  mcN("In Jesus’ story in Luke 18:9–14, who went home justified?",
    ["The tax collector who prayed, “God, have mercy on me, a sinner!”","The Pharisee who listed his good deeds","Both men equally","Neither man"],
    "Luke 18:13–14. The tax collector brought nothing but his need, and God declared him righteous. That is how every sinner is saved.",
    ["The Pharisee trusted in his own righteousness (Luke 18:9), and Jesus said the other man went home justified.","Jesus said the tax collector went home justified “rather than the Pharisee” (Luke 18:14).","Jesus said one man did go home justified: the humble tax collector (Luke 18:14)."]),
  Object.assign(persp("How are faith and works related in justification?",
    "All historic churches teach that salvation comes by God’s grace through Jesus Christ. Since the Reformation in the 1500s, Protestants and Roman Catholics have differed over how a person is justified, or made right with God.",
    [
      { name:"By faith alone", held:"Baptists and other Protestants", home:true,
        why:"Paul writes that God “justifies the ungodly,” crediting faith as righteousness “to the one who does not work” (Romans 4:5). Justification is God’s once-for-all verdict, based on Christ’s righteousness and received by faith. Good works always follow true faith, but they are its fruit, not its root (Ephesians 2:10; James 2:17).",
        texts:"Romans 4:5 · Galatians 2:16 · Ephesians 2:8–9" },
      { name:"By grace, through faith working in love", held:"Roman Catholics",
        why:"Catholic teaching holds that God’s grace, first given in baptism, makes a person inwardly righteous, and that faith working through love, strengthened by the sacraments, keeps and increases that justification. Catholics stress that all of this is God’s grace, not earning. The Council of Trent (1545–1563) rejected justification by faith alone, and Catholics often point to James 2:24: “a man is justified by his deeds and not by faith alone.”",
        texts:"James 2:24 · Galatians 5:6 · Romans 2:6–7" }
    ],
    "Both sides believe salvation is a gift of grace and that real faith produces good works. Protestants read James 2 as describing faith that proves itself real, not a second way of being justified."),
    { weight:'mixed', weightNote:"Salvation by God’s grace in Christ is shared ground; Baptists see justification by faith alone as part of the gospel itself, so this difference is serious." }),
  objQ("If salvation is free, people will just keep sinning.",
    "What is the strongest response?",
    ["Paul answered that very question with “Certainly not!” Real faith joins a person to Christ, and the Spirit gives a new heart that wants to obey","That is true, so good works must be required to keep people in line","Grace means sin no longer matters","Christians never sin, so the problem never comes up"],
    "Romans 6:1–2 asks, “Shall we continue in sin so that grace may increase?” Grace that truly saves also trains believers to renounce ungodliness (Titus 2:11–12). Faith that never changes anything is not living faith (James 2:17)."),
  mc("What does it mean to repent?",
    ["To turn from sin to God, with a change of mind and heart that leads to a changed life","To feel bad for a while and then move on","To pay God back for past sins","To promise never to make a mistake again"],
    "Repentance is a change of mind about sin and God that shows itself in a changed life (Acts 3:19; 26:20). It is not a work that earns forgiveness but part of turning to Christ in faith. Even repentance is a gift God grants (Acts 11:18)."),
  explainQ("Which sentence best explains how a person is saved?",
    ["A person is saved by God’s grace alone, through faith alone in Christ alone, turning from sin and trusting Him","A person is saved by doing more good deeds than bad ones","A person is saved by being born into a Christian family","A person is saved simply by believing that God exists"],
    "The first fits Ephesians 2:8–9 and Mark 1:15. Good deeds cannot outweigh sin (Galatians 2:16), and no one is born a Christian (John 1:12–13). Even demons believe God exists (James 2:19); saving faith trusts Christ Himself."),
  build("Ephesians 2:8")
]},

// ───────────────────────── 624 ─────────────────────────
{ id:624, title:"Born Again and Kept", sub:"New life now, and a hope that holds",
  tier:T1, verses:["1 John 5:13"], items:[
  mcN("Jesus told Nicodemus that no one can see the kingdom of God unless he is ___ (John 3:3).",
    ["born again","very religious","a teacher of the law","born in Israel"],
    "John 3:3–7. New birth is God’s work, giving spiritual life to people who were spiritually dead (Ephesians 2:4–5). It is the start of a whole new life.",
    ["Nicodemus was already very religious, yet Jesus said he needed new birth (John 3:3).","Jesus called Nicodemus “Israel’s teacher” (John 3:10), and still he needed to be born again.","Being born into a nation is being born of flesh; Jesus spoke of being born of the Spirit (John 3:6)."]),
  mc("What does 2 Corinthians 5:17 say about anyone who is in Christ?",
    ["He is a new creation","He will never be tempted again","He must earn his place every day","He stays exactly the same inside"],
    "2 Corinthians 5:17: “The old has passed away. Behold, the new has come!” God promised long ago to give His people “a new heart” (Ezekiel 36:26)."),
  tf("John 1:13 says the children of God are born “of the desire or will of man.”", false,
    "John 1:13 says they are born “not of blood, nor of the desire or will of man, but born of God.” New birth is God’s gift, received by believing in Jesus (John 1:12)."),
  mc("Why did John write, according to 1 John 5:13?",
    ["So that believers may know they have eternal life","So that believers would always wonder whether they are saved","So that only church leaders could be sure","So that people would fear God might change His mind"],
    "1 John 5:13. God wants His children to have assurance, not constant fear. Assurance rests on God’s promise, and a changed life confirms it (1 John 2:3)."),
  mc("In John 10:28, what does Jesus say about His sheep?",
    ["No one can snatch them out of His hand","They must hold on by their own strength","A stronger power may take them away","They are safe only on good days"],
    "John 10:28–29. Believers are held in the Son’s hand and in the Father’s hand. Their security rests on God’s grip, not on the strength of their own."),
  Object.assign(persp("Can a true believer lose salvation?",
    "All Christians agree that salvation is God’s gift and that believers are called to keep trusting Christ to the end. They differ over whether someone who has truly been saved can later fall away and be lost.",
    [
      { name:"Eternal security", held:"Most Baptists, and Reformed Christians, who call it the perseverance of the saints", home:true,
        why:"Jesus says His sheep “will never perish” and that no one can snatch them from His hand (John 10:28). Believers are “sealed with the promised Holy Spirit” (Ephesians 1:13), and He who began a good work will carry it on to completion (Philippians 1:6). Those who fall away completely show they never truly belonged (1 John 2:19).",
        texts:"John 10:28–29 · Philippians 1:6 · 1 John 2:19" },
      { name:"Salvation can be lost", held:"Many Methodists, Pentecostals and other Arminian Christians; Roman Catholics and Eastern Orthodox Christians in their own ways",
        why:"Warnings such as Hebrews 6:4–6 speak of people who “have shared in the Holy Spirit” and then “have fallen away.” This view holds that a believer can freely turn away from Christ and be lost, so the warnings are real calls to stay faithful. Many who hold it add that God never lets go of anyone who keeps trusting Him.",
        texts:"Hebrews 6:4–6 · Hebrews 10:26–27 · John 15:6" }
    ],
    "Both views take Christ’s promises and Scripture’s warnings seriously. Those who hold eternal security see the warnings as one of the ways God keeps His people trusting Him to the end."),
    { weight:'important', weightNote:"Faithful Christians differ here; it touches assurance and the Christian life, but both sides agree salvation is by grace through Christ." }),
  mcN("Ephesians 1:4 says God “chose us in Him before the foundation of the world.” What do Christians agree on about this?",
    ["God’s choosing comes from His grace and love, and it gives believers confidence","Election means people do not need to believe the gospel","Election means no one should share the gospel","Election means God loves only one nation"],
    "Christians differ over how God’s choosing relates to faith: many Baptists believe God chose freely by grace, not because of anything He foresaw, while others believe He chose those He knew would believe. All agree that election is “in love” (Ephesians 1:4–5) and leaves no room for pride.",
    ["The Ephesians were sealed after they “heard and believed” (Ephesians 1:13); faith still matters.","Paul, who wrote about election, preached so that people would hear and believe (Romans 10:14).","Ephesians 2:13–14 says people who were far away have been brought near and made one in Christ."]),
  objQ("If I were really saved, I wouldn’t still struggle with sin.",
    "What is the strongest response?",
    ["Every believer battles sin until heaven; hating sin and fighting it is a sign of a new heart, and God promises to forgive those who confess","Real Christians never struggle with sin","Struggling with sin proves salvation was lost","Sin does not matter once a person is saved"],
    "John writes to believers, “If we confess our sins, He is faithful and just to forgive us” (1 John 1:9). Paul described his own struggle in Romans 7:15–25. New birth gives a new direction, not instant perfection, and God finishes what He starts (Philippians 1:6)."),
  explainQ("Which sentence best describes a believer’s assurance?",
    ["Believers can know they have eternal life because it rests on Christ’s finished work and God’s promise, and a changed life confirms it","Believers can only hope, but never know, until the day they die","Assurance comes from one strong feeling, whatever happens afterward","Assurance means a person can live however they like"],
    "1 John 5:13 says believers “may know.” Feelings rise and fall, but God’s promise does not (John 10:28). Real assurance goes hand in hand with following Jesus (John 10:27)."),
  blank("1 John 5:13", ["believe","know","eternal"], ["hope","guess","endless"])
]},

// ───────────────────────── 721 ─────────────────────────
{ id:721, title:"Copied with Care", sub:"Thousands of copies, one message",
  tier:T2, verses:["Matthew 24:35"], items:[
  mc("About how many handwritten Greek manuscripts of the New Testament, whole or in part, are known today?",
    ["More than 5,000","About 10","Exactly 66","Fewer than 100"],
    "Scholars count more than 5,000 Greek manuscripts and fragments, plus thousands more in early translations such as Latin. Many famous ancient books survive in a few dozen copies or fewer, often made many centuries after the author lived."),
  mc("What are the Dead Sea Scrolls?",
    ["Ancient scrolls found in caves near the Dead Sea, beginning in 1947, including copies of Old Testament books","The original letters Paul wrote","Roman tax records about Jesus","Copies made by monks in medieval Europe"],
    "Starting in 1947, scrolls were found in caves near Qumran. They include parts of nearly every Old Testament book, many copied before the time of Jesus."),
  mcN("The Great Isaiah Scroll from Qumran is about how much older than the oldest complete Hebrew copies of Isaiah known before 1947?",
    ["About a thousand years","About ten years","About fifty years","They are the same age"],
    "Before 1947, the oldest complete Hebrew manuscripts of Isaiah came from around AD 1000. The Great Isaiah Scroll is usually dated to the second century BC, yet the two match very closely, and most differences are spelling and small details.",
    ["The scroll dates to roughly the second century BC, while the older known copies came from around AD 1000.","Fifty years is far too small; the gap is closer to a thousand years.","They were copied about a thousand years apart, which is what made the comparison so striking."]),
  objQ("The Bible has been translated so many times, it must have changed like a game of telephone.",
    "What is the strongest response?",
    ["Modern translations are made directly from the Hebrew, Aramaic and Greek manuscripts, not from a long chain of translations of translations","That is true; each translation was copied from the one before it","Translations never make any mistakes at all","The original languages have been completely lost"],
    "In the telephone game, each person hears only the one before. Translators today go back to the ancient manuscripts themselves, and with thousands of copies they can compare them and spot copying slips. Different translations choose different words, but they translate the same underlying text."),
  objQ("Copies of copies must be full of mistakes. The original message is lost.",
    "What is the strongest response?",
    ["Copyists did make small slips, but with thousands of manuscripts scholars can compare them and recover the original wording with great confidence, and no core belief rests on an uncertain reading","No copyist ever made a single mistake","Since the originals are gone, nothing can be known","The church destroyed every copy that disagreed"],
    "Most differences between manuscripts are spelling, word order or obvious slips. Because the copies come from many places, a mistake in one is easily caught by the others. Where a reading is uncertain, good Bible translations often say so in a footnote."),
  mc("In Jeremiah 36, King Jehoiakim burned the scroll of Jeremiah’s words. What did God tell Jeremiah to do?",
    ["Take another scroll and rewrite the very words that were on the original","Give up, because the words were lost forever","Write a shorter, easier message","Hide from the king and never write again"],
    "Jeremiah 36:28. Even when a king tried to destroy His word, God made sure it was preserved. Jesus said, “Heaven and earth will pass away, but My words will never pass away” (Matthew 24:35)."),
  tf("The New Testament has far more ancient handwritten copies than almost any other book from the ancient world.", true,
    "No other ancient writing comes close in number of copies, and some New Testament fragments may be within about a century or two of the originals. Historians trust many ancient books with far less evidence."),
  objQ("Monks in the Middle Ages could have changed whatever they wanted.",
    "What is the strongest response?",
    ["Manuscripts copied long before the Middle Ages, like the Dead Sea Scrolls and early papyri, show the text was not changed in any major way","Monks never copied the Bible","Every monk agreed to change the same verses","No manuscripts older than the Middle Ages exist"],
    "Many manuscripts are far older than the Middle Ages, and copies spread across many lands and languages. No one could have gathered them all to change them. When older copies were found, they matched the text already known."),
  explainQ("Which sentence best explains why the Bible’s text can be trusted?",
    ["Thousands of early copies from many places can be compared, so scholars know what the original writings said with great confidence","The original handwritten pages of every book are kept safe in a museum","Every copy ever made was perfect, with no differences at all","The text can be trusted only because people feel it is true"],
    "The originals have not survived, and copies have small differences, so honest Christians do not overclaim. But the number and age of the manuscripts give a solid foundation. God has kept His promise that His word “stands forever” (Isaiah 40:8)."),
  build("Matthew 24:35")
]},

// ───────────────────────── 722 ─────────────────────────
{ id:722, title:"Dug from the Ground", sub:"Archaeology and the Bible’s world",
  tier:T2, verses:["Luke 1:4"], items:[
  mc("The Tel Dan Stele, found in northern Israel in the 1990s, is an Aramaic inscription from the 800s BC. Why is it famous?",
    ["It mentions the “House of David,” the earliest known reference to King David outside the Bible","It is the original stone tablet of the Ten Commandments","It lists every king of Egypt","It records the birth of Jesus"],
    "Some scholars once doubted that King David was real. Most scholars read this inscription, set up by an enemy king, as naming the “House of David,” the royal family of Judah."),
  mcN("In 1961, archaeologists at Caesarea found a stone with a Latin inscription. Whose name was on it?",
    ["Pontius Pilate","Julius Caesar","King Herod","Caiaphas"],
    "The Pilate Stone calls him prefect of Judea, matching the Gospels, which name him as governor (Luke 3:1; Matthew 27:2). It is one of the clearest pieces of evidence outside the Bible that he ruled Judea.",
    ["Julius Caesar died decades before Jesus was born; the stone names the governor who judged Jesus.","Herod built Caesarea, but the stone names Pontius Pilate.","A burial box often linked to Caiaphas was found in Jerusalem in 1990, not this stone at Caesarea."]),
  mc("What does 2 Kings 20:20 say King Hezekiah made?",
    ["A pool and a tunnel to bring water into the city","A palace of gold","A temple to Baal","A wall around Egypt"],
    "2 Kings 20:20 and 2 Chronicles 32:30. A tunnel more than 500 meters long, cut through rock under Jerusalem, still carries water from the Gihon Spring. An inscription found inside it in 1880 describes two teams of diggers meeting in the middle."),
  objQ("The Gospels are legends, set ‘once upon a time’ in a land far away.",
    "What is the strongest response?",
    ["Luke ties his account to real emperors, governors and rulers, like Tiberius Caesar and Pontius Pilate, whom historians know well","Legends always name exact dates, so this proves nothing","The Gospels never mention any real places","Luke admits that he made up most of his story"],
    "Luke 3:1 dates events by “the fifteenth year of the reign of Tiberius Caesar, while Pontius Pilate was governor of Judea.” Fairy tales avoid details that readers could check, but Luke wanted readers to “know the certainty” of what happened (Luke 1:4)."),
  objQ("The Bible is full of myths. People like King David were made up.",
    "What is the strongest response?",
    ["Archaeology has found references to David’s royal family, to Pilate, and to many other people and places in the Bible, and it keeps fitting the Bible’s world","Archaeology has proved every single verse in the Bible","Archaeology has nothing to say about the Bible","It does not matter whether David was real"],
    "Archaeology cannot prove that God spoke, but it can test the Bible’s history. Again and again, finds like the Tel Dan Stele and the Pilate Stone have matched people the Bible names. Some questions remain open, so honest Christians speak with care."),
  objQ("Archaeologists haven’t found evidence for every event in the Bible, so those events probably didn’t happen.",
    "What is the strongest response?",
    ["Only a small part of ancient sites has been dug and most things do not survive, so silence is weak evidence; finds keep turning up that match details once doubted","That is right; anything not yet dug up must be false","Archaeologists have stopped digging, so no more evidence will come","Archaeology has already found everything that ever existed"],
    "Ancient cities were burned, buried and built over, and most materials rot away. John 5:2 describes a pool near the Sheep Gate with five covered colonnades, and digging in Jerusalem has uncovered large pools at that very spot."),
  mc("Luke 1:3 says Luke wrote his Gospel after doing what?",
    ["Carefully investigating everything from the beginning","Having a dream about a scroll","Copying an older Greek legend","Asking the Roman emperor what to write"],
    "Luke 1:1–4. Luke worked like a historian, using accounts “handed down to us by the initial eyewitnesses.” Many scholars respect his accuracy about places and officials in Luke and Acts."),
  mc("Which find is often linked to the high priest who questioned Jesus?",
    ["A carved bone box inscribed with the name Caiaphas, found in Jerusalem in 1990","A golden crown found in Egypt","The sword of Goliath","A letter Pilate wrote to Jesus"],
    "The Caiaphas ossuary was uncovered during building work in Jerusalem in 1990. Many scholars believe it belonged to the family of the high priest named in Matthew 26:57 and John 18:13."),
  explainQ("Which sentence best describes what archaeology does for the Bible?",
    ["It cannot prove that God speaks, but it often confirms the people, places and customs the Bible describes, showing it is rooted in real history","It proves every miracle in the Bible scientifically","It has disproved most of the Bible","It is useless, because faith needs no evidence"],
    "Faith rests on God’s word, not on shovels. But God acted in real places among real people, and archaeology shows the Bible’s history is no fairy tale (Luke 1:4). The other options either claim too much or dismiss the evidence."),
  blank("Luke 1:4", ["know","certainty","taught"], ["feel","mystery","shown"])
]},

// ───────────────────────── 723 ─────────────────────────
{ id:723, title:"Eyewitnesses and Prophecy", sub:"Eyewitness accounts and promises kept",
  tier:T2, verses:["2 Peter 1:16"], items:[
  mc("What does Peter say in 2 Peter 1:16 about the apostles’ message?",
    ["They did not follow cleverly devised fables, but were eyewitnesses of His majesty","They collected the best stories they could find","They wrote down legends that had grown over centuries","They admitted they had never met Jesus"],
    "2 Peter 1:16. Peter was there on the holy mountain when Jesus was transfigured (2 Peter 1:17–18). The apostles claimed to report what they had seen and heard."),
  objQ("The prophecies were written after the events and made to look like predictions.",
    "What is the strongest response?",
    ["The Old Testament was written and copied long before Jesus was born, and the Dead Sea Scrolls include copies of Isaiah and the Psalms made before His birth","Prophecies were never written down at all","Jesus wrote the Old Testament prophecies Himself","Prophecy does not matter, so it is not worth answering"],
    "The Old Testament was being translated into Greek starting in the 200s BC, and the Dead Sea Scrolls include copies of Isaiah and the Psalms from before Jesus was born. So prophecies like Isaiah 53 and Psalm 22 were in writing long before the crucifixion."),
  objQ("The Gospels were written centuries after Jesus.",
    "What is the strongest response?",
    ["Most scholars, including many who are not Christians, date all four Gospels to the first century, within the lifetime of people who knew Jesus","That is correct; they were first written in the Middle Ages","No one has any idea when they were written","They were written before Jesus was born"],
    "Most scholars date the Gospels between about AD 60 and AD 100, and Paul’s letters even earlier, in the 50s and 60s. A scrap of John’s Gospel found in Egypt, called Papyrus 52, is often dated to the 100s AD. For ancient history, that is very close to the events."),
  objQ("The Bible is full of contradictions.",
    "What is the strongest response?",
    ["Many supposed contradictions are differences in detail or viewpoint, like one Gospel mentioning one angel at the tomb and another mentioning two; where there are two, there is one","Every Gospel uses exactly the same words in the same order","Contradictions do not matter, because the Bible is not about truth","No one has ever asked about this before"],
    "Mark 16:5 mentions a young man at the tomb, and Luke 24:4 mentions two men; Mark never says there was only one. Witnesses who agree on the main facts but tell them in their own words are what careful historians expect. Stories copied from each other would match too perfectly."),
  mc("Micah 5:2, written centuries before Jesus, named the town where Israel’s ruler would come from. Which town?",
    ["Bethlehem","Nazareth","Rome","Babylon"],
    "Micah 5:2. When Herod asked where the Christ would be born, the chief priests and scribes answered, “In Bethlehem in Judea” (Matthew 2:5–6). Micah also said this ruler’s origins are “from the days of eternity.”"),
  mcN("Psalm 22 describes a sufferer whose hands and feet are pierced. What else does it say happens?",
    ["They cast lots for his clothing","He is crowned king by his enemies","He escapes without harm","He is thrown into a lions’ den"],
    "Psalm 22:16–18. David wrote this centuries before crucifixion became a common punishment, and the soldiers fulfilled it when they cast lots for Jesus’ clothing (Matthew 27:35; John 19:24).",
    ["Psalm 22 describes mocking, not a crowning: “All who see me mock me” (Psalm 22:7).","Psalm 22 describes being surrounded and pierced, not escaping harm (Psalm 22:16).","The lions’ den is in Daniel 6, not Psalm 22."]),
  mc("Isaiah 53 was written centuries before Jesus. Which detail does it include?",
    ["The Servant would be assigned a grave with the wicked and with a rich man in His death","The Servant would live a long life as a king in Egypt","The Servant would never suffer at all","The Servant would be born in Rome"],
    "Isaiah 53:9. Jesus was crucified between criminals and buried in the tomb of a rich man, Joseph of Arimathea (Matthew 27:57–60). Details like this are hard to arrange on purpose."),
  tf("According to Deuteronomy 18:22, a prophet whose message does not come true has not spoken from the LORD.", true,
    "Deuteronomy 18:22. God set a high bar: His prophets must be right. God says, “I declare the end from the beginning” (Isaiah 46:10), and fulfilled prophecy is one of His signatures on Scripture."),
  explainQ("Which sentence best explains why the Gospels are good historical sources?",
    ["They were written within living memory of Jesus by eyewitnesses or by people who carefully gathered eyewitness accounts, and their details fit the time and place","They were written by people who lived far away, centuries later","They were written as fairy tales, with no interest in facts","They are reliable only because they agree on every word"],
    "Luke used accounts from “the initial eyewitnesses” (Luke 1:2), and John says, “The one who saw it has testified to this” (John 19:35). The Gospels differ in wording, as honest witnesses do, but agree on the main events."),
  blank("2 Peter 1:16", ["fables","eyewitnesses","majesty"], ["stories","scholars","glory"])
]},

// ───────────────────────── 724 ─────────────────────────
{ id:724, title:"God-Breathed", sub:"Inspired, true and complete",
  tier:T2, verses:["2 Timothy 3:16"], items:[
  mcN("2 Timothy 3:16 says all Scripture is ___.",
    ["God-breathed","man-made","mostly legend","only for scholars"],
    "2 Timothy 3:16. Scripture comes from God as surely as breath comes from a person. That is why it can teach, correct and train in righteousness.",
    ["2 Peter 1:21 says no prophecy was ever brought forth “by the will of man.”","Peter says the apostles “did not follow cleverly devised fables” (2 Peter 1:16).","Paul says Scripture equips “the man of God” for every good work (2 Timothy 3:17), not only scholars."]),
  mc("According to 2 Peter 1:21, how did the prophets speak?",
    ["From God, as they were carried along by the Holy Spirit","Only from their own ideas","By copying older books from Egypt","In their sleep, without knowing what they said"],
    "2 Peter 1:21. God used real human writers with their own styles and personalities, yet the Spirit carried them along so that what they wrote was His word. Christians call this inspiration."),
  mc("What does it mean to say the Bible is inerrant?",
    ["In the original writings, everything the Bible teaches is true and without error","Every translation and copy is perfect in every letter","Readers can never misunderstand it","It answers every science question in modern terms"],
    "Inerrancy applies to the original writings, which God breathed out (2 Timothy 3:16). Copies and translations are very reliable but not perfect. God “is not a man, that He should lie” (Numbers 23:19), so His word is truth (John 17:17)."),
  mc("How did Jesus speak of the Scriptures in John 10:35?",
    ["He said, “the Scripture cannot be broken.”","He said they were mostly outdated","He said parts of them were mistaken","He never quoted them"],
    "John 10:35. Jesus treated the Scriptures as fully trustworthy, down to the smallest stroke of a pen (Matthew 5:18). Followers of Jesus share His view of the Bible."),
  objQ("The Bible was written by men, so it must have mistakes.",
    "What is the strongest response?",
    ["God used human authors, but the Holy Spirit carried them along, so what they wrote is God’s word as well as theirs","Men did not write any of the Bible; it fell from the sky","Human authors make mistakes, so God could not use them","It does not matter whether the Bible has mistakes"],
    "2 Peter 1:21 says “men spoke from God as they were carried along by the Holy Spirit.” A master musician can play a flawless song on an ordinary instrument. Paul’s readers received his words “not as the word of men, but as it truly is, the word of God” (1 Thessalonians 2:13)."),
  objQ("A church council, or the emperor Constantine, chose which books went into the Bible.",
    "What is the strongest response?",
    ["The church recognized books already received as Scripture; it did not give them their authority, and Constantine did not choose the books","That is true; Constantine picked the books at Nicaea in AD 325","The Bible had no list of books until the 1900s","Any book about God belongs in the Bible"],
    "The Council of Nicaea in 325 dealt with who Jesus is, not which books belong in the Bible. Early Christians already treated Paul’s letters and Gospel words as Scripture (2 Peter 3:16; 1 Timothy 5:18). A list matching the 27 New Testament books appears in a letter by Athanasius in 367, and later councils affirmed it."),
  Object.assign(persp("Which books belong in the Old Testament?",
    "Christians agree on the 27 books of the New Testament. They differ over some Jewish writings from the centuries before Jesus, such as Tobit, Judith and 1 and 2 Maccabees.",
    [
      { name:"The books of the Hebrew Bible", held:"Baptists and other Protestants", home:true,
        why:"These 39 books are the Hebrew Scriptures that Jesus and the apostles used, the same books Jews recognize today, though counted differently. Jesus spoke of “the Law of Moses, the Prophets, and the Psalms” (Luke 24:44), and Paul says the Jews were “entrusted with the very words of God” (Romans 3:2). Protestants value the other writings as history but do not treat them as Scripture.",
        texts:"Luke 24:44 · Romans 3:2 · Luke 24:27" },
      { name:"The Hebrew books plus the deuterocanonical books", held:"Roman Catholics, and Eastern Orthodox Christians, who accept a few more",
        why:"These books appear in many copies of the Greek Old Testament used by early Christians, and many early church writers quoted them. Catholics point to church lists from around AD 400, and the Council of Trent formally defined the Catholic list in 1546. Some see Hebrews 11:35 as recalling the martyrs described in 2 Maccabees.",
        texts:"2 Timothy 3:16 · Hebrews 11:35" }
    ],
    "Both sides share the same New Testament and the books of the Hebrew Bible. The extra books bear on a few teachings, such as prayer for the dead."),
    { weight:'important', weightNote:"Both sides share the same New Testament and core faith; the extra books touch some teachings, so Protestants see the question as important." }),
  objQ("Why trust a book just because it says it’s true? That’s circular.",
    "What is the strongest response?",
    ["Christians do not rest on one verse alone; the Bible’s claims can be tested by manuscripts, archaeology, fulfilled prophecy and above all the resurrection of Jesus, who affirmed Scripture","That is fair, so no one can trust the Bible","The Bible never claims to be true","Circular reasoning is fine for any book"],
    "The Bible invites testing, as the Bereans “examined the Scriptures every day” (Acts 17:11). If Jesus rose from the dead, His view of Scripture carries great weight, and He said, “the Scripture cannot be broken” (John 10:35)."),
  explainQ("Which sentence best explains what Christians believe about the Bible?",
    ["The Bible is God’s word, written through human authors by the Holy Spirit, true in all it teaches, and the final authority for faith and life","The Bible is a good book of human wisdom, but no more than that","The Bible is true only in its spiritual parts, not in its history","The Bible is one authority among many, equal to tradition and personal feelings"],
    "The first fits 2 Timothy 3:16 and 2 Peter 1:21. The second denies inspiration, and the third, sometimes called limited inerrancy, would make history and faith hard to separate. Baptists hold Scripture as the final authority and test every tradition and feeling by it (Acts 17:11)."),
  build("2 Timothy 3:16")
]}
];

const reads = {
  621:{ ref:"Romans 3:9–26", book:"Romans", why:"Paul shows that all have sinned, then announces that God justifies sinners freely by His grace." },
  622:{ ref:"Isaiah 53:1–12", book:"Isaiah", why:"Written centuries before the cross, the Suffering Servant is pierced for the sins of others." },
  623:{ ref:"Luke 18:9–14", book:"Luke", why:"A proud Pharisee and a humble tax collector pray, and only one goes home justified." },
  624:{ ref:"John 3:1–21", book:"John", why:"Jesus tells Nicodemus he must be born again, and speaks the most famous verse in the Bible." },
  721:{ ref:"Jeremiah 36:20–32", book:"Jeremiah", why:"A king burns God’s word in the fire, and God has every word written down again." },
  722:{ ref:"2 Chronicles 32:24–33", book:"2 Chronicles", why:"Hezekiah channels the Gihon Spring into Jerusalem, a tunnel visitors can still walk through." },
  723:{ ref:"2 Peter 1:12–21", book:"2 Peter", why:"Peter recalls seeing Jesus’ majesty on the mountain and explains where prophecy comes from." },
  724:{ ref:"2 Timothy 3:10–17", book:"2 Timothy", why:"Paul reminds Timothy that all Scripture is God-breathed and equips believers for every good work." }
};

const responds = {
  621:{ q:"Have you ever compared yourself with other people to feel good enough for God? What does Romans 3:23 say to that?",
    pray:["honesty about my sin","thanks for the free gift","a heart that needs Jesus"],
    acts:["Memorize Romans 6:23 this week","Write down the difference between wages and a gift","Thank God for His gift of eternal life before bed each night"] },
  622:{ q:"How does it feel to know Jesus took the place you deserved?",
    pray:["thanks for the cross","the great exchange","resting in finished work"],
    acts:["Read Isaiah 53 slowly and underline every “our” and “us”","Explain the great exchange to someone in one sentence","Sing or listen to a song about the cross and thank Jesus"] },
  623:{ q:"Is there any part of you that still tries to earn God’s love? What would it look like to rest in grace?",
    pray:["faith that trusts Christ","true repentance","good works as thanks"],
    acts:["Pray the tax collector’s prayer from Luke 18:13","Do one kind thing this week simply out of thanks to God","Tell a friend the difference between grace and wages"] },
  624:{ q:"Where do you look for assurance: your feelings, your performance, or God’s promise?",
    pray:["assurance of eternal life","held in Jesus’ hand","grace to fight sin"],
    acts:["Memorize 1 John 5:13","Read John 10:27–30 when doubts come","Confess a sin to God using 1 John 1:9 and thank Him for forgiveness"] },
  721:{ q:"How does it change your Bible reading to know how carefully it has been preserved?",
    pray:["thanks for faithful copyists","love for God’s word","trust in His promises"],
    acts:["Look at the footnotes in a Bible and notice how honestly translators note differences","Read Jeremiah 36 and note how God protected His word","Thank God for the people who translated the Bible into your language"] },
  722:{ q:"Which discovery from this lesson surprised you most, and why?",
    pray:["faith rooted in history","wonder at God’s works","humble answers"],
    acts:["Look up a photo of the Pilate Stone or the Tel Dan Stele","Read Luke 3:1–2 and list every real ruler named","Share one archaeological find with a friend or family member"] },
  723:{ q:"Which fulfilled prophecy about Jesus strengthens your faith the most?",
    pray:["trust in God’s promises","eyes to see Jesus in Scripture","courage to share"],
    acts:["Read Isaiah 53 and Psalm 22 and list details fulfilled in Jesus","Read Luke 1:1–4 and notice how Luke did his research","Ask a friend what they think about the Gospels, and listen well"] },
  724:{ q:"If the Bible is truly God-breathed, how should that shape the way you read it each day?",
    pray:["a teachable heart","Scripture as final authority","obedience to God’s word"],
    acts:["Memorize 2 Timothy 3:16","Read a chapter of the Bible each day this week","Choose one verse that corrects you and put it into practice"] }
};

const verses = {
  "Romans 6:23":"For the wages of sin is death, but the gift of God is eternal life in Christ Jesus our Lord.",
  "2 Corinthians 5:21":"God made Him who knew no sin to be sin on our behalf, so that in Him we might become the righteousness of God.",
  "Ephesians 2:8":"For it is by grace you have been saved through faith, and this not from yourselves; it is the gift of God,",
  "1 John 5:13":"I have written these things to you who believe in the name of the Son of God, so that you may know that you have eternal life.",
  "Matthew 24:35":"Heaven and earth will pass away, but My words will never pass away.",
  "Luke 1:4":"so that you may know the certainty of the things you have been taught.",
  "2 Peter 1:16":"For we did not follow cleverly devised fables when we made known to you the power and coming of our Lord Jesus Christ, but we were eyewitnesses of His majesty.",
  "2 Timothy 3:16":"All Scripture is God-breathed and is useful for instruction, for conviction, for correction, and for training in righteousness,"
};

const verseNotes = {
  "Romans 6:23":"Paul contrasts wages, which are earned, with a gift, which is free. Sin earns death, but God gives eternal life to all who are in Christ Jesus.",
  "2 Corinthians 5:21":"Often called the great exchange: Jesus took the sin of His people, and they receive His righteousness. Paul calls this the message of reconciliation (5:19).",
  "Ephesians 2:8":"The sentence continues in verse 9: “not by works, so that no one can boast.” Even the faith that receives salvation is part of God’s gracious work.",
  "1 John 5:13":"John wrote so that believers could be sure, not anxious. Assurance rests on God’s promise about His Son (5:11–12).",
  "Matthew 24:35":"Jesus spoke these words on the Mount of Olives. Kingdoms and even the heavens will pass away, but His words will stand.",
  "Luke 1:4":"Luke wrote to a man named Theophilus after careful research among eyewitnesses (1:1–3), so that his faith would rest on solid ground.",
  "2 Peter 1:16":"Peter, James and John saw Jesus’ glory on the mountain (Matthew 17:1–2). Peter wrote near the end of his life that the gospel was no clever myth.",
  "2 Timothy 3:16":"Paul wrote this to Timothy, who had known the Scriptures from childhood (3:15). The sentence continues: so that God’s people may be fully equipped (3:17)."
};

const scenes = {
  621:'temple', 622:'hills', 623:'river', 624:'light',
  721:'prophecy', 722:'hills', 723:'star', 724:'light'
};

const cast = {
  peter:[623,723,724],
  jbapt:[622,623],
  thomas:[624,723],
  magd:[723],
  lazarus:[624]
};

return { lessons, reads, responds, verses, verseNotes, scenes, cast };
})();

