/* ============ MOTION RIG: one set of reactions every character shares (GSAP), tuned by personality ============ */
const RIG=(()=>{
  const ok=()=>typeof gsap!=='undefined'&&motionOK();
  /* >1 bouncier and quicker, <1 calmer and slower */
  const PERS={peter:1.35,david:1.3,miriam:1.45,zacc:1.4,jbapt:1.3,bart:1.3,andrew:1.15,john:1.2,gabriel:1.2,paul:1.1,elijah:1.1,ruth:1.05,lydia:1.05,
    mary:.9,daniel:.9,samuel:.85,solomon:.85,isaiah:.85,moses:.75,abraham:.75,noah:.8,jeremiah:.8,simeon:.7,anna:.7,nico:.85};
  const O={body:[50,135],head:[50,66],al:[39,75.5],ar:[61,75.5]};
  const prox=(el,o)=>el&&{x:0,y:0,rotation:0,scaleX:1,scaleY:1,el,o};
  const parts=svg=>({body:prox(svg.querySelector('.rg-body'),O.body),head:prox(svg.querySelector('.rg-head'),O.head),al:prox(svg.querySelector('.rg-arm.l'),O.al),ar:prox(svg.querySelector('.rg-arm.r'),O.ar)});
  const put=P=>{const[ox,oy]=P.o;P.el.setAttribute('transform',`translate(${P.x.toFixed(2)} ${P.y.toFixed(2)}) rotate(${P.rotation.toFixed(2)} ${ox} ${oy}) translate(${ox} ${oy}) scale(${P.scaleX.toFixed(3)} ${P.scaleY.toFixed(3)}) translate(${-ox} ${-oy})`)};
  /* path poses that keep the hands busy (holding a scroll, praying, warming them, asleep): hop instead of letting go to wave */
  const BUSY=/\bact-(read|pray|fire|nap|sheep|bird)\b/;
  const energy=svg=>PERS[svg.dataset.cid]||1;
  function react(svg,kind,delay=0){
    if(!svg||!ok())return;const p=parts(svg);if(!p.body||!p.head||!p.al||!p.ar)return;
    if(svg._rig&&svg._rig.isActive()){if(kind!=='cheer'&&kind!=='wince')return;svg._rig.progress(1)}
    const host=svg.closest('.wm-ch');if((kind==='wave'||kind==='stretch')&&host&&BUSY.test(host.className))kind='hop';
    const arms=kind==='wave'||kind==='stretch'||kind==='wince';
    const e=energy(svg),all=[p.body,p.head,p.al,p.ar];
    const POSE=/\b(act-\w+|meet|greet|m-cheer|m-kind|m-ask)\b/g,held={s:[],h:[]};
    const done=()=>{all.forEach(P=>P.el.removeAttribute('transform'));svg.classList.remove('rg-arms');held.s.forEach(c=>svg.classList.add(c));
      if(host){host.classList.remove('rg-arms');held.h.forEach(c=>host.classList.add(c))}held.s=[];held.h=[]};
    if(arms){svg.classList.add('rg-arms');held.s=(svg.getAttribute('class').match(POSE)||[]);held.s.forEach(c=>svg.classList.remove(c));
      if(host){host.classList.add('rg-arms');held.h=(host.className.match(POSE)||[]).filter(c=>c.startsWith('act-')||c==='meet'||c==='greet');held.h.forEach(c=>host.classList.remove(c))}}
    const tl=gsap.timeline({delay,onUpdate:()=>all.forEach(put),onComplete:done,onInterrupt:done}),sp=1/e;svg._rig=tl;
    if(kind==='cheer'){
      tl.to(p.body,{scaleY:.9,scaleX:1.07,duration:.11*sp,ease:'power1.in'})
        .to(p.body,{y:-13*e,scaleY:1.06,scaleX:.96,duration:.24*sp,ease:'power2.out'})
        .to(p.body,{y:0,scaleY:1,scaleX:1,duration:.5,ease:'bounce.out'})
        .to(p.head,{rotation:-8,duration:.2},.12).to(p.head,{rotation:0,duration:.5,ease:'elastic.out(1,.45)'},'>');
    }else if(kind==='wince'){
      tl.to(p.head,{rotation:-10,y:1.4,duration:.28,ease:'power2.out'})
        .to(p.body,{scaleY:.96,scaleX:1.02,duration:.28,ease:'power2.out'},0)
        .to(p.ar,{rotation:-34,duration:.35,ease:'back.out(2)'},.1)
        .to(p.head,{rotation:-5,duration:.7,ease:'sine.inOut',yoyo:true,repeat:1})
        .to(all,{rotation:0,y:0,scaleX:1,scaleY:1,duration:.5,ease:'back.out(1.8)'});
    }else if(kind==='wave'){
      tl.to(p.ar,{rotation:-128,duration:.26*sp,ease:'back.out(2)'})
        .to(p.ar,{rotation:-98,duration:.17*sp,ease:'sine.inOut',yoyo:true,repeat:5})
        .to(p.head,{rotation:6,duration:.3},0)
        .to([p.ar,p.head],{rotation:0,duration:.4,ease:'back.out(1.6)'});
    }else if(kind==='nod'){
      tl.to(p.head,{rotation:5,y:1.2,duration:.18*sp,ease:'sine.inOut',yoyo:true,repeat:3}).to(p.head,{rotation:0,y:0,duration:.2});
    }else if(kind==='look'){
      const d=Math.random()<.5?-1:1;
      tl.to(p.head,{x:1.8*d,rotation:6*d,duration:.35*sp,ease:'power2.out'}).to(p.head,{x:0,rotation:0,duration:.45,ease:'power2.inOut'},'+=1.1');
    }else if(kind==='hop'){
      tl.to(p.body,{scaleY:.93,scaleX:1.04,duration:.1}).to(p.body,{y:-7*e,scaleY:1.03,scaleX:.98,duration:.2,ease:'power2.out'})
        .to(p.body,{y:0,scaleX:1,scaleY:1,duration:.35,ease:'bounce.out'});
    }else if(kind==='stretch'){
      tl.to(p.al,{rotation:150,duration:.5,ease:'power2.out'}).to(p.ar,{rotation:-150,duration:.5,ease:'power2.out'},0)
        .to(p.body,{scaleY:1.05,duration:.5,ease:'power2.out'},0)
        .to([p.al,p.ar,p.body],{rotation:0,scaleY:1,duration:.6,ease:'power2.inOut'},'+=.35');
    }
    return tl;
  }
  /* idle life: every few seconds one visible character glances around, nods, stretches or (if lively) hops */
  function idle(){
    if(document.hidden||!ok())return;const vh=innerHeight;
    const vis=[...document.querySelectorAll('#main .wm-ch svg.cf,#main .comp:not(.following) svg.cf')].filter(v=>{const r=v.getBoundingClientRect();return r.bottom>0&&r.top<vh&&r.width>0});
    if(!vis.length)return;const v=vis[Math.floor(Math.random()*vis.length)],e=energy(v),r=Math.random();
    react(v,e>1.15&&r<.3?'hop':r<.55?'look':r<.8?'nod':'stretch');
  }
  setInterval(idle,2600);
  return {react,energy};
})();
/* lessons: the character beside each question nods as it asks; after an answer they cheer or wince with you */
{const si0=showItem;showItem=function(){const r=si0.apply(this,arguments);try{setTimeout(()=>{const v=document.querySelector('.ask-row svg.cf');if(v)RIG.react(v,'nod')},450)}catch(e){}return r}}
{const dc1=doCheck;doCheck=function(){const r=dc1.apply(this,arguments);try{setTimeout(()=>{const v=document.querySelector('.fb-say svg.cf');if(v)RIG.react(v,v.classList.contains('m-cheer')?'cheer':'wince')},120)}catch(e){}return r}}
/* path: characters wave back when you tap them */
document.addEventListener('pointerdown',e=>{const w=e.target.closest&&e.target.closest('#main .wm-ch[data-ch]');if(w){const v=w.querySelector('svg.cf');if(v)RIG.react(v,'wave')}},{passive:true});
/* ============ PATH GATES: Beliefs opens after Acts 1-3 of the Story, Books after The King Arrives ============ */
const PATH_GATE={
 beliefs:{need:['creation','promise','rescue'],after:'Rescue',why:'Beliefs build on the big story: creation, sin and God’s rescue.'},
 books:{need:['creation','promise','rescue','kingdom','exile','jesus'],after:'The King Arrives',why:'Once you’ve walked the big story to Jesus, you’re ready to go book by book.'}};
