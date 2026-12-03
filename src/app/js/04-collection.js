/* ============ COLLECTION ============ */
function renderCollection(){
  const m=$('#main'); const own=owned().length; const bonus=((xpMult()-1)*100).toFixed(1).replace(/\.0$/,'');
  const ready=CHARS.filter(canUpgrade).length;
  m.innerHTML=`<h1 class="h-sec">Character cards</h1><p class="sub">${own} of ${CHARS.length} collected · Your collection adds <b>+${bonus}% XP</b> to every lesson. Duplicates and talents level up a card, and higher levels give more XP.</p>
  ${ready?`<div class="banner"><span class="c-gold" style="width:34px;flex:none">${I.bolt}</span><div><b>${ready} card${ready>1?'s':''} ready to upgrade</b><p>Tap a glowing card to level it up.</p></div></div>`:''}
  ${setsHTML()}
  ${RAR.slice().reverse().map(r=>`<h3 class="label" style="margin:18px 0 8px">${r}</h3><div class="cards">${CHARS.filter(c=>c.r===r&&(!c.event||S.cards[c.id])).map(cardTile).join('')}</div>`).join('')}
  ${CHARS.some(c=>c.event&&!S.cards[c.id])?`<p class="sub" style="margin-top:14px;font-size:13px">Some event cards are hidden until you earn them in the Advent event.</p>`:''}
  <p class="sub" style="margin-top:18px">Tap any character to read their story, their own words in Scripture, and to take their quiz.</p>`;
  $$('.card').forEach(b=>b.onclick=()=>{SFX.tap();const id=b.dataset.card,c=CHARS.find(x=>x.id===id);
    if(S.cards[id])return openProfile(id);
    sheet(`<div class="center r-${c.r}" style="gap:8px">${charMedal(id,'big-medal',true)}<span class="rar">${c.r}</span><h2 style="margin:0">Not found yet</h2><p class="sub" style="margin:0">This ${c.r} card can drop from any chest${c.event?' during a limited event':''}. Find it to meet who's inside.</p></div><div class="list" style="margin-top:14px"><button class="btn block" data-close>OK</button></div>`)});
  bindSets();
}
function cardTile(c){const n=S.cards[c.id]||0;if(!n)return `<button class="card r-${c.r} missing" data-card="${c.id}" aria-label="Card not found yet">${charMedal(c.id,'',true)}<span class="nm">?</span></button>`;
  const lv=cardLv(c.id), cost=CARD_COST[lv], have=n-1, up=canUpgrade(c);
  return `<button class="card r-${c.r} ${up?'can-up':''}" data-card="${c.id}"><span class="lv">Lv ${lv}</span>${charMedal(c.id)}<span class="nm">${esc(c.n)}</span>
   ${cost?`<span class="copies"><i style="width:${Math.min(100,have/cost.copies*100)}%"></i><em>${have}/${cost.copies}</em></span>`:'<span class="copies max"><em>MAX</em></span>'}</button>`}
function cardSheet(id){
  const c=CHARS.find(x=>x.id===id), n=S.cards[id]||0;
  if(!n)return sheet(`<h2>Not found yet</h2><p class="sub">This ${c.r} card can drop from any chest. ${c.r==='legendary'?'Legendary cards are most likely in a Legendary Chest.':''}</p><button class="btn block" data-close>OK</button>`);
  const lv=cardLv(id), cost=CARD_COST[lv], have=n-1, up=canUpgrade(c);
  const pct=v=>(v*100).toFixed(1).replace(/\.0$/,'');
  sheet(`<div style="display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center" class="r-${c.r}"><div id="bm">${charMedal(c.id,'big-medal')}</div><span class="rar">${c.r} · Level ${lv}</span><h2>${esc(c.n)}</h2><p style="margin:0">${esc(c.fact)}</p>
   <div class="panel" style="width:100%;text-align:left;margin-top:8px"><div class="row" style="justify-content:space-between"><span class="label">XP bonus</span><b>+${pct(cardPerk(c))}%${cost?` → +${pct(cardPerk(c,lv+1))}%`:''}</b></div>
   ${cost?`<div class="row" style="justify-content:space-between;margin-top:10px"><span class="label">Copies to Level ${lv+1}</span><b>${have}/${cost.copies}</b></div><div class="xpbar" style="margin-top:6px"><i style="width:${Math.min(100,have/cost.copies*100)}%;background:var(--sky)"></i></div><div class="row" style="justify-content:space-between;margin-top:10px"><span class="label">Practice points</span><b>${cardMem(id)}/${cost.mem}</b></div><div class="xpbar" style="margin-top:6px"><i style="width:${Math.min(100,cardMem(id)/cost.mem*100)}%;background:var(--grass,#2FA36B)"></i></div><p class="sub" style="margin:6px 0 0;font-size:13px">Earn practice points by finishing and replaying lessons about this character.</p>`:'<p class="sub" style="margin:8px 0 0">This card is at max level!</p>'}</div></div>
   <div class="list" style="margin-top:14px">${cost?`<button class="btn gold block" id="upg" ${up?'':'disabled'}>Upgrade to Level ${lv+1}</button>${up?'':`<p class="sub" style="margin:0;text-align:center;font-size:13px">${have<cost.copies?`Find ${cost.copies-have} more cop${cost.copies-have>1?'ies':'y'} in chests.`:`Practise ${cost.mem-cardMem(id)} more points of lessons about ${esc(c.n.replace(/^The /,'').split(',')[0])}.`}</p>`}`:''}<button class="btn ghost block" data-close>Close</button></div>`,s=>{
    const u=$('#upg',s);if(u)u.onclick=()=>{if(!canUpgrade(c))return;S.cards[id]-=cost.copies;S.cardLv[id]=lv+1;save();
      SFX.reveal(c.r);const r=$('#bm',s).getBoundingClientRect();confetti(['#F3B12B','#FFE38A','#FFFFFF','#2F9BE6'],{x:r.left+r.width/2,y:r.top+r.height/2,n:160,spread:15,up:14,star:true});
      render();if($('#profov'))openProfile(id);cardSheet(id);toast(`${c.n} is now Level ${lv+1}!`)};
  });
}

