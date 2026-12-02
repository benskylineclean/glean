/* ============ PROFILE PORTRAIT COMES ALIVE: breathing, head sway, blinks, glances, and a hop when tapped ============ */
function animPortrait(svg){if(!svg||svg._anim)return;svg._anim=1;const NS='http://www.w3.org/2000/svg';
  const kids=[...svg.children].filter(e=>!/^(defs|title|clipPath|linearGradient|radialGradient)$/i.test(e.tagName));let boxes;try{boxes=kids.map(e=>e.getBBox())}catch(e){return}
  const cyOf=b=>b.y+b.height/2,head=document.createElementNS(NS,'g'),body=document.createElementNS(NS,'g'),eyes=document.createElementNS(NS,'g'),look=document.createElementNS(NS,'g');
  head.setAttribute('class','pa-head');body.setAttribute('class','pa-body');eyes.setAttribute('class','pa-eyes');look.setAttribute('class','pa-look');eyes.appendChild(look);
  svg.insertBefore(body,kids[0]);svg.appendChild(head);
  kids.forEach((e,i)=>{const b=boxes[i],c=cyOf(b),fill=(e.getAttribute('fill')||'').toLowerCase();
    const isPupil=e.tagName.toLowerCase()==='ellipse'&&b.width<6&&b.height<7&&c>40&&c<52&&/^#2a2420|^#1a1a1a|^#000/.test(fill);
    const isShine=e.tagName.toLowerCase()==='circle'&&b.width<2.2&&c>40&&c<52&&/^#fff/.test(fill);
    if(isPupil||isShine)look.appendChild(e);else if(c>66&&b.y>58)body.appendChild(e);else if(e.tagName.toLowerCase()==='rect'&&c>58&&b.width<16)body.appendChild(e);else head.appendChild(e)});
  if(look.childNodes.length)head.appendChild(eyes)}
function livePortrait(){const fig=$('#main .ph .ph-fig');if(!fig)return;const svg=fig.querySelector('svg.portrait');animPortrait(svg);
  if(!fig._tap){fig._tap=1;fig.addEventListener('click',e=>{if(e.target.closest('button'))return;fig.classList.remove('pa-hop');void fig.offsetWidth;fig.classList.add('pa-hop');try{SFX.tap()}catch(x){}})}}
{const rp=render;render=function(){const r=rp.apply(this,arguments);try{livePortrait()}catch(e){}return r}}
/* close a stranded joke bubble as soon as the page scrolls */
addEventListener('scroll',()=>{const j=$('.joke-pop');if(j&&Math.abs(scrollY-(+j.dataset.y||0))>24)j.remove()},{passive:true});
/* challenge icons always start below the pinned header + act banner */
function syncRail(){const t=$('.top'),w=$('.lbar-wrap'),root=document.documentElement;if(t)root.style.setProperty('--hdr',t.offsetHeight+'px');if(w)root.style.setProperty('--lbar',w.offsetHeight+'px');
  const r=$('.drail');if(r&&w){const b=w.getBoundingClientRect().bottom;if(b>0)r.style.top=Math.round(b+12)+'px'}}
addEventListener('scroll',()=>{const r=$('.drail'),w=$('.lbar-wrap');if(r&&w&&scrollY<40){const b=w.getBoundingClientRect().bottom;if(b>0)r.style.top=Math.round(b+12)+'px'}},{passive:true});
{const rr=render;render=function(){const r=rr.apply(this,arguments);try{syncRail();setTimeout(syncRail,300);setTimeout(syncRail,1500)}catch(e){}return r}}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(syncRail);addEventListener('resize',syncRail);
/* ============ REVIEW LESSONS: a review after every two lessons and at the end of each unit, built from past questions ============ */
const RV_BASE=100000,RV_UNIT=200000,RV_SKIP=['persp','step','read','respond'];
const isReview=id=>id>=RV_BASE;
const RV_SRC={};
function rvQuestions(id){const src=RV_SRC[id];if(!src)return [];
  const grab=ids=>ids.flatMap(i=>{const l=LEVELS.find(x=>x.id===i&&!isReview(x.id));return l?l.items.filter(it=>!RV_SKIP.includes(it.t)).map(it=>({...it})):[]});
  const near=shuffle(grab(src.near)),far=shuffle(grab(src.far));const want=src.unit?10:8,nf=Math.min(far.length,Math.round(want*.3));
  const out=near.slice(0,want-nf).concat(far.slice(0,nf));return shuffle(out.length<want?out.concat(near.slice(want-nf,want-nf+(want-out.length))):out)}
function rvMake(id,title,sub,tier,near,far,unit,scene){if(LEVELS.some(l=>l.id===id))return;RV_SRC[id]={near,far,unit};
  const L={id,title,sub,tier:tier||'Review',verses:[],review:true};Object.defineProperty(L,'items',{get(){return rvQuestions(id)},enumerable:true});LEVELS.push(L);
  if(typeof SCENE_X!=='undefined'&&scene)SCENE_X[id]=scene}