const gateWorld=k=>TRACKS.find(t=>t.play===k)||{name:k};
function pathStarted(q){try{return q==='books'?trackLevels('genesis').some(i=>S.done.includes(i)):BELIEF_KEYS.some(k=>trackLevels(k).some(i=>S.done.includes(i)))}catch(e){return false}}
function gateMet(q){const g=PATH_GATE[q];return !g||g.need.filter(k=>TRACK_UNITS[k]).every(k=>{try{return trackDone(k)}catch(e){return false}})}
function pathOpen(q){if(!PATH_GATE[q]||S.unlockAll)return true;S.pathOpen=S.pathOpen||{};if(S.pathOpen[q])return true;
  if(pathStarted(q)){S.pathOpen[q]=1;save();return true}return false}
function gateRows(q){return PATH_GATE[q].need.filter(k=>TRACK_UNITS[k]).map(k=>{const w=gateWorld(k),lv=trackLevels(k),dn=lv.filter(i=>S.done.includes(i)).length,ok=dn===lv.length;
  return `<div class="gt-row ${ok?'ok':''}"><span class="gt-ic">${ok?I.check:I.lock}</span><span class="gt-t"><b>${esc(w.era?w.era+' · ':'')}${esc(w.name)}</b><span class="gt-bar"><i style="width:${dn/lv.length*100}%"></i></span></span><em>${dn}/${lv.length}</em></div>`}).join('')}
