/* ============ GSAP EFFECTS: Barley trots to your next lesson; the Red Sea parts as you scroll ============ */
const GFX={ok:()=>typeof gsap!=='undefined'&&motionOK(),trig:[]};
if(typeof gsap!=='undefined'&&typeof ScrollTrigger!=='undefined')gsap.registerPlugin(ScrollTrigger);
/* the Red Sea vignette, rebuilt so each wall can move on its own */
LSV.redsea=`<g class="rs-l"><path d="M-40 120V30q10-6 20 0t20 0 20 0 20 0 14 4l6 86z" fill="#2E7AB8"/><path class="ls-wave" d="M-40 36q10-6 20 0t20 0 20 0 20 0 14 4" stroke="#CDEBFA" stroke-width="2.2" fill="none"/><path class="ls-wave d2" d="M-38 60q10-4 18 0t18 0 18 0 18 0" stroke="#9FD0F0" stroke-width="1.6" fill="none"/><g class="rs-spray" fill="#E8F6FF"><circle cx="58" cy="30" r="2.4"/><circle cx="54" cy="24" r="1.6"/><circle cx="60" cy="40" r="1.4"/></g></g>
 <g class="rs-r"><path d="M200 120V30q-10-6-20 0t-20 0-20 0-20 0-14 4l-6 86z" fill="#2E7AB8"/><path class="ls-wave" d="M200 36q-10-6-20 0t-20 0-20 0-20 0-14 4" stroke="#CDEBFA" stroke-width="2.2" fill="none"/><path class="ls-wave d2" d="M198 60q-10-4-18 0t-18 0-18 0-18 0" stroke="#9FD0F0" stroke-width="1.6" fill="none"/><g class="rs-spray" fill="#E8F6FF"><circle cx="102" cy="30" r="2.4"/><circle cx="106" cy="24" r="1.6"/><circle cx="100" cy="40" r="1.4"/></g></g>
 <path class="rs-path" d="M60 120l6-86h28l6 86z" fill="#D9B98A"/><g class="rs-fire"><g class="ls-flick"><path d="M80 34q-8-12 0-30 8 18 0 30z" fill="#FF8A2E"/><path d="M80 32q-4-8 0-18 4 10 0 18z" fill="#FFE38A"/></g></g>`;
function gfxRedSea(){
  GFX.trig.forEach(t=>t.kill());GFX.trig=[];
  if(!GFX.ok()||typeof ScrollTrigger==='undefined')return;
  for(const v of $$('#main .ls-v')){const L=v.querySelector('.rs-l'),R=v.querySelector('.rs-r');if(!L||!R)continue;
    v.classList.add('rs-host');
    const tl=gsap.timeline({scrollTrigger:{trigger:v,start:'top 88%',end:'center 42%',scrub:.8}});
    tl.fromTo(L,{x:34},{x:-6,ease:'power2.inOut'},0)
      .fromTo(R,{x:-34},{x:6,ease:'power2.inOut'},0)
      .fromTo(v.querySelector('.rs-path'),{scaleX:.15,opacity:.2,transformOrigin:'50% 100%'},{scaleX:1,opacity:1,ease:'power1.out'},.1)
      .fromTo(v.querySelector('.rs-fire'),{opacity:0,y:10},{opacity:1,y:0,ease:'back.out(2)'},.45)
      .fromTo(v.querySelectorAll('.rs-spray circle'),{opacity:0,y:6},{opacity:1,y:-4,stagger:.05,ease:'power1.out'},.2);
    GFX.trig.push(tl.scrollTrigger)}
  ScrollTrigger.refresh()}
/* Barley's trot: follow the trail from the lesson you just finished to your next one */
function trailPoint(a,b,t){const m=(a.y+b.y)/2,u=1-t;
  return {x:u*u*u*a.x+3*u*u*t*a.x+3*u*t*t*b.x+t*t*t*b.x,y:u*u*u*a.y+3*u*u*t*m+3*u*t*t*m+t*t*t*b.y}}
function gfxTrot(fromId){
  const b=$('.buddy'),cur=$('.is-cur');if(!b||!cur||!GFX.ok())return;
  const fromBtn=$(`#main .sb [data-level="${fromId}"]`);if(!fromBtn)return;
  const fs=fromBtn.closest('.sb-stop'),ts=cur.closest('.sb-stop');if(!fs||!ts||fs.closest('.sb')!==ts.closest('.sb'))return;
  const a={x:parseFloat(fs.style.left),y:parseFloat(fs.style.top)},z={x:parseFloat(ts.style.left),y:parseFloat(ts.style.top)};
  const end={x:parseFloat(b.style.left),y:parseFloat(b.style.top)},fig=b.querySelector('.buddy-fig'),say=b.querySelector('.buddy-say');
  const p={t:0};b._hi=1;if(say){say.classList.remove('in');say.style.opacity='0'}
  const place=(x,y)=>{b.style.left=x+'%';b.style.top=y+'px'};place(a.x,a.y+40);b.classList.add('trotting');
  const tl=gsap.timeline({delay:.55});
  tl.fromTo(b,{scale:.2,opacity:0},{scale:1,opacity:1,duration:.35,ease:'back.out(2.5)'})
    .to(p,{t:1,duration:1.6,ease:'power1.inOut',onUpdate(){const q=trailPoint({x:a.x,y:a.y+40},{x:z.x,y:z.y+40},p.t);place(q.x,q.y)}})
    .to(fig,{y:-9,duration:.13,repeat:11,yoyo:true,ease:'sine.inOut'},'<')
    .to(fig,{rotation:(z.x>a.x?6:-6),duration:.2,ease:'sine.out'},'<')
    .to(p,{t:0,duration:.01})
    .to(b,{left:end.x+'%',top:end.y+'px',duration:.45,ease:'back.out(1.6)'})
    .to(fig,{y:-18,rotation:0,duration:.22,ease:'power2.out'},'<')
    .to(fig,{y:0,duration:.45,ease:BOUNCE()})
    .add(()=>{b.classList.remove('trotting');gsap.set(fig,{clearProps:'transform'});if(say){say.style.opacity='';const L=levelOf(+cur.dataset.level);say.textContent=`Made it! Next up: “${L?L.title:'your lesson'}”.`;say.classList.remove('out');void say.offsetWidth;say.classList.add('in');setTimeout(()=>{say.classList.remove('in');say.classList.add('out')},3800)}SFX.heehaw&&SFX.heehaw()});
}
{const rp7=renderPathPage;renderPathPage=function(){const jd=justDone;const r=rp7.apply(this,arguments);
  try{requestAnimationFrame(()=>{gfxRedSea();if(jd)gfxTrot(jd)})}catch(e){console.warn('gsapfx',e)}return r}}