/* reviews: none in a path's first unit; after that, one review at the end of each unit */
const RV_PATH_FIRST=['creation','genesis','trinity'];
function rvInject(k,units){const seen=[];return units.map((u,ui)=>{const out=[],lv=u.levels.filter(i=>!isReview(i));
  const skip=ui===0&&RV_PATH_FIRST.includes(k);
  lv.forEach((id,i)=>{out.push(id);seen.push(id);if(skip)return;const L0=levelOf(id)||{};
    if(false&&(i+1)%4===0&&i<lv.length-1){const grp=lv.slice(Math.max(0,i-3),i+1),rid=RV_BASE+id;rvMake(rid,'Review',`${grp.map(x=>(levelOf(x)||{}).title).filter(Boolean).join(' · ')}`,L0.tier,grp,seen.filter(x=>!grp.includes(x)),false,SCENE_OF(id));out.push(rid)}});
  if(!skip&&lv.length){const last=lv[lv.length-1],rid=RV_UNIT+last,L1=levelOf(last)||{};rvMake(rid,'Unit review',`Everything from ${u.title.replace(/^.*·\s*/,'')}`,L1.tier,lv,seen.filter(x=>!lv.includes(x)),true,SCENE_OF(last));out.push(rid)}
  return {...u,levels:out}})}
{const cache={};for(const k of Object.keys(TRACK_UNITS)){const f0=TRACK_UNITS[k];TRACK_UNITS[k]=function(){if(!cache[k])cache[k]=rvInject(k,f0());return cache[k]}}}
let TRACK_PREV=null;
function trackPrevOK(id){if(!TRACK_PREV){TRACK_PREV=new Map();for(const k of Object.keys(TRACK_UNITS)){let lv;try{lv=trackLevels(k)}catch(e){continue}lv.forEach((x,i)=>{if(!TRACK_PREV.has(x))TRACK_PREV.set(x,i?lv[i-1]:null)})}}
  if(!TRACK_PREV.has(id))return undefined;const pv=TRACK_PREV.get(id);return pv===null||S.done.includes(pv)}
/* review stops look different on the map */
function markReviews(){$$('#main [data-level]').forEach(b=>{const id=+b.dataset.level;if(!isReview(id))return;b.classList.add('rv-node',id>=RV_UNIT?'rv-unit':'rv-pair');
  const st=b.closest('.sb-stop');if(st){st.classList.add('rv-stop');const lab=st.querySelector('.sb-lab');if(lab&&!lab.dataset.rv){lab.dataset.rv=1;lab.innerHTML=`${id>=RV_UNIT?'Unit review':'Review'}`;if(id>=RV_UNIT)lab.classList.add('rv-rib')}}
  if(id>=RV_UNIT&&!b.classList.contains('locked')&&!b.dataset.rvic){b.dataset.rvic=1;const ic=b.querySelector('svg');const rf='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5"/></svg>';if(ic)ic.outerHTML=rf;else b.insertAdjacentHTML('afterbegin',rf)}
  if(b.classList.contains('done')||b.classList.contains('current')){if(!b.querySelector('.rv-ic'))b.insertAdjacentHTML('beforeend','<span class="rv-ic" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12a8 8 0 11-2.3-5.7M20 4v5h-5"/></svg></span>')}})}
{const rpR=renderPathPage;renderPathPage=function(){const r=rpR.apply(this,arguments);try{markReviews()}catch(e){}return r}}

