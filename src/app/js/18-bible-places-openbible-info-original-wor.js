/* ============ BIBLE PLACES (OpenBible.info) + ORIGINAL WORDS (Strong's) ============ */
let GEOP=null,ORIGW=null,GEO_RE=null;
const geoLoad=()=>GEOP?Promise.resolve(GEOP):fetch('data/places.json').then(r=>r.json()).then(d=>{GEOP=d;
  const names=[...new Set(Object.entries(d).filter(([k,v])=>v[5]>=8).map(([k])=>k.replace(/\s+\d+$/,'')))].filter(n=>n.length>3).sort((a,b)=>b.length-a.length);
  GEO_RE=new RegExp('\\b('+names.map(n=>n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')\\b');return d});
const origLoad=()=>ORIGW?Promise.resolve(ORIGW):fetch('data/orig.json').then(r=>r.json()).then(d=>ORIGW=d);
function geoFind(name){if(!GEOP||!name)return null;const n=name.replace(/\s*\(.*\)$/,'').trim();if(GEOP[n])return [n,GEOP[n]];
  const lc=n.toLowerCase();let best=null;for(const [k,v] of Object.entries(GEOP))if(k.replace(/\s+\d+$/,'').toLowerCase()===lc&&(!best||v[5]>best[1][5]))best=[k.replace(/\s+\d+$/,''),v];return best}
const BB={w:30.5,e:38.5,n:34.5,s:27.5},MW=320,MH=280;
const mx=lon=>(lon-BB.w)/(BB.e-BB.w)*MW,my=lat=>(BB.n-lat)/(BB.n-BB.s)*MH;
const mp=pts=>pts.map(([lo,la],i)=>`${i?'L':'M'}${mx(lo).toFixed(1)} ${my(la).toFixed(1)}`).join(' ');
const COAST=[[30.5,31.0],[31.0,31.55],[31.6,31.5],[32.3,31.25],[32.6,31.08],[33.2,31.13],[33.8,31.2],[34.25,31.32],[34.45,31.5],[34.55,31.65],[34.75,32.05],[34.85,32.4],[34.92,32.75],[35.0,32.82],[35.1,33.05],[35.2,33.27],[35.37,33.56],[35.5,33.9],[35.65,34.2],[35.75,34.5]];
const SUEZ=[[32.55,29.97],[32.75,29.6],[33.1,29.0],[33.6,28.2],[34.0,27.5],[33.6,27.5],[33.1,28.2],[32.75,28.9],[32.5,29.5]];
const AQABA=[[34.95,29.55],[35.0,29.4],[34.9,28.9],[34.75,28.3],[34.55,27.5],[34.25,27.5],[34.45,28.2],[34.6,28.9],[34.85,29.45]];
const REDSEA=[[34.0,27.5],[34.25,27.5],[34.4,27.9],[33.9,27.9]];
function miniMap(lon,lat,label){
  const inB=lon>=BB.w&&lon<=BB.e&&lat>=BB.s&&lat<=BB.n,J=[35.23,31.78];
  const ell=(lo,la,rlo,rla,c)=>`<ellipse cx="${mx(lo).toFixed(1)}" cy="${my(la).toFixed(1)}" rx="${(rlo/(BB.e-BB.w)*MW).toFixed(1)}" ry="${(rla/(BB.n-BB.s)*MH).toFixed(1)}" fill="${c}"/>`;
  const base=`<rect width="${MW}" height="${MH}" fill="var(--map-land,#E8D9B0)"/><path d="${mp(COAST)} L${mx(30.5)} 0 Z" fill="var(--map-sea,#8CC4E2)"/>
   <path d="${mp(SUEZ)} Z" fill="var(--map-sea,#8CC4E2)"/><path d="${mp(AQABA)} Z" fill="var(--map-sea,#8CC4E2)"/><path d="${mp(REDSEA)} Z" fill="var(--map-sea,#8CC4E2)"/>
   ${ell(35.5,31.5,.09,.36,'var(--map-sea,#8CC4E2)')}${ell(35.59,32.82,.07,.1,'var(--map-sea,#8CC4E2)')}
   <path d="${mp([[35.58,32.72],[35.57,32.4],[35.55,32.0],[35.55,31.84]])}" stroke="var(--map-sea,#8CC4E2)" stroke-width="2" fill="none"/>
   <path d="${mp([[31.25,27.5],[31.2,29.0],[31.25,30.05],[31.8,31.42]])}" stroke="var(--map-sea,#8CC4E2)" stroke-width="2.4" fill="none"/>
   <g font-family="var(--f-body)" font-size="10" font-weight="800" fill="#6E6040"><text x="${mx(31.4)}" y="${my(32.6)}" fill="#2E6E8E" opacity=".8">Great Sea</text><text x="${mx(31.4)}" y="${my(29.9)}">EGYPT</text><text x="${mx(33.4)}" y="${my(29.9)}">SINAI</text><text x="${mx(36.6)}" y="${my(33.6)}">ARAM</text></g>
   <g><circle cx="${mx(J[0])}" cy="${my(J[1])}" r="3.2" fill="#3A332D"/><text x="${mx(J[0])-6}" y="${my(J[1])+14}" font-size="9.5" font-weight="800" text-anchor="end" fill="#3A332D">Jerusalem</text></g>`;
  if(inB){const x=mx(lon),y=my(lat),lx=x>MW-90?x-8:x+8,anc=x>MW-90?'end':'start';
    return `<svg class="geo-map" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="Map showing ${esc(label)}">${base}<circle class="geo-ring" cx="${x}" cy="${y}" r="10" fill="none" stroke="#E2483D" stroke-width="2.5"/><circle cx="${x}" cy="${y}" r="5" fill="#E2483D" stroke="#fff" stroke-width="2"/><text x="${lx}" y="${y-8}" font-size="12" font-weight="800" text-anchor="${anc}" fill="#2A2420" stroke="#F6EEDA" stroke-width="3" paint-order="stroke">${esc(label)}</text></svg>`}
  const R=3958.8,t=d=>d*Math.PI/180,dLa=t(lat-J[1]),dLo=t(lon-J[0]),a=Math.sin(dLa/2)**2+Math.cos(t(J[1]))*Math.cos(t(lat))*Math.sin(dLo/2)**2,dist=Math.round(2*R*Math.asin(Math.sqrt(a))/10)*10;
  const br=(Math.atan2(Math.sin(dLo)*Math.cos(t(lat)),Math.cos(t(J[1]))*Math.sin(t(lat))-Math.sin(t(J[1]))*Math.cos(t(lat))*Math.cos(dLo))*180/Math.PI+360)%360;
  const dir=['north','northeast','east','southeast','south','southwest','west','northwest'][Math.round(br/45)%8];
  const ex=mx(J[0])+Math.sin(t(br))*120,ey=my(J[1])-Math.cos(t(br))*120;
  return `<svg class="geo-map" viewBox="0 0 ${MW} ${MH}" role="img" aria-label="${esc(label)} is about ${dist} miles ${dir} of Jerusalem">${base}
    <path d="M${mx(J[0])} ${my(J[1])} L${ex.toFixed(1)} ${ey.toFixed(1)}" stroke="#E2483D" stroke-width="3" stroke-dasharray="6 5" fill="none" marker-end="url(#ga)"/><defs><marker id="ga" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#E2483D"/></marker></defs>
    <rect x="10" y="${MH-38}" width="${MW-20}" height="28" rx="8" fill="rgba(255,255,255,.85)"/><text x="${MW/2}" y="${MH-19}" text-anchor="middle" font-size="12.5" font-weight="800" fill="#2A2420">${esc(label)}: about ${dist.toLocaleString()} miles ${dir} of Jerusalem</text></svg>`}
const geoConf=s=>s>=900?'Well established':s>=500?'Likely':s>=200?'Possible':'Uncertain';
function geoBlock(name,p){return `<div class="geo-card">${miniMap(p[0],p[1],name)}<div class="geo-meta"><span><b>Today:</b> ${esc(p[2]||'unknown')}</span><span class="geo-conf c${p[3]>=900?3:p[3]>=500?2:p[3]>=200?1:0}">${geoConf(p[3])}</span></div>
  <p class="geo-n">Mentioned in ${p[5]} verse${p[5]===1?'':'s'}${p[6]?`, first in <button class="geo-ref" data-r="${esc(osisToRef(p[6]))}">${esc(osisToRef(p[6]))}</button>`:''}.</p></div>`}
function origBlock(list){return `<div class="orig"><span class="label">Original words</span>${list.map(([n,lem,x,d])=>`<div class="orig-w"><b class="orig-l" ${n[0]==='H'?'dir="rtl" lang="he"':'lang="grc"'}>${esc(lem)}</b><span><i>${esc(x)}</i> · ${n[0]==='H'?'Hebrew':'Greek'} ${n}<small>${esc(d)}</small></span></div>`).join('')}<p class="sub" style="margin:4px 0 0;font-size:11.5px">From Strong's Concordance (1890).</p></div>`}
function placeSheet(name){geoLoad().then(()=>{const f=geoFind(name);if(!f)return glossSheet(name);const [k,p]=f;
  Promise.all([eastonLoad().catch(()=>null)]).then(()=>{const e=eastonFind(k);const d=e?e[1]:'';const short=d.length>360?d.slice(0,360).replace(/\s\S*$/,'')+'…':d;
    sheet(`<span class="label">Bible place</span><h2 style="margin:2px 0 8px">${esc(k)}</h2>${geoBlock(k,p)}${short?`<p class="gl-def" style="margin-top:10px">${esc(short).replace(/\n\n/g,'<br><br>')}</p>`:''}
      <p class="sub" style="margin:10px 0 0;font-size:11.5px">Locations from OpenBible.info${short?'; description from Easton’s Bible Dictionary (1897)':''}.</p><button class="btn block" data-close style="margin-top:12px">Got it</button>`,
     sc=>$$('.geo-ref',sc).forEach(b=>b.onclick=()=>{closeSheet();if(typeof refOpen==='function')setTimeout(()=>refOpen(b.dataset.r),250)}))})}).catch(()=>toast('Places need an internet connection the first time.'))}
/* dictionary cards gain original words, and a map when the entry is a place */
{const gs0=glossSheet;glossSheet=function(t){Promise.all([eastonLoad(),origLoad().catch(()=>null),geoLoad().catch(()=>null)]).then(()=>{
    const f=eastonFind(t),k=f?f[0]:t,ow=ORIGW&&(ORIGW[t]||ORIGW[GL_ALIAS[t]]||ORIGW[k]||ORIGW[t.replace(/s$/,'')]),pl=geoFind(k);
    if(pl&&!ow&&pl[1][5]>=3)return placeSheet(k);
    if(!f&&!ow)return gs0(t);
    const d=f?f[1]:'',short=d.length>520?d.slice(0,520).replace(/\s\S*$/,'')+'…':d;
    sheet(`<span class="label">Bible dictionary</span><h2 style="margin:2px 0 8px">${esc(k)}</h2>${short?`<p class="gl-def" id="glDef">${esc(short).replace(/\n\n/g,'<br><br>')}</p>${d.length>520?'<button class="btn ghost small" id="glMore">Read more</button>':''}`:''}
      ${ow?origBlock(ow):''}${f?'<p class="sub" style="margin:12px 0 0;font-size:12px">Definition from Easton’s Bible Dictionary (1897).</p>':''}<button class="btn block" data-close style="margin-top:12px">Got it</button>`,
     sc=>{const m=$('#glMore',sc);if(m)m.onclick=()=>{$('#glDef',sc).innerHTML=esc(d).replace(/\n\n/g,'<br><br>');m.remove()}})}).catch(()=>gs0(t))}}
/* place names in lessons become tappable too */
{const gf0=glossify;glossify=function(root){if(GEO_RE&&!root._geo){root._geo=1;const seen=new Set();
    const walk=n=>{if(n.nodeType===3){const m=n.nodeValue.match(GEO_RE);if(!m)return;if(seen.has(m[1])||GL_TERMS.includes(m[1])){const rest=n.splitText(m.index+m[1].length);walk(rest);return}seen.add(m[1]);
        const a=n.splitText(m.index);a.splitText(m[1].length);const b=document.createElement('button');b.className='gl gl-place';b.type='button';b.textContent=a.nodeValue;b.dataset.place=m[1];a.replaceWith(b);if(b.nextSibling)walk(b.nextSibling);return}
      if(n.nodeType===1&&!n.matches('button,.opt,.chip,.slot,input,textarea,.gl'))[...n.childNodes].forEach(walk)};walk(root)}
  else if(!GEO_RE)geoLoad().catch(()=>{});return gf0.apply(this,arguments)}}
document.addEventListener('click',e=>{const g=e.target.closest&&e.target.closest('button.gl-place');if(!g)return;e.preventDefault();e.stopImmediatePropagation();SFX.tap();placeSheet(g.dataset.place)},true);
/* Passport stamps open their place card */
{const pp0=passportHTML;passportHTML=function(){const all=ALL_PLACES();let html=pp0.apply(this,arguments);
  const groups=[Object.keys(MAP_PLACES),Object.keys(CANAAN_PLACES),Object.keys(GEN_PLACES)].flat();let i=0;
  return html.replace(/<div class="stamp-cell">/g,()=>{const id=groups[i++];return `<div class="stamp-cell" role="button" tabindex="0" data-pid="${id}" data-pn="${esc((all[id]||{}).n||'')}">`})}}
document.addEventListener('click',e=>{const c=e.target.closest&&e.target.closest('.stamp-cell[data-pid]');if(!c)return;SFX.tap();
  if(!(S.stamps||{})[c.dataset.pid])return toast('Get a map question about this place right to earn its stamp.');placeSheet(c.dataset.pn)});
geoLoad().catch(()=>{});

/* ============ ACCOUNTS + CLOUD SYNC (Zoho Catalyst): one sign-in per family, progress follows you to any device ============ */
const HOME_URL='https://barley-887588084.development.catalystserverless.com/app/index.html';
const onCatalyst=()=>/catalystserverless\.(com|in|eu)$|zohocatalyst/.test(location.hostname);
const SYNC_KEY='barley-sync',CHUNK=9500,MAXCH=6;
const syncMeta=()=>{try{return JSON.parse(localStorage.getItem(SYNC_KEY)||'{}')}catch(e){return {}}};
const syncSet=o=>{try{localStorage.setItem(SYNC_KEY,JSON.stringify(Object.assign(syncMeta(),o)))}catch(e){}};
const ACCT={user:null,ready:false,busy:false,err:null};
/* every save stamps the profile so the newest copy of each profile wins */
let syncSnap=false;{const sv0=save;save=function(){if(syncSnap)return sv0.apply(this,arguments);try{S._t=Date.now()}catch(e){}const r=sv0.apply(this,arguments);if(ACCT.user)cloudPushSoon();return r}}
const waitCatalyst=()=>new Promise(res=>{let n=0;const t=setInterval(()=>{if(window.catalyst&&catalyst.auth){clearInterval(t);res(true)}else if(++n>150){clearInterval(t);res(false)}},100)});
async function cloudInit(){
  if(!onCatalyst())return;if(!await waitCatalyst()){ACCT.ready=true;if(ACCT.obWait)onboard();return}
  try{let r;try{r=await catalyst.auth.isUserAuthenticated()}catch(e1){await new Promise(z=>setTimeout(z,1500));r=await catalyst.auth.isUserAuthenticated()}const u=(r&&r.content)||r||{};ACCT.user={email:u.email_id||u.email||'',name:[u.first_name,u.last_name].filter(Boolean).join(' '),id:u.user_id};}
  catch(e){ACCT.user=null}
  ACCT.ready=true;if(ACCT.user)await cloudSync(true);refreshAcctCard();if(ACCT.obWait&&!ACCT.reloading){ACCT.obWait=false;onboard()}}
async function cloudRow(){const q=await catalyst.ZCatalystQL.executeQuery('SELECT ROWID,updated_ms,format,chunk1,chunk2,chunk3,chunk4,chunk5,chunk6 FROM Progress');
  const rows=((q&&q.content)||q||[]).map(r=>r.Progress||r);rows.sort((a,b)=>(+b.updated_ms||0)-(+a.updated_ms||0));return rows[0]||null}
const rowCode=r=>[1,2,3,4,5,6].map(i=>r['chunk'+i]||'').join('');
/* merge two progress bundles: family list union, newest state per profile */
const progScore=v=>!v?0:(+v.xp||0)+(+v.lessons||0)*10+((v.done||[]).length)*10+Object.keys(v.verses||{}).length+Object.keys(v.cards||{}).length;
function mergeBundles(local,remote,firstHere){const fam={list:[],cur:(firstHere?remote.fam.cur:local.fam.cur)||remote.fam.cur||local.fam.cur};const seen=new Map();
  for(const m of remote.fam.list)if(!seen.has(m.key)){seen.set(m.key,m);fam.list.push(m)}
  for(const m of local.fam.list){if(seen.has(m.key))continue;if(firstHere&&remote.fam.list.length&&!progScore(local.states[m.key]))continue;seen.set(m.key,m);fam.list.push(m)}
  const states={};for(const k of seen.keys()){const a=local.states[k],b=remote.states[k];const pa=progScore(a),pb=progScore(b),ra=+(a&&a._reset)||0,rb=+(b&&b._reset)||0;states[k]=!a?b:!b?a:(rb>ra&&rb>(+a._t||0))?b:(ra>rb&&ra>(+b._t||0))?a:(pb&&!pa)?b:(pa&&!pb)?a:firstHere?b:((+a._t||0)>=(+b._t||0)?a:b)}
  if(!fam.list.some(m=>m.id===fam.cur))fam.cur=fam.list[0].id;return {app:'barley',v:1,at:Date.now(),fam,states}}
async function bundleLocal(){syncSnap=true;try{return await unpackProgress(await packProgress())}finally{syncSnap=false}}
async function cloudSync(first){if(ACCT.busy||!ACCT.user)return;ACCT.busy=true;ACCT.err=null;refreshAcctCard();
  try{const row=await cloudRow(),meta=syncMeta();let merged=await bundleLocal(),changed=false;
    if(row&&rowCode(row)){const remote=await unpackProgress(rowCode(row));const firstHere=meta.email!==ACCT.user.email;const m2=mergeBundles(merged,remote,firstHere);
      changed=JSON.stringify(m2.states[KEY])!==JSON.stringify(merged.states[KEY])||m2.fam.list.length!==merged.fam.list.length||Object.keys(m2.states).some(k=>JSON.stringify(m2.states[k])!==JSON.stringify(merged.states[k]));merged=m2}
    // anything finished while the network calls were running (a lesson, a verse) is merged in again before writing
    if(changed){const late=await bundleLocal();merged=mergeBundles(late,merged,false)}
    // never reload in the middle of a lesson: the cloud keeps the merged copy, and the next sync brings it in
    const busyNow=changed&&typeof L!=='undefined'&&L&&$('#lesson .lesson-top');
    if(changed&&!busyNow){for(const [k,v] of Object.entries(merged.states))if(v)localStorage.setItem(k,JSON.stringify(v));localStorage.setItem(FAM_KEY,JSON.stringify(merged.fam))}
    await cloudWrite(merged,row);syncSet({at:busyNow?0:Date.now(),email:ACCT.user.email});
    if(changed&&!busyNow){ACCT.reloading=true;toast('Progress synced from your account.');setTimeout(()=>location.reload(),700)}}
  catch(e){ACCT.err=(e&&(e.message||e.code))||'Sync failed';console.warn('sync',e)}
  ACCT.busy=false;refreshAcctCard()}
async function cloudWrite(bundle,row){const bytes=new TextEncoder().encode(JSON.stringify(bundle));
  const z=new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer()),code='BRLY1.'+b64u(z);
  if(code.length>CHUNK*MAXCH)throw new Error('Progress is too large to sync.');
  const rec={updated_ms:Date.now(),format:'BRLY1'};for(let i=0;i<MAXCH;i++)rec['chunk'+(i+1)]=code.slice(i*CHUNK,(i+1)*CHUNK);
  const t=catalyst.table.tableId('Progress');if(row&&row.ROWID){rec.ROWID=row.ROWID;await t.updateRow([rec])}else await t.addRow([rec])}