/* ============ GSAP II: gold trail, scroll scenes, walk-ins, flying word tiles, lesson celebration, verse reveals ============ */
if(typeof gsap!=='undefined'){try{const pl=[typeof DrawSVGPlugin!=='undefined'&&DrawSVGPlugin,typeof SplitText!=='undefined'&&SplitText,typeof CustomEase!=='undefined'&&CustomEase,typeof CustomBounce!=='undefined'&&CustomBounce].filter(Boolean);gsap.registerPlugin(...pl);
  if(typeof CustomBounce!=='undefined')CustomBounce.create('barleyBounce',{strength:.55,squash:2.2,squashID:'barleyBounce-squash'})}catch(e){console.warn('gsap plugins',e)}}
const BOUNCE=()=>(typeof CustomBounce!=='undefined'?'barleyBounce':'bounce.out');

/* ---- scene parts that move with scroll ---- */
LSV.tomb=LSV.tomb.replace('<circle cx="118" cy="40" r="14" fill="#FFF0C8"/>','<circle class="sc-sun" cx="118" cy="40" r="14" fill="#FFF0C8"/>').replace('<circle cx="92" cy="92" r="16"','<circle class="sc-stone" cx="92" cy="92" r="16"');
LSV.nativity=LSV.nativity.replace('<g class="ls-rays">','<g class="sc-star"><g class="ls-rays">').replace('fill="#FFF3C4"/>','fill="#FFF3C4"/></g>');
{const f=LSV.flood,i=f.indexOf('<path d="M70 20'),j=f.indexOf('<g class="ls-bob">');LSV.flood=f.slice(0,i)+'<g class="sc-rainbow">'+f.slice(i,j)+'</g>'+f.slice(j).replace('<path class="ls-flow"','<g class="sc-water"><path class="ls-flow"').replace(/(<path class="ls-flow"[^>]*\/>)/,'$1</g>')}
LSV.babel=`<path d="M0 104h160v16H0z" fill="#B88A54"/>${[['M36 104l8-20h72l8 20z',0],['M46 84l6-18h56l6 18z',1],['M56 66l5-16h38l5 16z',2],['M64 50l4-14h24l4 14z',3],['M71 36l3-12h12l3 12z',4]].map(([d,i])=>`<path class="sc-tier" data-i="${i}" d="${d}" fill="#D9B070" stroke="#A8804A" stroke-width="1.5"/>`).join('')}
 <path class="sc-crane" d="M100 52v-20M104 34h-10" stroke="#7A5232" stroke-width="1.5"/><g class="ls-drift"><ellipse cx="120" cy="22" rx="24" ry="6" fill="#fff" opacity=".7"/></g>`;
LSV.ladder=LSV.ladder+`<g class="sc-angels">${[[73,104],[84,104],[79,104]].map(([x,y],i)=>`<g class="sc-angel" data-i="${i}"><circle cx="${x}" cy="${y}" r="3" fill="#FFFBEA"/><path d="M${x-5} ${y-1}q5-4 5 0 0-4 5 0" stroke="#FFF3C4" stroke-width="1.2" fill="none"/></g>`).join('')}</g>`;
LSV.tabernacle=LSV.tabernacle.replace('<g class="ls-drift2">','<g class="sc-cloud"><g class="ls-drift2">').replace('r="8"/></g></g>','r="8"/></g></g></g>').replace('<circle class="ls-glow" cx="80" cy="44" r="18"','<circle class="sc-glory" cx="80" cy="44" r="18"');
const SCENES=[
 ['.sc-stone',(v,tl)=>{tl.fromTo(v.querySelector('.sc-stone'),{x:-38,rotation:-300,transformOrigin:'50% 50%'},{x:0,rotation:0,ease:'power2.out'},0).fromTo(v.querySelector('.sc-sun'),{y:34,opacity:.3},{y:0,opacity:1,ease:'power1.out'},.15)}],
 ['.sc-star',(v,tl)=>{tl.fromTo(v.querySelector('.sc-star'),{y:46,opacity:.15},{y:0,opacity:1,ease:'power2.out'},0)}],
 ['.sc-rainbow',(v,tl)=>{tl.fromTo(v.querySelector('.sc-water'),{y:-16},{y:6,ease:'power1.inOut'},0);const arcs=v.querySelectorAll('.sc-rainbow path');
   if(typeof DrawSVGPlugin!=='undefined')tl.fromTo(arcs,{drawSVG:'0%'},{drawSVG:'100%',stagger:.08,ease:'power1.inOut'},.25);else tl.fromTo(arcs,{opacity:0},{opacity:.6,stagger:.08},.25)}],
 ['.sc-tier',(v,tl)=>{tl.fromTo(v.querySelectorAll('.sc-tier'),{scaleY:0,opacity:0,transformOrigin:'50% 100%'},{scaleY:1,opacity:1,stagger:.14,ease:'back.out(1.8)'},0).fromTo(v.querySelector('.sc-crane'),{opacity:0},{opacity:1},.6)}],
 ['.sc-angels',(v,tl)=>{v.querySelectorAll('.sc-angel').forEach((a,i)=>tl.fromTo(a,{y:0,opacity:0},{y:-90+i*8,opacity:1,ease:'none'},i*.12))}],
 ['.sc-cloud',(v,tl)=>{tl.fromTo(v.querySelector('.sc-cloud'),{scale:.25,opacity:0,y:20,transformOrigin:'50% 100%'},{scale:1,opacity:1,y:0,ease:'power2.out'},0).fromTo(v.querySelector('.sc-glory'),{opacity:0,scale:.4,transformOrigin:'50% 50%'},{opacity:.5,scale:1.2,ease:'power1.out'},.3)}]];