/* ============ JUMP HERE: pass a test on everything before a locked act to skip ahead ============ */
function jumpPrior(k){const seq=TRACKS.filter(t=>t.play).map(t=>t.play),i=seq.indexOf(k);return i>0?seq.slice(0,i):[]}
function jumpSheet(k){const t=TRACKS.find(x=>x.play===k)||{},prior=jumpPrior(k),pl=prior.map(x=>TRACKS.find(y=>y.play===x)).filter(Boolean);
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','happy')}<span class="label">Jump here</span><h2 style="margin:0">${esc(t.era)} · ${esc(t.name)}</h2>
   <p class="sub" style="margin:0">Already know the story so far? Pass a 12-question test on ${pl.length>1?`${esc(pl[0].era)}–${esc(pl[pl.length-1].era.replace('Act ',''))}`:esc((pl[0]||{}).era||'')} and everything before ${esc(t.era)} counts as done.</p>
   <div class="jump-req"><b>12</b> hard questions · <b>one wrong answer ends the test</b></div>
   <div class="list" style="width:100%"><button class="btn gold block" id="jumpGo">Start the test</button><button class="btn ghost block" data-close>Not now</button></div></div>`,
   sc=>{$('#jumpGo',sc).onclick=()=>{closeSheet();if(S.hearts<=0)return heartsSheet();
     const pool=jumpPool(prior);
     startLesson({items:pool,jumpTo:k,title:'Jump test'})}})}
{const fin0=finish;finish=function(){const jt=L&&L.jumpTo;let pass=false;
  if(jt){const graded=L.items.filter(i=>!['persp','read','respond','step'].includes(i.t)&&!i.retried).length||1;pass=!L.jumpFailed&&L.wrongs===0}
  const r=fin0.apply(this,arguments);
  if(jt){if(pass){for(const x of jumpPrior(jt))for(const i of trackLevels(x))if(!S.done.includes(i))S.done.push(i);S.track=jt;S.path='events';save();
      setTimeout(()=>{SFX.fanfare();try{confetti(undefined,{n:160,star:true})}catch(e){}toast(`You jumped ahead! ${(TRACKS.find(t=>t.play===jt)||{}).name||''} is open.`);if(tab==='learn'&&!$('#lesson'))render()},900)}
    else setTimeout(()=>toast('Not quite. Keep going through the story, or try the jump again later.'),900)}
  return r}}
/* a Jump here button on every locked act sign */
function jumpButtons(){$$('#main .act-band.locked').forEach(b=>{const k=b.dataset.act;if(!k||b.querySelector('.jump-btn'))return;b.insertAdjacentHTML('beforeend',`<button class="jump-btn" data-jump="${k}">Jump here</button>`);
  b.querySelector('.jump-btn').onclick=e=>{e.stopPropagation();SFX.tap();jumpSheet(k)}})}
{const rpJ=renderPathPage;renderPathPage=function(){const r=rpJ.apply(this,arguments);try{jumpButtons()}catch(e){}return r}}
/* locked-act sheet offers the jump too */
{const ls1=levelSheet;levelSheet=function(id){const k=actOfLevel(id);const r=ls1.apply(this,arguments);if(k&&actLocked(k)){const sc=$('.sheet'),go=sc&&sc.querySelector('#alGo');if(go&&!sc.querySelector('#alJump')){go.insertAdjacentHTML('afterend','<button class="btn ghost block" id="alJump">Jump here with a test</button>');sc.querySelector('#alJump').onclick=()=>{closeSheet();jumpSheet(k)}}}return r}}
/* jump tests: hard questions only, and the first wrong answer ends the test */
const JUMP_TYPES=['mc','order','map','blank','build','match'];
function jumpPool(prior){const all=prior.flatMap(x=>trackLevels(x).filter(i=>!isReview(i)).flatMap(i=>{const l=levelOf(i);return l?l.items.filter(it=>JUMP_TYPES.includes(it.t)&&!(it.t==='mc'&&it.opts&&it.opts.length<3)):[]}));
  const hard=shuffle(all.filter(it=>it.nots||it.kick||it.t==='order'||it.t==='map'||it.t==='build')),rest=shuffle(all.filter(it=>!hard.includes(it)));
  return hard.slice(0,8).concat(rest).slice(0,12).map(x=>({...x}))}
function jumpFail(){const k=L&&L.jumpTo,got=L?L.correct:0;if(L&&L.cleanup){try{L.cleanup()}catch(e){}}
  const ov=$('#lesson');if(ov)ov.remove();document.body.style.overflow='';L=null;render();
  const t=TRACKS.find(x=>x.play===k)||{};
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','kind')}<span class="label">Jump test</span><h2 style="margin:0">So close!</h2>
   <p class="sub" style="margin:0">You got <b>${got}</b> of 12 before one slipped. A jump has to be perfect, so ${esc(t.era||'this part')} stays locked for now.</p>
   <div class="list" style="width:100%"><button class="btn gold block" id="jfAgain">Try again</button><button class="btn ghost block" data-close>Keep going in order</button></div></div>`,
   sc=>{$('#jfAgain',sc).onclick=()=>{closeSheet();jumpSheet(k)}})}
{const dc0=doCheck;doCheck=function(it){const r=dc0.apply(this,arguments);
  if(L&&L.jumpTo&&$('#lb.is-wrong')){L.jumpFailed=true;const c=$('#cont');if(c){c.onclick=e=>{e.preventDefault();jumpFail()};const t=c.querySelector('.t');
    const lab=()=>{if(t&&/^Continue/.test(t.textContent))t.textContent=t.textContent.replace('Continue','See result')};lab();const iv=setInterval(()=>{if(!c.isConnected)return clearInterval(iv);lab()},250)}}
  return r}}