let pushT=0;function cloudPushSoon(){clearTimeout(pushT);pushT=setTimeout(async()=>{if(!ACCT.user)return;if(ACCT.busy)return cloudPushSoon();ACCT.busy=true;
  try{if(syncMeta().email!==ACCT.user.email){ACCT.busy=false;return cloudSync()}await cloudWrite(await bundleLocal(),await cloudRow());syncSet({at:Date.now()})}catch(e){ACCT.err=(e&&e.message)||'Sync failed'}ACCT.busy=false;refreshAcctCard()},45000)}
/* Catalyst's free tier counts every write, and every answer saves, so progress goes up at most every 45 s while you play,
   and right away when you close or leave the app. */
{const flushCloud=()=>{if(!pushT||!ACCT.user||ACCT.busy)return;clearTimeout(pushT);pushT=0;ACCT.busy=true;(async()=>{try{if(syncMeta().email===ACCT.user.email){await cloudWrite(await bundleLocal(),await cloudRow());syncSet({at:Date.now()})}}catch(e){}ACCT.busy=false})()};
 addEventListener('pagehide',flushCloud);document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')flushCloud()})}
/* ---- account card on the profile ---- */
const ago=t=>{if(!t)return 'never';const s=(Date.now()-t)/1000;return s<60?'just now':s<3600?Math.round(s/60)+' min ago':s<86400?Math.round(s/3600)+' hr ago':Math.round(s/86400)+' days ago'};
function acctCardHTML(){
  if(!onCatalyst())return `<div class="panel acct"><span class="label" style="margin:0">Glean account</span><p class="sub" style="margin:6px 0 10px;font-size:14px">Sign in to keep your family’s progress safe and use it on any device. Accounts live at Glean’s home:</p><a class="btn small" href="${HOME_URL}" target="_blank" rel="noopener">Open Glean’s home</a><p class="sub" style="margin:8px 0 0;font-size:12.5px">Bring your progress along with “Copy my progress code” below.</p></div>`;
  if(!ACCT.ready)return `<div class="panel acct"><span class="label" style="margin:0">Glean account</span><p class="sub" style="margin:6px 0 0">Checking your sign-in…</p></div>`;
  if(!ACCT.user)return `<div class="panel acct"><span class="label" style="margin:0">Glean account</span><p class="sub" style="margin:6px 0 10px;font-size:14px">Create a free account (or sign in) to save your family’s progress and pick up on any phone, tablet or computer.</p><div class="list" style="gap:8px"><button class="btn block" id="acUp">Create a free account</button><button class="btn ghost block" id="acIn">I already have an account</button></div></div>`;
  const m=syncMeta();return `<div class="panel acct on"><div class="row" style="justify-content:space-between;gap:8px"><span class="label" style="margin:0">Glean account</span><span class="ac-dot ${ACCT.err?'bad':ACCT.busy?'busy':'ok'}">${ACCT.err?'Sync problem':ACCT.busy?'Syncing…':'Synced'}</span></div>
    <b class="ac-mail">${esc(ACCT.user.email||ACCT.user.name||'Signed in')}</b><p class="sub" style="margin:2px 0 10px;font-size:13.5px">${ACCT.err?esc(ACCT.err):'Last synced '+ago(m.at)+'. Progress saves to your account automatically.'}</p>
    <div class="row" style="gap:8px"><button class="btn small" id="acSync">Sync now</button><button class="btn ghost small" id="acOut">Sign out</button></div></div>`}
function bindAcct(){const i=$('#acIn');if(i)i.onclick=()=>{SFX.tap();openSignIn('in')};const u=$('#acUp');if(u)u.onclick=()=>{SFX.tap();openSignIn('up')};const s=$('#acSync');if(s)s.onclick=()=>{SFX.tap();cloudSync()};
  const o=$('#acOut');if(o)o.onclick=()=>{SFX.tap();sheet(`<h2 style="margin:0 0 6px">Sign out?</h2><p class="sub">Your progress stays saved in your account. This device keeps its copy too.</p><div class="list"><button class="btn coral block" id="acOutGo">Sign out</button><button class="btn ghost block" data-close>Cancel</button></div>`,
    sc=>{$('#acOutGo',sc).onclick=()=>{syncSet({at:0});try{catalyst.auth.signOut(location.pathname)}catch(e){location.reload()}}})}}
function refreshAcctCard(){const c=$('#main .acct');if(c){c.outerHTML=acctCardHTML();bindAcct()}}
function openSignIn(mode){const ov=document.createElement('div');ov.className='overlay signin';ov.id='signin';document.body.appendChild(ov);document.body.style.overflow='hidden';
  ov.innerHTML=`<div class="si-top"><button class="x" id="siX" aria-label="Close">${I.x}</button><b>Glean account</b><span></span></div>
   <div class="si-body"><div class="si-hero">${barley('','happy')}<p>One account for your whole family. Your streaks, verses and characters will follow you to any device.</p></div>
   <div class="si-tabs" role="tablist"><button id="siTabIn" role="tab">Sign in</button><button id="siTabUp" role="tab">Create account</button></div>
   <div id="catLogin" class="si-frame"></div>
   <form id="siUp" class="si-up" hidden novalidate>
     <label>First name<input id="suF" autocomplete="given-name" required></label>
     <label>Last name<input id="suL" autocomplete="family-name" required></label>
     <label>Email<input id="suE" type="email" autocomplete="email" inputmode="email" required></label>
     <p class="si-err" id="suErr" hidden></p>
     <button class="btn block" id="suGo" type="submit">Create my account</button>
     <p class="sub si-note">We’ll email you a link to choose your password. Then come back here and sign in.</p>
   </form>
   <div id="siSent" class="si-sent" hidden></div></div>`;
  const close=()=>{ov.remove();document.body.style.overflow=''};$('#siX',ov).onclick=close;
  let loaded=false;const show=m=>{const up=m==='up';$('#siTabIn',ov).classList.toggle('on',!up);$('#siTabUp',ov).classList.toggle('on',up);$('#catLogin',ov).hidden=up;$('#siUp',ov).hidden=up?false:true;$('#siSent',ov).hidden=true;
    if(!up&&!loaded){loaded=true;try{catalyst.auth.signIn('catLogin',{redirect_url:location.origin+location.pathname})}catch(e){$('#catLogin',ov).innerHTML='<p class="sub" style="padding:16px">Sign-in couldn’t load. Check your connection and try again.</p>'}}};
  $('#siTabIn',ov).onclick=()=>{SFX.tap();show('in')};$('#siTabUp',ov).onclick=()=>{SFX.tap();show('up')};
  $('#siUp',ov).onsubmit=async e=>{e.preventDefault();const f=$('#suF',ov).value.trim(),l=$('#suL',ov).value.trim(),m=$('#suE',ov).value.trim(),er=$('#suErr',ov),go=$('#suGo',ov);
    const bad=t=>{er.textContent=t;er.hidden=false};er.hidden=true;
    if(!f||!l)return bad('Please add a first and last name.');if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(m))return bad('That email doesn’t look right.');
    go.disabled=true;go.textContent='Creating…';
    try{await catalyst.auth.signUp({first_name:f,last_name:l,email_id:m,platform_type:'web',redirect_url:location.origin+location.pathname});
      $('#siUp',ov).hidden=true;const s=$('#siSent',ov);s.hidden=false;s.innerHTML=`<b>Check your email</b><p class="sub">We sent a link to <b>${esc(m)}</b>. Open it to choose your password, then come back and sign in.</p><button class="btn block" id="siBack">Go to sign in</button>`;$('#siBack',s).onclick=()=>{SFX.tap();show('in')}}
    catch(x){const t=JSON.stringify(x&&(x.message||x.content||x)||'');bad(/exist|already/i.test(t)?'That email already has an account. Try signing in.':'Couldn’t create the account. Please try again.');console.warn('signup',x)}
    go.disabled=false;go.textContent='Create my account'};
  show(mode==='up'?'up':'in')}
{const rp=renderProfile;renderProfile=function(){const r=rp.apply(this,arguments);try{const anchor=$('#main .ph-meta');if(anchor){anchor.insertAdjacentHTML('beforeend',acctCardHTML());bindAcct()}}catch(e){console.warn('acct',e)}return r}}
addEventListener('load',()=>{cloudInit()});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&ACCT.user&&Date.now()-(syncMeta().at||0)>60000)cloudSync()});
{const fs0=famSave;famSave=function(){const r=fs0.apply(this,arguments);if(ACCT.user)cloudPushSoon();return r}}

