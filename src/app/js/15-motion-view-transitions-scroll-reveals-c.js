/* ============ MOTION: view transitions, scroll reveals, counters, animated sheets and toasts ============ */
const MOTION={key:null,stats:null,io:null};
const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
function motionKey(){return [tab,tab==='learn'?(learnView||''):'',(typeof SUB!=='undefined'&&SUB[tab])||''].join('|')}
function rvTargets(m){const out=[],vh=innerHeight;
  for(const c of m.children){if(c.matches('script,style,template'))continue;
    if(c.offsetHeight>vh*.9&&c.children.length>1){for(const g of c.children)if(!g.matches('script,style,template'))out.push(g)}else out.push(c)}
  return out}
function motionEnter(){
  const m=$('#main');if(!m)return;
  if(MOTION.io)MOTION.io.disconnect();
  const clear=el=>el.classList.remove('rv','rv-in');const done=e=>{if(e.target===e.currentTarget&&e.animationName==='rvIn')clear(e.currentTarget)};
  const io=new IntersectionObserver(es=>{let k=0;for(const e of es){if(!e.isIntersecting)continue;io.unobserve(e.target);e.target.style.setProperty('--rd',(k++*50)+'ms');e.target.classList.add('rv-in');const t=e.target;setTimeout(()=>clear(t),1500)}},{rootMargin:'0px 0px -4% 0px'});
  let i=0;const vh=innerHeight;
  for(const el of rvTargets(m)){el.addEventListener('animationend',done);
    const r=el.getBoundingClientRect();
    if(r.top<vh){el.style.setProperty('--rd',Math.min(i++,9)*55+'ms');el.classList.add('rv','rv-in');setTimeout(()=>clear(el),1800)}
    else{el.classList.add('rv');io.observe(el)}}
  MOTION.io=io}
function countTo(span,from,to){const t0=performance.now(),d=650;
  const step=t=>{const p=Math.min(1,(t-t0)/d),e=1-Math.pow(1-p,3);span.textContent=Math.round(from+(to-from)*e);if(p<1&&span.isConnected)requestAnimationFrame(step)};
  span.textContent=from;requestAnimationFrame(step)}
function motionStats(){
  const now={stGems:S.gems,stStreak:S.streak,stHearts:S.hearts},prev=MOTION.stats;MOTION.stats=now;
  if(!prev||!motionOK())return;
  for(const id in now){if(now[id]===prev[id])continue;const b=$('#'+id);if(!b)continue;const sp=b.querySelector('span');
    if(sp&&typeof prev[id]==='number'&&typeof now[id]==='number')countTo(sp,prev[id],now[id]);
    b.classList.remove('st-bump');void b.offsetWidth;b.classList.add('st-bump')}}
function motionScroll(){const t=$('.top');if(t)t.classList.toggle('scrolled',scrollY>4)}
addEventListener('scroll',motionScroll,{passive:true});
{const r1=render;render=function(){const res=r1.apply(this,arguments);
  try{const k=motionKey(),changed=k!==MOTION.key,tabChanged=!MOTION.key||k.split('|')[0]!==MOTION.key.split('|')[0];MOTION.key=k;
    motionScroll();motionStats();
    if(changed&&motionOK()){const m0=$('#main');if(m0)m0.style.opacity='0';requestAnimationFrame(()=>{const m1=$('#main');if(m1)m1.style.opacity='';motionEnter()});if(tabChanged){const n=$('.tabs');if(n)n.classList.add('tab-anim')}}}catch(e){console.warn('motion',e)}
  return res}}
{const closeNow=closeSheet,sheet0=sheet;
  closeSheet=function(){$$('.scrim:not(.closing)').forEach(s=>{if(!motionOK()){s.remove();return}
    s.classList.add('closing');s.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));setTimeout(()=>s.remove(),250)})};
  sheet=function(){closeNow();return sheet0.apply(this,arguments)}}
toast=function(msg){const t=document.createElement('div');t.className='toast-m';t.textContent=msg;t.setAttribute('role','status');
  t.style.cssText='position:fixed;left:0;right:0;margin:0 auto;width:max-content;bottom:calc(96px + env(safe-area-inset-bottom,0px));background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-weight:700;z-index:90;max-width:calc(100% - 32px);text-align:center;box-shadow:0 8px 24px -8px rgba(0,0,0,.4)';
  document.body.appendChild(t);setTimeout(()=>{t.classList.add('out');setTimeout(()=>t.remove(),260)},2500)};