/* ============ CHARACTER PORTRAITS (parametric cartoon busts, same chunky style as Barley) ============ */
const SKIN={a:'#F2C9A4',b:'#DDA27A',c:'#B97A52',d:'#8A5434'};
const HAIR={blk:'#2F2433',brn:'#7A4A2E',aub:'#9A4424',gry:'#B9B5AE',wht:'#EEEBE4',gld:'#E2AA3C'};
// look: skin, hair, style (cap|curly|wild|bald|long), beard (none|short|full|long), head (none|cloth|veil|turban|crown|halo), headC, robe, trim, age (young|adult|old), acc
const LOOK={
 shep:{skin:'b',hair:'brn',style:'cap',beard:'short',head:'cloth',headC:'#C9A46B',band:'#7A5230',robe:'#8A6A44',trim:'#C9A46B',acc:'crook'},
 andrew:{skin:'b',hair:'brn',style:'curly',beard:'full',robe:'#2F7FB8',trim:'#9CC8E6',acc:'fish'},
 martha:{skin:'a',hair:'blk',head:'veil',headC:'#C8643B',robe:'#7C8F3A',trim:'#E8D9A8',acc:'bowl',fem:1},
 zacc:{skin:'b',hair:'blk',style:'cap',beard:'short',robe:'#6B3FA0',trim:'#F3B12B',acc:'leaf',small:1},
 simon:{skin:'d',hair:'blk',style:'curly',beard:'full',robe:'#C98A2E',trim:'#7A4E1A',acc:'beam'},
 bart:{skin:'c',hair:'blk',style:'cap',beard:'full',robe:'#B23A3A',trim:'#E8B4A0',acc:'cloak',joy:1},
 joseph:{skin:'b',hair:'brn',style:'cap',beard:'full',head:'cloth',headC:'#E3D3B0',band:'#7A5230',robe:'#3E8A5A',trim:'#C7E0B0',acc:'hammer'},
 matthew:{skin:'a',hair:'blk',style:'cap',beard:'short',robe:'#2E5E9E',trim:'#F3B12B',acc:'coin'},
 thomas:{skin:'b',hair:'blk',style:'curly',beard:'short',robe:'#8A2E4A',trim:'#E3A6B8',acc:'none',brow:1},
 nico:{skin:'a',hair:'gry',style:'cap',beard:'long',head:'turban',headC:'#F1EBDD',band:'#2F5FA8',robe:'#3B3F8F',trim:'#B8C2F0',acc:'lamp',age:'old'},
 magi:{skin:'c',hair:'blk',style:'cap',beard:'long',head:'crown',headC:'#F3B12B',robe:'#7B2E8E',trim:'#F3B12B',acc:'gift'},
 jbapt:{skin:'c',hair:'brn',style:'wild',beard:'long',robe:'#8A5A2B',trim:'#B98A55',acc:'water',shaggy:1},
 magd:{skin:'a',hair:'aub',head:'veil',headC:'#D2577A',robe:'#F2E6D6',trim:'#D2577A',acc:'jar',fem:1},
 japost:{skin:'a',hair:'brn',style:'curly',beard:'none',robe:'#1F8A7A',trim:'#9FE0D2',acc:'scroll',age:'young'},
 lazarus:{skin:'a',hair:'brn',style:'cap',beard:'short',robe:'#F4F1EA',trim:'#C9C2B4',acc:'wrap',wow:1},
 peter:{skin:'b',hair:'gry',style:'curly',beard:'full',robe:'#1F5FA8',trim:'#9CC2EE',acc:'net'},
 mary:{skin:'a',hair:'brn',head:'veil',headC:'#3F7BD1',robe:'#F2EEE6',trim:'#3F7BD1',acc:'star',fem:1,age:'young'},
 simeon:{skin:'a',hair:'wht',style:'bald',beard:'long',robe:'#C9B48A',trim:'#8A6A3A',acc:'none',age:'old'},
 elizabeth:{skin:'b',hair:'gry',head:'veil',headC:'#7B5CC0',robe:'#E7DDC8',trim:'#7B5CC0',acc:'none',fem:1,age:'old'},
 anna:{skin:'a',hair:'wht',head:'veil',headC:'#6E6A86',robe:'#4A3F6B',trim:'#B9B2D6',acc:'none',fem:1,age:'old'},
 gabriel:{skin:'a',hair:'gld',style:'curly',beard:'none',head:'halo',robe:'#FFFFFF',trim:'#F3B12B',acc:'wings',age:'young',glow:1}
};
/* ===== character art v2: darker-shade outlines, one shadow + one highlight lit from the upper left, bigger eyes ===== */
const CHC=new Map();
function hexHsl(h){h=String(h).replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');
  const r=parseInt(h.slice(0,2),16)/255,g=parseInt(h.slice(2,4),16)/255,b=parseInt(h.slice(4,6),16)/255,mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;
  let hh=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return [hh,s*100,l*100]}
function hslHex(h,s,l){s=Math.max(0,Math.min(100,s))/100;l=Math.max(6,Math.min(97,l))/100;h=((h%360)+360)%360;
  const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));
  return '#'+[f(0),f(8),f(4)].map(x=>Math.round(x*255).toString(16).padStart(2,'0')).join('')}
