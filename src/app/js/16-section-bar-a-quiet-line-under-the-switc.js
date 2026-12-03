/* ============ SECTION BAR: a quiet line under the switcher that follows the unit you're scrolling through ============ */
{const ph0=pathHeader;pathHeader=function(p){const h=ph0(p);return h.slice(0,-6)+`<div class="dk-sec" id="dkSec" aria-live="polite"><span class="dk-sec-t"></span><i class="dk-sec-bar"><b></b></i></div></div>`}}
const SECFX={cur:null,raf:0};
function secUpdate(){SECFX.raf=0;const bar=$('#dkSec');if(!bar)return;const us=$$('#main .usec');if(!us.length)return;
  const head=$('.dk-head'),line=(head?head.getBoundingClientRect().bottom:120)+90;let u=us[0];
  for(const x of us)if(x.getBoundingClientRect().top<=line)u=x;
  const i=us.indexOf(u),h2=$('.unit h2',u),bar2=$('.u-prog i',u);
  const t=h2?h2.textContent:'',w=bar2?bar2.style.width:'0%';
  if(SECFX.cur!==t){const el=$('.dk-sec-t',bar),first=SECFX.cur===null||!el.textContent;SECFX.cur=t;
    if(first||!motionOK())el.textContent=t;else{el.classList.add('swap');setTimeout(()=>{el.textContent=t;el.classList.remove('swap')},140)}}
  $('.dk-sec-bar b',bar).style.width=w;bar.dataset.n=`${i+1}/${us.length}`}
addEventListener('scroll',()=>{if(tab==='learn'&&!SECFX.raf)SECFX.raf=requestAnimationFrame(secUpdate)},{passive:true});
{const rp2=renderPathPage;renderPathPage=function(){const r=rp2.apply(this,arguments);SECFX.cur=null;requestAnimationFrame(()=>requestAnimationFrame(secUpdate));setTimeout(secUpdate,400);return r}}

/* ============ SECTION BANNER: a bold pinned banner that follows the section you're in ============ */
const UNIT_COL={};
function unitColor(cls){if(UNIT_COL[cls])return UNIT_COL[cls];const p=document.createElement('div');p.className='unit '+cls;p.style.cssText='position:absolute;left:-999px;top:0';document.body.appendChild(p);
  let c=getComputedStyle(p).backgroundColor;p.remove();if(!c||c==='rgba(0, 0, 0, 0)'||c==='transparent')c='#13A398';return UNIT_COL[cls]=c}
{const ph1=pathHeader;pathHeader=function(p){const h=ph1(p),k=curTrack();
  const short=p==='events'?((TRACKS.find(t=>t.play===k)||{}).era||TRACK_NAMES[k]):p==='books'?appName(curBook()):(beliefShelf(k).n||'Beliefs');
  return h.slice(0,-6)+`<div class="sbn" id="sbn" data-short="${esc(short)}"><button class="sbn-main" id="sbnMain" aria-label="Change what you're learning"><small class="sbn-l"></small><b class="sbn-t"></b></button><button class="sbn-guide" id="sbnGuide" aria-label="Section guide"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="3" width="13" height="18" rx="2"/><path d="M10 8h6M10 12h6M10 16h4M4 7h3M4 12h3M4 17h3"/></svg></button></div></div>`}}
const SBN={cur:null};
function sbnUpdate(){const b=$('#sbn');if(!b)return;const us=$$('#main .usec');if(!us.length)return;
  const line=b.getBoundingClientRect().bottom+40;let u=us[0];for(const x of us)if(x.getBoundingClientRect().top<=line)u=x;
  const un=$('.unit',u),h2=$('h2',un),g=$('.u-guide',un),raw=h2?h2.textContent:'';
  const m=raw.match(/^(Unit \d+)\s*·\s*(.+)$/),lab=(b.dataset.short+(m?' · '+m[1]:'')).toUpperCase(),title=m?m[2]:raw;
  const cls=[...un.classList].find(c=>c!=='unit')||'';
  b.style.setProperty('--sc',unitColor(cls));b.dataset.guide=g?g.dataset.guide:'';
  if(SBN.cur!==raw){const first=SBN.cur===null;SBN.cur=raw;const L=$('.sbn-l',b),T=$('.sbn-t',b);
    if(first||!motionOK()){L.textContent=lab;T.textContent=title}else{b.classList.add('swap');setTimeout(()=>{L.textContent=lab;T.textContent=title;b.classList.remove('swap')},150)}}}
addEventListener('scroll',()=>{if(tab==='learn')requestAnimationFrame(sbnUpdate)},{passive:true});
{const rp3=renderPathPage;renderPathPage=function(){const r=rp3.apply(this,arguments);SBN.cur=null;sbnUpdate();
  const mn=$('#sbnMain');if(mn)mn.onclick=()=>{SFX.tap();openWhere(curPath())};
  const gd=$('#sbnGuide');if(gd)gd.onclick=()=>{SFX.tap();const n=+$('#sbn').dataset.guide;const u=trackUnits().find(x=>x.n===n);if(u)unitGuide(u)};
  const t=$('.top'),w=$('.lbar-wrap');if(t)document.documentElement.style.setProperty('--hdr',t.offsetHeight+'px');if(w)document.documentElement.style.setProperty('--lbar',w.offsetHeight+'px');
  requestAnimationFrame(()=>{sbnUpdate();if(typeof placeRail==='function')placeRail()});return r}}