function gfxScenes(){
  if(!GFX.ok()||typeof ScrollTrigger==='undefined')return;
  for(const v of $$('#main .ls-v'))for(const [sel,fn] of SCENES){if(!v.querySelector(sel))continue;
    const tl=gsap.timeline({scrollTrigger:{trigger:v,start:'top 88%',end:'center 42%',scrub:.8}});fn(v,tl);GFX.trig.push(tl.scrollTrigger)}
  /* characters walk in the first time you scroll to them */
  for(const ch of $$('#main .wm-ch')){const svg=ch.querySelector('svg');if(!svg)continue;const fromLeft=parseFloat(ch.style.left)<50;
    const st=ScrollTrigger.create({trigger:ch,start:'top 92%',once:true,onEnter:()=>{
      gsap.timeline().fromTo(ch,{marginLeft:fromLeft?-70:70,opacity:0},{marginLeft:0,opacity:1,duration:1.1,ease:'power1.out'})
       .fromTo(svg,{y:0},{y:-7,duration:.14,repeat:7,yoyo:true,ease:'sine.inOut'},0)
       .set(svg,{clearProps:'transform'})}});GFX.trig.push(st)}
  ScrollTrigger.refresh()}

/* ---- the trail inks in gold up to your last finished lesson ---- */
function gfxTrail(justId){
  for(const sb of $$('#main .sb')){const svg=sb.querySelector('.sb-road'),base=svg&&svg.querySelector('path');if(!base||svg.querySelector('.trail-gold'))continue;
    const stops=[...sb.querySelectorAll('.sb-stop')].map(s=>({y:parseFloat(s.style.top),b:s.querySelector('[data-level]')}));
    let lastY=null,prevY=null,justHere=false;
    for(const s of stops)if(s.b&&s.b.classList.contains('done')){prevY=lastY;lastY=s.y;justHere=justId&&+s.b.dataset.level===justId}
    if(lastY==null)continue;
    const g=document.createElementNS('http://www.w3.org/2000/svg','path');g.setAttribute('d',base.getAttribute('d'));g.setAttribute('class','trail-gold');g.setAttribute('fill','none');g.setAttribute('vector-effect','non-scaling-stroke');svg.appendChild(g);
    const L=g.getTotalLength(),lenAt=y=>{let lo=0,hi=L;for(let i=0;i<24;i++){const m=(lo+hi)/2;if(g.getPointAtLength(m).y<y)lo=m;else hi=m}return hi};
    const to=lenAt(lastY)/L*100,from=justHere?(prevY!=null?lenAt(prevY)/L*100:0):to;
    if(typeof DrawSVGPlugin!=='undefined')gsap.fromTo(g,{drawSVG:`0% ${from}%`},{drawSVG:`0% ${to}%`,duration:justHere&&motionOK()?1.3:0,delay:justHere?.35:0,ease:'power2.inOut'});
    else{g.style.strokeDasharray=`${L} ${L}`;g.style.strokeDashoffset=String(L*(1-to/100))}}}

{const rp8=renderPathPage;renderPathPage=function(){const jd=justDone;const r=rp8.apply(this,arguments);
  try{requestAnimationFrame(()=>{gfxScenes();gfxTrail(jd)})}catch(e){console.warn('fx2',e)}return r}}

/* ---- word tiles glide into place (verse ordering) ---- */
{let snap=null;
  const take=()=>{const m=new Map();for(const c of $$('#al .chip, #bk .chip'))if(!c.classList.contains('used'))m.set(c.dataset.n,c.getBoundingClientRect());const gh=$('.drag-ghost');if(gh)m.set('ghost',gh.getBoundingClientRect());return m};
  const glide=()=>{if(!snap||!GFX.ok())return;const old=snap;snap=null;
    requestAnimationFrame(()=>{for(const c of $$('#al .chip')){const n=c.dataset.n,r=c.getBoundingClientRect(),o=old.get('ghost')&&!old.has(n)?old.get('ghost'):old.get(n);if(!o)continue;
      const dx=o.left-r.left,dy=o.top-r.top;if(Math.abs(dx)+Math.abs(dy)<2)continue;
      gsap.fromTo(c,{x:dx,y:dy,scale:old.get('ghost')?1.08:1},{x:0,y:0,scale:1,duration:.45,ease:'back.out(1.7)',clearProps:'transform'})}
      for(const c of $$('#bk .chip:not(.used)')){const o=old.get(c.dataset.n);if(o)continue;gsap.fromTo(c,{scale:.6,opacity:0},{scale:1,opacity:1,duration:.3,ease:'back.out(2)',clearProps:'transform,opacity'})}})};
  document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#al .chip, #bk .chip')){snap=take();setTimeout(glide,0)}},true);
  document.addEventListener('pointerup',e=>{if($('.drag-ghost')){snap=take();setTimeout(glide,0);if(typeof SND!=='undefined')SND.play('drop')}},true)}

