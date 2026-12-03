/* ============ ONE STORY: all 8 acts on a single scrolling path ============ */
const ACT_SKY=['linear-gradient(135deg,#1F6E4A,#5DBB63)','linear-gradient(135deg,#7A4A1E,#E0A04C)','linear-gradient(135deg,#1E4E8C,#3FA1D9)','linear-gradient(135deg,#5A2E8C,#B07AE0)','linear-gradient(135deg,#3A3F5C,#8A8FB5)','linear-gradient(135deg,#2B2A6B,#E98A4E)','linear-gradient(135deg,#8C2E3A,#E0645A)','linear-gradient(135deg,#0E6E73,#F3B12B)'];
function actBand(t,ai){const lk=t.play&&actLocked(t.play),pv=lk?TRACKS.find(x=>x.play===actPrev(t.play)):null;
  return `<div class="act-band ${t.play?'':'soon'} ${lk?'locked':''}" id="act-${ai+1}" data-act="${t.play||''}" data-ai="${ai}"><div class="ad-row"><i></i><b>${esc(t.era)} · ${esc(t.name)}</b><i></i></div>${lk?`<small>${I.lock} Unlocks after ${esc(pv.era)} · ${esc(pv.name)}</small>`:!t.play?`<small>${I.lock} Being written</small>`:''}</div>`}
function actSoon(t,ai){return `<div class="act-soon" data-ai="${ai}"><svg class="as-road" viewBox="0 0 100 160" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0C50 50 30 60 40 100S60 140 50 160" stroke="currentColor" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round" fill="none"/></svg><span class="as-sign">${I.lock}<span>Coming soon</span></span></div>`}
/* the header follows the act you are scrolling through */
let actObs=null;
function watchActs(){if(actObs){actObs.disconnect();actObs=null}if(curPath()!=='events'||!('IntersectionObserver' in window))return;
  const lbl=$('#trackBtn .dk-tt'),cnt=$('#trackBtn .dk-tp');if(!lbl)return;
  actObs=new IntersectionObserver(es=>{for(const e of es){if(!e.isIntersecting)continue;const t=TRACKS[+e.target.dataset.ai];if(!t)continue;
    const lv=t.play?trackLevels(t.play):[],dn=lv.filter(i=>S.done.includes(i)).length;lbl.textContent=`${t.era}: ${t.name}`;if(cnt)cnt.textContent=t.play?`${dn}/${lv.length}`:'Soon'}},{rootMargin:'-45% 0px -50% 0px'});
  $$('#main .act-band, #main .usec[data-act], #main .act-soon').forEach(el=>{if(el.dataset.ai==null){const b=el.previousElementSibling&&$$('#main .act-band').filter(x=>x.compareDocumentPosition(el)&Node.DOCUMENT_POSITION_FOLLOWING).pop();if(b)el.dataset.ai=b.dataset.ai}actObs.observe(el)})}
function scrollToAct(tk,smooth){const el=tk?$(`#main .act-band[data-act="${tk}"]`):null,cur=$('#main .is-cur');const tgt=(cur&&cur.closest('[data-act]')&&cur.closest('[data-act]').dataset.act===tk)?cur:el;
  if(!tgt)return;const top=tgt.getBoundingClientRect().top+scrollY-(tgt===cur?innerHeight*.45:((parseInt(getComputedStyle(document.documentElement).getPropertyValue('--hdr'))||60)+70));
  scrollTo({top:Math.max(0,top),behavior:smooth&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'smooth':'auto'})}
let storyShown=null;
{const rp1=renderPathPage;renderPathPage=function(){const before=scrollY,wasStory=storyShown,r=rp1.apply(this,arguments);
  if(curPath()==='events'){watchActs();const tk=S.track;
    if(wasStory===null||wasStory!==tk){storyShown=tk;const sm=wasStory!==null;setTimeout(()=>scrollToAct(tk,sm),60)}}
  else storyShown=null;return r}}