/* ============ WELCOME: Barley's hello, one question, then straight into the first lesson ============ */
function firstLessonId(){try{return STORY_TRACKS().flatMap(k=>trackLevels(k)).find(i=>!S.done.includes(i)&&unlocked(i))}catch(e){return null}}
onboard=function(){
  if(S.onboarded||$('#onboard'))return;
  try{if(onCatalyst()&&!ACCT.ready){ACCT.obWait=true;return}}catch(e){}
  if(S.done.length||S.lessons){S.onboarded=true;save();return}
  const ov=document.createElement('div');ov.className='overlay ob wl';ov.id='onboard';document.body.appendChild(ov);document.body.style.overflow='hidden';
  let step=0,who=null;
  const signedOut=(()=>{try{return onCatalyst()&&ACCT.ready&&!ACCT.user}catch(e){return false}})();
  const draw=()=>{
    if(step===0)ov.innerHTML=`<div class="wl-body">${barley('pop-in','cheer')}
      <h1 class="wl-h">Hi, I’m Barley!</h1>
      <p class="wl-p">Welcome to <b>Glean</b>. You don’t have to swallow the whole Bible in one sitting. We’ll glean a little of God’s Word each day, like Ruth in the barley harvest.</p>
      <div class="wl-free"><span>${I.check}Free</span><span>${I.check}No ads</span><span>${I.check}No subscription</span></div></div>
      <div class="wl-foot"><button class="btn block" id="wlGo">Let’s go</button>${signedOut?'<button class="wl-link" id="wlIn">I already have an account</button>':''}</div>`;
    else ov.innerHTML=`<div class="wl-top"><button class="x" id="wlBack" aria-label="Back">‹</button></div>
      <div class="wl-body">${barley('','happy')}<h1 class="wl-h">Who’s learning today?</h1>
      <div class="ob-opts wl-opts"><button class="ob-o ${who==='adult'?'on':''}" data-v="adult"><b>A grown-up</b><small>Teens and adults</small></button><button class="ob-o ${who==='kid'?'on':''}" data-v="kid"><b>A kid</b><small>Ages 6 to 12, with questions read aloud</small></button></div>
      <p class="wl-note">You can change this, your daily goal and everything else in Settings.</p></div>
      <div class="wl-foot"><button class="btn block" id="wlStart" ${who?'':'disabled'}>Start my first lesson</button></div>`;
    const go=$('#wlGo',ov);if(go)go.onclick=()=>{SFX.tap();step=1;draw()};
    const si=$('#wlIn',ov);if(si)si.onclick=()=>{SFX.tap();openSignIn('in')};
    const bk=$('#wlBack',ov);if(bk)bk.onclick=()=>{SFX.tap();step=0;draw()};
    $$('.ob-o',ov).forEach(b=>b.onclick=()=>{SFX.tap();who=b.dataset.v;draw()});
    const st=$('#wlStart',ov);if(st)st.onclick=()=>{SFX.tap();
      S.learner=who||'adult';S.autoRead=S.learner==='kid';S.path='events';S.track='creation';S.onboarded=true;S.metBarley=true;S.tips={};S.tourDue=true;S.toured=false;save();
      ov.remove();document.body.style.overflow='';learnView=null;tab='learn';render();scrollTo(0,0);
      const id=firstLessonId();if(id)setTimeout(()=>openJourney(id),350)}};
  draw()};
/* first-time tips: Barley explains each new kind of question once */
const TIP_TXT={mc:'Pick the best answer, then tap Check.',tf:'Decide if it’s true or false.',order:'Drag the cards into the right order.',map:'Tap the place on the map.',build:'Build the verse: tap the words in order.',blank:'Fill in the missing words of the verse.',step:'Step into the story: choose what you would do, then see what really happened.',read:'Read the Bible passage first. The questions come from it.',respond:'A moment to reflect and pray. There are no wrong answers.',persp:'Christians see this differently. Read each view, then continue.',match:'Match each verse to its reference.'};
{const si0=showItem;showItem=function(){const r=si0.apply(this,arguments);try{
  if(!S.tips||(S.lessons||0)>=3||!L)return r;const it=L.items[L.idx];if(!it)return r;const k=it.kick==='Where is Jesus in this?'?'jesus':it.t;
  const txt=k==='jesus'?'These questions connect the story to Jesus.':TIP_TXT[k];if(!txt||S.tips[k])return r;S.tips[k]=1;save();
  const lb=$('#lb');if(lb)lb.insertAdjacentHTML('afterbegin',`<div class="coach-tip">${barley('','happy')}<p>${esc(txt)}</p></div>`)}catch(e){}return r}}
/* after the first lesson: a three-stop tour, then an optional free account */
const TOUR=[
 {sel:()=>$('#main .is-cur')||$('#main .sb-stop [data-level]'),h:'Your path',p:'This road is the whole Bible story, from Creation to New Creation. The next lesson is always lit up. Reviews along the way bring back what you’ve learned.'},
 {sel:()=>$('.drail'),h:'Daily challenges',p:'Special events, chests and quick challenges live here. Tap any of them for a bonus.'},
 {sel:()=>$('.tabs [data-tab="review"]'),h:'Your verses',p:'Every lesson gives you a memory verse. They come back in Practice a little at a time until they stick for good.'},
 {sel:()=>$('.top .stats'),h:'Streak, talents and hearts',p:'A lesson a day grows your streak. Talents are the coins you earn. Hearts are new every morning, and every review you finish earns one back.'},
 {sel:()=>$('#topLvl'),h:'Your level',p:'Every lesson earns XP. Level up from Seeker to Listener, Learner and beyond.'},
 {sel:()=>$('#logoBtn'),h:'Your character',p:'Tap here for your profile. Dress your character, and unlock new looks as you finish lessons. The Settings tab inside holds family profiles, reading size, reminders and your account.'},
 {sel:()=>$('#main .chest-node'),h:'Chests and cards',p:'Finish a unit to open a chest. Chests hold Bible character cards. Collect extra copies (plus a few talents) to upgrade a card. Every card adds a lasting XP bonus, and higher levels add more.'},
 {sel:()=>$('.tabs [data-tab="league"]'),h:'League',p:'A friendly weekly XP race. You can also make a group with your family or church.'},
 {sel:()=>$('.tabs [data-tab="bible"]'),h:'Bible',p:'The whole Berean Standard Bible to read any time, with places, maps and word studies.'}];