/* ---- lesson complete: a choreographed celebration ---- */
function gfxCelebrate(root){
  if(!GFX.ok()||root._cel)return;root._cel=1;
  const m=$('.mascot',root),h=$('h1',root),tiles=$$('.res',root),bub=$('.bubble',root),goal=$('#goalbar',root),xpTile=tiles[0];
  const tl=gsap.timeline();
  if(m)tl.from(m,{y:-60,scale:.6,opacity:0,duration:.8,ease:BOUNCE()},0);
  if(bub)tl.from(bub,{scale:.4,opacity:0,transformOrigin:'50% 100%',duration:.4,ease:'back.out(2)'},.35);
  if(h)tl.from(h,{scale:.5,opacity:0,duration:.5,ease:'back.out(2.2)'},.45);
  if(tiles.length)tl.from(tiles,{y:36,opacity:0,scale:.85,stagger:.13,duration:.5,ease:'back.out(1.8)'},.65);
  if(goal)tl.from(goal,{opacity:0,y:16,duration:.4},1.05);
  /* sparks burst from the XP tile and stream into the daily goal bar */
  tl.add(()=>{if(!xpTile)return;const a=xpTile.getBoundingClientRect(),b=(goal||xpTile).getBoundingClientRect();
    for(let i=0;i<14;i++){const s=document.createElement('i');s.className='cel-spark';document.body.appendChild(s);
      const ang=Math.random()*Math.PI*2,r=40+Math.random()*50,x0=a.left+a.width/2,y0=a.top+a.height/2;
      gsap.timeline({onComplete:()=>s.remove()}).set(s,{x:x0,y:y0,scale:.4})
        .to(s,{x:x0+Math.cos(ang)*r,y:y0+Math.sin(ang)*r,scale:1,duration:.35,ease:'power2.out'})
        .to(s,{x:b.left+b.width*(.2+Math.random()*.6),y:b.top+b.height/2,scale:.3,opacity:.2,duration:.55,ease:'power2.in',delay:i*.025})}},1.2);
}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
  const rt=n.matches&&n.matches('.res-tiles')?n:n.querySelector&&n.querySelector('.res-tiles');if(rt){const c=rt.closest('.center');if(c)gfxCelebrate(c)}
  const ps=n.matches&&n.matches('.passage')?[n]:n.querySelectorAll?[...n.querySelectorAll('.passage')]:[];ps.forEach(gfxReveal)}}).observe(document.body,{childList:true,subtree:true});

/* ---- Scripture passages appear word by word ---- */
function gfxReveal(el){if(!GFX.ok()||typeof SplitText==='undefined'||el._rev)return;el._rev=1;
  requestAnimationFrame(()=>{try{const sp=SplitText.create(el,{type:'words'}),w=sp.words;if(!w.length)return;
    gsap.from(w,{opacity:0,y:6,duration:.35,ease:'power1.out',stagger:Math.min(.035,1.4/w.length),onComplete:()=>sp.revert()})}catch(e){}})}

/* ---- Barley: softer expression changes and squashier landings ---- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('.buddy');if(!b||!GFX.ok())return;
  setTimeout(()=>{const f=b.querySelector('.buddy-fig');if(!f)return;gsap.fromTo(f,{scaleX:1.25,scaleY:.7,transformOrigin:'50% 100%'},{scaleX:1,scaleY:1,duration:.7,ease:BOUNCE(),clearProps:'transform'})},10)},true);

/* ============ HELPERS: progress transfer, reminders, verse tools, word explainer, readability, sounds, offline ============ */
const inFrameNow=()=>{try{return window.top!==window.self}catch(e){return true}};
const SITE_URL='https://benskylineclean.github.io/glean/';

/* ---- interface sounds (Kenney, CC0) ---- */
const SND=(()=>{let ctx=null;const buf={},want=['click','select','open','close','switch','drop'];let loading=null;
  function load(){if(loading)return loading;try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)()}catch(e){return Promise.resolve()}
    loading=Promise.all(want.map(n=>fetch('sfx/'+n+'.mp4').then(r=>r.ok?r.arrayBuffer():null).then(a=>a&&new Promise(res=>ctx.decodeAudioData(a,b=>{buf[n]=b;res()},()=>res()))).catch(()=>{})));return loading}
  function play(n,vol=.55){if(typeof SFX!=='undefined'&&SFX.isOn&&!SFX.isOn())return false;if(!buf[n]||!ctx)return false;
    try{if(ctx.state==='suspended')ctx.resume();const s=ctx.createBufferSource(),g=ctx.createGain();g.gain.value=vol;s.buffer=buf[n];s.connect(g).connect(ctx.destination);s.start()}catch(e){return false}return true}
  addEventListener('pointerdown',()=>load(),{once:true,capture:true});
  return {play,load}})();
{const t0=SFX.tap;SFX.tap=function(){if(SND.play('click',.5))return;return t0.apply(this,arguments)}}
{const sh0=sheet,cs0=closeSheet;sheet=function(){SND.play('open',.35);return sh0.apply(this,arguments)};closeSheet=function(){if($('.scrim:not(.closing)'))SND.play('close',.3);return cs0.apply(this,arguments)}}
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[role="switch"],.seg button,.sw'))SND.play('switch',.45)},true);