/* pinned banner: follow every act, labelled with that act */
sbnUpdate=function(){const b=$('#sbn');if(!b)return;const ms=$$('#main .usec, #main .act-band');if(!ms.length)return;
  const line=b.getBoundingClientRect().bottom+40;let u=ms[0];for(const x of ms)if(x.getBoundingClientRect().top<=line)u=x;
  let lab,title,col,guide='',gt='';
  if(u.classList.contains('act-band')){const t=TRACKS[+u.dataset.ai]||{},soon=u.classList.contains('soon'),fu=soon?null:$(`#main .usec[data-act="${t.play}"] .unit`);lab=((t.era||'')+(soon?' · Coming soon':'')).toUpperCase();title=t.name||'';col=fu?unitColor([...fu.classList].find(c=>c!=='unit')||''):'#6F7A86'}
  else{const un=$('.unit',u),h2=$('h2',un),g=$('.u-guide',un),raw=h2?h2.textContent:'',m=raw.match(/^(Unit \d+)\s*·\s*(.+)$/);
    const t=TRACKS.find(x=>x.play===u.dataset.act),short=curPath()==='events'&&t?t.era:b.dataset.short;
    lab=(short+(m?' · '+m[1]:'')).toUpperCase();title=(m?m[2]:raw).replace(/^Act \d+ · /,'');col=unitColor([...un.classList].find(c=>c!=='unit')||'');guide=g?g.dataset.guide:'';gt=g?(g.dataset.gt||''):''}
  b.style.setProperty('--sc',col);b.dataset.guide=guide;b.dataset.gt=gt;const gb=$('#sbnGuide');if(gb)gb.style.visibility=guide?'':'hidden';
  const key=lab+'|'+title;if(SBN.cur!==key){const first=SBN.cur===null;SBN.cur=key;const L=$('.sbn-l',b),T=$('.sbn-t',b);
    if(first||!motionOK()){L.textContent=lab;T.textContent=title}else{b.classList.add('swap');setTimeout(()=>{L.textContent=lab;T.textContent=title;b.classList.remove('swap')},150)}}};
{const rp4=renderPathPage;renderPathPage=function(){const r=rp4.apply(this,arguments);
  const gd=$('#sbnGuide');if(gd)gd.onclick=()=>{SFX.tap();const b=$('#sbn'),n=+b.dataset.guide,u=trackUnits(b.dataset.gt||curTrack()).find(x=>x.n===n);if(u)unitGuide(u)};
  SBN.cur=null;requestAnimationFrame(sbnUpdate);return r}}
/* locked acts: explain, and point back to the act to finish */
{const ls0=levelSheet;levelSheet=function(id){const k=actOfLevel(id);if(k&&actLocked(k)){const pv=actPrev(k),tp=TRACKS.find(t=>t.play===pv)||{},tk=TRACKS.find(t=>t.play===k)||{},lv=trackLevels(pv),dn=lv.filter(i=>S.done.includes(i)).length;
  return sheet(`<span class="label">Locked</span><h2 style="margin:4px 0">${esc(tk.era)} · ${esc(tk.name)}</h2><p class="sub">Finish ${esc(tp.era)} · ${esc(tp.name)} to open this act. The story goes in order.</p>
   <div class="gt-list" style="margin:12px 0"><div class="gt-row"><span class="gt-ic">${I.lock}</span><span class="gt-t"><b>${esc(tp.era)} · ${esc(tp.name)}</b><span class="gt-bar"><i style="width:${dn/lv.length*100}%"></i></span></span><em>${dn}/${lv.length}</em></div></div>
   <div class="list"><button class="btn block" id="alGo">Go to ${esc(tp.name)}</button><button class="btn ghost block" data-close>OK</button></div>`,
   sc=>{$('#alGo',sc).onclick=()=>{SFX.tap();closeSheet();S.track=pv;save();render()}})}
  return ls0.apply(this,arguments)}}