/* ============ PATH DECK: one winding path per section, swipe between them; daily icons on the side ============ */
const PATH_ORDER=['events','books','beliefs'];
const PATH_THEME={
 events:{c:'#13A398',bg:'linear-gradient(160deg,#2B2A6B,#5A3CC8 55%,#E98A4E)',ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20c4-6 6-2 9-8s5-6 9-8"/><circle cx="21" cy="4" r="1.5" fill="currentColor"/></svg>'},
 books:{c:'#D9963A',bg:'linear-gradient(160deg,#4A2E14,#8A5A24 55%,#E8C27A)',ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4h4v16H5zM10 4h4v16h-4zM15.5 5l3.5-1 3 15-3.5 1z"/></svg>'},
 beliefs:{c:'#7B8CFF',bg:'linear-gradient(160deg,#0B1026,#26306E 55%,#7B5CEF)',ico:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21h6M10 21V9h4v12M8 9h8l-1-3H9zM12 6V3"/><path d="M4 7l3 1M20 7l-3 1"/></svg>'}};
const PATHFX={center:true,lastTab:null};

/* ---- decorations for the Books (scroll road) and Beliefs (night climb) landscapes ---- */
const WM_DECO={
 scroll:'<svg viewBox="0 0 34 40"><rect x="7" y="12" width="20" height="18" rx="2" fill="#F1E2BC"/><rect x="4" y="9" width="5" height="24" rx="2.5" fill="#B5854A"/><rect x="25" y="9" width="5" height="24" rx="2.5" fill="#B5854A"/><path d="M11 17h12M11 21h12M11 25h8" stroke="#8A6A3A" stroke-width="1.4"/></svg>',
 jar:'<svg viewBox="0 0 34 40"><path d="M11 8h12v4c4 2 6 6 6 12s-3 12-12 12S5 30 5 24s2-10 6-12z" fill="#C98A5A"/><rect x="10" y="5" width="14" height="5" rx="2" fill="#A86A40"/><path d="M8 22h18" stroke="#A86A40" stroke-width="2"/></svg>',
 lamp:'<svg viewBox="0 0 34 40"><ellipse cx="17" cy="32" rx="13" ry="5" fill="#9A6A3A"/><path d="M6 31c2-6 20-6 22 0" fill="#C98A4A"/><path d="M26 29l6-3" stroke="#9A6A3A" stroke-width="3" stroke-linecap="round"/><ellipse class="wm-flame" cx="31" cy="21" rx="3" ry="5" fill="#FFB52E"/></svg>',
 column:'<svg viewBox="0 0 34 40"><rect x="8" y="4" width="18" height="4" fill="#E6DCC6"/><rect x="11" y="8" width="12" height="26" fill="#D6CAB0"/><path d="M14 8v26M17 8v26M20 8v26" stroke="#BFB194" stroke-width="1"/><rect x="7" y="34" width="20" height="4" fill="#E6DCC6"/></svg>',
 tablet:'<svg viewBox="0 0 34 40"><path d="M5 38V12a6 6 0 0 1 12 0v26zM17 38V12a6 6 0 0 1 12 0v26z" fill="#A8A29A"/><path d="M8 18h6M8 22h6M8 26h6M20 18h6M20 22h6M20 26h6" stroke="#7A746C" stroke-width="1.5"/></svg>',
 lantern:'<svg viewBox="0 0 34 40"><path d="M17 2v6" stroke="#8A8FA8" stroke-width="2"/><rect x="10" y="8" width="14" height="4" rx="1" fill="#3A3F5A"/><rect x="11" y="12" width="12" height="16" rx="3" fill="#FFD27A" class="wm-glow"/><rect x="10" y="28" width="14" height="4" rx="1" fill="#3A3F5A"/><path d="M17 32v6" stroke="#8A8FA8" stroke-width="2"/></svg>',
 olive:'<svg viewBox="0 0 34 40"><path d="M6 36Q16 22 30 6" stroke="#6A7A4A" stroke-width="2.2" fill="none"/><g fill="#8AA25A"><ellipse cx="12" cy="27" rx="5" ry="2.4" transform="rotate(-50 12 27)"/><ellipse cx="18" cy="22" rx="5" ry="2.4" transform="rotate(30 18 22)"/><ellipse cx="22" cy="15" rx="5" ry="2.4" transform="rotate(-50 22 15)"/><ellipse cx="27" cy="10" rx="4.5" ry="2.2" transform="rotate(30 27 10)"/></g><circle cx="15" cy="30" r="2" fill="#3A3F5A"/></svg>',
 stone:'<svg viewBox="0 0 34 40"><path d="M4 38l4-12 10-4 10 5 3 11z" fill="#5A6078"/><path d="M8 26l10-4 2 9z" fill="#727A96"/></svg>',
 spark:'<svg viewBox="0 0 34 40"><path class="wm-tw" d="M17 8l2.5 9.5L29 20l-9.5 2.5L17 32l-2.5-9.5L5 20l9.5-2.5z" fill="#FFE9A8"/></svg>'};

function beliefShelf(k){return BELIEF_SHELVES.find(sh=>sh.topics.some(t=>t.key===k))||{col:'#7B5CEF',n:''}}
function nightSky(col,seed){
  const st=[];for(let i=0;i<34;i++){const x=(i*37+seed*13)%100,y=(i*53+seed*7)%62,r=(i%5===0)?1.6:.9;st.push(`<circle class="${i%4?'':'wm-tw'}" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity="${.5+(i%3)*.2}"/>`)}
  const c=[[18,18],[30,10],[42,22],[36,34],[22,30]].map(([x,y])=>[x+(seed*11)%30,y+4]);
  return `<svg class="j-scene-svg" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="ns${seed}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#070B1E"/><stop offset=".75" stop-color="${col}" stop-opacity=".55"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>
   <rect width="100" height="100" fill="url(#ns${seed})"/>${st.join('')}
   <path d="M${c.map(p=>p.join(' ')).join(' L')} Z" stroke="#CFE0FF" stroke-width=".35" fill="none" opacity=".55"/>${c.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.3" fill="#E8F0FF"/>`).join('')}
   <path d="M0 100V82Q20 74 40 80T76 74Q88 70 100 72V100Z" fill="#141A33" opacity=".8"/>
   <path d="M70 100V70l8-6 8 6v30z" fill="#1A2140"/><rect x="74" y="50" width="8" height="18" fill="#E8E2D2"/><rect x="74" y="56" width="8" height="3" fill="#C8423A"/><rect x="74" y="62" width="8" height="3" fill="#C8423A"/><path d="M72 50h12l-2-5h-8z" fill="#3A3F5A"/><circle class="wm-beam-c" cx="78" cy="47" r="2.4" fill="#FFE38A"/>
   <path class="wm-beam" d="M78 47L18 30L18 58Z" fill="#FFE9A8" opacity=".14"/></svg>`}

/* ---- characters who stand beside the road in each unit ---- */
function unitCast(u){const s=[];for(const id of u.levels)for(const c of journeyCast(id))if(!s.includes(c)&&CHARS.find(x=>x.id===c))s.push(c);return s}
function castFigs(u,pts,gapY){
  const cast=unitCast(u).slice(0,2),left=pts.map((p,i)=>i).filter(i=>pts[i][0]<58),at=left.length?left:[0];
  if(!cast.length&&pts.length)return `<button class="wm-ch wm-barley" style="left:84%;top:${pts[at[0]][1]+gapY*.3}px" data-barley aria-label="Barley">${barley('','happy')}</button>`;
  return cast.map((c,j)=>{const i=at[j];if(i==null||!pts[i])return '';const own=!!S.cards[c],x=84;
    return `<button class="wm-ch" style="left:${x}%;top:${pts[i][1]+14}px;--d:${j*.7}s" data-ch="${c}" aria-label="${esc(charName(c))}">${charFull(c,'','',false)}<span class="wm-chn">${esc(charName(c))}</span></button>`}).join('')}

/* ---- generic winding map used by Books and Beliefs ---- */
function windMap(u,items,T){
  const gap=118,top=214,xs=[54,72,62,44,40,50,68,74,58,44];
  const pts=items.map((x,i)=>[xs[i%xs.length],top+24+i*gap]);
  const tail=T.tail||[],tp=tail.map((t,j)=>[50,top+24+(items.length+j)*gap]),all=pts.concat(tp),h=all[all.length-1][1]+120;
  let d=`M50 ${top-40}`,pv=[50,top-40];
  for(const [x,y] of all){const m=(pv[1]+y)/2;d+=` C${pv[0]} ${m} ${x} ${m} ${x} ${y}`;pv=[x,y]}
  const deco=pts.map(([x,y],i)=>{const dx=x>=50?8+(i*7)%14:78+(i*5)%12;return `<span class="sb-deco" style="left:${dx}%;top:${y-6}px">${WM_DECO[T.deco[(i+u.n)%T.deco.length]]}</span>`}).join('');
  return `<div class="sb wm wm-${T.k}" style="--g:${T.g};height:${h}px"><div class="sb-sky">${T.sky}</div><div class="sb-fade"></div>
   <svg class="sb-road" viewBox="0 0 100 ${h}" preserveAspectRatio="none" aria-hidden="true">${T.road(d)}</svg>${deco}${castFigs(u,pts,gap)}
   ${items.map((x,i)=>`<div class="sb-stop" style="left:${pts[i][0]}%;top:${pts[i][1]}px">${x.cur?'<span class="start-bubble">START</span>':''}<button class="node lp ${x.state} ${x.hd?'fading':''} ${x.full?'mastered':''} ${x.cur?'is-cur':''}" data-level="${x.id}" aria-label="${T.aria(x,i)}">${T.ico(x)}${x.hd?`<span class="badge">${x.hd}</span>`:''}</button><span class="sb-lab">${T.lab(x,i)}</span>${T.sub?T.sub(x,i):''}</div>`).join('')}
   ${tail.map((t,j)=>`<div class="sb-stop" style="left:50%;top:${tp[j][1]}px">${t}</div>`).join('')}</div>`}

const BOOK_ICO={done:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h6a2 2 0 0 1 2 2v13a2 2 0 0 0-2-2H4zM20 5h-6a2 2 0 0 0-2 2v13a2 2 0 0 1 2-2h6z"/></svg>'};
bookTimeline=function(u,items,chest,H,chLabel){
  const sec=bookSection(bookIdx(curBook())),col=sec[3];
  return windMap(u,items,{k:'books',g:`color-mix(in srgb,${col} 45%,#24180C)`,sky:sceneSVG(SCENE_OF(u.levels[0])),deco:['scroll','jar','lamp','column','tablet'],
    road:d=>`<path d="${d}" stroke="#8A6A3A" stroke-width="38" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round" opacity=".55"/><path d="${d}" stroke="#EAD9B0" stroke-width="30" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round" opacity=".8"/><path d="${d}" stroke="#A8844E" stroke-width="1.6" stroke-dasharray="2 7" vector-effect="non-scaling-stroke" fill="none"/>`,
    ico:x=>x.done?(x.full?I.star:BOOK_ICO.done):H.ico(x),aria:x=>H.aria(x),
    lab:x=>{const ch=(x.L.chapters||'').replace(/^.*?\s(?=\d)/,'');return `${ch?`Ch. ${esc(ch)} · `:''}${esc(x.L.title)}`},
    tail:[`${chest}<span class="sb-lab">${chLabel}</span>`]})};
caseBoard=function(u,items,chest,H,chLabel){
  const k=trackOf(u.levels[0]),C=CASES[k],sh=beliefShelf(k),closed=caseClosed(k),allDone=items.every(x=>x.done),th=id=>C&&C.theory.includes(id);
  const verdict=C?`<button class="node verdict-node ${closed?'done':allDone?'current':'locked'}" ${allDone&&!closed?`id="closeCase" data-case="${k}"`:''} aria-label="${closed?'Case closed':'Close the case'}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v18M7 21h10M4 7h16M6 7l-3 7a3 3 0 0 0 6 0zM18 7l-3 7a3 3 0 0 0 6 0z"/></svg></button><span class="sb-lab ${closed?'gold':''}">${closed?esc(C.verdict):allDone?'Close the case':'Verdict pending'}</span>`:'';
  return windMap(u,items,{k:'beliefs',g:`color-mix(in srgb,${sh.col} 28%,#0C1222)`,sky:nightSky(sh.col,u.n+k.length),deco:['lantern','olive','stone','spark','lantern'],
    road:d=>`<path d="${d}" stroke="rgba(190,200,230,.22)" stroke-width="34" vector-effect="non-scaling-stroke" fill="none" stroke-linecap="round"/><path d="${d}" stroke="rgba(220,228,250,.35)" stroke-width="22" stroke-dasharray="10 9" vector-effect="non-scaling-stroke" fill="none"/>`,
    ico:x=>H.ico(x),aria:(x,i)=>`${th(x.id)?'Theories':'Exhibit '+EXL[i]}: ${H.aria(x)}`,
    lab:(x,i)=>`<em>${th(x.id)?'Theories':'Exhibit '+EXL[i]}</em> ${esc(x.L.title)}`,
    sub:x=>{const w=x.done&&C?caseWord(k,x.id):'';return w?`<span class="wm-clue">Clue: ${esc(w)}</span>`:''},
    tail:[verdict,`${chest}<span class="sb-lab">${chLabel}</span>`].filter(Boolean)})};
{const sm0=storyMap;storyMap=function(u,items,chest,H,chLabel){
  const html=sm0(u,items,chest,H,chLabel),xs=[54,74,62,42,40,50,68,76,58,42],pts=items.map((x,i)=>[xs[i%xs.length],229+i*120]);
  return html.slice(0,-6)+castFigs(u,pts,120)+'</div>'}}

/* ---- daily icons down the side ---- */
function ringSVG(p,col){const r=21,c=2*Math.PI*r;return `<svg class="dr-ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="${r}" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="4"/><circle cx="24" cy="24" r="${r}" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}" transform="rotate(-90 24 24)"/></svg>`}
function dailyRail(){
  const it=[],t=dayNum(now());
  if(typeof xmasLive==='function'&&xmasLive())it.push(`<button class="dr-i dr-xmas" data-dr="xmas"><span class="dr-ic">${mangerSVG()}</span><small>Christmas</small></button>`);
  else if(adventLive()){const left=Math.ceil((ADVENT_END-now())/DAY),nx=advNext(),todayDone=!nx||advDay(nx)!==t;
    const wk=[[1,7],[8,14],[15,21],[22,25]].filter(([s,e])=>ADV_IDS.some(id=>{const d=levelOf(id).day;return d>=s&&d<=e&&S.done.includes(id)})).length;
    it.push(`<button class="tp dr-i dr-adv ${todayDone?'':'dr-hot'}" data-tp="advent"><span class="dr-ic">${wreathSVG(wk)}</span><small>${left>0?`${left} day${left>1?'s':''}`:'Advent'}</small></button>`)}
  if(lentShow()){const dn=LENT_IDS.filter(i=>S.done.includes(i)).length;it.push(`<button class="tp dr-i dr-lent" data-tp="lent"><span class="dr-ic">${crossSVG(dn===40)}</span><small>Lent</small></button>`)}
  const q=quests(),nd=q.list.filter(x=>x.p>=qdef(x.id).goal).length,ready=questsDone()&&!q.claimed;
  it.push(`<button class="tp dr-i dr-q ${ready?'dr-hot':''}" data-tp="quests"><span class="dr-ic">${chestSVG(q.claimed?'gold':'silver',q.claimed)}</span><small>${q.claimed?'Done':ready?'Claim':`${nd}/3`}</small></button>`);
  const g=todayXp();it.push(`<button class="tp dr-i dr-xp" data-tp="xp"><span class="dr-ic">${ringSVG(g/S.goal,g>=S.goal?'#FFD54A':'#58CC02')}<span class="dr-xpi">${I.bolt}</span></span><small>${Math.min(g,S.goal)}/${S.goal}</small></button>`);
  if(S.scrolls>0)it.push(`<button class="tp dr-i dr-scroll" data-tp="scroll"><span class="dr-ic c-gold">${I.scroll}</span><small>×${S.scrolls}</small></button>`);
  if(canRepair()&&!S.lostStreak.tried)it.push(`<button class="dr-i dr-hot dr-res" data-dr="rescue"><span class="dr-ic c-flame">${I.flame}</span><small>Rescue</small></button>`);
  if(S.group&&S.group.week)it.push(`<button class="dr-i dr-church" data-dr="church"><span class="dr-ic">${I.book}</span><small>Church</small></button>`);
  return `<div class="drail" aria-label="Daily">${it.join('')}</div>`}
function placeRail(){const r=$('.drail'),sb=$('#main .sb');if(!r||!sb)return;let x=0,e=sb;while(e){x+=e.offsetLeft;e=e.offsetParent}r.style.left=Math.max(6,x+8)+'px'}
addEventListener('resize',placeRail);
function bindRail(){
  bindToday();
  $$('.dr-i[data-dr]').forEach(b=>b.onclick=()=>{SFX.tap();const k=b.dataset.dr;
    if(k==='xmas')return openXmas();
    if(k==='church')return addChurchVerse(S.group.week);
    if(k==='rescue')sheet(`<div class="center" style="gap:8px">${barley('pop-in','wow')}<h2 style="margin:0">Streak rescue</h2><p class="sub" style="margin:0">Your ${S.lostStreak.n}-day streak ended. Answer <b>10 questions in a row</b> with no mistakes to win it back. You get one try.</p></div>
      <div class="list" style="margin-top:14px"><button class="btn gold block" id="rsGo">I'm ready</button><button class="btn ghost block" data-close>Not now</button></div>`,s=>{$('#rsGo',s).onclick=()=>{closeSheet();startRescue()}})})}

/* ---- header: path switcher + what you're on ---- */
pathHeader=function(p){const k=curTrack(),lv=trackLevels(k),dn=lv.filter(i=>S.done.includes(i)).length,ix=PATH_ORDER.indexOf(p);
  return `<div class="lbar-wrap dk-head" style="--pc:${PATH_THEME[p].c}"><div class="dk-sw" role="tablist" style="--i:${ix}"><i class="dk-ind"></i>${PATH_ORDER.map(q=>`<button class="dk-t ${q===p?'on':''}" data-path="${q}" role="tab" aria-selected="${q===p}">${PATH_THEME[q].ico}<span>${PATH_META[q].t}</span></button>`).join('')}</div>
   <button class="dk-track" id="trackBtn" aria-label="Change what you're learning"><span class="dk-tt">${esc(trackLabel())}</span><span class="dk-tp">${dn}/${lv.length}</span>${I.down}</button>
   <div class="dk-dots" aria-hidden="true">${PATH_ORDER.map(q=>`<i class="${q===p?'on':''}"></i>`).join('')}</div></div>`};
pathChooser=function(){return ''};
bindPathPage=function(p){
  $$('.dk-t').forEach(b=>b.onclick=()=>{const q=b.dataset.path;if(q!==curPath())goPath(q)});
  $('#trackBtn').onclick=()=>{SFX.tap();openWhere(p)};
  $$('.wm-ch[data-ch]').forEach(b=>b.onclick=()=>{SFX.tap();const c=b.dataset.ch;b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');
    if(!S.cards[c])return toast('Find this character’s card in a chest to meet them.');setTimeout(()=>openProfile(c),220)});
  $$('.wm-ch[data-barley]').forEach(b=>b.onclick=()=>{b.classList.remove('hop');void b.offsetWidth;b.classList.add('hop');SFX.bray?SFX.bray('tap'):SFX.heehaw()});
};
renderLearn=function(){if(!PATH_ORDER.includes(S.path))S.path='events';learnView=S.path;renderPathPage()};
motionKey=function(){return [tab,(typeof SUB!=='undefined'&&SUB[tab])||''].join('|')};

/* ---- switching paths: tap or swipe ---- */
function switchPath(q){S.path=q;if(q==='books'&&!S.book)S.book='Genesis';save();learnView=q;PATHFX.center=true;render()}
function goPath(q,fromDx){
  const i0=PATH_ORDER.indexOf(curPath()),i1=PATH_ORDER.indexOf(q),dir=i1>i0?1:-1,m=$('#main'),w=innerWidth;SFX.tap();
  if(!motionOK()||!m){switchPath(q);return}
  m.style.transition='transform .24s cubic-bezier(.4,0,.6,1),opacity .24s';m.style.transform=`translateX(${-dir*w*.55}px)`;m.style.opacity='0';
  const pk=$('.pk');if(pk){pk.style.transition='transform .24s cubic-bezier(.4,0,.6,1)';pk.style.transform='translateX(0)'}
  setTimeout(()=>{switchPath(q);const m2=$('#main');if(!m2)return;m2.style.transition='none';m2.style.transform=`translateX(${dir*w*.3}px)`;m2.style.opacity='0';void m2.offsetWidth;
    m2.style.transition='transform .5s var(--glide),opacity .32s ease-out';m2.style.transform='';m2.style.opacity='';
    $$('.pk').forEach(e=>{e.style.transition='opacity .3s';e.style.opacity='0';setTimeout(()=>e.remove(),320)});setTimeout(()=>{m2.style.transition=''},520)},230)}
function peekEl(q,dir){const k=(()=>{const sv=S.path;S.path=q;const r=curTrack();S.path=sv;return r})(),T=PATH_THEME[q];
  const e=document.createElement('div');e.className='pk';e.style.background=T.bg;e.style.transform=`translateX(${dir*100}%)`;
  e.innerHTML=`<div class="pk-in"><span class="pk-ic">${T.ico}</span><b>${PATH_META[q].t}</b><small>${esc(PATH_META[q].d)}</small><em>${esc(pathNow(q,k))}</em></div>`;document.body.appendChild(e);return e}
function bindSwipe(){
  const m=$('#main');if(!m)return;let x0=0,y0=0,t0=0,dx=0,lock=null,pk=null,nb=null;
  m.addEventListener('touchstart',e=>{if(e.touches.length!==1||e.target.closest('.pc-row,input,textarea'))return;x0=e.touches[0].clientX;y0=e.touches[0].clientY;t0=performance.now();dx=0;lock=null},{passive:true});
  m.addEventListener('touchmove',e=>{if(lock==='y'||e.touches.length!==1)return;const ddx=e.touches[0].clientX-x0,ddy=e.touches[0].clientY-y0;
    if(lock===null){if(Math.abs(ddx)<9&&Math.abs(ddy)<9)return;lock=Math.abs(ddx)>Math.abs(ddy)*1.25?'x':'y';if(lock==='y')return;
      m.style.transition='none';const i=PATH_ORDER.indexOf(curPath());nb={l:PATH_ORDER[i-1],r:PATH_ORDER[i+1]}}
    e.preventDefault();const side=ddx<0?'r':'l',q=nb[side];dx=q?ddx:ddx*.25;
    if(q&&(!pk||pk.dataset.q!==q)){if(pk)pk.remove();pk=peekEl(q,side==='r'?1:-1);pk.dataset.q=q}
    if(!q&&pk){pk.remove();pk=null}
    m.style.transform=`translateX(${dx}px)`;m.style.opacity=String(1-Math.min(.5,Math.abs(dx)/innerWidth*.7));
    if(pk)pk.style.transform=`translateX(${(side==='r'?innerWidth:-innerWidth)+dx}px)`},{passive:false});
  const end=()=>{if(lock!=='x')return;lock=null;const v=Math.abs(dx)/Math.max(1,performance.now()-t0),q=nb&&nb[dx<0?'r':'l'];
    if(q&&(Math.abs(dx)>innerWidth*.22||(v>.45&&Math.abs(dx)>40))){goPath(q,dx);pk=null;return}
    m.style.transition='transform .45s var(--spring),opacity .3s';m.style.transform='';m.style.opacity='';
    if(pk){const p0=pk;p0.style.transition='transform .35s var(--glide)';p0.style.transform=`translateX(${dx<0?100:-100}%)`;setTimeout(()=>p0.remove(),360);pk=null}};
  m.addEventListener('touchend',end);m.addEventListener('touchcancel',end)}

{const rp0=renderPathPage;renderPathPage=function(){
  const r=rp0.apply(this,arguments);
  try{const map=$('#main .sb'),app=$('#app');if(map&&app){app.insertAdjacentHTML('beforeend',dailyRail());placeRail();bindRail()}
    bindSwipe();
    const entering=PATHFX.lastTab!=='learn';
    if(entering||PATHFX.center){PATHFX.center=false;requestAnimationFrame(()=>requestAnimationFrame(()=>{const c=$('.is-cur');if(c){const y=c.getBoundingClientRect().top+scrollY-innerHeight*.42;scrollTo(0,Math.max(0,y))}else scrollTo(0,0)}))}
  }catch(e){console.warn('paths',e)}
  return r}}
{const r2=render;render=function(){const res=r2.apply(this,arguments);PATHFX.lastTab=tab;if(tab!=='learn')$$('.pk').forEach(e=>e.remove());return res}}


/* continuous path: hand each unit the ground color of the one before it */
function flowUnits(){const us=$$('#main .usec');us.forEach((u,i)=>{u.classList.toggle('u-first',i===0);u.classList.toggle('u-last',i===us.length-1);
  if(i>0){const prev=$('.sb',us[i-1]);const g=prev&&prev.style.getPropertyValue('--g');if(g)u.style.setProperty('--gp',g)}})}
{const rp1=renderPathPage;renderPathPage=function(){const r=rp1.apply(this,arguments);try{flowUnits()}catch(e){}return r}}
{const rt=rvTargets;rvTargets=m=>rt(m).filter(e=>!e.closest('.usec'))}

/* ============ YOUR CHARACTER: a personal pilgrim you design, shown on your profile, header and family ============ */
Object.assign(SKIN,{e:'#F8DEC6',f:'#55341F'});
Object.assign(HAIR,{red:'#A8462A'});
const AV_BG={sky:['Sky','#8FD3F4'],dawn:['Dawn','#F7B58A'],olive:['Olive grove','#A9C47F'],sea:['Galilee','#5FB3C9'],plum:['Dusk','#B79AD8'],sand:['Desert','#E8CB8E'],night:['Night','#3A4A8C']};
const AV_COLS=['#1F5FA8','#2F7FB8','#1F8A7A','#3E8A5A','#7C8F3A','#C98A2E','#B23A3A','#8A2E4A','#6B3FA0','#3B3F8F','#8A6A44','#F2EEE6'];
const AV_TRIM=['#F3B12B','#9CC8E6','#9FE0D2','#C7E0B0','#E8D9A8','#E3A6B8','#B8C2F0','#C9A46B','#FFFFFF','#2A2420'];
const AV_HEADC=['#C9A46B','#E3D3B0','#F1EBDD','#3F7BD1','#D2577A','#C8643B','#7B5CC0','#2F5FA8','#3E8A5A','#F3B12B'];
/* looks you earn by learning (like a wardrobe that grows) */
const AV_UNLOCK={
 'acc:fish':{n:5,t:'Finish 5 lessons'},'acc:net':{n:10,t:'Finish 10 lessons'},'acc:jar':{n:15,t:'Finish 15 lessons'},'acc:coin':{n:20,t:'Finish 20 lessons'},
 'acc:hammer':{n:25,t:'Finish 25 lessons'},'acc:leaf':{n:30,t:'Finish 30 lessons'},'acc:gift':{n:40,t:'Finish 40 lessons'},'acc:star':{n:50,t:'Finish 50 lessons'},
 'head:turban':{n:8,t:'Finish 8 lessons'},'head:crown':{s:30,t:'Reach a 30-day streak',ref:'James 1:12, the crown of life'}};
const avLocked=k=>{const u=AV_UNLOCK[k];if(!u||S.unlockAll)return null;if(u.n&&S.done.length<u.n)return u;if(u.s&&(S.best||0)<u.s)return u;return null};
const AV_CATS=[
 {k:'skin',n:'Skin',opts:['e','a','b','c','d','f'],sw:v=>SKIN[v]},
 {k:'style',n:'Hair',opts:['cap','curly','wild','long','bun','bald'],lab:{cap:'Short',curly:'Curly',wild:'Wild',long:'Long',bun:'Bun',bald:'Bald'}},
 {k:'hair',n:'Hair color',opts:['blk','brn','aub','red','gld','gry','wht'],sw:v=>HAIR[v]},
 {k:'beard',n:'Beard',opts:['none','short','full','long'],lab:{none:'None',short:'Short',full:'Full',long:'Long'}},
 {k:'head',n:'Head',opts:['','cloth','veil','turban','crown'],lab:{'':'None',cloth:'Headcloth',veil:'Veil',turban:'Turban',crown:'Crown'}},
 {k:'headC',n:'Head color',opts:AV_HEADC,sw:v=>v,when:L=>L.head&&L.head!=='crown'},
 {k:'face',n:'Face',opts:['calm','brow','joy','wow'],lab:{calm:'Friendly',brow:'Determined',joy:'Joyful',wow:'Amazed'}},
 {k:'robe',n:'Robe',opts:AV_COLS,sw:v=>v},
 {k:'trim',n:'Trim',opts:AV_TRIM,sw:v=>v},
 {k:'acc',n:'Item',opts:['none','scroll','lamp','crook','fish','net','jar','coin','hammer','leaf','gift','star'],lab:{none:'None',scroll:'Scroll',lamp:'Oil lamp',crook:'Staff',fish:'Fish',net:'Net',jar:'Jar',coin:'Coin',hammer:'Hammer',leaf:'Fig leaf',gift:'Gift',star:'Star'}},
 {k:'bg',n:'Backdrop',opts:Object.keys(AV_BG),sw:v=>AV_BG[v][1],lab:Object.fromEntries(Object.entries(AV_BG).map(([k,v])=>[k,v[0]]))}];
function avDefault(av){const b=Object.assign({},LOOK[av]||LOOK.peter);delete b.small;delete b.glow;delete b.shaggy;
  return Object.assign({skin:'b',hair:'brn',style:'cap',beard:'none',head:'',headC:'#C9A46B',band:'#7A5230',robe:'#1F5FA8',trim:'#F3B12B',acc:'scroll',face:'calm',bg:'sky'},b,{head:b.head==='halo'?'':(b.head||''),acc:['wings','wrap','cloak','beam'].includes(b.acc)?'scroll':(b.acc||'none'),face:b.brow?'brow':b.joy?'joy':b.wow?'wow':'calm'})}
function avToLook(a){const L=Object.assign({},a);delete L.brow;delete L.joy;delete L.wow;if(a.face==='brow')L.brow=1;if(a.face==='joy')L.joy=1;if(a.face==='wow')L.wow=1;if(!L.head)delete L.head;if(L.head==='turban'||L.head==='cloth')L.band=L.band||'#7A5230';if(L.head==='crown')L.headC='#F3B12B';return L}
function avOf(m){const st=famState(m);return st.look||avDefault(m.av)}
function lookIdFor(m){const id='me_'+m.id;LOOK[id]=avToLook(avOf(m));return id}
function myLookId(){return lookIdFor(famMe())}
const myAv=()=>avOf(famMe());

/* ---- creator ---- */
function openCreator(startCat){
  const me=famMe();let A=Object.assign({},myAv()),cat=startCat||'skin',name=me.name==='Me'?'':me.name;
  const ov=document.createElement('div');ov.className='overlay avmk';ov.id='avmk';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const pv=a=>{LOOK.__av=avToLook(a);return LOOK.__av};
  const preview=()=>{pv(A);return charFull('__av','','av-big')};
  const optHTML=c=>{const vis=AV_CATS.filter(x=>!x.when||x.when(A));const C=vis.find(x=>x.k===cat)||vis[0];cat=C.k;
    return C.opts.map(v=>{const lk=avLocked(C.k+':'+v),on=A[C.k]===v;
      if(C.sw)return `<button class="av-sw ${on?'on':''}" data-v="${v}" style="--c:${C.sw(v)}" aria-label="${C.lab?esc(C.lab[v]):v}">${C.lab?`<small>${esc(C.lab[v])}</small>`:''}</button>`;
      const t=Object.assign({},A,{[C.k]:v},C.k==='style'?{head:''}:{});LOOK.__opt=avToLook(t);
      return `<button class="av-op ${on?'on':''} ${lk?'lock':''}" data-v="${v}" ${lk?`data-lock="${esc(lk.t)}"`:''}><span class="av-op-art">${portrait('__opt')}</span><small>${esc(C.lab[v])}</small>${lk?`<i class="av-lk">${I.lock}</i>`:''}</button>`}).join('')};
  const paint=(bounce)=>{
    const vis=AV_CATS.filter(x=>!x.when||x.when(A));
    ov.innerHTML=`<div class="av-stage" style="--bg:${AV_BG[A.bg][1]}">
      <div class="av-top"><button class="av-x" id="avX" aria-label="Close">${I.x}</button><b>Your character</b><button class="av-dice" id="avDice" aria-label="Surprise me"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8" cy="8" r="1.4" fill="currentColor"/><circle cx="16" cy="16" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="16" cy="8" r="1.4" fill="currentColor"/><circle cx="8" cy="16" r="1.4" fill="currentColor"/></svg></button></div>
      <div class="av-fig ${bounce?'bump':''}">${preview()}</div><div class="av-ground"></div></div>
     <div class="av-panel">
      <label class="av-name"><span>Name</span><input id="avName" maxlength="40" placeholder="Your name" value="${esc(name)}"></label>
      <div class="av-cats" role="tablist">${vis.map(c=>`<button class="${c.k===cat?'on':''}" data-cat="${c.k}" role="tab">${c.n}</button>`).join('')}</div>
      <div class="av-opts ${AV_CATS.find(c=>c.k===cat).sw?'av-swatches':''}" id="avOpts">${optHTML()}</div>
      <button class="btn block" id="avSave">Save my character</button></div>`;
    $('#avX',ov).onclick=close;
    $('#avName',ov).oninput=e=>{name=e.target.value};
    $('#avDice',ov).onclick=()=>{SFX.tap();for(const c of AV_CATS){const ok=c.opts.filter(v=>!avLocked(c.k+':'+v));A[c.k]=ok[Math.floor(Math.random()*ok.length)]}
      if(Math.random()<.5)A.beard='none';if(A.head==='crown'&&avLocked('head:crown'))A.head='';paint(true)};
    $$('.av-cats button',ov).forEach(b=>b.onclick=()=>{cat=b.dataset.cat;SFX.tap();paint()});
    $$('#avOpts button',ov).forEach(b=>b.onclick=()=>{if(b.dataset.lock){SFX.wrong&&SFX.wrong();return toast(`Locked: ${b.dataset.lock}.`)}A[cat]=b.dataset.v;SFX.tap();const sl=$('#avOpts',ov).scrollTop;paint(true);$('#avOpts',ov).scrollTop=sl});
    $('#avSave',ov).onclick=()=>{S.look=Object.assign({},A);save();
      const nm=(name||'').trim();if(nm&&nm!==me.name){const f=famLoad(),m=f.list.find(x=>x.id===me.id);if(m){m.name=nm;famSave(f)}}
      SFX.fanfare&&SFX.fanfare();close();render();toast('Looking good!')};
    const cb=$('.av-cats',ov),on=$('.av-cats .on',ov);if(cb&&on)cb.scrollLeft=on.offsetLeft-(cb.clientWidth-on.offsetWidth)/2;
  };
  function close(){ov.classList.add('out');setTimeout(()=>{ov.remove();document.body.style.overflow=''},230)}
  paint(false);
}

/* ---- the profile hero ---- */
function avNext(){const n=S.done.length;let best=null;
  for(const [k,u] of Object.entries(AV_UNLOCK)){if(!avLocked(k))continue;const gap=u.n?u.n-n:(u.s-(S.best||0))*2;if(!best||gap<best.gap)best={k,u,gap}}return best}
function joinedText(){const d=(S.days||[]).length?Math.min(...S.days):null;if(d==null)return 'Joined this week';
  return 'Joined '+new Date(1970,0,1+d).toLocaleDateString(undefined,{month:'long',year:'numeric'})}
function profileHero(){
  const me=famMe(),A=myAv(),id=myLookId(),bg=AV_BG[A.bg]||AV_BG.sky,nx=avNext();
  const cards=Object.keys(S.cards||{}).length,verses=Math.max(Object.keys(S.verses||{}).length,Object.keys(S.mem||{}).length),tro=Object.keys(S.trophies||{}).length;
  const nxArt=nx?(()=>{const t=Object.assign({},A);const [kk,vv]=nx.k.split(':');t[kk]=vv;LOOK.__nx=avToLook(t);return portrait('__nx')})():'';
  const cat=nx?AV_CATS.find(c=>c.k===nx.k.split(':')[0]):null,nxName=nx?cat.lab[nx.k.split(':')[1]]:'';
  const pct=nx?(nx.u.n?Math.min(1,S.done.length/nx.u.n):Math.min(1,(S.best||0)/nx.u.s)):1;
  return `<section class="ph" style="--bg:${bg[1]}">
    <div class="ph-bar"><span></span><b>${esc(me.name==='Me'?'Pilgrim':me.name)}</b><button class="ph-edit" id="phEdit" aria-label="Customize your character"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4a2 2 0 1 1 2 2c-1 0-2 .6-2 1.6V9M12 9 3 15.5a1.4 1.4 0 0 0 .8 2.5h16.4a1.4 1.4 0 0 0 .8-2.5z"/></svg></button></div>
    <button class="ph-fig" id="phFig" aria-label="Customize your character">${portrait(id)}</button>
   </section>
   <div class="ph-meta"><span class="label">${esc(joinedText())}${S.best?` · Best streak ${S.best} day${S.best===1?'':'s'}`:''}</span>
    <div class="ph-stats"><div><b>${S.done.length}</b><small>Lessons</small></div><div><b>${verses}</b><small>Verses</small></div><div><b>${cards}</b><small>Cards</small></div><div><b>${tro}</b><small>Trophies</small></div></div>
    <button class="btn ghost block ph-cust" id="phCust"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20"><path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/></svg>Customize character</button>
    ${nx?`<div class="ph-earn"><div class="ph-earn-t"><b>Earn new looks by doing lessons</b><small>Next: ${esc(nxName)} · ${esc(nx.u.t)}${nx.u.ref?` (${esc(nx.u.ref)})`:''}</small><span class="ph-earn-bar"><i style="width:${pct*100}%"></i></span><button class="ph-earn-go" id="phLooks">See all looks</button></div><span class="ph-earn-art">${nxArt}</span></div>`
      :`<div class="ph-earn done"><div class="ph-earn-t"><b>Every look unlocked</b><small>Well done, faithful pilgrim.</small></div></div>`}
   </div>`}
{const rp0=renderProfile;renderProfile=function(){const r=rp0.apply(this,arguments);try{const m=$('#main'),h=$('h1.h-sec',m),s=h&&h.nextElementSibling;
  if(h)h.remove();if(s&&s.classList.contains('sub'))s.remove();m.insertAdjacentHTML('afterbegin',profileHero());
  const g=$('.grid2',m);if(g)g.insertAdjacentHTML('beforebegin','<span class="label ph-ov">Overview</span>');
  ['phEdit','phFig','phCust'].forEach(i=>{const b=$('#'+i);if(b)b.onclick=()=>{SFX.tap();openCreator()}});
  const lk=$('#phLooks');if(lk)lk.onclick=()=>{SFX.tap();openCreator((avNext()||{k:'acc:'}).k.split(':')[0])};
  }catch(e){console.warn('profile',e)}return r}}
{const rs0=renderSub;renderSub=function(){const r=rs0.apply(this,arguments);
  if(tab==='collection'&&SUB.collection==='me'){const st=$('#main .subtabs'),meta=$('#main .ph-meta');if(st&&meta)meta.after(st);$('#main').classList.add('has-ph')}else{const m=$('#main');if(m)m.classList.remove('has-ph')}return r}}