/* ============ LANDSCAPES: every lesson's stretch of the path is painted with its story, with gentle ambient motion ============ */
const LSV={ // vignettes, viewBox 0 0 160 120, ground line ~y=104
 nativity:`<g class="ls-rays"><path d="M118 10L60 120H76zM118 10L100 120h14zM118 10l30 110h10z" fill="#FFE9A8" opacity=".16"/></g>
  <path class="ls-tw" d="M118 2l3 8 8 3-8 3-3 8-3-8-8-3 8-3z" fill="#FFF3C4"/>
  <path d="M0 104h160v16H0z" fill="#16203F"/><g fill="#2A3560"><rect x="2" y="78" width="16" height="26"/><rect x="16" y="70" width="14" height="34"/><rect x="132" y="80" width="22" height="24"/><circle cx="23" cy="70" r="6"/></g>
  <g fill="#FFD27A"><rect x="6" y="84" width="3" height="4"/><rect x="20" y="78" width="3" height="4"/><rect x="140" y="88" width="3" height="4"/></g>
  <path d="M46 104V70l30-20 30 20v34z" fill="#6B4A2E"/><path d="M40 72l36-26 36 26" stroke="#4A321E" stroke-width="7" fill="none" stroke-linecap="round"/>
  <path d="M58 104V80h36v24z" fill="#2A1A10"/><ellipse class="ls-glow" cx="76" cy="96" rx="20" ry="9" fill="#FFD27A" opacity=".55"/><path d="M64 98h24l-3 6H67z" fill="#C9A46B"/><path d="M66 97q10-6 20 0" stroke="#F3E2B8" stroke-width="3" fill="none"/>`,
 river:`<path d="M0 96Q40 86 80 94T160 92V120H0z" fill="#4E8A52"/><path class="ls-flow" d="M-20 104Q20 96 60 104T140 104T220 104V120H-20z" fill="#4AA6D8"/><path class="ls-flow2" d="M0 108q14-4 28 0t28 0 28 0 28 0 28 0 28 0" stroke="#BFE6F7" stroke-width="1.6" fill="none"/>
  <g stroke="#3E6E2E" stroke-width="2.4" stroke-linecap="round"><path d="M14 104V80M20 104V76M26 104V84M136 104V78M142 104V84"/></g><g fill="#7A5A2E"><ellipse cx="20" cy="74" rx="2.4" ry="6"/><ellipse cx="136" cy="76" rx="2.4" ry="6"/></g>
  <circle class="ls-glow" cx="80" cy="32" r="22" fill="#FFF6D0" opacity=".5"/><g class="ls-dove"><path d="M68 34q12-10 12 0 0-10 12 0-6 2-12 6-6-4-12-6z" fill="#fff"/><path d="M80 40l-3 6h6z" fill="#fff"/></g>`,
 lake:`<path d="M0 70Q40 56 80 66T160 62V80H0z" fill="#5E9A62"/><path d="M0 76h160v44H0z" fill="#3E8FC2"/><g class="ls-flow2" stroke="#CDEBFA" stroke-width="1.4" fill="none" opacity=".8"><path d="M6 90h14M40 98h18M100 88h16M128 104h18M70 110h14"/></g>
  <g class="ls-bob"><path d="M44 92h56l-8 12H52z" fill="#8A5A2E"/><path d="M72 92V58" stroke="#5A3A1E" stroke-width="2.4"/><path d="M73 60l22 26H73z" fill="#F2EEE6"/><path d="M50 96h44" stroke="#C9A46B" stroke-width="1.5"/></g>
  <path d="M102 102q10 8 22 2l4 10h-30z" fill="none" stroke="#E8D6A8" stroke-width="1.2" stroke-dasharray="2 2"/>`,
 mount:`<path d="M0 104Q30 50 80 38q50 12 80 66z" fill="#5EA352"/><path d="M30 104Q60 62 80 58q24 6 50 46z" fill="#73B85E"/>
  <g fill="#F2EEE6"><circle cx="80" cy="50" r="3"/><rect x="77.6" y="52" width="4.8" height="9" rx="2"/></g><circle class="ls-glow" cx="80" cy="54" r="12" fill="#FFF3C4" opacity=".35"/>
  <g fill="#E8D6A8">${[[52,82],[60,78],[68,86],[96,84],[104,80],[112,88],[60,94],[100,96],[86,92],[74,96]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>
  <g>${[[20,100,'#F3B12B'],[36,96,'#E0484A'],[128,98,'#B79AD8'],[144,102,'#F3B12B'],[10,108,'#fff']].map(([x,y,c])=>`<circle class="ls-sway" cx="${x}" cy="${y}" r="2.6" fill="${c}"/>`).join('')}</g>`,
 wedding:`<path d="M0 104h160v16H0z" fill="#7A5232"/><path d="M8 40q20-14 40 0t40 0 40 0 30 0" stroke="#4E7A3A" stroke-width="3" fill="none"/><g fill="#6B3FA0">${[[20,46],[26,50],[58,46],[64,50],[100,46],[106,50],[138,46]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>
  ${[18,44,70,96,122].map((x,i)=>`<path d="M${x} 104l2-30h18l2 30z" fill="#C9B48A" stroke="#8A6A3A" stroke-width="1.5"/><ellipse cx="${x+11}" cy="74" rx="9" ry="2.4" fill="${i===2?'#8E2F3A':'#7FC4E8'}"/>`).join('')}
  <circle class="ls-glow" cx="81" cy="74" r="12" fill="#FF8AA0" opacity=".35"/>`,
 hills:`<path d="M0 104Q40 64 90 80t70 0v24z" fill="#6DB55A"/><path d="M0 104Q60 84 110 92t50 4v8z" fill="#86C96A"/><path d="M118 104V60" stroke="#7A5232" stroke-width="3"/><circle cx="118" cy="52" r="16" fill="#3E7A3A"/>
  <g class="ls-bob2"><ellipse cx="44" cy="92" rx="9" ry="6" fill="#F4F1EA"/><circle cx="52" cy="89" r="3.6" fill="#3A2E28"/><path d="M40 97v4M48 97v4" stroke="#3A2E28" stroke-width="1.6"/></g>
  <circle class="ls-tw" cx="86" cy="98" r="3" fill="#F6C445"/><path d="M134 104l-2-10 6 0" stroke="#7A5232" stroke-width="2" fill="none"/>`,
 light:`<g class="ls-rays2"><path d="M80 52L40-20h20zM80 52l40-72h-20zM80 52L-10 30v14zM80 52l90-22v14zM80 52L20 140h16zM80 52l60 88h-16z" fill="#FFF3C4" opacity=".35"/></g>
  <circle class="ls-glow" cx="80" cy="52" r="30" fill="#FFF6D6" opacity=".7"/><circle cx="80" cy="52" r="15" fill="#FFFBEA"/>
  <path class="ls-tw" d="M30 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/><path class="ls-tw d2" d="M130 76l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/>`,
 upper:`<path d="M0 104h160v16H0z" fill="#3A2A22"/><path d="M30 104V44h100v60z" fill="#8A6A4A"/><path d="M24 46h112v-8H24z" fill="#5A3A22"/><path d="M42 30h76v8H42z" fill="#6B4A2E"/>
  <rect x="56" y="56" width="48" height="26" rx="3" fill="#FFD27A" class="ls-glow"/><path d="M80 56v26M56 69h48" stroke="#5A3A22" stroke-width="2.4"/>
  <path d="M60 104l4-12h32l4 12z" fill="#6B4A2E"/><path d="M70 88h8l-1 4h-6z M74 92v4" fill="#C9A46B" stroke="#C9A46B"/><ellipse cx="88" cy="91" rx="6" ry="2.6" fill="#E8C88A"/>`,
 golgotha:`<path d="M0 104Q50 50 80 46q30 4 80 58z" fill="#3A2028"/><g fill="#1E1014"><path d="M77 18h6v30h-6zM68 26h24v5H68z"/><path d="M45 44h4v22h-4zM39 50h16v4H39zM111 44h4v22h-4zM105 50h16v4h-16z"/></g>
  <g class="ls-drift"><ellipse cx="30" cy="20" rx="26" ry="7" fill="#5A3A4A" opacity=".7"/><ellipse cx="130" cy="14" rx="30" ry="7" fill="#5A3A4A" opacity=".6"/></g>`,
 tomb:`<circle class="ls-glow" cx="118" cy="40" r="26" fill="#FFE3A0" opacity=".7"/><circle cx="118" cy="40" r="14" fill="#FFF0C8"/>
  <path d="M0 104Q40 40 90 46q40 8 70 58z" fill="#8A8278"/><path d="M38 104V76a16 16 0 0 1 32 0v28z" fill="#2A2420"/><circle cx="92" cy="92" r="16" fill="#A39A8E" stroke="#7A7268" stroke-width="2"/>
  <g>${[[14,100],[22,96],[128,100],[140,96],[150,102]].map(([x,y])=>`<path class="ls-sway" d="M${x} 104v-8" stroke="#4E8A42" stroke-width="2"/><path class="ls-sway" d="M${x-4} ${y-4}l4-6 4 6-4 2z" fill="#fff"/>`).join('')}</g>`,
 prophecy:`<path d="M0 104h160v16H0z" fill="#2A2440"/><path d="M50 104l4-26q0-8 12-8h28q12 0 12 8l4 26z" fill="#C98A5A"/><rect x="62" y="62" width="36" height="8" rx="3" fill="#A86A40"/>
  <g transform="translate(10 82)"><rect x="6" y="4" width="34" height="16" rx="2" fill="#F1E2BC"/><rect x="2" y="0" width="6" height="24" rx="3" fill="#B5854A"/><rect x="38" y="0" width="6" height="24" rx="3" fill="#B5854A"/></g>
  <path class="ls-tw" d="M130 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#FFE9A8"/>`,
 temple:`<path d="M0 104h160v16H0z" fill="#B88A54"/><path d="M14 104V70h132v34z" fill="#E8D6A8"/><path d="M50 70V40h60v30z" fill="#F2E6C8"/><path d="M44 42h72l-6-10H50z" fill="#F3B12B"/>
  <g fill="#C9B48A">${[22,34,122,134].map(x=>`<rect x="${x}" y="76" width="5" height="28"/>`).join('')}</g><rect x="72" y="52" width="16" height="18" fill="#7A5A3A"/><circle class="ls-glow" cx="80" cy="36" r="10" fill="#FFE38A" opacity=".5"/>`,
 star:`<g class="ls-rays"><path d="M80 30L40 120h14zM80 30l40 90h-14zM80 30L0 80v12zM80 30l80 50v12z" fill="#FFE9A8" opacity=".14"/></g>
  <path class="ls-tw" d="M80 14l5 12 12 4-12 4-5 12-5-12-12-4 12-4z" fill="#FFF3C4"/><path d="M0 104Q40 86 80 94t80-4v14z" fill="#3A3570"/>`,
 creation:`<g class="ls-orbit"><circle cx="80" cy="50" r="40" fill="none" stroke="#CFE0FF" stroke-width=".8" stroke-dasharray="2 4" opacity=".6"/><circle cx="120" cy="50" r="7" fill="#FFD54A"/><circle cx="40" cy="50" r="5" fill="#E8EEF8"/></g>
  <circle class="ls-glow" cx="80" cy="50" r="12" fill="#FFF6D6" opacity=".9"/>
  <path class="ls-flow" d="M-20 104q20-8 40 0t40 0 40 0 40 0 40 0V120H-20z" fill="#2E6EA8"/><path d="M0 98q14 4 28 0t28 0" stroke="#9FD0F0" stroke-width="1.4" fill="none" class="ls-flow2"/>`,
 garden:`<path d="M0 104Q50 88 80 96t80 0v8z" fill="#3E8A3E"/><path d="M80 104V60" stroke="#6B4A2E" stroke-width="7"/><path d="M80 70l-14-12M80 66l14-10" stroke="#6B4A2E" stroke-width="4"/>
  <circle cx="80" cy="46" r="30" fill="#3E8A3E"/><circle cx="62" cy="54" r="18" fill="#4E9A52"/><circle cx="98" cy="52" r="18" fill="#4E9A52"/>
  <g fill="#E0484A">${[[68,40],[90,36],[100,56],[60,58],[82,58]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>
  <path class="ls-flow2" d="M0 110q20-4 40 0t40 0 40 0 40 0" stroke="#6FC0E8" stroke-width="3" fill="none"/>
  <g>${[[20,100,'#F3B12B'],[132,100,'#fff'],[146,98,'#E77FB0']].map(([x,y,c])=>`<circle class="ls-sway" cx="${x}" cy="${y}" r="3" fill="${c}"/>`).join('')}</g>`,
 flood:`<path d="M70 20a50 50 0 0 1 90 0" stroke="#FF8A8A" stroke-width="3" fill="none" opacity=".6"/><path d="M74 22a46 46 0 0 1 82 0" stroke="#FFD54A" stroke-width="3" fill="none" opacity=".6"/><path d="M78 24a42 42 0 0 1 74 0" stroke="#7FD0A0" stroke-width="3" fill="none" opacity=".6"/><path d="M82 26a38 38 0 0 1 66 0" stroke="#7FB0F0" stroke-width="3" fill="none" opacity=".6"/>
  <g class="ls-bob"><path d="M24 80h104l-12 18H36z" fill="#7A5232"/><path d="M44 80V64h64v16z" fill="#9A6A3A"/><path d="M40 66l36-12 36 12" fill="#6B4A2E"/><rect x="70" y="68" width="12" height="8" fill="#3A2214"/></g>
  <path class="ls-flow" d="M-20 100q20-8 40 0t40 0 40 0 40 0 40 0V120H-20z" fill="#2E5E86"/>`,
 babel:`<path d="M0 104h160v16H0z" fill="#B88A54"/><path d="M36 104l8-20h72l8 20zM46 84l6-18h56l6 18zM56 66l5-16h38l5 16zM64 50l4-14h24l4 14zM71 36l3-12h12l3 12z" fill="#D9B070" stroke="#A8804A" stroke-width="1.5"/>
  <path d="M100 52v-20M104 34h-10" stroke="#7A5232" stroke-width="1.5"/><g class="ls-drift"><ellipse cx="120" cy="22" rx="24" ry="6" fill="#fff" opacity=".7"/></g>`,
 desert:`<circle cx="124" cy="28" r="14" fill="#FFE38A" class="ls-glow"/><path d="M0 104Q40 78 80 92t80-6v18z" fill="#E3A863"/><path d="M0 104Q50 92 100 100t60 0v4z" fill="#D49450"/>
  <path d="M30 104q-2-14 2-26" stroke="#7A5232" stroke-width="3" fill="none"/><path d="M32 78q-12-6-18 0M32 78q12-6 18 0M32 78q-6-10-14-10M32 78q6-10 14-8" stroke="#3E8A4A" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M100 104l14-18 14 18z" fill="#8A5A3A"/><path d="M114 86v18" stroke="#5A3A22" stroke-width="2"/>`,
 tent:`<path d="M0 104h160v16H0z" fill="#4A3A2E"/>${[[20,1],[70,1.3],[124,1]].map(([x,s])=>`<g transform="translate(${x} 104) scale(${s})"><path d="M0 0l20-30 20 30z" fill="#8A5A3A"/><path d="M20-30l-6 30h12z" fill="#3A2214"/><path d="M0 0l20-30" stroke="#C9A46B" stroke-width="1.5"/></g>`).join('')}
  <circle class="ls-glow" cx="104" cy="98" r="6" fill="#FFB52E" opacity=".8"/>`,
 well:`<path d="M0 104h160v16H0z" fill="#C9A46B"/><ellipse cx="80" cy="84" rx="26" ry="8" fill="#8A8278"/><path d="M54 84v18q26 10 52 0V84" fill="#A39A8E" stroke="#7A7268" stroke-width="1.5"/>
  <path d="M60 84V52M100 84V52M56 52h48" stroke="#6B4A2E" stroke-width="3.5"/><path class="ls-bob2" d="M80 52v14" stroke="#C9A46B" stroke-width="1.4"/><rect class="ls-bob2" x="74" y="66" width="12" height="9" rx="2" fill="#8A5A2E"/>
  <path d="M120 104l2-14q0-6 8-6t8 6l2 14z" fill="#C98A5A"/>`,
 ladder:`<g class="ls-rays2"><path d="M80 120L60 0h40z" fill="#FFF3C4" opacity=".18"/></g><g stroke="#FFE9A8" stroke-width="2.4" opacity=".9"><path d="M66 112L74 4M94 112L86 4"/>${[100,86,72,58,44,30,16].map((y,i)=>`<path d="M${67+i*1.1} ${y}h${26-i*2.2}"/>`).join('')}</g>
  <path class="ls-tw" d="M50 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/><path class="ls-tw d2" d="M112 66l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/><path d="M0 104h160v16H0z" fill="#2A2448"/><ellipse cx="40" cy="104" rx="16" ry="4" fill="#8A8278"/>`,
 egypt:`<circle cx="130" cy="26" r="13" fill="#FFF0B0" class="ls-glow"/><path d="M14 98l34-46 34 46zM70 98l24-32 24 32z" fill="#E8C27A"/><path d="M48 52l34 46H48z M94 66l24 32H94z" fill="#C99A5A"/>
  <path class="ls-flow" d="M-20 104q20-5 40 0t40 0 40 0 40 0 40 0V120H-20z" fill="#3E9AC8"/><path d="M140 104q-2-14 2-24" stroke="#7A5232" stroke-width="3" fill="none"/><path d="M142 80q-10-6-16 0M142 80q10-6 16 0M142 80q-4-10-12-10" stroke="#3E8A4A" stroke-width="3" fill="none" stroke-linecap="round"/>`,
 passover:`<circle cx="130" cy="24" r="10" fill="#F4F1EA" opacity=".9"/><circle cx="134" cy="21" r="9" fill="#141838"/><path d="M0 104h160v16H0z" fill="#1E1A30"/>
  <path d="M34 104V46h92v58z" fill="#5A4A3E"/><path d="M28 48h104v-8H28z" fill="#3A2E28"/><path d="M64 104V66h32v38z" fill="#2A1A10"/><path d="M60 66h40v-6H60zM60 66v38M100 66v38" stroke="#B8303A" stroke-width="4"/>
  <ellipse class="ls-glow" cx="80" cy="98" rx="14" ry="6" fill="#FFB52E" opacity=".6"/><rect x="42" y="58" width="12" height="10" fill="#FFD27A" class="ls-glow"/>`,
 redsea:`<path d="M0 120V30q10-6 20 0t20 0 14 4l6 86z" fill="#2E7AB8"/><path d="M160 120V30q-10-6-20 0t-20 0-14 4l-6 86z" fill="#2E7AB8"/>
  <path class="ls-wave" d="M0 36q10-6 20 0t20 0 14 4M160 36q-10-6-20 0t-20 0-14 4" stroke="#CDEBFA" stroke-width="2.2" fill="none"/><path class="ls-wave d2" d="M2 60q10-4 18 0t18 0M158 60q-10-4-18 0t-18 0" stroke="#9FD0F0" stroke-width="1.6" fill="none"/>
  <path d="M60 120l6-86h28l6 86z" fill="#D9B98A"/><g class="ls-flick"><path d="M80 34q-8-12 0-30 8 18 0 30z" fill="#FF8A2E"/><path d="M80 32q-4-8 0-18 4 10 0 18z" fill="#FFE38A"/></g>`,
 sinai:`<path d="M0 104L60 22l22 20 16-14 62 76z" fill="#6A5A48"/><path d="M60 22l22 20 16-14 10 12" stroke="#8A7A64" stroke-width="2" fill="none"/>
  <g class="ls-drift"><ellipse cx="80" cy="22" rx="46" ry="12" fill="#3A3550" opacity=".85"/></g><path class="ls-flash" d="M92 16l-8 14h7l-6 14" stroke="#FFE38A" stroke-width="2.4" fill="none" stroke-linejoin="round"/>
  <g transform="translate(108 76)"><path d="M0 28V8a7 7 0 0 1 14 0v20zM14 28V8a7 7 0 0 1 14 0v20z" fill="#C9C2B4" stroke="#8A8278" stroke-width="1.2"/><path d="M3 12h8M3 16h8M3 20h8M17 12h8M17 16h8M17 20h8" stroke="#8A8278" stroke-width="1"/></g>`,
 tabernacle:`<path d="M0 104h160v16H0z" fill="#B89A6A"/><path d="M14 104V78h132v26z" fill="#F1E8D4" stroke="#C9B48A" stroke-width="1.5"/><path d="M60 104V64l20-12 20 12v40z" fill="#6B3FA0"/><path d="M60 64h40" stroke="#F3B12B" stroke-width="2"/>
  <g class="ls-drift2"><g fill="#fff" opacity=".85"><circle cx="70" cy="38" r="10"/><circle cx="82" cy="30" r="13"/><circle cx="94" cy="38" r="10"/><circle cx="80" cy="44" r="11"/><circle cx="80" cy="18" r="8"/></g></g><circle class="ls-glow" cx="80" cy="44" r="18" fill="#FFF3C4" opacity=".4"/>`
};
const LSP={ // [top band, ground], ambient
 nativity:['#141B3D','#1E2852','stars'],river:['#8CCBDD','#5E9F6A','birds'],lake:['#94D2E8','#3E8FB8','birds'],mount:['#A3DAF0','#5EA352','clouds'],wedding:['#E8B87A','#8A5A3A','sparkle'],
 hills:['#A8DDF2','#6DB55A','clouds'],light:['#F8DE9A','#D9A84A','sparkle'],upper:['#2E2240','#4A3226','fireflies'],golgotha:['#4E2434','#2E1C22','dust'],tomb:['#FFD3A0','#7FB862','birds'],
 prophecy:['#120E22','#26203C','stars'],temple:['#F2D49A','#B88A54','sparkle'],star:['#22265E','#40367E','stars'],creation:['#0C1630','#22508A','stars'],garden:['#B8E6BA','#3E8A3E','fireflies'],
 flood:['#56687E','#2A5476','rain'],babel:['#ECCB8C','#B88A54','dust'],desert:['#F6D29A','#C98A4E','dust'],tent:['#1A1638','#4A3A2E','stars'],well:['#F2D9A8','#B8925A','birds'],
 ladder:['#1A1534','#2E2654','sparkle'],egypt:['#F6D07C','#C99A54','dust'],passover:['#0C0E24','#1E1A30','stars'],redsea:['#76B8DA','#2E6E9E','birds'],sinai:['#34304A','#5A4A3A','embers'],tabernacle:['#EAD8AC','#A88A5A','sparkle']};