/* join each act's map to the next with a gradient strip that holds the Final Journey and the next act's name */
function firstColor(el){const m=(el&&el.style.background||'').match(/rgba?\([^)]*\)|#[0-9a-fA-F]{3,8}/);return m?m[0]:null}
const ACT_STEP=120;
function roadPaths(sb){return sb?[...sb.querySelectorAll('.sb-road path')].filter(p=>!p.classList.contains('trail-gold')):[]}
function joinActs(){const m=$('#main');if(!m||curPath()!=='events')return;
  $$('#main .act-band').forEach((band,key)=>{const nx0=band.nextElementSibling;if(nx0&&nx0.classList.contains('usec'))nx0.classList.add('act-first');
    const fw=band.previousElementSibling;if(!fw||!fw.classList.contains('final-wrap'))return;
    let gap=band.parentElement.classList.contains('act-gap')?band.parentElement:null;
    if(!gap){gap=document.createElement('div');gap.className='act-gap';fw.before(gap);gap.append(fw,band);
      gap.insertAdjacentHTML('afterbegin','<svg class="ag-road" preserveAspectRatio="none" aria-hidden="true"></svg>')}
    const pu=gap.previousElementSibling,nu=gap.nextElementSibling;if(!pu||!nu||!pu.classList.contains('usec')||!nu.classList.contains('usec'))return;
    const psb=[...pu.querySelectorAll('.sb')].pop(),nsb=$('.sb',nu),stopsP=$$('.sb-stop',psb),stopN=$('.sb-stop',nsb);if(!psb||!nsb||!stopsP.length||!stopN)return;
    const S=ACT_STEP,H=2*S,cy=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2},btn=st=>st.querySelector('button,.chest-node,[data-level]')||st;
    const chestB=btn(stopsP[stopsP.length-1]),firstB=btn(stopN),fin=$('.final-node',gap),sign=$('.ad-row b',band);
    /* reset, then place: final medallion at chest+S, act sign at chest+2S, first lesson of the next act at chest+3S */
    if(gap.style.height!==H+'px')gap.style.height=H+'px';
    const nudge=(el,prop,d)=>{d=Math.round(d);if(Math.abs(d)<1)return;el.style[prop]=Math.round((parseFloat(el.style[prop])||0)+d)+'px'};
    let chestY=cy(chestB);if(!gap._placed){gap._placed=1;nudge(gap,'marginTop',chestY+S/2-psb.getBoundingClientRect().bottom);chestY=cy(chestB)}
    nudge(gap,'marginTop',chestY+S-cy(fin));
    if(!band.style.top)band.style.top=band.offsetTop+'px';nudge(band,'top',chestY+2*S-cy(sign));
    const gTop=gap.getBoundingClientRect().top;
    nudge(nu,'marginTop',chestY+3*S-cy(firstB));
    const nTop=nsb.getBoundingClientRect().top;
    gap.style.setProperty('--fill',Math.max(0,Math.round(nTop-gTop))+'px');
    const g=psb.style.getPropertyValue('--g')||getComputedStyle(psb).getPropertyValue('--g')||'var(--bg)';gap.style.setProperty('--gc',g.trim());
    /* road: extend the previous map's road to its bottom, then draw the gap's segment the same way */
    const vb=(psb.querySelector('.sb-road')||{}).getAttribute?psb.querySelector('.sb-road').getAttribute('viewBox').split(' ').map(Number):null;
    if(vb&&!psb._ext){psb._ext=1;roadPaths(psb).forEach(pth=>{pth.setAttribute('d',pth.getAttribute('d')+` L50 ${vb[3]}`)})}
    const ar=$('.ag-road',gap),src=roadPaths(psb);ar.setAttribute('viewBox',`0 0 100 ${H}`);
    /* same winding curve the maps use: through the medallion, a gentle swing under the act sign, into the next act's road */
    const gT=gap.getBoundingClientRect().top,fy=cy(fin)-gT,sy=cy(sign)-gT,startY=psb.getBoundingClientRect().bottom-gT;
    const nr=roadPaths(nsb)[0],m0=nr&&(nr.getAttribute('d')||'').match(/^M\s*([\d.]+)\s+([\d.]+)/),endX=m0?+m0[1]:50,endY=nsb.getBoundingClientRect().top-gT+(m0?+m0[2]:0);
    const swing=(key%2?-1:1)*12,pts=[[50,startY],[50,fy],[50+swing,sy],[endX,endY]];let d=`M50 ${startY.toFixed(1)}`;
    for(let k=1;k<pts.length;k++){const [x0,y0]=pts[k-1],[x,y]=pts[k],mm=((y0+y)/2).toFixed(1);d+=` C${x0} ${mm} ${x} ${mm} ${x} ${y.toFixed(1)}`}
    ar.innerHTML=src.map(pth=>{const c=pth.cloneNode();c.setAttribute('d',d);return c.outerHTML}).join('');
    psb.classList.add('join-b');nsb.classList.add('join-t')})}
{const rpj=renderPathPage;renderPathPage=function(){const r=rpj.apply(this,arguments);joinActs();setTimeout(joinActs,80);setTimeout(joinActs,600);return r}}
/* ============ CHARACTERS AT PLAY: scattered spots, random facing, and something to do ============ */
const CH_PROPS={
 read:`<svg viewBox="0 0 40 24"><path d="M6 4h28v16H6z" fill="#F4EBD3" stroke="#C9A86A" stroke-width="1.2"/><rect x="2" y="2" width="6" height="20" rx="3" fill="#C9A06A"/><rect x="32" y="2" width="6" height="20" rx="3" fill="#C9A06A"/><path d="M11 9h18M11 13h18M11 17h12" stroke="#8A6A3A" stroke-width="1.2"/></svg>`,
 nap:`<svg viewBox="0 0 30 40"><text class="z1" x="4" y="36" font-family="Fredoka,sans-serif" font-weight="700" font-size="11" fill="#fff">z</text><text class="z2" x="12" y="24" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="#fff">z</text><text class="z3" x="20" y="12" font-family="Fredoka,sans-serif" font-weight="700" font-size="17" fill="#fff">Z</text></svg>`,
 pray:`<svg viewBox="0 0 40 30"><g fill="#FFF1B8"><path class="tw1" d="M8 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path class="tw2" d="M30 4l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path class="tw3" d="M22 20l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g></svg>`,
 sing:`<svg viewBox="0 0 36 40"><g fill="#fff"><g class="n1"><ellipse cx="7" cy="32" rx="4" ry="3"/><path d="M10 32V18" stroke="#fff" stroke-width="2"/></g><g class="n2"><ellipse cx="22" cy="22" rx="4" ry="3"/><ellipse cx="32" cy="19" rx="4" ry="3"/><path d="M25 22V8l10-3v14" stroke="#fff" stroke-width="2" fill="none"/></g></g></svg>`,
 sheep:`<svg viewBox="0 0 44 32"><g class="sh-b"><ellipse cx="24" cy="18" rx="15" ry="10" fill="#F6F2EA"/><circle cx="14" cy="13" r="6" fill="#F6F2EA"/><circle cx="22" cy="10" r="6" fill="#F6F2EA"/><circle cx="31" cy="12" r="6" fill="#F6F2EA"/></g><g class="sh-h"><ellipse cx="7" cy="20" rx="5" ry="6" fill="#4A423B"/><ellipse cx="3" cy="16" rx="3" ry="1.6" fill="#4A423B"/></g><path d="M16 26v5M30 26v5" stroke="#4A423B" stroke-width="2.4" stroke-linecap="round"/></svg>`,
 fire:`<svg viewBox="0 0 40 34"><ellipse cx="20" cy="28" rx="18" ry="5" fill="#FFB347" opacity=".35"/><path d="M8 30l24-6M8 24l24 6" stroke="#6B4226" stroke-width="3.4" stroke-linecap="round"/><path class="fl1" d="M20 26c-8-2-8-10-2-16 0 5 4 5 4 1 5 4 6 13-2 15z" fill="#FF7A2A"/><path class="fl2" d="M20 26c-4-1-4-6 0-9 0 3 3 3 2 0 3 3 3 8-2 9z" fill="#FFD24A"/></svg>`,
 bird:`<svg viewBox="0 0 30 22"><g class="bd"><path d="M4 12q6-8 14-2q6-3 10 2q-6 0-8 4q-10 2-16-4z" fill="#5A8FD6"/><circle cx="21" cy="9" r="1.4" fill="#1A1A1A"/><path d="M26 10l4 1-4 1z" fill="#F3B12B"/><path class="wg" d="M10 10q2-8 8-6q-2 5-8 6z" fill="#3E6EB8"/></g></svg>`,
 star:`<svg viewBox="0 0 30 30"><path class="tw1" d="M15 1l3.5 9 9.5 1-7.5 6 2.5 9.5-8-5.5-8 5.5 2.5-9.5-7.5-6 9.5-1z" fill="#FFE27A"/></svg>`,
 jump:`<svg viewBox="0 0 40 16"><g fill="#FFE27A"><path class="tw1" d="M6 8l1.5 3.5L11 13l-3.5 1.5L6 18l-1.5-3.5L1 13l3.5-1.5z"/><path class="tw2" d="M34 2l1.5 3.5L39 7l-3.5 1.5L34 12l-1.5-3.5L29 7l3.5-1.5z"/></g></svg>`
};
const CH_ACTS=['wave','read','pace','nap','pray','sing','jump','sheep','fire','bird','star','dance'];
const CH_PROP_AT={read:'left:13px;top:50px;width:40px',nap:'left:44px;top:-6px;width:26px',pray:'left:12px;top:-10px;width:42px',sing:'left:46px;top:4px;width:30px',sheep:'left:50px;top:66px;width:40px',
  fire:'left:44px;top:72px;width:36px',bird:'left:20px;top:-8px;width:26px',star:'left:48px;top:-14px;width:24px',jump:'left:4px;top:78px;width:58px'};