/* ---- readability: text size and an easy-read font (saved on this device) ---- */
const RD_KEY='barley-read';
const rdGet=()=>{try{return Object.assign({size:1,font:false},JSON.parse(localStorage.getItem(RD_KEY)||'{}'))}catch(e){return {size:1,font:false}}};
function rdApply(){const r=rdGet();document.body.style.zoom=r.size===1?'':String(r.size);
  if(r.font&&!document.getElementById('rdFont')){const l=document.createElement('link');l.id='rdFont';l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible:wght@400;700&display=swap';document.head.appendChild(l)}
  document.documentElement.classList.toggle('easy-font',!!r.font)}
rdApply();

/* ---- progress transfer: one code carries everyone's progress on this device ---- */
const b64u=u8=>{let s='';for(let i=0;i<u8.length;i+=8192)s+=String.fromCharCode.apply(null,u8.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')};
const ub64u=s=>{s=s.replace(/-/g,'+').replace(/_/g,'/');while(s.length%4)s+='=';const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return u};
async function packProgress(){save();const fam=famLoad(),states={};
  for(const m of fam.list){try{states[m.key]=m.key===KEY?S:JSON.parse(localStorage.getItem(m.key)||'null')}catch(e){}}
  const bytes=new TextEncoder().encode(JSON.stringify({app:'barley',v:1,at:Date.now(),fam,states}));
  if('CompressionStream' in window){const z=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer());return 'BRLY1.'+b64u(z)}
  return 'BRLY0.'+b64u(bytes)}
async function unpackProgress(code){code=(code||'').trim().replace(/\s+/g,'');const m=code.match(/^BRLY([01])\.(.+)$/);if(!m)throw new Error('That doesn’t look like a Glean code.');
  let u=ub64u(m[2]);if(m[1]==='1'){if(!('DecompressionStream' in window))throw new Error('This browser can’t open compressed codes.');u=new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())}
  const d=JSON.parse(new TextDecoder().decode(u));if(d.app!=='barley'||!d.fam||!d.states)throw new Error('That code isn’t from Glean.');return d}
function transferCard(){return `<div class="panel xfer"><span class="label" style="margin:0">Move your progress</span>
  <p class="sub" style="margin:6px 0 10px;font-size:14px">Glean saves on each device and website separately. Copy a code here, then paste it into Glean on your other phone or copy (like the website at benskylineclean.github.io/glean).</p>
  <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small" id="xfCopy">Copy my progress code</button><button class="btn ghost small" id="xfPaste">Paste a code</button></div></div>`}
function bindTransfer(){
  const c=$('#xfCopy');if(c)c.onclick=async()=>{SFX.tap();let code;try{code=await packProgress()}catch(e){return toast('Couldn’t make a code on this device.')}
    let qr='';if(code.length<=2300&&typeof qrcode!=='undefined'){try{const q=qrcode(0,'L');q.addData(code);q.make();qr=q.createSvgTag({cellSize:3,margin:2,scalable:true})}catch(e){}}
    sheet(`<span class="label">Your progress code</span><h2 style="margin:2px 0 6px">Copy, then paste it on the other copy</h2>
      <p class="sub" style="margin:0 0 10px;font-size:14px">It holds everyone’s progress on this device: streaks, lessons, verses, cards and characters.</p>
      ${qr?`<div class="xf-qr">${qr}</div><p class="sub" style="margin:4px 0 10px;font-size:13px;text-align:center">Or scan this with the other phone’s camera… then paste.</p>`:''}
      <textarea class="field xf-code" id="xfCode" readonly rows="4">${esc(code)}</textarea>
      <div class="list" style="margin-top:10px"><button class="btn block" id="xfDo">Copy code</button><button class="btn ghost block" data-close>Done</button></div>`,
     sc=>{$('#xfDo',sc).onclick=()=>{const ta=$('#xfCode',sc);const done=()=>toast('Copied! Now paste it into Glean on the other copy.');
       if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(done,()=>{ta.select();toast('Press and hold the code to copy it.')});else{ta.select();toast('Press and hold the code to copy it.')}}})};
  const p=$('#xfPaste');if(p)p.onclick=()=>{SFX.tap();sheet(`<span class="label">Load progress</span><h2 style="margin:2px 0 6px">Paste your Glean code</h2>
      <p class="sub" style="margin:0 0 10px;font-size:14px">This replaces the progress on this copy with the progress in the code.</p>
      <textarea class="field xf-code" id="xfIn" rows="5" placeholder="BRLY1.…"></textarea><p class="cc-msg" id="xfMsg"></p>
      <div class="list" style="margin-top:10px"><button class="btn block" id="xfLoad">Load this progress</button><button class="btn ghost block" data-close>Cancel</button></div>`,
     sc=>{$('#xfLoad',sc).onclick=async()=>{const msg=$('#xfMsg',sc);let d;try{d=await unpackProgress($('#xfIn',sc).value)}catch(e){msg.textContent=e.message||'That code didn’t work.';return}
       const names=d.fam.list.map(m=>m.name).join(', ');const b=$('#xfLoad',sc);
       if(!b.dataset.sure){b.dataset.sure=1;b.textContent='Yes, replace this copy’s progress';msg.textContent=`Found progress for: ${names}. Tap again to replace what’s here.`;return}
       try{for(const [k,v] of Object.entries(d.states))if(v)localStorage.setItem(k,JSON.stringify(v));localStorage.setItem(FAM_KEY,JSON.stringify(d.fam))}catch(e){msg.textContent='This browser wouldn’t save it.';return}
       toast('Progress loaded!');setTimeout(()=>location.reload(),600)}})};
}

/* ---- daily reminder: add a repeating event to your calendar ---- */
function reminderCard(){const t=(S.remind||'19:30');return `<div class="panel rmd"><span class="label" style="margin:0">Daily reminder</span>
  <p class="sub" style="margin:6px 0 10px;font-size:14px">Add a daily calendar alert so you never lose your streak.</p>
  <div class="row" style="gap:8px;flex-wrap:wrap;align-items:center"><input type="time" class="field" id="rmTime" value="${t}" style="width:auto;padding:8px 10px"><button class="btn small" id="rmApple">Apple Calendar</button><a class="btn ghost small" id="rmGoogle" target="_blank" rel="noopener" href="#">Google Calendar</a></div></div>`}
function bindReminder(){const ti=$('#rmTime');if(!ti)return;
  const upd=()=>{S.remind=ti.value||'19:30';save();const [hh,mm]=S.remind.split(':').map(Number),d=new Date();d.setHours(hh,mm,0,0);if(d<new Date())d.setDate(d.getDate()+1);
    const f=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,''),e=new Date(d.getTime()+10*60000);
    $('#rmGoogle').href='https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent('Glean: time for today’s lesson')+'&details='+encodeURIComponent('Keep your streak going: '+SITE_URL)+'&dates='+f(d)+'/'+f(e)+'&recur='+encodeURIComponent('RRULE:FREQ=DAILY');return {d,e,f}};
  ti.onchange=upd;upd();
  $('#rmApple').onclick=()=>{SFX.tap();const {d,e,f}=upd();
    const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Glean//Reminder//EN','BEGIN:VEVENT','UID:barley-daily@barley','DTSTAMP:'+f(new Date()),'DTSTART:'+f(d),'DTEND:'+f(e),'RRULE:FREQ=DAILY','SUMMARY:Glean: time for today’s lesson','DESCRIPTION:Keep your streak going! '+SITE_URL,'URL:'+SITE_URL,'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:Glean lesson time','TRIGGER:PT0M','END:VALARM','END:VEVENT','END:VCALENDAR'].join('\r\n');
    if(inFrameNow())return toast('Open Glean’s website to add it to Apple Calendar, or use Google Calendar here.');
    const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([ics],{type:'text/calendar'}));a.download='barley-reminder.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},4000);toast('Open the file to add the daily reminder.')}}

/* ---- readability settings card ---- */
function readCard(){const r=rdGet();return `<div class="panel rdc"><span class="label" style="margin:0">Reading</span>
  <div class="seg rd-size" role="radiogroup" aria-label="Text size" style="grid-template-columns:repeat(4,1fr);margin:10px 0">${[[.9,'Small'],[1,'Normal'],[1.12,'Large'],[1.25,'Largest']].map(([v,l])=>`<button class="${r.size===v?'on':''}" data-rd="${v}" role="radio" aria-checked="${r.size===v}">${l}</button>`).join('')}</div>
  <button class="row lrn-row" id="rdFontBtn" role="switch" aria-checked="${r.font}"><span style="flex:1;text-align:left"><b>Easy-read font</b><small>A font designed for low vision and dyslexia, with letters that are hard to mix up.</small></span><span class="sw ${r.font?'on':''}"><i></i></span></button></div>`}
function bindRead(){$$('[data-rd]').forEach(b=>b.onclick=()=>{const r=rdGet();r.size=+b.dataset.rd;try{localStorage.setItem(RD_KEY,JSON.stringify(r))}catch(e){}rdApply();render()});
  const f=$('#rdFontBtn');if(f)f.onclick=()=>{const r=rdGet();r.font=!r.font;try{localStorage.setItem(RD_KEY,JSON.stringify(r))}catch(e){}rdApply();render()}}

{const rp=renderProfile;renderProfile=function(){const r=rp.apply(this,arguments);try{const g=$('#main .lrn');const anchor=g||$('#main .grid2');
  if(anchor){anchor.insertAdjacentHTML('afterend',readCard()+reminderCard()+transferCard());bindRead();bindReminder();bindTransfer()}}catch(e){console.warn('helpers',e)}return r}}

/* ---- Bible dictionary (Easton’s, 1897, public domain) and tap-to-explain words ---- */
let EASTON=null;const eastonLoad=()=>EASTON?Promise.resolve(EASTON):fetch('data/easton.json').then(r=>r.json()).then(d=>EASTON=d);
const GL_TERMS=['covenant','Messiah','Pharisees','Pharisee','Sadducees','scribes','Sabbath','Passover','tabernacle','temple','ark','altar','sacrifice','atonement','redemption','repentance','righteousness','justification','sanctification','grace','faith','gospel','apostle','disciple','prophet','priest','high priest','Levite','circumcision','manna','Pentecost','synagogue','Sanhedrin','parable','baptism','resurrection','salvation','sin','Gentiles','Gentile','Israel','Zion','Jerusalem','Bethlehem','Galilee','Egypt','Sinai','Pharaoh','Moses','Abraham','Jacob','Joseph','David','Elijah','Isaiah','incarnation','Trinity','angel','Satan','heaven','hell','prophecy','psalm','law','mercy seat','veil','lamb','shepherd','Savior','Lord','Christ','cross','crucifixion','tomb','Galilee','Jordan','Nazareth','Samaria','Samaritans','Samaritan','tax collector','publican','leper','leprosy','Magi','Herod','Pilate','Caesar','Rome','Babylon','exile','idol','idolatry','worship','prayer','blessing','glory','holy','holiness','Spirit','Holy Spirit','Word','kingdom of God','kingdom of heaven','eternal life'];
const GL_ALIAS={'Pharisees':'Pharisee','Gentiles':'Gentile','Samaritans':'Samaritan','scribes':'Scribe','Holy Spirit':'Holy Ghost','Spirit':'Holy Ghost','kingdom of God':'Kingdom of God','kingdom of heaven':'Kingdom of heaven','tax collector':'Publican','Savior':'Saviour','leprosy':'Leprosy','Trinity':'Trinity','crucifixion':'Crucifixion','eternal life':'Life','high priest':'High priest','mercy seat':'Mercy-seat','Magi':'Magi','incarnation':'Incarnation','idolatry':'Idolatry','Word':'Word'};
const GL_RE=new RegExp('\\b('+GL_TERMS.slice().sort((a,b)=>b.length-a.length).map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b');
function eastonFind(t){if(!EASTON)return null;const cand=[GL_ALIAS[t],t,t[0].toUpperCase()+t.slice(1),t.replace(/s$/,''),t[0].toUpperCase()+t.slice(1).replace(/s$/,'')].filter(Boolean);
  for(const c of cand)if(EASTON[c])return [c,EASTON[c]];const lc=t.toLowerCase();const k=Object.keys(EASTON).find(k=>k.toLowerCase()===lc);return k?[k,EASTON[k]]:null}
function glossSheet(t){eastonLoad().then(()=>{const f=eastonFind(t);if(!f)return toast('No dictionary entry for “'+t+'”.');const [k,d]=f;const short=d.length>520?d.slice(0,520).replace(/\s\S*$/,'')+'…':d;
  sheet(`<span class="label">Bible dictionary</span><h2 style="margin:2px 0 8px">${esc(k)}</h2><p class="gl-def" id="glDef">${esc(short).replace(/\n\n/g,'<br><br>')}</p>
    ${d.length>520?'<button class="btn ghost small" id="glMore">Read more</button>':''}<p class="sub" style="margin:12px 0 0;font-size:12px">From Easton’s Bible Dictionary (1897).</p><button class="btn block" data-close style="margin-top:12px">Got it</button>`,
   sc=>{const m=$('#glMore',sc);if(m)m.onclick=()=>{$('#glDef',sc).innerHTML=esc(d).replace(/\n\n/g,'<br><br>');m.remove()}})}).catch(()=>toast('The dictionary needs an internet connection the first time.'))}
function glossify(root){if(root._gl)return;root._gl=1;const seen=new Set();
  const walk=n=>{if(n.nodeType===3){const m=n.nodeValue.match(GL_RE);if(!m)return;if(seen.has(m[1].toLowerCase())){const rest=n.splitText(m.index+m[1].length);walk(rest);return}seen.add(m[1].toLowerCase());
      const i=m.index,a=n.splitText(i);a.splitText(m[1].length);const b=document.createElement('button');b.className='gl';b.type='button';b.textContent=a.nodeValue;b.dataset.term=m[1];a.replaceWith(b);if(b.nextSibling)walk(b.nextSibling);return}
    if(n.nodeType===1&&!n.matches('button,.opt,.chip,.slot,input,textarea,.gl'))[...n.childNodes].forEach(walk)};walk(root)}
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('button.gl:not(.gl-place)');if(!g)return;e.preventDefault();e.stopPropagation();SFX.tap();glossSheet(g.dataset.term)},true);
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes){if(n.nodeType!==1)continue;
  const els=n.matches&&n.matches('.passage,.fb-ex,.lc-why p,.obj-card p,.lc-note')?[n]:n.querySelectorAll?[...n.querySelectorAll('#lesson .passage,#lesson .fb-ex,#lesson .lc-why p,#lesson .obj-card p,#lesson .lc-note,.j-body .sub')]:[];
  els.forEach(el=>{if(el.closest('#lesson,.j-body'))setTimeout(()=>glossify(el),60)})}}).observe(document.body,{childList:true,subtree:true});