function lsAmb(kind,y0,h,seed){const n={stars:9,fireflies:6,birds:2,clouds:2,rain:12,dust:6,sparkle:5,embers:6}[kind]||0;let s='';
  for(let i=0;i<n;i++){const r=((seed*97+i*53)%100)/100,r2=((seed*31+i*71)%100)/100,x=4+r*92,y=y0+r2*h,d=((i*37)%30)/10;
    s+=kind==='birds'?`<span class="la la-bird" style="left:${x}%;top:${y}px;--d:${d}s"><svg viewBox="0 0 20 8"><path d="M0 6q5-6 10 0 5-6 10 0" stroke="rgba(30,30,40,.6)" stroke-width="1.6" fill="none"/></svg></span>`
     :kind==='clouds'?`<span class="la la-cloud" style="left:${x-10}%;top:${y}px;--d:${d*4}s"></span>`
     :`<span class="la la-${kind}" style="left:${x}%;top:${y}px;--d:${d}s"></span>`}return s}
function paintLandscapes(){
  const maps=$$('#main .sb');let prev=null;
  for(const sb of maps){if(sb.dataset.ls)continue;sb.dataset.ls=1;const beliefs=sb.classList.contains('wm-beliefs');
    const stops=[...sb.querySelectorAll('.sb-stop')].map(st=>{const b=st.querySelector('[data-level]');return {y:parseFloat(st.style.top),x:parseFloat(st.style.left),id:b?+b.dataset.level:null}});
    const NIGHT={hills:'star',river:'ladder',lake:'star',mount:'star',garden:'ladder',desert:'tent',egypt:'tent',well:'tent'};const zones=stops.filter(z=>z.id).map(z=>{let k=LSV[SCENE_OF(z.id)]?SCENE_OF(z.id):'hills';if(beliefs&&NIGHT[k])k=NIGHT[k];return {...z,k}});if(!zones.length)continue;
    const H=sb.offsetHeight;let html='',grad=[];
    if(!beliefs){const first=LSP[zones[0].k];grad.push(`${prev||first[0]} 0px`,`${first[0]} ${Math.max(60,zones[0].y-120)}px`);}
    zones.forEach((z,i)=>{const P=LSP[z.k],top=i===0?0:(zones[i-1].y+z.y)/2,bot=i===zones.length-1?H:(z.y+zones[i+1].y)/2;
      if(!beliefs){grad.push(`${P[0]} ${z.y-70}px`,`${P[1]} ${z.y+10}px`)}
      const left=z.x>=50,vx=left?2:52;
      html+=`<span class="ls-v ${left?'l':'r'}" style="left:${vx}%;top:${z.y-86}px">${'<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">'+LSV[z.k]+'</svg>'}</span>`;
      html+=lsAmb(P[2],top+10,Math.max(60,bot-top-20),z.id+i)});
    if(!beliefs){const last=LSP[zones[zones.length-1].k][1];grad.push(`${last} ${H}px`);prev=last;
      sb.style.background=`linear-gradient(to bottom,${grad.join(',')})`;sb.style.setProperty('--g',last);
      sb.querySelectorAll('.sb-sky,.sb-fade').forEach(e=>e.remove())}
    sb.querySelectorAll('.sb-deco').forEach(e=>e.remove());
    sb.insertAdjacentHTML('afterbegin',`<div class="lsc">${html}</div>`);
  }
  if(!('IntersectionObserver' in window))return $$('#main .sb').forEach(s=>s.classList.add('ls-run'));
  if(paintLandscapes.io)paintLandscapes.io.disconnect();
  const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('ls-run',e.isIntersecting)),{rootMargin:'120px 0px'});
  $$('#main .sb').forEach(s=>io.observe(s));paintLandscapes.io=io}
{const rp4=renderPathPage;renderPathPage=function(){const r=rp4.apply(this,arguments);try{paintLandscapes();if(typeof flowUnits==='function')flowUnits()}catch(e){console.warn('landscape',e)}return r}}