function tourStart(){if($('#tour'))return;S.toured=true;S.tourDue=false;save();let i=0;const ov=document.createElement('div');ov.id='tour';ov.className='tour';document.body.appendChild(ov);
  const show=()=>{const t=TOUR[i];let el=t.sel();if(!el){i++;return i<TOUR.length?show():end()}if(el.closest('.sb'))el.scrollIntoView({block:'center'});
    setTimeout(()=>{el=t.sel();const r=el?el.getBoundingClientRect():{left:innerWidth/2-40,top:innerHeight/2-40,width:80,height:80,bottom:innerHeight/2+40};
      const pad=8,below=r.top<innerHeight*.55;
      ov.innerHTML=`<div class="tour-ring" style="left:${r.left-pad}px;top:${r.top-pad}px;width:${r.width+pad*2}px;height:${r.height+pad*2}px"></div>
        <div class="tour-card" style="${below?`top:${Math.min(innerHeight-220,r.bottom+pad+14)}px`:`bottom:${Math.max(16,innerHeight-r.top+pad+14)}px`}">${barley('','happy')}<div><b>${esc(t.h)}</b><p>${esc(t.p)}</p>
        <div class="tour-btns"><button class="wl-link" id="tourSkip">Skip</button><span class="tour-n">${i+1} of ${TOUR.length}</span><button class="btn small" id="tourNext">${i===TOUR.length-1?'Got it':'Next'}</button></div></div></div>`;
      $('#tourNext',ov).onclick=()=>{SFX.tap();i++;if(i<TOUR.length)show();else end()};$('#tourSkip',ov).onclick=()=>{SFX.tap();end()}},el&&el.closest('.sb')?380:30)};
  const end=()=>{ov.remove();S.toured=true;save();const c=$('#main .is-cur');if(c)c.scrollIntoView({block:'center',behavior:'smooth'});setTimeout(accountNudge,500)};show()}