function chSeed(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619)}return ()=>{h^=h<<13;h^=h>>>17;h^=h<<5;return ((h>>>0)%10000)/10000}}
/* characters stand in the open space where the road bows away, never beside Barley's lesson or his next stop */
function chBows(sb){const all=[...sb.querySelectorAll('.sb-stop')],lessons=all.filter(st=>st.querySelector('[data-level]'));
  const cur=sb.querySelector('.is-cur'),ci=cur?lessons.findIndex(st=>st.contains(cur)):-1;
  return lessons.map((st,i)=>({el:st,i,x:parseFloat(st.style.left)||50,y:parseFloat(st.style.top)||0}))
    .filter(z=>!(ci>=0&&(z.i===ci||z.i===ci+1))&&(z.x<=56||z.x>=62)).map(z=>({...z,side:z.x<=56?'r':'l',calm:z.i%2===1}))}
function chScatter(){const used=new Map(),taken=new Map();
  $$('#main .wm-ch[data-ch]').forEach(el=>{if(el._play)return;const c=el.dataset.ch,top0=parseFloat(el.style.top)||0,R=chSeed(c+'|'+Math.round(top0));
    const sb=el.closest('.sb');if(!sb)return;el._play=1;const key=[...$$('#main .sb')].indexOf(sb),list=used.get(key)||[],tk=taken.get(key)||[];
    let act=CH_ACTS[Math.floor(R()*CH_ACTS.length)];for(let k=0;k<CH_ACTS.length&&list.includes(act);k++)act=CH_ACTS[(CH_ACTS.indexOf(act)+1)%CH_ACTS.length];list.push(act);used.set(key,list);
    /* pick the free bow nearest to where the character used to stand */
    const lastSide=(taken.get('side'+key)||'l'),want=lastSide==='l'?'r':'l';
    const bows=chBows(sb).filter(z=>!tk.includes(z.i)).sort((u,v)=>(v.calm-u.calm)||((v.side===want)-(u.side===want))||(Math.abs(u.y-top0)-Math.abs(v.y-top0)));
    let x,y;if(bows.length){const z=bows[0];tk.push(z.i);taken.set(key,tk);taken.set('side'+key,z.side);
      x=z.side==='r'?Math.min(90,Math.max(z.x+30,74)+R()*6):Math.max(29,Math.min(z.x-33,40)-R()*4);y=z.y+18;el.classList.toggle('lside',z.side==='l')}else{x=84+R()*5;y=top0}
    const flip=R()<.5,sc=(.88+R()*.16).toFixed(2);
    el.style.left=x.toFixed(1)+'%';el.style.top=y+'px';el.style.setProperty('--chs',sc);el.style.setProperty('--ad',(R()*2.4).toFixed(2)+'s');
    el.classList.add('play','act-'+act);if(flip)el.classList.add('flip');
    if(CH_PROPS[act]){const pr=document.createElement('span');pr.className='wm-prop pr-'+act;pr.style.cssText=CH_PROP_AT[act];pr.innerHTML=CH_PROPS[act];pr.setAttribute('aria-hidden','true');el.insertBefore(pr,el.firstChild)}
    el.setAttribute('aria-label',`${charName(c)}, ${({wave:'waving',read:'reading a scroll',pace:'pacing',nap:'taking a nap',pray:'praying',sing:'singing',jump:'jumping for joy',sheep:'tending a sheep',fire:'by a campfire',bird:'with a bird',star:'stargazing',dance:'dancing'})[act]}`)});
  chMeetBarley()}