/* ============ LIVELY CHARACTERS: they greet you, lean with your scroll, glance your way and cheer near your lesson ============ */
const CHFX={v:0,last:scrollY,lt:performance.now(),lean:0,look:0,raf:0,io:null,said:new Set(),fanT:0};
const CH_HI=['Shalom!','Welcome, friend!','Peace to you!','Come and see!','Keep going!','Glad you’re here!'];
function chLine(c){const P=PROFILES[c]||{},n=charName(c).split(',')[0];
  const ref=P.said,v=ref&&typeof VERSES!=='undefined'?VERSES[ref]:'';
  if(v){const t=v.replace(/^[“"]|[”"]$/g,'');return `“${t.length>70?t.slice(0,68).replace(/\s\S*$/,'')+'…':t}”<small>${esc(ref)}</small>`}
  return `${CH_HI[(n.length+c.length)%CH_HI.length]} I’m ${esc(n)}.`}
function chGreet(el){if(!motionOK())return;const c=el.dataset.ch;el.classList.remove('greet');void el.offsetWidth;el.classList.add('greet');
  const svg=el.querySelector('svg.cf');if(svg){svg.classList.add('talk');setTimeout(()=>svg.classList.remove('talk'),2100)}
  if(c&&!CHFX.said.has(c)){CHFX.said.add(c);let b=el.querySelector('.wm-say');if(!b){b=document.createElement('span');b.className='wm-say';el.appendChild(b)}
    b.innerHTML=chLine(c);b.classList.remove('out');b.classList.add('in');clearTimeout(b._t);b._t=setTimeout(()=>{b.classList.add('out');b.classList.remove('in')},3600)}
  setTimeout(()=>el.classList.remove('greet'),1900)}