function dictSheet(){eastonLoad().then(()=>{sheet(`<span class="label">Bible dictionary</span><h2 style="margin:2px 0 8px">Look up a word</h2>
    <input class="field" id="dqIn" placeholder="Try covenant, Pharisee, ephod…" autocomplete="off"><div class="list dq-res" id="dqRes"></div><p class="sub" style="margin:10px 0 0;font-size:12px">Easton’s Bible Dictionary (1897), ${Object.keys(EASTON).length.toLocaleString()} entries.</p>`,
   sc=>{const keys=Object.keys(EASTON),inp=$('#dqIn',sc),out=$('#dqRes',sc);
     inp.oninput=()=>{const q=inp.value.trim().toLowerCase();if(!q){out.innerHTML='';return}
       const hits=keys.filter(k=>k.toLowerCase().startsWith(q)).concat(keys.filter(k=>!k.toLowerCase().startsWith(q)&&k.toLowerCase().includes(q))).slice(0,12);
       out.innerHTML=hits.map(k=>`<button class="dq-hit" data-k="${esc(k)}"><b>${esc(k)}</b><small>${esc(EASTON[k].slice(0,90))}…</small></button>`).join('')||'<p class="sub">No matches.</p>';
       $$('.dq-hit',out).forEach(b=>b.onclick=()=>{closeSheet();setTimeout(()=>glossSheet(b.dataset.k),260)})};setTimeout(()=>inp.focus(),300)})}).catch(()=>toast('The dictionary needs an internet connection the first time.'))}
{const rb=renderBible;renderBible=function(){const r=rb.apply(this,arguments);try{const m=$('#main');m.insertAdjacentHTML('afterbegin','<button class="btn ghost block dict-btn" id="dictBtn">Bible dictionary: look up a word</button>');$('#dictBtn').onclick=()=>{SFX.tap();dictSheet()}}catch(e){}return r}}