/* when Barley is close, nearby characters turn toward him and wave hello */
function chMeetBarley(){const bd=$('#main .buddy');if(!bd)return;const by=parseFloat(bd.style.top)||0,bx=parseFloat(bd.style.left)||50,sb=bd.closest('.sb');
  $$('.wm-ch.play',sb||document).forEach(el=>{const y=parseFloat(el.style.top)||0;const near=Math.abs(y-by)<260;el.classList.toggle('meet',near);if(near){el.classList.toggle('flip',bx<parseFloat(el.style.left))}})}

{const rpc=renderPathPage;renderPathPage=function(){const r=rpc.apply(this,arguments);chScatter();setTimeout(chScatter,700);return r}}
/* units inside one act join like acts do: road runs through, the unit label sits on it, even 120px steps */
function joinUnits(){const S=ACT_STEP,cy=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2},btn=st=>st.querySelector('button,.chest-node,[data-level]')||st;
  const nudge=(el,prop,d)=>{d=Math.round(d);if(Math.abs(d)<1)return;el.style[prop]=Math.round((parseFloat(el.style[prop])||0)+d)+'px'};
  $$('#main .usec[data-act]').forEach(nu=>{const pu=nu.previousElementSibling;if(!pu||!pu.classList.contains('usec')||pu.dataset.act!==nu.dataset.act)return;
    const psb=[...pu.querySelectorAll('.sb')].pop(),nsb=$('.sb',nu),ps=psb&&[...psb.querySelectorAll('.sb-stop')],ns=nsb&&nsb.querySelector('.sb-stop'),lab=$('.unit',nu);if(!ps||!ps.length||!ns)return;
    nu.classList.add('unit-join');{const sib=$$(`#main .usec[data-act="${nu.dataset.act}"]`);sib.forEach((u,i)=>{u.style.position='relative';u.style.zIndex=String(2+sib.length-i)})}
    /* road: previous map's road reaches its bottom; this map's road starts at its very top */
    const vb=psb.querySelector('.sb-road')&&psb.querySelector('.sb-road').getAttribute('viewBox').split(' ').map(Number);
    if(vb&&!psb._ext){psb._ext=1;roadPaths(psb).forEach(pth=>pth.setAttribute('d',pth.getAttribute('d')+` L50 ${vb[3]}`))}
    if(!nsb._pre){nsb._pre=1;roadPaths(nsb).forEach(pth=>pth.setAttribute('d',(pth.getAttribute('d')||'').replace(/^M\s*([\d.]+)\s+([\d.]+)/,(m,x,y)=>`M${x} 0 L${x} ${y}`)))}
    /* spacing: unit label at chest+S, first lesson at chest+2S */
    const chestY=cy(btn(ps[ps.length-1]));nudge(nu,'marginTop',chestY+2*S-cy(btn(ns)));
    if(lab){lab.classList.add('unit-onroad');const top=chestY+S-nu.getBoundingClientRect().top-lab.offsetHeight/2;lab.style.top=Math.round(top)+'px'}})}