function lockedPathSheet(q){const g=PATH_GATE[q],T=PATH_THEME[q],next=g.need.filter(k=>TRACK_UNITS[k]).find(k=>!trackDone(k));
  sheet(`<div class="gt-hero" style="background:${T.bg}"><span class="gt-pad">${I.lock}</span><span class="gt-pi">${T.ico}</span><b>${PATH_META[q].t}</b><small>${esc(PATH_META[q].d)}</small></div>
   <h2 style="margin:14px 0 4px">Unlocks after ${esc(g.after)}</h2><p class="sub" style="margin:0 0 12px">${esc(g.why)}</p>
   <div class="gt-list">${gateRows(q)}</div>
   <div class="list" style="margin-top:14px">${next?`<button class="btn block" id="gtGo">Continue ${esc(gateWorld(next).name)}</button>`:''}<button class="btn ghost block" data-close>OK</button></div>`,
   sc=>{const b=$('#gtGo',sc);if(b)b.onclick=()=>{SFX.tap();S.path='events';S.track=next;save();closeSheet();learnView='events';tab='learn';render();scrollTo(0,0)}})}
function unlockPathSheet(q){const T=PATH_THEME[q];SFX.fanfare();try{confetti(undefined,{n:140,star:true})}catch(e){}
  sheet(`<div class="center gt-un">${barley('pop-in','cheer')}<div class="gt-card" style="background:${T.bg}"><span class="gt-pad open">${I.lock}</span><span class="gt-pi">${T.ico}</span><b>${PATH_META[q].t}</b><small>${esc(PATH_META[q].d)}</small></div>
   <span class="label">New path unlocked</span><h2 style="margin:2px 0 4px">${PATH_META[q].t} is open!</h2><p class="sub" style="margin:0 0 14px">You finished ${esc(PATH_GATE[q].after)}. ${q==='beliefs'?'Now dig into what Christians believe and why.':'Now walk through the Bible one book at a time.'}</p>
   <div class="list" style="width:100%"><button class="btn gold block" id="gtTry">Explore ${PATH_META[q].t}</button><button class="btn ghost block" data-close>Later</button></div></div>`,
   sc=>{$('#gtTry',sc).onclick=()=>{closeSheet();switchPath(q)}})}
/* any route into a locked path falls back to the Story and explains why */
{const rl0=renderLearn;renderLearn=function(){const q=learnView||S.path;if(PATH_GATE[q]&&!pathOpen(q)){S.path='events';learnView='events';setTimeout(()=>lockedPathSheet(q),60)}return rl0.apply(this,arguments)}}
{const sw0=switchPath;switchPath=function(q){if(!pathOpen(q))return lockedPathSheet(q);return sw0.apply(this,arguments)}}
{const gp0=goPath;goPath=function(q,fromDx){if(pathOpen(q))return gp0.apply(this,arguments);SFX.tap();
  const m=$('#main');if(m){m.style.transition='transform .45s var(--spring),opacity .3s';m.style.transform='';m.style.opacity=''}
  $$('.pk').forEach(p=>{p.style.transition='transform .35s var(--glide)';p.style.transform=`translateX(${(fromDx||-1)<0?100:-100}%)`;setTimeout(()=>p.parentNode&&p.parentNode.removeChild(p),360)});
  lockedPathSheet(q)}}
{const pe0=peekEl;peekEl=function(q,dir){const e=pe0(q,dir);if(!pathOpen(q)){e.classList.add('pk-lock');const em=$('em',e);if(em)em.textContent='Unlocks after '+PATH_GATE[q].after;const pin=$('.pk-in',e);if(pin)pin.insertAdjacentHTML('afterbegin',`<span class="pk-lk">${I.lock}</span>`)}return e}}
/* locked tabs in the deck + the unlock moment */
{const rp0=renderPathPage;renderPathPage=function(){const r=rp0.apply(this,arguments);
  try{$$('.dk-t').forEach(b=>{const q=b.dataset.path;if(PATH_GATE[q]&&!pathOpen(q)){b.classList.add('lk');b.setAttribute('aria-label',PATH_META[q].t+', locked until '+PATH_GATE[q].after);b.insertAdjacentHTML('beforeend',`<i class="dk-lk">${I.lock}</i>`)}})}catch(e){}
  try{for(const q of ['beliefs','books']){S.pathOpen=S.pathOpen||{};if(!S.pathOpen[q]&&!pathStarted(q)&&gateMet(q)&&!$('.scrim')&&!$('#onboard')&&!$('#splash')){S.pathOpen[q]=1;save();setTimeout(()=>unlockPathSheet(q),500);break}}}catch(e){}
  return r}}
/* ============ KEYBOARD ============ */
document.addEventListener('keydown',e=>{
  if(!$('#lesson'))return;
  if(e.key==='Enter'&&!e.shiftKey){const c=$('#cont')||$('#check');if(c&&!c.disabled&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();c.click()}}
  if(/^[1-4]$/.test(e.key)&&document.activeElement?.tagName!=='TEXTAREA'){const o=$$('#lb .opt')[+e.key-1];if(o&&!o.disabled)o.click()}
});
// the first render happens in 99-start.js, after every part has loaded