function chTick(){CHFX.raf=0;const now=performance.now(),dt=Math.max(16,now-CHFX.lt),dy=scrollY-CHFX.last;CHFX.last=scrollY;CHFX.lt=now;
  const v=dy/dt;CHFX.v=CHFX.v*.7+v*.3;
  const lean=Math.max(-7,Math.min(7,-CHFX.v*5)),look=Math.max(-1.6,Math.min(1.6,CHFX.v*3));
  const root=document.documentElement;root.style.setProperty('--lean',lean.toFixed(2)+'deg');root.style.setProperty('--look',look.toFixed(2)+'px');
  const vh=innerHeight;for(const el of $$('#main .wm-ch.vis')){const r=el.getBoundingClientRect(),off=(r.top+r.height/2-vh/2)/vh;el.style.setProperty('--py',(off*-14).toFixed(1)+'px')}
  if(Math.abs(CHFX.v)>.02)CHFX.raf=requestAnimationFrame(chTick);else{root.style.setProperty('--lean','0deg');root.style.setProperty('--look','0px')}}
addEventListener('scroll',()=>{if(tab==='learn'&&!CHFX.raf&&motionOK())CHFX.raf=requestAnimationFrame(chTick)},{passive:true});
function chSetup(){
  if(CHFX.io)CHFX.io.disconnect();clearInterval(CHFX.fanT);
  const els=$$('#main .wm-ch');if(!els.length||!('IntersectionObserver' in window))return;
  CHFX.io=new IntersectionObserver(es=>es.forEach(e=>{const el=e.target;el.classList.toggle('vis',e.isIntersecting);
    if(e.isIntersecting&&e.intersectionRatio>.6&&!el._greeted){el._greeted=1;setTimeout(()=>{if(el.classList.contains('vis'))chGreet(el)},250+Math.random()*400)}
    if(!e.isIntersecting)el._greeted=0}),{threshold:[0,.6],rootMargin:'-12% 0px -18% 0px'});
  els.forEach(el=>CHFX.io.observe(el));
  const cur=$('.is-cur');if(cur){const cy=cur.getBoundingClientRect().top;let best=null,bd=1e9;
    for(const el of els){const d=Math.abs(el.getBoundingClientRect().top-cy);if(d<bd){bd=d;best=el}}
    if(best&&bd<320){best.classList.add('fan');CHFX.fanT=setInterval(()=>{if(!best.isConnected){clearInterval(CHFX.fanT);return}
      if(!best.classList.contains('vis')||!motionOK())return;const s=best.querySelector('svg.cf');if(!s)return;s.classList.add('m-cheer');setTimeout(()=>s.classList.remove('m-cheer'),1300)},5200)}}}
{const rp5=renderPathPage;renderPathPage=function(){const r=rp5.apply(this,arguments);try{requestAnimationFrame(chSetup)}catch(e){}return r}}
/* ---- Barley, your trail buddy: waits beside your current lesson ---- */
const BUDDY_LINES=t=>[`Ready for “${t}”?`,`Let’s go! “${t}” is next.`,`Hee-haw! Your next stop: “${t}”.`,`I saved you a spot. “${t}” awaits!`];
function buddySetup(){
  const cur=$('.is-cur');if(!cur)return;const stop=cur.closest('.sb-stop'),sb=cur.closest('.sb');if(!stop||!sb)return;
  const x=parseFloat(stop.style.left),y=parseFloat(stop.style.top),bx=x<=62?Math.min(84,x+28):Math.max(36,x-28);
  const L=levelOf(+cur.dataset.level),t=L?L.title:'your lesson',lines=BUDDY_LINES(t);
  const b=document.createElement('button');b.className='buddy'+(bx<50?' lft':'');b.setAttribute('aria-label','Barley');b.style.left=bx+'%';b.style.top=(y+18)+'px';
  b.innerHTML=`<span class="buddy-fig">${barley('mini-hop','happy')}</span><span class="wm-say buddy-say">${esc(lines[0])}</span>`;sb.appendChild(b);
  let i=0;const say=()=>{const s=b.querySelector('.buddy-say');s.textContent=lines[i++%lines.length];s.classList.remove('out','in');void s.offsetWidth;s.classList.add('in');clearTimeout(s._t);s._t=setTimeout(()=>{s.classList.remove('in');s.classList.add('out')},3800)};
  b.onclick=()=>{SFX.bray?SFX.bray('tap'):SFX.heehaw();const f=b.querySelector('.buddy-fig');f.innerHTML=barley('hop','cheer');say();clearTimeout(b._r);b._r=setTimeout(()=>{f.innerHTML=barley('mini-hop','happy')},1600)};
  if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{b.classList.toggle('vis',e.isIntersecting);if(e.isIntersecting&&!b._hi){b._hi=1;setTimeout(()=>{if(b.classList.contains('vis'))say()},600)}if(!e.isIntersecting)b._hi=0}),{rootMargin:'-15% 0px -20% 0px'});io.observe(b)}
}
{let trotT=0;addEventListener('scroll',()=>{const b=$('.buddy');if(!b||!b.classList.contains('vis')||!motionOK())return;b.classList.add('trot');clearTimeout(trotT);trotT=setTimeout(()=>b.classList.remove('trot'),260)},{passive:true})}
{const rp6=renderPathPage;renderPathPage=function(){const r=rp6.apply(this,arguments);try{buddySetup()}catch(e){console.warn('buddy',e)}return r}}