/* the last act's Final Journey ends the road: same 120px step after its chest, road leading into it */
function joinLast(){const fw=$$('#main > .final-wrap').pop();if(!fw||curPath()!=='events')return;const pu=fw.previousElementSibling;if(!pu||!pu.classList.contains('usec'))return;
  let end=fw.parentElement.classList.contains('act-last')?fw.parentElement:null;
  if(!end){end=document.createElement('div');end.className='act-gap act-last';fw.before(end);end.append(fw);end.insertAdjacentHTML('afterbegin','<svg class="ag-road" preserveAspectRatio="none" aria-hidden="true"></svg>')}
  const S=ACT_STEP,H=S+110,cy=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2},btn=st=>st.querySelector('button,.chest-node,[data-level]')||st;
  const psb=[...pu.querySelectorAll('.sb')].pop(),ps=[...psb.querySelectorAll('.sb-stop')],fin=$('.final-node',end);if(!ps.length||!fin)return;
  end.style.height=H+'px';const nudge=(el,prop,d)=>{d=Math.round(d);if(Math.abs(d)<1)return;el.style[prop]=Math.round((parseFloat(el.style[prop])||0)+d)+'px'};
  let chestY=cy(btn(ps[ps.length-1]));if(!end._placed){end._placed=1;nudge(end,'marginTop',chestY+S/2-psb.getBoundingClientRect().bottom);chestY=cy(btn(ps[ps.length-1]))}
  nudge(end,'marginTop',chestY+S-cy(fin));
  const g=psb.style.getPropertyValue('--g')||'var(--bg)';end.style.setProperty('--gc',g.trim());end.style.setProperty('--fill',H+'px');
  const vb=psb.querySelector('.sb-road').getAttribute('viewBox').split(' ').map(Number);if(!psb._ext){psb._ext=1;roadPaths(psb).forEach(pth=>pth.setAttribute('d',pth.getAttribute('d')+` L50 ${vb[3]}`))}
  const gT=end.getBoundingClientRect().top,fy=cy(fin)-gT,sy=psb.getBoundingClientRect().bottom-gT,ar=$('.ag-road',end);ar.setAttribute('viewBox',`0 0 100 ${H}`);
  ar.innerHTML=roadPaths(psb).map(pth=>{const c=pth.cloneNode();c.setAttribute('d',`M50 ${sy.toFixed(1)} L50 ${fy.toFixed(1)}`);return c.outerHTML}).join('');psb.classList.add('join-b')}
{const ja0=joinActs;joinActs=function(){joinUnits();const r=ja0.apply(this,arguments);joinLast();return r}}
/* the first act label lives on the map; the map starts right under the banner */
const FIRST_TUCK=96;
function joinFirst(){if(curPath()!=='events')return;const band=$('#main #act-1');if(!band)return;
  let nu=band.classList.contains('in-map')?band.closest('.usec'):band.nextElementSibling;if(!nu||!nu.classList.contains('usec'))return;
  const sb=$('.sb',nu);if(!sb)return;nu.classList.add('act-first');
  if(!band.classList.contains('in-map')){band.classList.add('in-map');sb.appendChild(band)}
  band.style.top=(FIRST_TUCK+14)+'px';nu.style.marginTop=(-FIRST_TUCK)+'px';nu.classList.add('first-tuck')}
{const ja1=joinActs;joinActs=function(){joinFirst();return ja1.apply(this,arguments)}}
/* dress every Final Journey node as a medallion: laurel wreath, shine and ribbon */
const FJ_WREATH=(()=>{const leaf=(a,r)=>{const x=50+Math.cos(a)*r,y=50+Math.sin(a)*r,d=a*180/Math.PI+90;return `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="3.2" ry="7" transform="rotate(${d.toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`};
  let l='';for(let i=0;i<9;i++){const a=Math.PI*(0.62+i*0.085);l+=leaf(a,44)+leaf(Math.PI-a,44)}
  return `<svg class="fj-wreath" viewBox="0 0 100 100" aria-hidden="true"><g fill="#6FBF5A" stroke="#3E7A30" stroke-width=".8">${l}</g><g fill="#F3B12B"><circle cx="50" cy="96" r="3"/></g></svg>`})();
function dressFinals(){$$('#main .final-node[data-final]').forEach(n=>{if(n.classList.contains('fj'))return;n.classList.add('fj');if(!n.classList.contains('ready')&&!n.classList.contains('won'))n.classList.add('locked');
  n.insertAdjacentHTML('afterbegin',FJ_WREATH+'<span class="fj-shine"></span>');n.insertAdjacentHTML('beforeend','<span class="fj-rib">FINAL JOURNEY</span>');
  const w=n.closest('.final-wrap');if(w){w.classList.add('fjw');if(n.classList.contains('won'))w.classList.add('won')}})}
function actsOff(){const cy=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2},btn=st=>st.querySelector('button,.chest-node,[data-level]')||st;
  return $$('#main .act-gap').some(gap=>{const band=$('.act-band',gap),pu=gap.previousElementSibling,nu=gap.nextElementSibling;if(!band||!pu||!nu)return false;
    const ps=[...pu.querySelectorAll('.sb-stop')],ns=nu.querySelector('.sb-stop'),fin=$('.final-node',gap),sg=$('.ad-row b',band);if(!ps.length||!ns||!fin||!sg)return false;
    const c=cy(btn(ps[ps.length-1])),f=cy(fin),g=cy(sg),n=cy(btn(ns));return Math.abs(f-c-ACT_STEP)>4||Math.abs(g-f-ACT_STEP)>4||Math.abs(n-g-ACT_STEP)>4})}