/* shift lightness/saturation, nudging the hue toward purple so shadows stay rich instead of muddy */
function tone(hex,dl,ds=0,toward=0){if(!hex||hex[0]!=='#')return hex;const key=hex+'|'+dl+'|'+ds+'|'+toward;if(CHC.has(key))return CHC.get(key);
  let [h,s,l]=hexHsl(hex);if(toward&&s>4){const d=((265-h+540)%360)-180;h+=Math.sign(d)*Math.min(Math.abs(d),toward)}
  const out=hslHex(h,s+ds,l+dl);CHC.set(key,out);return out}
const shd=c=>tone(c,-13,6,12), lnc=c=>tone(c,-36,10,8), hil=c=>tone(c,12,-4,0);
/* robes: no dull tans or muddy browns at small sizes */
function vivid(c){if(!c||c[0]!=='#')return c;const key='v'+c;if(CHC.has(key))return CHC.get(key);let [h,s,l]=hexHsl(c);
  const out=hslHex(h,Math.max(s,44),Math.min(64,Math.max(34,l)));CHC.set(key,out);return out}
const CH_INK='#2B2340';

function portrait(id,opt={}){
  const L=LOOK[id]||{skin:'b',hair:'brn',style:'cap',beard:'short',robe:'#888',trim:'#ccc'};
  const sil=opt.sil,H=charHead(id,{sil}),f=H.f,line=H.line,ink=H.ink;
  const y=L.small?4:0;
  let back='',acc='';
  if(L.acc==='wings')back+=`<path d="M22 70C6 58 4 36 14 24c6 14 14 22 24 26z" fill="${f('#FFFFFF')}" stroke="${f('#D9CDB0')}" stroke-width="2"/><path d="M78 70c16-12 18-34 8-46-6 14-14 22-24 26z" fill="${f('#FFFFFF')}" stroke="${f('#D9CDB0')}" stroke-width="2"/>`;
  if(L.glow&&!sil)back+=`<circle cx="50" cy="46" r="34" fill="#FFF4C8" opacity=".55"/>`;
  const R=vivid(L.robe),RS=shd(R),RL=lnc(R),bust=`M12 104C13 80 30 ${70+y} 50 ${70+y}S87 80 88 104Z`;
  const robe=`<path d="${bust}" fill="${f(R)}"/>${sil?'':`<path d="M64 ${72+y}Q84 78 87 104H73Q73 86 60 ${72+y}Z" fill="${RS}"/><ellipse cx="50" cy="${72+y}" rx="13" ry="4.4" fill="${RS}"/><path d="M22 96Q24 84 34 ${77+y}" stroke="${hil(R)}" stroke-width="2.4" fill="none" stroke-linecap="round" opacity=".6"/>`}<path d="${bust}" fill="none" stroke="${f(RL)}" stroke-width="2.4"/><path d="M40 ${71+y}Q50 ${80+y} 60 ${71+y}" stroke="${f(L.trim)}" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const shag=L.shaggy&&!sil?`<path d="M24 92l4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6" stroke="#6B4320" stroke-width="2" fill="none" stroke-linejoin="round"/>`:'';
  const A={
    crook:`<path d="M80 104V58q0-8 7-8t7 8" stroke="${f('#7A5230')}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    fish:`<g transform="translate(72 74) rotate(-20)"><path d="M0 8q10-10 20 0q-10 10-20 0z" fill="${f('#8FB8D6')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M20 8l7-6v12z" fill="${f('#8FB8D6')}"/><circle cx="5" cy="7" r="1.3" fill="${f(ink)}"/></g>`,
    bowl:`<path d="M70 84h22q-2 12-11 12t-11-12z" fill="${f('#B8763A')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M73 80q8-6 16 0" stroke="${f('#F3D9A0')}" stroke-width="3" fill="none"/>`,
    leaf:`<path d="M74 96q-2-22 18-28-2 20-18 28z" fill="${f('#4E9A3E')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M76 94q6-12 14-22" stroke="${f('#2F6A25')}" stroke-width="1.5" fill="none"/>`,
    beam:`<rect x="62" y="64" width="40" height="10" rx="2" transform="rotate(-28 62 64)" fill="${f('#9A6A3A')}" stroke="${f('#5E3E1E')}" stroke-width="2"/>`,
    cloak:`<path d="M60 76q16 4 24 24l-14 4q-2-16-10-28z" fill="${f('#8E2626')}"/>`,
    hammer:`<path d="M84 104V76" stroke="${f('#8A5A2B')}" stroke-width="4" stroke-linecap="round"/><rect x="76" y="70" width="16" height="7" rx="2" fill="${f('#7F8B97')}" stroke="${f(line)}" stroke-width="1.5"/>`,
    coin:`<circle cx="82" cy="84" r="8" fill="${f('#F6C445')}" stroke="${f('#B97A0C')}" stroke-width="2"/><circle cx="76" cy="94" r="6" fill="${f('#F6C445')}" stroke="${f('#B97A0C')}" stroke-width="2"/>`,
    lamp:`<path d="M68 92c0-4 6-6 12-6h9l-3 6c-2 2-6 3-10 3-5 0-8-1-8-3z" fill="${f('#C98A2E')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M88 85c-2-3-1-6 1-8 0 3 3 4 2 7-.5 1-2 1.5-3 1z" fill="${f('#F08A24')}"/>`,
    gift:`<rect x="72" y="80" width="18" height="16" rx="2" fill="${f('#F3B12B')}" stroke="${f('#B97A0C')}" stroke-width="2"/><path d="M81 80v16M72 87h18" stroke="${f('#D2577A')}" stroke-width="2.5"/><path d="M86 18l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${f('#FFE38A')}"/>`,
    water:`<path d="M84 70c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="${f('#4AAEF0')}" stroke="${f('#1C74B3')}" stroke-width="1.5"/>`,
    jar:`<path d="M76 78h12v4q4 3 4 9 0 7-10 7t-10-7q0-6 4-9z" fill="${f('#E9D9B8')}" stroke="${f('#8A6A3A')}" stroke-width="1.8"/><rect x="77" y="74" width="10" height="5" rx="1.5" fill="${f('#8A6A3A')}"/>`,
    scroll:`<rect x="70" y="78" width="24" height="16" rx="3" fill="${f('#F3E7C8')}" stroke="${f('#A8864E')}" stroke-width="1.8"/><path d="M74 83h16M74 88h12" stroke="${f('#A8864E')}" stroke-width="1.5"/>`,
    wrap:`<path d="M24 86l52-8M22 96l56-8" stroke="${f('#D8D0C0')}" stroke-width="5" stroke-linecap="round"/>`,
    net:`<path d="M66 72l28 6-4 24-28-4z" fill="none" stroke="${f('#C9A46B')}" stroke-width="2"/><path d="M73 74l-4 26M80 75l-3 26M87 77l-3 24M66 80l27 5M65 88l27 5M64 95l26 4" stroke="${f('#C9A46B')}" stroke-width="1.4"/>`,
    star:`<path d="M84 64l3 7 7 1-5 5 1.5 7-6.5-3.5-6.5 3.5 1.5-7-5-5 7-1z" fill="${f('#FFE38A')}" stroke="${f('#F3B12B')}" stroke-width="1.5"/>`,
    wings:'',none:''
  };
  acc=A[L.acc]||'';
  return `<svg class="portrait" viewBox="11 12 80 80" aria-hidden="true">${back}${robe}${shag}<g transform="translate(0 ${y})">${H.back}${H.face}${H.hair}${H.beard}${H.extra}${H.eyes}${H.mouth}${H.front}</g>${acc}</svg>`;
}
// Shared head drawing for busts and full-body characters (head centered near 50,47)
function charHead(id,o={}){
  const L=LOOK[id]||{skin:'b',hair:'brn',style:'cap',beard:'short',robe:'#888',trim:'#ccc'};
  const sk=SKIN[L.skin]||SKIN.b,hr=HAIR[L.hair]||HAIR.brn,ink=CH_INK,line='rgba(58,40,52,.7)',sil=o.sil,f=c=>sil?'#2A3436':c,mood=o.mood||'';
  const skS=shd(sk),skL=lnc(sk),hrL=lnc(hr),hrS=shd(hr),hrH=hil(hr),W=2.4,lightHair=L.hair==='wht'||L.hair==='gry';
  const hc=L.headC||'#C9A46B',hcL=lnc(hc),hcS=shd(hc),hcH=hil(hc);
  let back='',face='',hair='',beard='',eyes='',mouth='',extra='',front='';
  if(L.head==='veil')back+=`<path d="M27 84Q22 40 30 28Q50 12 70 28Q78 40 73 84Q50 76 27 84Z" fill="${f(hc)}" stroke="${f(hcL)}" stroke-width="${W}" stroke-linejoin="round"/>${sil?'':`<path d="M64 30Q75 42 71.5 81.5L65.5 80Q68 52 60 33Z" fill="${hcS}"/>`}`;
  if(L.head==='cloth')back+=`<path d="M30 70Q26 40 33 30Q50 18 67 30Q74 40 70 70Q50 64 30 70Z" fill="${f(hc)}" stroke="${f(hcL)}" stroke-width="${W}" stroke-linejoin="round"/>${sil?'':`<path d="M62 30Q71 40 68.5 68.5L63 67.5Q65 46 58 33Z" fill="${hcS}"/>`}`;
  if(L.style==='long'||L.style==='wild')back+=`<path d="M30 60Q24 30 50 24Q76 30 70 60Q66 44 50 42Q34 44 30 60Z" fill="${f(hr)}" stroke="${f(hrL)}" stroke-width="2" stroke-linejoin="round"/>`;
  face+=`<rect x="44" y="56" width="12" height="16" rx="5" fill="${f(sk)}"/>${sil?'':`<ellipse cx="50" cy="65.5" rx="7" ry="3.4" fill="${skS}"/>`}`;
  if(L.head!=='veil')face+=`<circle cx="33" cy="49" r="4.2" fill="${f(sk)}" stroke="${f(skL)}" stroke-width="1.6"/><circle cx="67" cy="49" r="4.2" fill="${f(sk)}" stroke="${f(skL)}" stroke-width="1.6"/>${sil?'':`<path d="M32.4 47.2q1.8 1.4 .6 3.6M67.6 47.2q-1.8 1.4-.6 3.6" stroke="${skS}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`}`;
  face+=`<ellipse cx="50" cy="47" rx="17" ry="19" fill="${f(sk)}"/>`;
  if(!sil){
    face+=`<path d="M50 28A17 19 0 0 1 50 66A12 19 0 0 0 50 28Z" fill="${skS}" opacity=".5"/>`;
    const fringe=L.head==='veil'||L.head==='cloth'||L.head==='turban'||((!L.head||L.head==='halo'||L.head==='crown')&&L.style!=='bald');
    if(fringe)face+=`<path d="M34 46Q37 36 50 36Q63 36 66 46Q61 39.5 50 39.5Q39 39.5 34 46Z" fill="${skS}" opacity=".55"/>`;
  }
  face+=`<ellipse cx="50" cy="47" rx="17" ry="19" fill="none" stroke="${f(skL)}" stroke-width="${W}"/>`;
  const hs=`stroke="${f(hrL)}" stroke-width="1.8" stroke-linejoin="round"`;
  if(!L.head||L.head==='halo'||L.head==='crown'){
    if(L.style==='cap'||L.style==='long'||L.style==='bun')hair=`<path d="M33 45Q32 26 50 26Q68 26 67 45Q62 34 50 34Q38 34 33 45Z" fill="${f(hr)}" ${hs}/>`+(L.style==='bun'?`<circle cx="50" cy="22" r="7.5" fill="${f(hr)}" ${hs}/>`:'')+(sil?'':`<path d="M37.5 38Q39 30 47 28.6" stroke="${hrH}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".85"/>`);
    if(L.style==='curly')hair=`<g fill="${f(hr)}" ${hs}><circle cx="34" cy="42" r="4.5"/><circle cx="66" cy="42" r="4.5"/><circle cx="37" cy="35" r="6"/><circle cx="63" cy="35" r="6"/><circle cx="45" cy="30" r="6.5"/><circle cx="55" cy="30" r="6.5"/></g>`+(sil?'':`<circle cx="43" cy="28" r="1.8" fill="${hrH}"/><circle cx="35" cy="33.5" r="1.4" fill="${hrH}"/>`);
    if(L.style==='wild')hair=`<path d="M30 44l-4-10 8 2-2-10 8 5 2-10 7 8 5-9 4 9 7-7 1 10 8-3-3 10 6 1-6 7Q50 32 30 44Z" fill="${f(hr)}" ${hs}/>`;
    if(L.style==='bald')hair=`<path d="M33 47Q33 38 37 36M67 47Q67 38 63 36" stroke="${f(hr)}" stroke-width="5" fill="none" stroke-linecap="round"/>`+(sil?'':`<ellipse cx="43" cy="33.5" rx="4.5" ry="2.2" fill="#fff" opacity=".35" transform="rotate(-20 43 33.5)"/>`);
  }
  const bs=`stroke="${f(hrL)}" stroke-width="1.8" stroke-linejoin="round"`;
  beard={short:`<path d="M34 50Q35 66 50 67Q65 66 66 50Q62 59 50 59Q38 59 34 50Z" fill="${f(hr)}" ${bs}/>`+(sil?'':`<path d="M40 62Q50 68 60 62Q58 65.8 50 66.4Q42 65.8 40 62Z" fill="${hrS}"/>`),
    full:`<path d="M33 48Q33 71 50 73Q67 71 67 48Q63 60 50 60Q37 60 33 48Z" fill="${f(hr)}" ${bs}/>`+(sil?'':`<path d="M39 65Q50 74 61 65Q59 71 50 72.2Q41 71 39 65Z" fill="${hrS}"/>`),
    long:`<path d="M33 48Q32 80 50 84Q68 80 67 48Q63 60 50 60Q37 60 33 48Z" fill="${f(hr)}" ${bs}/>`+(sil?'':`<path d="M40 72Q50 86 60 72Q58 81 50 83Q42 81 40 72Z" fill="${hrS}"/><path d="M45 66Q46 74 48 79M55 66Q54 74 52 79" stroke="${hrS}" stroke-width="1.4" fill="none" stroke-linecap="round"/>`)}[L.beard]||'';
  if(!sil){
    const ey=48,closed=mood==='cheer'||L.joy,xl=43.5,xr=56.5;
    const eye=(x,rx,ry,hl)=>`<ellipse cx="${x}" cy="${ey}" rx="${rx}" ry="${ry}" fill="${ink}"/><circle cx="${x-rx*.38}" cy="${ey-ry*.42}" r="${hl}" fill="#fff"/><circle cx="${x+rx*.4}" cy="${ey+ry*.42}" r="${hl*.42}" fill="#fff" opacity=".9"/>`;
    eyes=closed?`<path d="M${xl-3.2} ${ey+.6}q3.2-4.2 6.4 0M${xr-3.2} ${ey+.6}q3.2-4.2 6.4 0" stroke="${ink}" stroke-width="2.4" fill="none" stroke-linecap="round"/>`
      :L.wow?eye(xl,3.5,4.4,1.5)+eye(xr,3.5,4.4,1.5):eye(xl,2.9,3.8,1.25)+eye(xr,2.9,3.8,1.25);
    if(L.age==='old'&&!closed)eyes+=`<path d="M${xl-3.6} ${ey-4.6}H${xl+3.6}V${ey-1.6}Q${xl} ${ey-3.4} ${xl-3.6} ${ey-1.6}Z" fill="${sk}"/><path d="M${xr-3.6} ${ey-4.6}H${xr+3.6}V${ey-1.6}Q${xr} ${ey-3.4} ${xr-3.6} ${ey-1.6}Z" fill="${sk}"/><path d="M${xl-3.4} ${ey-1.6}Q${xl} ${ey-3.4} ${xl+3.4} ${ey-1.6}M${xr-3.4} ${ey-1.6}Q${xr} ${ey-3.4} ${xr+3.4} ${ey-1.6}" stroke="${skL}" stroke-width="1.3" fill="none" stroke-linecap="round"/>`;
    const bc=lightHair?lnc(hr):tone(hr,-6),br=d=>`<path d="${d}" stroke="${bc}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
    if(mood==='kind')extra+=br(`M${xl-3} ${ey-6}L${xl+2.6} ${ey-7.8}`)+br(`M${xr+3} ${ey-6}L${xr-2.6} ${ey-7.8}`);
    else if(L.brow)extra+=br(`M${xl-3} ${ey-7.8}L${xl+2.8} ${ey-6}`)+br(`M${xr+3} ${ey-7.8}L${xr-2.8} ${ey-6}`);
    else extra+=br(`M${xl-2.8} ${ey-6.4}q2.8-1.6 5.6-.3`)+br(`M${xr-2.8} ${ey-6.7}q2.8-1.3 5.6.3`);
    if(L.age==='old')extra+=`<path d="M${xl-5.6} ${ey+1}l-2.4 1M${xr+5.6} ${ey+1}l2.4 1" stroke="${skL}" stroke-width="1.2" stroke-linecap="round" opacity=".6"/>`;
    extra+=`<ellipse cx="38.6" cy="54" rx="3.4" ry="2" fill="#FF8A8A" opacity=".4"/><ellipse cx="61.4" cy="54" rx="3.4" ry="2" fill="#FF8A8A" opacity=".4"/>`;
    if(!L.fem&&L.age!=='young')extra+=`<ellipse cx="50.7" cy="52.6" rx="1.9" ry="1.35" fill="${skS}"/>`;
    const lip=L.beard&&L.beard!=='none'?'#F7EDE4':tone(sk,-42,8,10);
    mouth=mood==='cheer'?`<path d="M45 55Q50.5 54 56 54.6Q55 61.5 50.2 61.5Q45.6 61.3 45 55Z" fill="#8E3B4A"/><path d="M47.3 59.6Q50.5 57.8 53.6 59.4Q52.4 61.2 50.3 61.2Q48.4 61.1 47.3 59.6Z" fill="#E6707A"/>`
      :L.wow&&mood!=='kind'?`<ellipse cx="50.4" cy="57.2" rx="2.6" ry="3.2" fill="#8E3B4A"/>`
      :mood==='kind'?`<path d="M46.5 57Q50.5 58.8 54.2 56.6" stroke="${lip}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
      :`<path d="M45.8 56Q50.4 60.2 54.8 55.3" stroke="${lip}" stroke-width="1.9" fill="none" stroke-linecap="round"/>`;
  }
  if(L.head==='veil')front+=`<path d="M31 45Q32 25 50 25Q68 25 69 45Q62 33 50 33Q38 33 31 45Z" fill="${f(hc)}" stroke="${f(hcL)}" stroke-width="1.8" stroke-linejoin="round"/>${L.age==='old'&&!sil?`<path d="M36 37Q50 31 64 37" stroke="${hr}" stroke-width="3" fill="none"/>`:''}${sil?'':`<path d="M35.5 38Q38 29 46 27.4" stroke="${hcH}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`}`;
  if(L.head==='cloth')front+=`<path d="M31 44Q31 24 50 24Q69 24 69 44Q62 34 50 34Q38 34 31 44Z" fill="${f(hc)}" stroke="${f(hcL)}" stroke-width="1.8" stroke-linejoin="round"/><path d="M32 38Q50 30 68 38" stroke="${f(L.band||hcL)}" stroke-width="3.5" fill="none"/>${sil?'':`<path d="M36 33Q39 27 46 26" stroke="${hcH}" stroke-width="2" fill="none" stroke-linecap="round" opacity=".8"/>`}`;
  if(L.head==='turban')front+=`<path d="M30 42Q28 20 50 18Q72 20 70 42Q62 33 50 33Q38 33 30 42Z" fill="${f(hc)}" stroke="${f(hcL)}" stroke-width="${W}" stroke-linejoin="round"/>${sil?'':`<path d="M60 20Q71 24 69.5 40Q66 37 63 35.5Q65 26 57 21Z" fill="${hcS}"/>`}<path d="M33 30Q50 22 67 30M31 36Q50 28 69 36" stroke="${f(L.band||hcL)}" stroke-width="2.5" fill="none"/>${sil?'':`<path d="M34 27Q38 21 46 19.6" stroke="${hcH}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".8"/>`}`;
  if(L.head==='crown')front+=`<path d="M33 32l3-14 7 8 7-11 7 11 7-8 3 14Q50 27 33 32Z" fill="${f(hc)}" stroke="${f('#B97A0C')}" stroke-width="2" stroke-linejoin="round"/>${sil?'':`<path d="M37 27l1.4-6" stroke="#FFF2C2" stroke-width="1.8" stroke-linecap="round"/>`}<circle cx="50" cy="23" r="2.4" fill="${f('#D2577A')}"/>`;
  if(L.head==='halo')front+=`<ellipse class="cf-halo" cx="50" cy="17" rx="15" ry="4.5" fill="none" stroke="${f('#F3B12B')}" stroke-width="3.5"/>`;
  return {L,sk,f,line,ink,back,face,hair,beard,eyes:`<g class="cf-eyes">${eyes}</g>`,mouth:`<g class="cf-mouth">${mouth}</g>`,extra,front};
}