/* ============ HAPTICS: a feel for every event. Android uses vibration patterns; iPhone (iOS 18+) uses the system switch tick ============ */
const HAP=(()=>{
  const canVib=typeof navigator!=='undefined'&&typeof navigator.vibrate==='function';
  let lab=null,lastTap=0;
  const iosSwitch=typeof HTMLInputElement!=='undefined'&&('switch' in HTMLInputElement.prototype);
  function tick(){try{const l=document.createElement('label');l.ariaHidden='true';l.style.display='none';
    const i=document.createElement('input');i.type='checkbox';i.setAttribute('switch','');l.appendChild(i);
    document.head.appendChild(l);l.click();document.head.removeChild(l)}catch(e){}}
  // [buzz ms, gap ms, buzz ms, ...]; on iPhone each buzz becomes one tick
  const P={tap:[8],select:[10],success:[16,70,26],error:[34,60,34,60,34],coin:[12,50,12],fanfare:[22,60,22,60,22,60,70],heavy:[55],combo:[10,40,10,40,14],bray:[12,45,12,45,24],open:[18]};
  function play(k){if(S.haptics===false)return;const p=P[k];if(!p)return;
    if(k==='tap'){const n=performance.now();if(n-lastTap<90)return;lastTap=n}
    if(canVib){try{navigator.vibrate(p)}catch(e){}return}
    let t=0;for(let i=0;i<p.length;i+=2){i===0?tick():setTimeout(tick,t);t+=p[i]+(p[i+1]||0)}}
  return {play,canVib,iosSwitch,tick};
})();
{const MAP={tap:'tap',correct:'success',wrong:'error',coin:'coin',fanfare:'fanfare',reveal:'heavy',thunk:'heavy',combo:'combo',heehaw:'bray',open:'open'};
  for(const [fn,k] of Object.entries(MAP))if(typeof SFX[fn]==='function'){const f0=SFX[fn];SFX[fn]=function(){HAP.play(k);return f0.apply(this,arguments)}}}