function accountNudge(){try{if(!onCatalyst()||!ACCT.ready||ACCT.user||S.nudged)return}catch(e){return}S.nudged=true;save();
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','cheer')}<h2 style="margin:0">Nice work!</h2><p class="sub" style="margin:0">Want to keep your progress on every device? Make a free account. It’s optional, and Glean stays free either way.</p>
   <div class="list" style="width:100%"><button class="btn block" id="anUp">Make a free account</button><button class="btn ghost block" data-close>Not now</button></div></div>`,
   sc=>{$('#anUp',sc).onclick=()=>{closeSheet();openSignIn('up')}})}
{const rpT=renderPathPage;renderPathPage=function(){const r=rpT.apply(this,arguments);try{
  if(S.onboarded&&S.tourDue&&!S.toured&&S.done.length>=1&&curPath()==='events'&&!$('#lesson')&&!$('.scrim')&&!$('#splash')&&!$('#onboard'))setTimeout(()=>{if(!$('#lesson')&&!$('.scrim')&&tab==='learn')tourStart()},900)}catch(e){}return r}}
/* existing players skip the tour and the nudge */
if(S.onboarded&&!S.tourDue&&!S.toured){S.toured=true}
/* replay the tour from Settings */
{const rTour=render;render=function(){const r=rTour.apply(this,arguments);try{if(tab==='collection'&&SUB.collection==='settings'&&!$('#main .tour-again')){
  $('#main').insertAdjacentHTML('beforeend',`<div class="panel tour-again"><span class="label" style="margin:0">New here?</span><p class="sub" style="margin:6px 0 10px;font-size:14px">Barley can show you around: the path, verses, levels, your character, cards and more.</p><button class="btn block" id="tourAgain">Show me around</button></div>`);
  $('#tourAgain').onclick=()=>{SFX.tap();tab='learn';render();scrollTo(0,0);setTimeout(tourStart,700)}}}catch(e){}return r}}
/* ============ COMPANION POWERS (balanced) ============
   Every card has one power from four families. Every power runs on the same scale:
   uses per day = card level (1..5). Each use is worth about the same, whatever the rarity.
   Rarity only changes how hard a card is to level up. */
const PW_FAM={
  part:{label:'Answer help',desc:'Remove one wrong choice on a multiple-choice question'},
  shield:{label:'Heart shield',desc:'A wrong answer costs no heart'},
  glean:{label:'Talents',desc:'+5 talents when you finish a lesson'},
  bonus:{label:'XP',desc:'+5 XP when you finish a lesson'}};
const POWER={
 moses:['part','Part the Sea'],joshua:['part','Walls Fall'],elijah:['part','Fire from Heaven'],gabriel:['part','Sent from God'],solomon:['part','Wisdom'],samuel:['part','Speak, Lord'],isaiah:['part','Here Am I'],jbapt:['part','Prepare the Way'],magi:['part','Follow the Star'],nico:['part','Night Questions'],bart:['part','Now I See'],japost:['part','Beloved Witness'],
 peter:['shield','Restored'],daniel:['shield','Lions’ Mouths Shut'],noah:['shield','Ark of Safety'],josephg:['shield','Meant for Good'],mary:['shield','Treasured in Her Heart'],lazarus:['shield','Come Out'],stephen:['shield','Steadfast'],jeremiah:['shield','New Covenant'],nehemiah:['shield','Rebuild the Wall'],simon:['shield','Carry the Load'],thomas:['shield','My Lord and My God'],adam:['shield','Second Chance'],
 ruth:['glean','Gleaner'],lydia:['glean','Seller of Purple'],barnabas:['glean','Son of Encouragement'],zacc:['glean','Fourfold Return'],martha:['glean','Ready Table'],joseph:['glean','Faithful Carpenter'],rebekah:['glean','Water for the Camels'],isaac:['glean','Wells of Plenty'],sarah:['glean','Laughter'],elizabeth:['glean','Joy Leaps'],matthew:['glean','Counted Treasure'],anna:['glean','Temple Faithful'],
 david:['bonus','Giant-slayer'],abraham:['bonus','Father of Many'],paul:['bonus','Run the Race'],jacob:['bonus','Wrestle for a Blessing'],aaron:['bonus','Priestly Blessing'],miriam:['bonus','Song of the Sea'],eve:['bonus','Mother of All Living'],philip:['bonus','Run to the Chariot'],andrew:['bonus','Brings a Friend'],magd:['bonus','First Witness'],shep:['bonus','Good News'],simeon:['bonus','Saw Salvation']};
const powerOf=id=>{const p=POWER[id]||['bonus','Faithful'];return {fam:p[0],name:p[1],...PW_FAM[p[0]]}};
const pwMax=id=>cardLv(id);                       // uses per day = level, same for every card
function pwState(){const d=dayNum(now());if(!S.pw||S.pw.day!==d)S.pw={day:d,used:0};return S.pw}
const comp=()=>S.companion&&S.cards&&S.cards[S.companion]?S.companion:null;
const pwLeft=()=>{const c=comp();return c?Math.max(0,pwMax(c)-pwState().used):0};
function pwUse(){pwState().used++;save()}
const compName=id=>{const c=CHARS.find(x=>x.id===id);return c?c.n:''};

/* frames by level */
{const cm0=charMedal;charMedal=function(id,cls='',sil=false){if(!sil&&S.cards&&S.cards[id]){const lv=cardLv(id);if(lv>=2)cls=(cls||'')+' lvf-'+lv}return cm0(id,cls,sil)}}

/* card sheet: power, uses by level, set as companion */
{const cs0=cardSheet;cardSheet=function(id){const r=cs0.apply(this,arguments);try{if(!S.cards[id])return r;const bm=$('#bm');if(!bm)return r;
  const col=bm.parentElement,pw=powerOf(id),lv=cardLv(id),isC=comp()===id;
  col.insertAdjacentHTML('beforeend',`<div class="panel pw-panel"><div class="pw-h"><span class="pw-name">${esc(pw.name)}</span><span class="pw-fam">${pw.label}</span></div>
    <p class="sub" style="margin:6px 0 0;font-size:14px">${pw.desc}. Works <b>${lv}×</b> a day at Level ${lv}${lv<5?`, ${lv+1}× at Level ${lv+1}`:' (max)'}.</p>
    <div class="pw-dots">${[1,2,3,4,5].map(n=>`<i class="${n<=lv?'on':''}"></i>`).join('')}</div>
    <button class="btn ${isC?'ghost':''} block small" id="setComp" style="margin-top:12px" ${isC?'disabled':''}>${isC?'Walking with you':'Set as companion'}</button></div>`);
  $('#setComp').onclick=()=>{S.companion=id;save();SFX.tap();toast(`${compName(id)} now walks with you and Barley`);render();cardSheet(id)};
 }catch(e){}return r}}

/* Moses-style: remove one wrong choice */
{const si0=showItem;showItem=function(){const r=si0.apply(this,arguments);try{const it=L.items[L.idx],c=comp();
  if(c&&it&&it.t==='mc'&&powerOf(c).fam==='part'&&!L.rescue){const o=$('#lb .opts');if(o){const left=pwLeft(),pw=powerOf(c);
    o.insertAdjacentHTML('afterend',`<button class="pw-btn" id="pwPart" ${left&&!it.parted?'':'disabled'}>${charMedal(c)}${esc(pw.name)} · remove a wrong choice <small>(${left} left today)</small></button>`);
    $('#pwPart').onclick=()=>{if(!pwLeft()||it.parted)return;const wr=$$('#lb .opt:not(.parted)').filter(b=>b.dataset.i!=='0'&&!b.classList.contains('sel'));if(!wr.length)return;
      wr[Math.floor(Math.random()*wr.length)].classList.add('parted');it.parted=true;pwUse();SFX.tap();$('#pwPart').disabled=true;$('#pwPart small').textContent=`(${pwLeft()} left today)`}}}}catch(e){}return r}}

/* Peter-style: a wrong answer costs no heart */
{const dc0=doCheck;doCheck=function(it){const h0=S.hearts;const r=dc0.apply(this,arguments);try{const c=comp();
  if(c&&powerOf(c).fam==='shield'&&!L.review&&S.hearts<h0&&pwLeft()){S.hearts=h0;pwUse();save();const h=$('.lesson-top .c-heart span');if(h)h.textContent=S.hearts;
    toast(`${powerOf(c).name}: ${compName(c)} saved your heart (${pwLeft()} left today)`)}}catch(e){}return r}}

/* Ruth / David-style: rewards when a lesson is finished */
{const f0=finish;finish=function(){let fam=null;try{const c=comp();if(c&&!L.rescue&&!L._pw&&pwLeft()){fam=powerOf(c).fam;if(fam==='bonus'){L.xp+=5;L._pw=1;pwUse()}else if(fam!=='glean')fam=null}}catch(e){}
  const r=f0.apply(this,arguments);
  try{const c=comp();if(fam==='glean'&&!L._pw){L._pw=1;S.gems+=5;pwUse();save();setTimeout(()=>toast(`${powerOf(c).name}: ${compName(c)} gleaned +5 talents`),900)}
    else if(fam==='bonus')setTimeout(()=>toast(`${powerOf(c).name}: ${compName(c)} added +5 XP`),900)}catch(e){}return r}}

/* sets: badges */
const SET_BADGE='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 16.8 6.1 20.1l1.3-6.6L2.5 8.9l6.6-.8z"/></svg>';
setsHTML=function(){return `<h3 class="label" style="margin:18px 0 8px">Card sets</h3><p class="sub" style="margin:-4px 0 10px;font-size:13px">Every set is worth the same: a badge, a title, 100 talents and a lasting +3% XP.</p><div class="list">${CARD_SETS.map(s=>{const have=s.cards.filter(id=>S.cards[id]).length,done=have===s.cards.length,claimed=S.setsClaimed.includes(s.id);
  return `<div class="set-row ${done?'done':''}"><div class="row" style="justify-content:space-between;flex-wrap:nowrap;gap:8px"><span class="set-badge ${done?'':'off'}">${SET_BADGE}</span><b style="flex:1;min-width:0">${esc(s.name)}</b><small>${have}/${s.cards.length} · ${done?`+${Math.round(s.bonus*100)}% XP active`:`+${Math.round(s.bonus*100)}% XP`}</small></div>
   <div class="mini-medals">${s.cards.map(id=>{const c=CHARS.find(x=>x.id===id);if(!c)return '';return `<span class="mm r-${c.r} ${S.cards[id]?'':'off'}" title="${esc(c.n)}">${portrait(id,{sil:!S.cards[id]})}</span>`}).join('')}</div>
   ${done&&!claimed?`<button class="btn gold small" data-claim="${s.id}">Claim 100 talents</button>`:''}</div>`}).join('')}</div>`};

/* titles: Friend of X at Lv3, Walks with X at Lv5, and one per finished set */
function titlesEarned(){const t=[];for(const c of CHARS){const lv=S.cards[c.id]?cardLv(c.id):0;const nm=c.n.replace(/\s*\(.*\)$/,'').replace(/,.*$/,'');if(lv>=5)t.push('Walks with '+nm);else if(lv>=3)t.push('Friend of '+nm)}
  for(const st of CARD_SETS)if(setDone(st))t.push(st.title||st.name);return t}
const myTitle=()=>S.title&&titlesEarned().includes(S.title)?S.title:'';

/* Cards tab: companion banner */
{const rc0=renderCollection;renderCollection=function(){const r=rc0.apply(this,arguments);try{const c=comp(),h=$('#main .h-sec');if(h){const pw=c?powerOf(c):null;
  h.nextElementSibling.insertAdjacentHTML('afterend',c?`<div class="banner comp-banner" id="compBan">${charMedal(c)}<div style="min-width:0"><b>${esc(compName(c))} · ${esc(pw.name)}</b><p>${pw.desc}. ${pwLeft()} of ${pwMax(c)} left today. Level up ${esc(compName(c).split(' ')[0])} to use it more often.</p></div></div>`
    :`<div class="banner comp-banner"><span class="c-gold" style="width:34px;flex:none">${I.star}</span><div><b>Choose a companion</b><p>Tap a card and pick “Set as companion”. They walk the path with Barley and use their power for you. Every power gets one use a day per card level.</p></div></div>`);
  const b=$('#compBan');if(b)b.onclick=()=>{SFX.tap();cardSheet(c)}}}catch(e){}return r}}

/* profile hero + League: show the chosen title */
{const ph0=profileHero;profileHero=function(){let h=ph0.apply(this,arguments);try{const t=myTitle();if(t){const i=h.indexOf('class="ph-bar"'),j=i<0?-1:h.indexOf('</button></div>',i);if(j>0)h=h.slice(0,j+15)+`<span class="ph-title">${esc(t)}</span>`+h.slice(j+15)}}catch(e){}return h}}
{const rd0=render;render=function(){const r=rd0.apply(this,arguments);try{
  if(tab==='collection'&&SUB.collection==='settings'&&!$('#main .title-pick')){const ts=titlesEarned();
    $('#main').insertAdjacentHTML('beforeend',`<div class="panel title-pick"><span class="label" style="margin:0">Your title</span><p class="sub" style="margin:6px 0 10px;font-size:14px">${ts.length?'Shown under your name and in the League.':'Earn titles by leveling a card to Level 3 (“Friend of …”) or Level 5 (“Walks with …”), or by finishing a card set.'}</p>
      ${ts.length?`<select id="titleSel" style="width:100%;padding:10px;border-radius:12px;font:inherit"><option value="">No title</option>${ts.map(x=>`<option ${x===myTitle()?'selected':''}>${esc(x)}</option>`).join('')}</select>`:''}</div>`);
    const sel=$('#titleSel');if(sel)sel.onchange=()=>{S.title=sel.value;save();SFX.tap();toast(sel.value?`Title set: ${sel.value}`:'Title cleared')}}}catch(e){}return r}}
{const lt0=renderLeagueTable;renderLeagueTable=function(){const r=lt0.apply(this,arguments);try{const t=myTitle(),me=$('.lb-row.me b');if(t&&me)me.insertAdjacentHTML('beforeend',`<span class="lb-title">${esc(t)}</span>`)}catch(e){}return r}}

/* the companion walks the path beside Barley; more to say (and more moves) at higher levels */
function compLines(id){const lv=cardLv(id),pw=powerOf(id),c=CHARS.find(x=>x.id===id)||{},P=(typeof PROFILES!=='undefined'&&PROFILES[id])||{};
  const out=[`I’m walking with you!`];
  if(lv>=2)out.push(`${pw.name}: ${pwLeft()} left today.`);
  if(lv>=2&&c.fact)out.push(c.fact.replace(/\s*\([^)]*\)\.?$/,'.'));
  if(lv>=3)out.push(`Barley and I make a good team.`);
  if(lv>=4&&P.title)out.push(`They call me ${P.title.replace(/^the /i,'the ')}.`);
  if(lv>=5)out.push(`We’ve come so far together. Keep going!`);
  return out}
{const bs0=buddySetup;buddySetup=function(){const r=bs0.apply(this,arguments);try{const id=comp(),b=$('.buddy');if(!id||!b)return r;const sb=b.parentElement;$$('.comp',sb).forEach(x=>x.remove());
  const bx=parseFloat(b.style.left),by=parseFloat(b.style.top),cx=Math.min(88,Math.max(12,bx+(bx>50?9:-9))),lv=cardLv(id),lines=compLines(id);
  const el=document.createElement('button');el.className='comp full lv'+lv+' '+(cx>62?'r':cx<38?'l':'');el.dataset.dy=58;el.setAttribute('aria-label',compName(id));el.style.left=cx+'%';el.style.top=(by+58)+'px';
  el.innerHTML=`<span class="comp-ring"></span><span class="comp-fig">${charFull(id)}</span><span class="comp-lv">Lv${lv}</span><span class="wm-say">${esc(lines[0])}</span>`;sb.appendChild(el);
  let i=0;el.onclick=()=>{SFX.tap();const s=el.querySelector('.wm-say');s.textContent=lines[i++%lines.length];s.classList.remove('in');void s.offsetWidth;s.classList.add('in');clearTimeout(s._t);s._t=setTimeout(()=>s.classList.remove('in'),3600);
    el.classList.remove('greet');void el.offsetWidth;el.classList.add('greet');clearTimeout(el._g);el._g=setTimeout(()=>el.classList.remove('greet'),1900);
    if(lv>=3){el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')}};
  $$('#main .wm-ch[data-ch="'+id+'"]').forEach(x=>x.style.display='none');
  b.addEventListener('click',()=>{if(lv>=2)setTimeout(()=>{el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')},250)});
 }catch(e){}return r}}
/* the companion trails Barley along the path when he trots to the next lesson */
{const gt0=gfxTrot;gfxTrot=function(){const r=gt0.apply(this,arguments);try{
  const b=$('.buddy'),el=b&&b.parentElement.querySelector('.comp');if(!el||!b.classList.contains('trotting'))return r;
  const home={l:el.style.left,t:el.style.top},hist=[],LAG=16;el.classList.remove('homing');el.classList.add('following');el.style.opacity='0';
  const step=()=>{if(!el.isConnected||!b.isConnected)return;
    if(!b.classList.contains('trotting')){el.classList.remove('following');el.classList.add('homing');el.style.left=home.l;el.style.top=home.t;el.style.opacity='';
      setTimeout(()=>{el.classList.remove('homing');el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop')},460);return}
    hist.push({x:parseFloat(b.style.left),y:parseFloat(b.style.top),o:getComputedStyle(b).opacity});
    const q=hist[Math.max(0,hist.length-1-LAG)];el.style.left=q.x+'%';el.style.top=(q.y+(+el.dataset.dy||34)*.7)+'px';el.style.opacity=hist.length>LAG?q.o:'0';
    requestAnimationFrame(step)};
  requestAnimationFrame(step);
 }catch(e){console.warn('comp follow',e)}return r}}