// Full-body animated character. mood: 'ask' | 'cheer' | 'kind' | ''
function charFull(id,mood='',cls='',sil=false){
  const H=charHead(id,{mood,sil}),L=H.L,f=H.f,line=H.line;
  const R=vivid(L.robe),RS=f(shd(R)),RL=f(lnc(R)),RH=hil(R),robe=f(R),trim=f(L.trim),sk=f(H.sk),skL=f(lnc(H.sk));
  const wings=L.acc==='wings'?`<g class="cf-wing l"><path d="M38 78C14 72 4 46 14 26c6 18 16 30 30 38z" fill="${f('#FFFFFF')}" stroke="${f('#E3D7B8')}" stroke-width="2"/></g><g class="cf-wing r"><path d="M62 78c24-6 34-32 24-52-6 18-16 30-30 38z" fill="${f('#FFFFFF')}" stroke="${f('#E3D7B8')}" stroke-width="2"/></g>`:'';
  const glow=L.glow&&!sil?`<circle cx="50" cy="60" r="44" fill="#FFF4C8" opacity=".45"/>`:'';
  // items held in the right hand (hand at ~74,106) or worn
  const AF={
    crook:`<path d="M80 136V54q0-9 7-9t7 9" stroke="${f('#7A5230')}" stroke-width="4" fill="none" stroke-linecap="round"/>`,
    fish:`<g transform="translate(68 104) rotate(-25)"><path d="M0 8q10-10 20 0q-10 10-20 0z" fill="${f('#8FB8D6')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M20 8l7-6v12z" fill="${f('#8FB8D6')}"/><circle cx="5" cy="7" r="1.3" fill="${f(H.ink)}"/></g>`,
    bowl:`<path d="M64 104h20q-2 11-10 11t-10-11z" fill="${f('#B8763A')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M67 100q7-5 14 0" stroke="${f('#F3D9A0')}" stroke-width="3" fill="none"/>`,
    leaf:`<path d="M72 112q-4-24 16-32-1 22-16 32z" fill="${f('#4E9A3E')}" stroke="${f(line)}" stroke-width="1.5"/><path d="M74 110q6-14 12-26" stroke="${f('#2F6A25')}" stroke-width="1.5" fill="none"/>`,
    hammer:`<path d="M78 120V94" stroke="${f('#8A5A2B')}" stroke-width="4" stroke-linecap="round"/><rect x="70" y="88" width="16" height="7" rx="2" fill="${f('#7F8B97')}" stroke="${f(line)}" stroke-width="1.5"/>`,
    coin:`<circle cx="78" cy="106" r="7" fill="${f('#F6C445')}" stroke="${f('#B97A0C')}" stroke-width="2"/><path d="M76 103v6M80 103v6" stroke="${f('#B97A0C')}" stroke-width="1.2"/>`,
    lamp:`<path d="M66 110c0-4 6-6 12-6h9l-3 6c-2 2-6 3-10 3-5 0-8-1-8-3z" fill="${f('#C98A2E')}" stroke="${f(line)}" stroke-width="1.5"/><path class="cf-flame" d="M86 103c-2-3-1-6 1-8 0 3 3 4 2 7-.5 1-2 1.5-3 1z" fill="${f('#F08A24')}"/>`,
    gift:`<rect x="68" y="98" width="17" height="15" rx="2" fill="${f('#F3B12B')}" stroke="${f('#B97A0C')}" stroke-width="2"/><path d="M76.5 98v15M68 105h17" stroke="${f('#D2577A')}" stroke-width="2.5"/><path class="d-spark" d="M84 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="${f('#FFE38A')}"/>`,
    water:`<path class="cf-drop" d="M78 92c4 6 6 9 6 12a6 6 0 0 1-12 0c0-3 2-6 6-12z" fill="${f('#4AAEF0')}" stroke="${f('#1C74B3')}" stroke-width="1.5"/>`,
    jar:`<path d="M70 98h12v4q4 3 4 9 0 7-10 7t-10-7q0-6 4-9z" fill="${f('#E9D9B8')}" stroke="${f('#8A6A3A')}" stroke-width="1.8"/><rect x="71" y="94" width="10" height="5" rx="1.5" fill="${f('#8A6A3A')}"/>`,
    scroll:`<rect x="64" y="100" width="22" height="14" rx="3" fill="${f('#F3E7C8')}" stroke="${f('#A8864E')}" stroke-width="1.8"/><path d="M68 105h14M68 109h10" stroke="${f('#A8864E')}" stroke-width="1.5"/>`,
    net:`<path d="M62 74l24 4-2 30-24-4z" fill="none" stroke="${f('#C9A46B')}" stroke-width="2"/><path d="M68 76l-3 30M75 77l-3 30M81 78l-2 29M61 84l24 4M60 92l24 4M60 100l24 4" stroke="${f('#C9A46B')}" stroke-width="1.3"/>`,
    star:`<path class="d-spark" d="M80 84l3 7 7 1-5 5 1.5 7-6.5-3.5-6.5 3.5 1.5-7-5-5 7-1z" fill="${f('#FFE38A')}" stroke="${f('#F3B12B')}" stroke-width="1.5"/>`
  };
  const behind={beam:`<rect x="40" y="70" width="56" height="10" rx="2" transform="rotate(-24 40 70)" fill="${f('#9A6A3A')}" stroke="${f('#5E3E1E')}" stroke-width="2"/>`}[L.acc]||'';
  const held=AF[L.acc]||'';
  const wrap=L.acc==='wrap'?`<path d="M30 92l40-6M27 106l46-6M25 120l50-6" stroke="${f('#D8D0C0')}" stroke-width="5" stroke-linecap="round"/>`:'';
  const cloak=L.acc==='cloak'?`<path d="M62 74q18 6 18 50l-14 2q2-30-10-46z" fill="${f('#8E2626')}"/>`:'';
  const shag=L.shaggy&&!sil?`<path d="M28 126l4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6 4-6 3 6" stroke="#6B4320" stroke-width="2" fill="none" stroke-linejoin="round"/>`:'';
  const small=L.small?' transform="translate(6 17) scale(.88)"':'';
  const ph=(-Math.random()*3.4).toFixed(2),bk=(-Math.random()*4.4).toFixed(2);
  return `<svg class="cf m-${mood} ${cls}" viewBox="0 0 100 140" aria-hidden="true" data-cid="${id}" style="--ph:${ph}s;--bk:${bk}s">
   <ellipse class="cf-shadow" cx="50" cy="135" rx="26" ry="4" fill="currentColor" opacity=".14"/>
   <g${small}><g class="rg-body"><g class="cf-all">
    ${glow}${wings}${behind}
    <ellipse cx="41" cy="132.4" rx="7" ry="3.6" fill="${f('#5B3B2C')}" stroke="${f('#3A2419')}" stroke-width="1.4"/><ellipse cx="59" cy="132.4" rx="7" ry="3.6" fill="${f('#5B3B2C')}" stroke="${f('#3A2419')}" stroke-width="1.4"/>
    <g class="rg-arm l"><g class="cf-arm l"><circle cx="39" cy="75.5" r="4.6" fill="${robe}"/><path d="M38 72Q26 86 23.5 104.5Q29.5 107 35.5 105Q36 90 42 80Z" fill="${robe}" stroke="${RL}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="29.5" cy="105" rx="5.6" ry="2.3" fill="${RS}"/><circle cx="29.5" cy="108.4" r="4.9" fill="${sk}" stroke="${skL}" stroke-width="1.6"/></g></g>
    <g class="cf-robe"><path d="M36 69Q27 100 21.5 128.5Q50 136 78.5 128.5Q73 100 64 69Q50 63.5 36 69Z" fill="${robe}"/>
    ${sil?'':`<path d="M59.5 68.2Q63 68.6 64 69Q73 100 78.5 128.5Q73 130.4 66.5 131.4Q67 100 59.5 68.2Z" fill="${RS}"/><ellipse cx="50" cy="70.6" rx="11" ry="3.6" fill="${RS}"/><path d="M34.6 77Q29.5 100 26 123" stroke="${RH}" stroke-width="2.2" fill="none" stroke-linecap="round" opacity=".55"/><path d="M44 105Q43 117 41.2 128.5M55.6 105Q57 117 59 129" stroke="${RS}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`}
    <path d="M36 69Q27 100 21.5 128.5Q50 136 78.5 128.5Q73 100 64 69Q50 63.5 36 69Z" fill="none" stroke="${RL}" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M28.6 100Q50 106.5 71.4 100" stroke="${trim}" stroke-width="4.2" fill="none" stroke-linecap="round"/>
    <path d="M22.6 126Q50 133 77.4 126" stroke="${trim}" stroke-width="3" fill="none"/></g>
    ${shag}${wrap}${cloak}
    <g class="rg-head"><g class="cf-head">${H.back}${H.face}${H.hair}${H.beard}${H.extra}${H.eyes}${H.mouth}${H.front}<path d="M41 71Q50 79 59 71" stroke="${trim}" stroke-width="3.5" fill="none" stroke-linecap="round"/></g></g>
    <g class="rg-arm r"><g class="cf-arm r"><circle cx="61" cy="75.5" r="4.6" fill="${robe}"/><path d="M62 72Q74 86 76.5 104.5Q70.5 107 64.5 105Q64 90 58 80Z" fill="${robe}" stroke="${RL}" stroke-width="2.2" stroke-linejoin="round"/><ellipse cx="70.5" cy="105" rx="5.6" ry="2.3" fill="${RS}"/><circle cx="70.5" cy="108.4" r="4.9" fill="${sk}" stroke="${skL}" stroke-width="1.6"/>${held}</g></g>
    ${mood==='cheer'&&!sil?`<path class="d-spark" d="M14 30l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#F3B12B"/><path class="d-spark" style="animation-delay:.4s" d="M88 54l1.5 4 4 1.5-4 1.5-1.5 4-1.5-4-4-1.5 4-1.5z" fill="#F3B12B"/>`:''}
   </g></g></g></svg>`;
}

/* ---- Character quiz frames: one quiz per character per day; perfect quizzes earn frames ---- */
const FRAMES=[{n:0,name:'No frame'},{n:3,name:'Bronze',bonus:50},{n:7,name:'Silver',bonus:100},{n:15,name:'Gold',bonus:250}];
const cqRec=id=>(S.cq=S.cq||{})[id]||(S.cq[id]={n:0,last:null,tries:0});
const cqTier=id=>{const n=((S.cq||{})[id]||{}).n||0;let t=0;FRAMES.forEach((f,i)=>{if(n>=f.n)t=i});return t};
const cqToday=id=>((S.cq||{})[id]||{}).last===dayNum(now());
function cqStart(id){const r=cqRec(id);r.last=dayNum(now());r.tries++;save()}
function cqFinish(id,perfect){const r=cqRec(id),before=cqTier(id);if(perfect)r.n++;const after=cqTier(id);
  let gain=10+(perfect?5:0);if(after>before)gain+=FRAMES[after].bonus;S.gems+=gain;save();
  setTimeout(()=>{if(after>before){SFX.reveal(['common','common','epic','legendary'][after]);confetti(after===3?['#F3B12B','#FFE38A','#FFFFFF']:after===2?['#C9D3DC','#FFFFFF','#8FA6A8']:['#B87333','#E0A070','#FFFFFF'],{n:180,star:true});
    toast(`${charName(id)} now has a ${FRAMES[after].name} frame! +${gain} talents`)}else toast(perfect?`Perfect quiz with ${charName(id)}! +${gain} talents`:`Quiz done. +${gain} talents. Get all 3 right to count toward a frame.`)},900)}
// medal: portrait inside the rarity ring
function charMedal(id,cls='',sil=false){const c=CHARS.find(x=>x.id===id),t=sil?0:cqTier(id);return `<div class="medal pmedal r-${c?c.r:'common'} ${t?'fr-'+t:''} ${cls}">${portrait(id,{sil})}</div>`}