function AUDIO_BASE(){return onCatalyst()?'https://benskylineclean.github.io/glean/audio/':'audio/'}
/* lessons opened from inside a sheet (Advent candle, Lent, quests) must not hide behind it */
{const oj0=openJourney;openJourney=function(){try{closeSheet()}catch(e){}return oj0.apply(this,arguments)}}
/* ============ NEW STORY SCENES: palace, exile, pentecost, journey, newcreation ============ */
const SCENE_NEW={
 palace:()=>`<defs><linearGradient id="jsky-palace" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6E3FA0"/><stop offset="1" stop-color="#F2C58A"/></linearGradient></defs><rect width="400" height="240" fill="url(#jsky-palace)"/>
  <circle class="j-tw" cx="320" cy="50" r="22" fill="#FFE7A8" opacity=".9"/>
  <path d="M0 240V176h400v64z" fill="#8A5A3A"/><path d="M0 176h400" stroke="#C9A06A" stroke-width="3"/>
  <g fill="#E9D3A6" stroke="#B88A54" stroke-width="2"><rect x="40" y="70" width="22" height="106"/><rect x="338" y="70" width="22" height="106"/><rect x="110" y="84" width="18" height="92"/><rect x="272" y="84" width="18" height="92"/></g>
  <path d="M30 70h42M328 70h42M102 84h34M264 84h34" stroke="#B88A54" stroke-width="5"/>
  <path d="M120 60L200 24l80 36z" fill="#C9A06A" stroke="#8A5A3A" stroke-width="2"/>
  <rect x="170" y="112" width="60" height="64" rx="6" fill="#8E2E3A" stroke="#F3B12B" stroke-width="3"/><path d="M170 112q30-26 60 0" fill="#8E2E3A" stroke="#F3B12B" stroke-width="3"/>
  <path d="M182 104l6-12 6 8 6-12 6 12 6-8 6 12z" fill="#F3B12B"/>
  <rect x="150" y="176" width="100" height="10" fill="#6B2E2E"/><rect x="164" y="186" width="72" height="54" fill="#A8323A" opacity=".85"/>`,
 exile:()=>`<defs><linearGradient id="jsky-exile" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E8A65A"/><stop offset="1" stop-color="#F6DDB0"/></linearGradient></defs><rect width="400" height="240" fill="url(#jsky-exile)"/>
  <circle cx="90" cy="60" r="24" fill="#FFF1C8" opacity=".9"/>
  <g fill="#C9905A" stroke="#9A6A3A" stroke-width="2"><path d="M230 170V146h140v24z"/><path d="M248 146v-24h104v24z"/><path d="M266 122v-24h68v24z"/><path d="M284 98v-22h32v22z"/></g>
  <path d="M296 76h8v-10h-8z" fill="#9A6A3A"/>
  <path d="M0 180q100-14 200 0t200 0v60H0z" fill="#C9A06A"/>
  <path class="j-wave" d="M0 206q50-8 100 0t100 0 100 0 100 0v34H0z" fill="#4F8FB8"/><path d="M0 214q50-6 100 0t100 0 100 0 100 0" stroke="#8CC8E2" stroke-width="2" fill="none"/>
  <g stroke="#5E8A3A" stroke-width="3" fill="none"><path d="M56 206q-6-40 8-70M64 136q-14 4-22 18M64 136q12 2 22 16M64 136q-2-12 8-20"/><path d="M150 206q4-36-6-60M144 146q-12 2-18 14M144 146q10-2 18 10"/></g>
  <g fill="#7A4A2A"><path d="M84 188l6-22 6 22z"/><circle cx="90" cy="162" r="5"/><path d="M110 190l6-20 6 20z"/><circle cx="116" cy="166" r="5"/></g>
  <path d="M60 150l10 6" stroke="#B88A54" stroke-width="2"/><path d="M58 146q4 10 14 8" stroke="#E0C27A" stroke-width="2" fill="none"/>`,
 pentecost:()=>`<defs><linearGradient id="jsky-pentecost" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F07A3A"/><stop offset="1" stop-color="#FFE0A8"/></linearGradient><radialGradient id="jglow-pentecost"><stop offset="0" stop-color="#FFF4C8" stop-opacity=".95"/><stop offset="1" stop-color="#FFF4C8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="240" fill="url(#jsky-pentecost)"/>
  <circle cx="200" cy="70" r="90" fill="url(#jglow-pentecost)"/>
  <g class="j-rays" stroke="#FFF4C8" stroke-width="2" opacity=".55" fill="none"><path d="M40 40q60 20 120 10M240 30q70 10 130 0M20 90q80 10 140-6M250 84q70 14 140 0"/></g>
  <path d="M0 240V170h60v-30h50v30h40v-46h100v46h40v-26h50v26h60v70z" fill="#B88A5A" stroke="#8A5A3A" stroke-width="2"/>
  <g fill="#7A5A3A"><rect x="166" y="140" width="14" height="18"/><rect x="220" y="140" width="14" height="18"/><rect x="74" y="152" width="10" height="12"/><rect x="306" y="156" width="10" height="12"/></g>
  <g fill="#5A3A2A"><circle cx="90" cy="198" r="9"/><circle cx="130" cy="194" r="9"/><circle cx="170" cy="200" r="9"/><circle cx="210" cy="196" r="9"/><circle cx="250" cy="200" r="9"/><circle cx="290" cy="194" r="9"/><circle cx="330" cy="198" r="9"/></g>
  <g class="j-flame" fill="#FF8A2A"><path d="M90 182q-6-8 0-16q6 8 0 16z"/><path d="M130 178q-6-8 0-16q6 8 0 16z"/><path d="M170 184q-6-8 0-16q6 8 0 16z"/><path d="M210 180q-6-8 0-16q6 8 0 16z"/><path d="M250 184q-6-8 0-16q6 8 0 16z"/><path d="M290 178q-6-8 0-16q6 8 0 16z"/><path d="M330 182q-6-8 0-16q6 8 0 16z"/></g>
  <g fill="#FFE27A"><path d="M90 180q-3-5 0-10q3 5 0 10z"/><path d="M130 176q-3-5 0-10q3 5 0 10z"/><path d="M170 182q-3-5 0-10q3 5 0 10z"/><path d="M210 178q-3-5 0-10q3 5 0 10z"/><path d="M250 182q-3-5 0-10q3 5 0 10z"/><path d="M290 176q-3-5 0-10q3 5 0 10z"/><path d="M330 180q-3-5 0-10q3 5 0 10z"/></g>
  <path d="M0 214h400v26H0z" fill="#8A6A4A"/>`,
 journey:()=>`<defs><linearGradient id="jsky-journey" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7CC4E8"/><stop offset="1" stop-color="#E8F4F8"/></linearGradient></defs><rect width="400" height="240" fill="url(#jsky-journey)"/>
  <g class="j-cloud" fill="#fff" opacity=".9"><ellipse cx="80" cy="50" rx="34" ry="11"/><ellipse cx="100" cy="42" rx="20" ry="12"/><ellipse cx="300" cy="36" rx="30" ry="10"/></g>
  <path d="M0 150q60-20 130-6t110 0 160-8v24H0z" fill="#7FB0C8" opacity=".6"/>
  <path class="j-wave" d="M180 160q55-6 110 0t110 0v80H180z" fill="#3E86B8"/>
  <g transform="translate(286 120)"><path d="M-40 34h80l-12 16h-56z" fill="#7A4A2A"/><path d="M0 34V-26" stroke="#5A3A2A" stroke-width="3"/><path d="M2 -24q30 22 0 54z" fill="#F4EBDD" stroke="#C9B48A" stroke-width="1.5"/><path d="M-2 -18q-22 18 0 46z" fill="#EADFC8" stroke="#C9B48A" stroke-width="1.5"/></g>
  <path d="M0 240V170q60-14 110-4t90 10v64z" fill="#C9A06A"/>
  <path d="M10 240q30-40 70-52t110-14" stroke="#E8D2A0" stroke-width="14" fill="none" stroke-linecap="round"/>
  <g transform="translate(70 186)"><circle cx="0" cy="-22" r="7" fill="#7A4A2A"/><path d="M-8 -14h16l4 22h-24z" fill="#6E3A8C"/><path d="M10 -16l8 26" stroke="#5A3A2A" stroke-width="3"/></g>
  <g stroke="#5E8A3A" stroke-width="3" fill="none"><path d="M150 176q-4-30 6-46M156 130q-10 2-16 12M156 130q10 0 16 10"/></g>`,
 newcreation:()=>`<defs><linearGradient id="jsky-newcreation" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7FD8E8"/><stop offset="1" stop-color="#FFF6D8"/></linearGradient><radialGradient id="jglow-newcreation"><stop offset="0" stop-color="#FFFBE8" stop-opacity="1"/><stop offset="1" stop-color="#FFFBE8" stop-opacity="0"/></radialGradient></defs><rect width="400" height="240" fill="url(#jsky-newcreation)"/>
  <circle cx="200" cy="96" r="120" fill="url(#jglow-newcreation)"/>
  <g class="j-rays" stroke="#FFF4C8" stroke-width="3" opacity=".7"><path d="M200 96L200 0M200 96L120 10M200 96L280 10M200 96L60 50M200 96L340 50"/></g>
  <g fill="#F7E6B0" stroke="#E0B85A" stroke-width="2"><rect x="128" y="88" width="144" height="78"/><rect x="150" y="62" width="22" height="104"/><rect x="228" y="62" width="22" height="104"/><rect x="188" y="46" width="24" height="120"/></g>
  <g fill="#9FE3F0"><rect x="194" y="56" width="12" height="16" rx="6"/><rect x="155" y="74" width="12" height="14" rx="6"/><rect x="233" y="74" width="12" height="14" rx="6"/><rect x="180" y="126" width="40" height="40" rx="20"/></g>
  <path d="M0 240V172q100-16 200 0t200 0v68z" fill="#7FCB6A"/>
  <path class="j-wave" d="M180 166q8 30-20 74h80q-28-44-20-74z" fill="#7FD0F0" opacity=".95"/>
  <g transform="translate(96 168)"><path d="M0 0v-46" stroke="#7A4A2A" stroke-width="7"/><circle cx="0" cy="-60" r="26" fill="#4FAE5A"/><g fill="#F3B12B"><circle cx="-10" cy="-64" r="4"/><circle cx="10" cy="-56" r="4"/><circle cx="2" cy="-74" r="4"/><circle cx="-14" cy="-50" r="4"/></g></g>
  <g transform="translate(304 168)"><path d="M0 0v-46" stroke="#7A4A2A" stroke-width="7"/><circle cx="0" cy="-60" r="26" fill="#4FAE5A"/><g fill="#E0645A"><circle cx="-10" cy="-64" r="4"/><circle cx="10" cy="-56" r="4"/><circle cx="2" cy="-74" r="4"/><circle cx="14" cy="-48" r="4"/></g></g>`
};
{const ss0=sceneSVG;sceneSVG=function(k){if(SCENE_NEW[k])return `<svg class="j-scene-svg" viewBox="0 0 400 240" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${SCENE_NEW[k]()}</svg>`;return ss0.apply(this,arguments)}}
Object.assign(SB_GROUND,{palace:'#8A5A3A',exile:'#C9A06A',pentecost:'#8A6A4A',journey:'#C9A06A',newcreation:'#6FBF5A'});
Object.assign(LSV,{
 palace:`<path d="M0 104h160v16H0z" fill="#8A5A3A"/><g fill="#E9D3A6" stroke="#B88A54" stroke-width="1.5"><rect x="20" y="52" width="12" height="52"/><rect x="128" y="52" width="12" height="52"/></g><path d="M40 104V60l40-24 40 24v44z" fill="#C9A06A" stroke="#8A5A3A" stroke-width="1.5"/><rect x="66" y="74" width="28" height="30" rx="3" fill="#8E2E3A" stroke="#F3B12B" stroke-width="1.5"/><path class="ls-tw" d="M70 66l4-8 4 6 4-8 4 8 4-6 4 8z" fill="#F3B12B"/>`,
 exile:`<path d="M0 98q40-6 80 0t80 0v22H0z" fill="#C9A06A"/><path class="ls-drift2" d="M0 108q20-4 40 0t40 0 40 0 40 0v12H0z" fill="#4F8FB8"/><g fill="#C9905A" stroke="#9A6A3A" stroke-width="1.2"><path d="M92 98V86h56v12z"/><path d="M100 86V74h40v12z"/><path d="M108 74V62h24v12z"/></g><g stroke="#5E8A3A" stroke-width="2" fill="none"><path d="M24 104q-4-26 6-44M30 60q-10 2-14 12M30 60q8 0 14 10"/></g><path d="M26 74l8 4" stroke="#E0C27A" stroke-width="1.5"/>`,
 pentecost:`<path d="M0 104h160v16H0z" fill="#8A6A4A"/><path d="M10 104V70h40v-16h60v16h40v34z" fill="#B88A5A" stroke="#8A5A3A" stroke-width="1.2"/><g fill="#5A3A2A"><circle cx="40" cy="96" r="6"/><circle cx="64" cy="94" r="6"/><circle cx="88" cy="96" r="6"/><circle cx="112" cy="94" r="6"/></g><g class="ls-tw" fill="#FF8A2A"><path d="M40 86q-4-6 0-12q4 6 0 12z"/><path d="M64 84q-4-6 0-12q4 6 0 12z"/><path d="M88 86q-4-6 0-12q4 6 0 12z"/><path d="M112 84q-4-6 0-12q4 6 0 12z"/></g>`,
 journey:`<path d="M60 96q25-4 50 0t50 0v24H60z" fill="#3E86B8"/><path d="M0 104q30-10 70-4v20H0z" fill="#C9A06A"/><g class="ls-drift2" transform="translate(112 80)"><path d="M-22 14h44l-6 8h-32z" fill="#7A4A2A"/><path d="M0 14V-22" stroke="#5A3A2A" stroke-width="2"/><path d="M1 -20q18 14 0 32z" fill="#F4EBDD"/></g><path d="M6 118q20-20 56-24" stroke="#E8D2A0" stroke-width="6" fill="none" stroke-linecap="round"/>`,
 newcreation:`<circle class="ls-glow" cx="80" cy="48" r="40" fill="#FFF6D0" opacity=".7"/><path d="M0 104h160v16H0z" fill="#7FCB6A"/><g fill="#F7E6B0" stroke="#E0B85A" stroke-width="1.2"><rect x="52" y="56" width="56" height="48"/><rect x="72" y="40" width="16" height="64"/></g><path d="M72 104q4 8-6 16h28q-10-8-6-16z" fill="#7FD0F0"/><g transform="translate(26 104)"><path d="M0 0v-22" stroke="#7A4A2A" stroke-width="4"/><circle cx="0" cy="-30" r="14" fill="#4FAE5A"/><circle class="ls-tw" cx="4" cy="-32" r="2.5" fill="#F3B12B"/></g>`
});
Object.assign(LSP,{palace:['#B98AD0','#8A5A3A','sparkle'],exile:['#F2C58A','#C9A06A','dust'],pentecost:['#FFB878','#8A6A4A','embers'],journey:['#A8DCF0','#C9A06A','birds'],newcreation:['#BFF0F4','#6FBF5A','sparkle']});
const ACT_PAL={creation:['#B8E6BA','#3E8A3E','fireflies'],promise:['#A8DDF2','#6DB55A','clouds'],rescue:['#F6D07C','#C99A54','dust'],kingdom:['#8CCBDD','#5E9F6A','birds'],exile:['#F2C58A','#B8925A','dust'],jesus:['#A3DAF0','#4E9A5A','birds'],church:['#FFC99A','#9A6A48','sparkle'],newcreation:['#BFF0F4','#6FBF5A','sparkle']};
/* calm story maps: one sky-to-ground fade per act, a vignette on every other lesson, one gentle ambient layer */
{const pl0=paintLandscapes;paintLandscapes=function(){
  const story=$$('#main .sb').filter(sb=>!sb.dataset.ls&&!sb.classList.contains('wm-beliefs')&&!sb.classList.contains('wm-books')&&curPath()==='events');
  if(!story.length)return pl0.apply(this,arguments);
  let prev=null;
  for(const sb of $$('#main .sb')){if(sb.dataset.ls){prev=sb.style.getPropertyValue('--g')||prev;continue}sb.dataset.ls=1;
    const stops=[...sb.querySelectorAll('.sb-stop')].map(st=>{const b=st.querySelector('[data-level]');return {y:parseFloat(st.style.top),x:parseFloat(st.style.left),id:b?+b.dataset.level:null}});
    const zones=stops.filter(z=>z.id).map(z=>({...z,k:LSV[SCENE_OF(z.id)]?SCENE_OF(z.id):'hills'}));if(!zones.length)continue;
    const H=sb.offsetHeight,ak=(sb.closest('[data-act]')||{dataset:{}}).dataset.act,home=ACT_PAL[ak]||LSP[zones[0].k],sky=home[0],gnd=home[1];
    const mid=`color-mix(in srgb,${sky} 55%,${gnd})`;
    const bl=Math.min(320,Math.round(H*.34)),grad=[`${prev||sky} 0px`,`${sky} ${bl}px`,`${mid} ${Math.round(Math.max(H*.5,bl+120))}px`,`${gnd} ${Math.round(H*.85)}px`,`${gnd} ${H}px`];
    sb.style.background=`linear-gradient(to bottom,${grad.join(',')})`;sb.style.setProperty('--g',gnd);prev=gnd;
    sb.querySelectorAll('.sb-sky,.sb-fade,.sb-deco').forEach(e=>e.remove());
    let html='';zones.forEach((z,i)=>{if(i%2)return;const left=z.x>=50,vx=left?2:52;
      html+=`<span class="ls-v ${left?'l':'r'}" style="left:${vx}%;top:${z.y-86}px">${'<svg viewBox="0 0 160 120" preserveAspectRatio="xMidYMax meet" aria-hidden="true">'+LSV[z.k]+'</svg>'}</span>`});
    const kind=home[2],amb=lsAmb(kind,40,H-80,zones[0].id).split('</span>').filter((_,i)=>i%2===0).join('</span>');
    html+=amb;
    sb.insertAdjacentHTML('afterbegin',`<div class="lsc calm">${html}</div>`)}
  return pl0.apply(this,arguments)}}