/* setting: Vibration on/off, next to Read questions aloud */
{const lc0=learnerCard;learnerCard=function(){const h=lc0.apply(this,arguments),on=S.haptics!==false;
  return h.slice(0,-6)+`<button class="row lrn-row" id="lrnHap" role="switch" aria-checked="${on}"><span style="flex:1;text-align:left"><b>Vibration</b><small>A little buzz for answers, rewards and taps. On iPhone, buttons give a tick when you open Glean from its website.</small></span><span class="sw ${on?'on':''}"><i></i></span></button></div>`}}
{const bl0=bindLearner;bindLearner=function(){const r=bl0.apply(this,arguments);const b=$('#lrnHap');if(b)b.onclick=()=>{S.haptics=S.haptics===false;save();if(S.haptics!==false)HAP.play('success');SFX.tap();render()};return r}}


/* iPhone haptics (iOS 26.5+): only a finger landing directly on a switch ticks. So tap-only controls carry an
   invisible native switch on top: the tap flips it (tick), and the control's own action runs right after.
   Scroll-heavy things (path stops, characters, cards) stay uncovered, because iOS won't scroll from a switch. */
(function(){
  if((HAP.canVib||!HAP.iosSwitch)&&!/haptest/.test(location.search))return;
  const SEL='.opt,.btn,.tab,.dk-t,.chest-node,.evb-go,.dr-i,.stat,.me-av,.mi,.av-op,.av-sw,.av-cats button,.subtabs button,.seg button,.sbn-main,.sbn-guide,.cb-close,.final-node,.ph-edit,.x,.jump,.chip';
  const arm=root=>{const list=root.matches&&root.matches(SEL)?[root]:[];if(root.querySelectorAll)list.push(...root.querySelectorAll(SEL));
    for(const el of list){if(el.querySelector(':scope>.hap-sw')||el.closest('.answer-line,.bank,.lesson-body .bank,#hapNative'))continue;
      if(getComputedStyle(el).position==='static')el.classList.add('hap-host');
      const s=document.createElement('input');s.type='checkbox';s.setAttribute('switch','');s.className='hap-sw';s.tabIndex=-1;s.setAttribute('aria-hidden','true');el.appendChild(s)}};
  new MutationObserver(ms=>{if(S.haptics===false)return;for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1)arm(n)}).observe(document.body,{childList:true,subtree:true});
  arm(document.body);
  document.addEventListener('click',e=>{const s=e.target;if(!(s instanceof HTMLInputElement)||!s.classList.contains('hap-sw'))return;
    e.stopImmediatePropagation();e.stopPropagation();const host=s.parentElement;
    if(!host||host.disabled||host.closest('[disabled]'))return;
    setTimeout(()=>{if(host.isConnected)host.click()},0)},true);
  HAP.overlay=true;
})();