/* ---- verse memory tools: first letters, fade, listen, related verses ---- */
const OSIS=['Gen','Exod','Lev','Num','Deut','Josh','Judg','Ruth','1Sam','2Sam','1Kgs','2Kgs','1Chr','2Chr','Ezra','Neh','Esth','Job','Ps','Prov','Eccl','Song','Isa','Jer','Lam','Ezek','Dan','Hos','Joel','Amos','Obad','Jonah','Mic','Nah','Hab','Zeph','Hag','Zech','Mal','Matt','Mark','Luke','John','Acts','Rom','1Cor','2Cor','Gal','Eph','Phil','Col','1Thess','2Thess','1Tim','2Tim','Titus','Phlm','Heb','Jas','1Pet','2Pet','1John','2John','3John','Jude','Rev'];
let XREF=null;const xrefLoad=()=>XREF?Promise.resolve(XREF):fetch('data/xref.json').then(r=>r.json()).then(d=>XREF=d);
function refToOsis(ref){const m=String(ref).match(/^(.+?)\s+(\d+):(\d+)/);if(!m)return null;const i=BOOKS66.findIndex(b=>b[0].toLowerCase()===m[1].toLowerCase()||(typeof appName==='function'&&appName(b[0]).toLowerCase()===m[1].toLowerCase()));return i<0?null:`${OSIS[i]}.${m[2]}.${m[3]}`}
function osisToRef(o){const one=s=>{const p=s.split('.');const i=OSIS.indexOf(p[0]);return i<0?null:{b:BOOKS66[i][0],c:p[1],v:p[2]}};const [a,z]=o.split('-').map(one);if(!a)return o;
  return `${a.b} ${a.c}:${a.v}${z?(z.b===a.b&&z.c===a.c?'-'+z.v:z.b===a.b?'-'+z.c+':'+z.v:''):''}`}