function unitsOff(){const cy=el=>{const r=el.getBoundingClientRect();return r.top+r.height/2},btn=st=>st.querySelector('button,.chest-node,[data-level]')||st;return $$('#main .usec.unit-join').some(nu=>{const pu=nu.previousElementSibling,ps=[...pu.querySelectorAll('.sb-stop')],ns=nu.querySelector('.sb-stop');return ps.length&&ns&&Math.abs(cy(btn(ns))-cy(btn(ps[ps.length-1]))-2*ACT_STEP)>4})}
function settleActs(n=4){if(curPath()!=='events'||!$('#main .act-gap'))return;let k=0;while(k<n&&(actsOff()||unitsOff())){joinActs();k++}}
{const rpf=renderPathPage;renderPathPage=function(){const r=rpf.apply(this,arguments);dressFinals();joinActs();settleActs();setTimeout(settleActs,120);setTimeout(settleActs,700);setTimeout(settleActs,1800);return r}}
addEventListener('load',()=>setTimeout(settleActs,50));if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>setTimeout(settleActs,50));

addEventListener('resize',()=>{if(tab==='learn')joinActs()});
/* ============ VERSE TYPING + PHONE KEYBOARD: the screen shrinks to the space above the keyboard, so the verse never scrolls away ============ */
const MEMKB={on:false};
function memFit(){const ov=$('#memov');if(!ov)return;const vv=window.visualViewport;if(!vv)return;
  const kb=vv.height<innerHeight-120&&document.activeElement&&document.activeElement.id==='mk';
  ov.classList.toggle('kb',kb);
  if(kb){ov.style.top=vv.offsetTop+'px';ov.style.height=vv.height+'px';ov.style.bottom='auto'}else{ov.style.top='';ov.style.height='';ov.style.bottom=''}
  if(kb){const b=$('.lesson-body',ov);if(b)b.scrollTop=0;if(scrollY)scrollTo(0,0);memKeepWord()}}
function memKeepWord(){const mv=$('#mv'),c=mv&&mv.querySelector('.mw.cur');if(!mv||!c)return;const r=c.getBoundingClientRect(),m=mv.getBoundingClientRect();
  if(r.bottom>m.bottom-6||r.top<m.top+6)mv.scrollTop+=r.top-m.top-mv.clientHeight/3}
if(window.visualViewport){visualViewport.addEventListener('resize',memFit);visualViewport.addEventListener('scroll',memFit)}
document.addEventListener('focusin',e=>{if(e.target&&e.target.id==='mk'){setTimeout(memFit,60);setTimeout(memFit,350)}});
document.addEventListener('focusout',e=>{if(e.target&&e.target.id==='mk')setTimeout(memFit,120)});
document.addEventListener('input',e=>{if(e.target&&e.target.id==='mk'&&$('#memov.kb'))requestAnimationFrame(memKeepWord)});
/* every typing box in a lesson (or any full-screen game) gets the same treatment: the screen fits above the keyboard,
   the page never slides down, the question stays at the top and the box you're typing in stays in view */
const KBF={ov:null};
const kbField=el=>!!el&&el.id!=='mk'&&(el.tagName==='TEXTAREA'||(el.tagName==='INPUT'&&!/^(checkbox|radio|button|range|submit|file|color)$/i.test(el.type))||el.isContentEditable);
function kbHost(el){return el&&el.closest('#lesson, .overlay')}
function kbClear(){const ov=KBF.ov;if(!ov)return;ov.classList.remove('kb');ov.style.top='';ov.style.height='';ov.style.bottom='';KBF.ov=null}
function tyFit(){const vv=window.visualViewport;if(!vv)return;const el=document.activeElement,ov=kbField(el)&&kbHost(el);
  const kb=!!ov&&vv.height<innerHeight-120;
  if(!kb){kbClear();return}
  if(KBF.ov&&KBF.ov!==ov)kbClear();KBF.ov=ov;
  ov.classList.add('kb');ov.style.top=vv.offsetTop+'px';ov.style.height=vv.height+'px';ov.style.bottom='auto';
  if(scrollY)scrollTo(0,0);kbKeep()}
function kbKeep(){const ov=KBF.ov,el=document.activeElement;if(!ov||!kbField(el))return;
  const b=$('.lesson-body',ov)||ov;if(!b.contains(el))return;b.scrollTop=0;
  const r=el.getBoundingClientRect(),m=b.getBoundingClientRect();
  if(r.bottom>m.bottom-8)b.scrollTop+=Math.min(r.bottom-m.bottom+8,r.top-m.top-8)}