function vtWords(t){return t.split(/\s+/).filter(Boolean)}
function openVerseTools(ref,mode='letters'){
  const text=(memText(ref)||'').trim();if(!text)return toast('No text for this verse yet.');
  const words=vtWords(text),order=shuffle(words.map((_,i)=>i));let fade=0,revealed=new Set();
  const ov=document.createElement('div');ov.className='overlay vt';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ttsStop&&ttsStop();ov.remove();document.body.style.overflow=''};
  const first=w=>{const m=w.match(/^([^A-Za-z0-9]*)([A-Za-z0-9’']?)(.*?)([^A-Za-z0-9]*)$/);return m?m[1]+m[2]+m[4]:w};
  const paint=()=>{let body='';
    if(mode==='letters')body=`<p class="sub vt-tip">Say the verse out loud using just the first letter of each word. Tap a word to peek.</p><div class="vt-verse">${words.map((w,i)=>`<button class="vt-w ${revealed.has(i)?'on':''}" data-i="${i}">${esc(revealed.has(i)?w:first(w))}</button>`).join(' ')}</div>
      <div class="row" style="gap:8px"><button class="btn ghost small" id="vtAll">Show all</button><button class="btn ghost small" id="vtNone">Hide all</button></div>`;
    else if(mode==='fade'){const hid=new Set(order.slice(0,Math.round(words.length*fade/5)));
      body=`<p class="sub vt-tip">${fade===0?'Read it out loud. Then hide a few words and say it again.':fade<5?'Say it again, filling in the blanks.':'Every word is hidden. Say the whole verse from memory!'}</p><div class="vt-verse">${words.map((w,i)=>`<span class="vt-f ${hid.has(i)?'hid':''}">${esc(w)}</span>`).join(' ')}</div>
      <div class="vt-steps">${[0,1,2,3,4,5].map(s=>`<i class="${s<=fade?'on':''}"></i>`).join('')}</div>
      <div class="row" style="gap:8px">${fade<5?'<button class="btn small" id="vtMore">Hide more words</button>':''}<button class="btn ghost small" id="vtReset">Start over</button></div>`}
    else if(mode==='listen')body=`<p class="sub vt-tip">Listen, then say it back. Repeat until it flows.</p><div class="vt-verse vt-listen ${revealed.size?'':'blur'}" id="vtTxt">${esc(text)}</div>
      <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn small" id="vtPlay">Listen</button><button class="btn ghost small" id="vtShow">${revealed.size?'Hide text':'Show text'}</button></div>`;
    else body=`<p class="sub vt-tip">Verses that connect to this one, ranked by readers at OpenBible.info.</p><div class="list" id="vtRel"><p class="sub">Loading…</p></div>`;
    ov.innerHTML=`<div class="vt-top"><button class="x" id="vtX" aria-label="Close">${I.x}</button><b>${esc(ref)}</b><span></span></div>
     <div class="vt-tabs">${[['letters','First letters'],['fade','Fade'],['listen','Listen'],['related','Related']].map(([k,l])=>`<button class="${mode===k?'on':''}" data-m="${k}">${l}</button>`).join('')}</div><div class="vt-body">${body}</div>`;
    $('#vtX',ov).onclick=close;$$('.vt-tabs button',ov).forEach(b=>b.onclick=()=>{mode=b.dataset.m;ttsStop&&ttsStop();SFX.tap();paint()});
    $$('.vt-w',ov).forEach(b=>b.onclick=()=>{const i=+b.dataset.i;revealed.has(i)?revealed.delete(i):revealed.add(i);SFX.tap();paint()});
    const q=(id,f)=>{const e=$('#'+id,ov);if(e)e.onclick=f};
    q('vtAll',()=>{words.forEach((_,i)=>revealed.add(i));paint()});q('vtNone',()=>{revealed.clear();paint()});
    q('vtMore',()=>{fade=Math.min(5,fade+1);SFX.tap();paint()});q('vtReset',()=>{fade=0;paint()});
    q('vtPlay',()=>{SFX.tap();sayText(text+'. '+ref)});q('vtShow',()=>{revealed.size?revealed.clear():revealed.add(0);paint()});
    if(mode==='related'){const os=refToOsis(ref),box=$('#vtRel',ov);
      xrefLoad().then(X=>{const list=(os&&X[os])||[];if(!list.length){box.innerHTML='<p class="sub">No related verses found for this one.</p>';return}
        box.innerHTML=list.map(o=>`<button class="vt-rel" data-r="${esc(osisToRef(o))}"><b>${esc(osisToRef(o))}</b><small class="vt-rt">…</small></button>`).join('');
        $$('.vt-rel',box).forEach(b=>{const r=b.dataset.r;if(typeof passageText==='function')passageText(r).then(v=>{const s=b.querySelector('.vt-rt');if(s&&v&&v.length)s.textContent=v.map(x=>x.t).join(' ')}).catch(()=>{});
          b.onclick=()=>{if(typeof refOpen==='function'){close();refOpen(r)}}})}).catch(()=>{box.innerHTML='<p class="sub">Related verses need an internet connection the first time.</p>'})}};
  paint()}
{const rv=renderVerses;renderVerses=function(){const r=rv.apply(this,arguments);try{const refs=Object.keys(S.mem||{}).filter(r=>memText(r));
  if(refs.length){$('#main').insertAdjacentHTML('beforeend',`<h3 class="label" style="margin:22px 0 8px">Practice tools</h3><p class="sub" style="margin:0 0 10px;font-size:14px">First letters, fading words, listen and repeat, and related verses.</p><div class="list vt-list">${refs.slice(0,40).map(r=>`<button class="set-card vt-open" data-ref="${esc(r)}"><span class="set-ico" style="background:var(--violet)">${I.scroll}</span><span style="min-width:0;flex:1"><b>${esc(r)}</b><p>${esc(memText(r).slice(0,70))}…</p></span></button>`).join('')}</div>`);
    $$('.vt-open').forEach(b=>b.onclick=()=>{SFX.tap();openVerseTools(b.dataset.ref)})}}catch(e){console.warn('verse tools',e)}return r}}

/* ---- Home Screen app + offline (website only) ---- */
if('serviceWorker' in navigator&&!inFrameNow()&&/github\.io$|catalystserverless\.com$/.test(location.hostname))addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));


/* lesson start screen always fits: shrink the scene (then the verse) until Begin is on screen */
{const oj0=openJourney;openJourney=function(){const r=oj0.apply(this,arguments);const fit=()=>{const ov=$('#journey');if(!ov)return;const sc=$('.j-scene',ov);
  let extra=ov.scrollHeight-ov.clientHeight;if(extra<=0)return;
  if(sc){const h0=sc.getBoundingClientRect().height,h1=Math.max(120,h0-extra-6);sc.style.height=h1+'px';sc.style.minHeight='0';extra-=h0-h1}
  if(ov.scrollHeight>ov.clientHeight)ov.classList.add('j-tight')};fit();requestAnimationFrame(fit);setTimeout(fit,120);return r}}