if(window.visualViewport){visualViewport.addEventListener('resize',tyFit);visualViewport.addEventListener('scroll',tyFit)}
document.addEventListener('focusin',e=>{if(kbField(e.target)&&kbHost(e.target)){setTimeout(tyFit,60);setTimeout(tyFit,350)}});
document.addEventListener('focusout',e=>{if(kbField(e.target))setTimeout(tyFit,120)});
document.addEventListener('input',e=>{if(KBF.ov&&kbField(e.target))requestAnimationFrame(kbKeep)});
/* ============ PROFILE HUB TABS: Profile, Cards, Trophies, Passport pinned at the top ============ */
const HUB_IC={
 me:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
 cards:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="12" height="15" rx="2"/><path d="M8 3h11a2 2 0 012 2v13"/></svg>',
 trophies:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 01-10 0z"/><path d="M7 6H4a3 3 0 003 4M17 6h3a3 3 0 01-3 4M12 14v4M8 21h8"/></svg>',
 passport:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 17h6"/></svg>'};
function hubTabs(){if(tab!=='collection')return;const m=$('#main'),st=m&&m.querySelector('.subtabs');if(!st)return;
  const ph=m.querySelector(':scope > .ph');if(ph){if(ph.nextElementSibling!==st)ph.after(st)}else if(m.firstElementChild!==st)m.prepend(st);st.classList.add('hub-tabs');st.classList.toggle('under-pic',!!ph);
  st.querySelectorAll('button[data-sub]').forEach(b=>{if(!b.querySelector('svg')&&HUB_IC[b.dataset.sub])b.insertAdjacentHTML('afterbegin',HUB_IC[b.dataset.sub])})}
{const rh0=render;render=function(){const r=rh0.apply(this,arguments);try{hubTabs()}catch(e){}return r}}
/* ============ SETTINGS TAB in the profile hub, and your level beside the avatar ============ */
HUB_IC.settings='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 11-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 110-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 114 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 110 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>';
function settingsParts(m){const out=[],add=el=>{if(el&&!out.includes(el))out.push(el)};
  const lab=t=>[...m.querySelectorAll(':scope > .label')].find(l=>l.textContent.trim().toUpperCase()===t);
  add($('.panel.acct',m));add($(':scope > .panel.fam',m));add($(':scope > .panel.lrn',m));add($(':scope > .panel.rdc',m));add($(':scope > .panel.rmd',m));
  {const l=lab('SETTINGS');if(l){add(l);add(l.nextElementSibling)}}
  add($(':scope > .panel.xfer',m));
  {const l=lab('PROTOTYPE TOOLS');if(l){add(l);add(l.nextElementSibling)}}
  return out}
function hubSettings(){if(tab!=='collection')return;const m=$('#main'),st=m&&m.querySelector('.hub-tabs');if(!st)return;
  if(!st.querySelector('[data-sub=settings]')){st.insertAdjacentHTML('beforeend',`<button role="tab" data-sub="settings" aria-selected="false">${HUB_IC.settings}Settings</button>`);
    st.querySelector('[data-sub=settings]').onclick=()=>{SFX.tap();SUB.collection='settings';render();scrollTo(0,0)}}
  const sub=SUB.collection;st.querySelectorAll('button[data-sub]').forEach(b=>{const on=b.dataset.sub===sub;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  if(sub==='me'){settingsParts(m).forEach(e=>e.remove())}
  else if(sub==='settings'){const keep=settingsParts(m);[...m.children].forEach(e=>{if(e!==st&&!keep.includes(e))e.remove()});
    st.classList.remove('under-pic');m.prepend(st);st.insertAdjacentHTML('afterend','<h2 class="set-h">Settings</h2><p class="sub set-sub">Profiles, your account, reading, reminders and more.</p>');
    let after=m.querySelector('.set-sub');keep.forEach(e=>{e.classList.add('rv-in');if(e.classList.contains('label')&&e.textContent.trim().toUpperCase()==='SETTINGS')e.textContent='Goals and rest day';after.after(e);after=e})}}
{const rs0=render;render=function(){let r;if(tab==='collection'&&SUB.collection==='settings'){SUB.collection='me';try{r=rs0.apply(this,arguments)}finally{SUB.collection='settings'}}else r=rs0.apply(this,arguments);
  try{hubSettings()}catch(e){console.warn('settings',e)}try{topLevel()}catch(e){}return r}}
/* level chip beside the avatar */
function myLevel(){let l=0;for(let i=0;i<LEVEL_T.length;i++)if(S.xp>=LEVEL_T[i])l=i;const lo=LEVEL_T[l],hi=LEVEL_T[l+1]||lo;return {l,name:LEVEL_N[l],pct:hi>lo?Math.min(100,(S.xp-lo)/(hi-lo)*100):100}}
function topLevel(){const av=$('#logoBtn');if(!av)return;const L=myLevel();let c=$('#topLvl');
  if(!c){av.insertAdjacentHTML('afterend','<button class="top-lvl" id="topLvl"></button>');c=$('#topLvl');c.onclick=()=>{SFX.tap();tab='collection';SUB.collection='me';render();scrollTo(0,0)}}
  c.setAttribute('aria-label',`Level ${L.l+1}, ${L.name}. Open your profile`);
  c.innerHTML=`<b>Lv ${L.l+1}</b><small>${esc(L.name)}</small><i><em style="width:${L.pct.toFixed(0)}%"></em></i>`}
