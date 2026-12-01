/* ============ ISLAND WORLDS: tracks as islands in Bible-story order ============ */
// Placeholder art built from simple shapes. Final illustrations would replace these.
function islandArt(kind,locked,done){
  const sh={
    jesus:`<path d="M18 70 l5 11 12 1 -9 8 3 12 -11 -6 -11 6 3 -12 -9 -8 12 -1z" fill="#F3B12B"/><ellipse cx="252" cy="170" rx="60" ry="36" fill="#6FB56A"/><path d="M230 118 v28 M222 126 h16 M252 108 v32 M243 117 h18 M274 118 v28 M266 126 h16" stroke="#5B3B22" stroke-width="4" stroke-linecap="round"/><path d="M112 196 q0 -34 38 -34 q38 0 38 34 z" fill="#B9A98F"/><circle cx="150" cy="186" r="10" fill="#4E3F31"/><circle cx="184" cy="190" r="11" fill="#D8CDB8" stroke="#9C8E76" stroke-width="2"/><path d="M30 258 h58 l-10 15 h-38 z" fill="#9C6B3F"/><path d="M59 258 v-34" stroke="#5B3B22" stroke-width="3"/><path d="M61 228 l0 27 l22 0 z" fill="#FFFFFF"/>`,
    genesis:`<path d="M30 126 A141 112 0 0 1 312 126" stroke="#EE5D57" stroke-width="7" fill="none"/><path d="M42 126 A129 100 0 0 1 300 126" stroke="#F3B12B" stroke-width="7" fill="none"/><path d="M54 126 A117 88 0 0 1 288 126" stroke="#2F9BE6" stroke-width="7" fill="none"/><rect x="120" y="150" width="14" height="44" rx="4" fill="#7A4E2A"/><circle cx="127" cy="140" r="30" fill="#3E9A58"/><circle cx="106" cy="150" r="18" fill="#4FAE66"/><circle cx="148" cy="150" r="18" fill="#4FAE66"/><circle cx="117" cy="136" r="4" fill="#EE5D57"/><circle cx="140" cy="146" r="4" fill="#EE5D57"/><path d="M214 172 h90 l-14 22 h-62 z" fill="#9C6B3F"/><rect x="238" y="152" width="44" height="20" rx="3" fill="#C58B57"/><path d="M232 152 l28 -14 l28 14 z" fill="#7A4E2A"/>`,
    exodus:`<path d="M150 170 l60 -92 l60 92 z" fill="#8C8C84"/><ellipse cx="210" cy="78" rx="44" ry="14" fill="#FFFFFF" opacity=".9"/><path d="M206 62 l-6 14 h8 l-6 14" stroke="#F3B12B" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M18 240 v-46 q16 -10 32 0 q16 -10 32 0 v46 z" fill="#4BA3D8"/><path d="M110 240 v-46 q16 -10 32 0 q16 -10 32 0 v46 z" fill="#4BA3D8"/><rect x="236" y="188" width="44" height="22" fill="#F4F1E8" stroke="#9C8E76" stroke-width="2"/><path d="M230 188 l28 -16 l28 16 z" fill="#B9A98F"/>`,
    kings:`<rect x="190" y="110" width="96" height="74" fill="#C9B79A"/><path d="M190 110 v-14 h12 v14 h12 v-14 h12 v14 h12 v-14 h12 v14 h12 v-14 h12 v14 h12 v-14 h12 v14" fill="#C9B79A"/><rect x="226" y="148" width="24" height="36" rx="12" fill="#6B4F31"/><path d="M60 92 l12 22 16 -20 16 20 12 -22 v34 h-56 z" fill="#F3B12B" stroke="#BF8409" stroke-width="2"/><circle cx="88" cy="114" r="4" fill="#EE5D57"/><path d="M110 200 q20 -40 40 0" stroke="#7A4E2A" stroke-width="4" fill="none"/><circle cx="130" cy="176" r="6" fill="#9C8E76"/>`,
    psalms:`<circle cx="270" cy="66" r="24" fill="#F3B12B"/><path d="M270 30 v-10 M270 112 v-10 M234 66 h-10 M316 66 h-10" stroke="#F3B12B" stroke-width="4" stroke-linecap="round"/><path d="M110 196 q-6 -70 50 -78 q-6 34 18 78 z" fill="#C58B57" stroke="#7A4E2A" stroke-width="3"/><path d="M128 190 l20 -66 M140 192 l18 -60 M152 194 l12 -46" stroke="#F4F1E8" stroke-width="2"/><rect x="200" y="150" width="70" height="40" rx="8" fill="#F4F1E8" stroke="#9C8E76" stroke-width="2"/><path d="M212 162 h46 M212 172 h40 M212 182 h30" stroke="#9C8E76" stroke-width="2"/>`,
    paul:`<path d="M24 256 h80 l-14 16 h-52 z" fill="#9C6B3F"/><path d="M62 256 v-46" stroke="#5B3B22" stroke-width="3"/><path d="M64 212 l0 40 l30 0 z M60 216 l0 34 l-26 0 z" fill="#FFFFFF"/><path d="M150 214 q40 -30 90 -20 t70 -40" stroke="#C9B79A" stroke-width="12" fill="none" stroke-linecap="round"/><rect x="170" y="120" width="62" height="42" rx="4" fill="#F4F1E8" stroke="#9C8E76" stroke-width="2"/><path d="M170 122 l31 22 31 -22" stroke="#9C8E76" stroke-width="2" fill="none"/>`,
    doctrine:`<path d="M171 90 l-60 -12 v80 l60 12 z" fill="#F4F1E8" stroke="#9C8E76" stroke-width="2"/><path d="M171 90 l60 -12 v80 l-60 12 z" fill="#FFFFFF" stroke="#9C8E76" stroke-width="2"/><path d="M171 60 v-26 M141 66 l-14 -20 M201 66 l14 -20" stroke="#F3B12B" stroke-width="4" stroke-linecap="round"/><path d="M240 170 q14 -18 30 -10 l14 -8 -6 14 q-6 14 -24 14 l-14 4 z" fill="#FFFFFF" stroke="#9C8E76" stroke-width="2"/>`
  }[kind]||'';
  const pts=[[54,206],[104,186],[150,196],[206,198],[262,184]];
  const marks=pts.map(([x,y],k)=>{const st=locked?'lock':k<done?'done':k===done?'now':'lock';return `<span class="im ${st}" style="left:${(x/3.42).toFixed(1)}%;top:${(y/3).toFixed(1)}%">${k+1}</span>`}).join('');
  return `<div class="isl ${locked?'locked':''}"><div class="isl-art"><svg viewBox="0 0 342 300" aria-hidden="true"><path d="M14 70 q12 -8 24 0 t24 0 M230 50 q12 -8 24 0 t24 0 M270 250 q12 -8 24 0 t24 0 M20 270 q12 -8 24 0 t24 0" stroke="#FFFFFF" stroke-opacity=".7" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="171" cy="212" rx="152" ry="64" fill="#E8D29C"/><ellipse cx="171" cy="202" rx="132" ry="50" fill="#8CCB7E"/>${sh}<path d="M66 218 Q112 182 160 206 T 278 196" stroke="#FFFFFF" stroke-width="4" stroke-dasharray="2 10" stroke-linecap="round" fill="none"/></svg>${marks}</div>
   ${locked?`<div class="isl-cloud"><svg viewBox="0 0 342 300" aria-hidden="true"><g fill="#FFFFFF" opacity=".92"><ellipse cx="90" cy="120" rx="80" ry="38"/><ellipse cx="150" cy="100" rx="70" ry="44"/><ellipse cx="240" cy="118" rx="90" ry="40"/><ellipse cx="120" cy="210" rx="110" ry="40"/><ellipse cx="250" cy="220" rx="90" ry="36"/></g></svg><span class="isl-lock">${I.lock}</span></div>`:''}</div>`;
}
let WI=4;
function openWorlds(){WI=Math.max(0,TRACKS.findIndex(t=>t.play===curTrack()));const ov=document.createElement('div');ov.className='overlay worlds';ov.id='worlds';document.body.appendChild(ov);document.body.style.overflow='hidden';paintWorlds()}
function closeWorlds(){const o=$('#worlds');if(o)o.remove();document.body.style.overflow=''}
function paintWorlds(dir){
  const t=TRACKS[WI],un=t.test(),lv=t.play?trackLevels(t.play):[],done=lv.filter(i=>S.done.includes(i)).length,tot=lv.length||10,playable=t.play&&un&&lv.every(i=>levelOf(i));
  $('#worlds').innerHTML=`<div class="lesson-top"><button class="x" id="wx" aria-label="Close">${I.x}</button><span class="label" style="flex:1">The Story path · 8 acts</span><button class="btn ghost small" id="wlib">Library</button></div>
   <div class="w-body">
    <div class="tl" role="tablist">${TRACKS.map((x,k)=>`<button class="tl-dot ${k===WI?'on':''} ${x.test()?'open':''}" data-k="${k}" role="tab" aria-selected="${k===WI}" aria-label="${esc(x.name)}"><i></i><small>${esc(x.era.replace('Act ',''))}</small></button>`).join('')}</div>
    <div class="w-head"><span class="label">${WI+1} of ${TRACKS.length} · ${esc(t.era)}</span><h1>${esc(t.name)}</h1><p>${esc(t.desc)}</p></div>
    <div class="w-stage ${dir?'slide-'+dir:''}" id="wstage"><button class="w-arrow l" id="wprev" aria-label="Previous island">‹</button>${islandArt(t.kind,!un,Math.min(Math.round(done/tot*4),4))}<button class="w-arrow r" id="wnext" aria-label="Next island">›</button></div>
    <div class="w-dots">${TRACKS.map((_,k)=>`<i class="${k===WI?'on':''}"></i>`).join('')}</div>
    ${playable?`<div class="w-prog"><div class="xpbar"><i style="width:${done/tot*100}%"></i></div><b>${done}/${tot} lessons</b></div><button class="btn block" id="wland">${t.play===curTrack()?'Back to this island':'Land on this island'}</button>`
      :un?'<div class="panel w-lock"><span class="label">Unlocked</span><b>This act is still being written. Acts 1, 3 and 6 are ready now.</b></div>'
      :`<div class="panel w-lock"><span class="label">Hidden in the clouds</span><b>Unlock: ${esc(t.req)}</b></div>`}
    <p class="sub w-hint">Swipe or use the arrows. Islands follow the order of the Bible story.</p>
   </div>`;
  const go=d=>{WI=(WI+d+TRACKS.length)%TRACKS.length;SFX.tap();paintWorlds(d>0?'r':'l')};
  $('#wx').onclick=closeWorlds;$('#wprev').onclick=()=>go(-1);$('#wnext').onclick=()=>go(1);
  $('#wlib').onclick=()=>{closeWorlds();tab='bible';render();setTimeout(()=>{const l=$('#library');if(l)l.scrollIntoView({behavior:'smooth',block:'start'})},50)};
  $$('.tl-dot').forEach(b=>b.onclick=()=>{const k=+b.dataset.k;if(k===WI)return;const d=k>WI?'r':'l';WI=k;SFX.tap();paintWorlds(d)});
  const l=$('#wland');if(l)l.onclick=()=>{const fresh=S.track!==t.play||S.path==='books';S.track=t.play;S.path='events';save();closeWorlds();tab='learn';learnView='events';render();scrollTo(0,0);toast(fresh?`Welcome to ${t.name}!`:`Welcome back to ${t.name}`);if(fresh){SFX.fanfare();confetti(undefined,{n:120,star:true})}};
  const st=$('#wstage');let sx=null;
  st.onpointerdown=e=>{sx=e.clientX};
  st.onpointerup=e=>{if(sx==null)return;const dx=e.clientX-sx;sx=null;if(Math.abs(dx)>40&&!e.target.closest('.w-arrow'))go(dx<0?1:-1)};
}

/* ============ PRACTICE: games ============ */
function gamesHTML(){
  const today=dayNum(now()),dd=S.drillDaily&&S.drillDaily.d===today;
  return `<h3 class="label" style="margin:22px 0 8px">Games</h3><div class="list">
   <div class="game daily"><div class="row" style="gap:12px"><span class="set-ico" style="background:var(--gold-d)">${I.star}</span><div style="flex:1;min-width:0"><b>Daily Sword Drill</b><p>The same 60-second round for everyone today. ${dd?`Your score today: <b>${S.drillDaily.score}</b>`:`+${DAILY_BONUS} talents the first time each day.`}</p></div></div><button class="btn ${dd?'ghost':'gold'} block" id="gDaily">${dd?'Play again for fun':"Play today's round"}</button></div>
   <button class="drill-card" id="gFree"><span class="set-ico" style="background:var(--coral)">${I.bolt}</span><span style="flex:1;min-width:0"><b>Sword Drill · free play</b><p>Race through Bible books and verses. Best: ${S.drillBest}</p></span></button>
   <div class="game"><div class="row" style="gap:12px"><span class="set-ico" style="background:var(--violet-d)">${I.trophy}</span><div style="flex:1;min-width:0"><b>Duel</b><p>${S.group?`Challenge someone in ${esc(S.group.name)} to beat their score. Win for +${DUEL_BONUS} talents.`:'Join your church or small group to challenge friends.'}</p></div></div><button class="btn ghost block" id="gDuel">${S.group?'Pick an opponent':'Find my group'}</button></div>
  </div>`;
}
function bindGames(){
  const d=$('#gDaily');if(d)d.onclick=()=>startDrill('daily');
  const f=$('#gFree');if(f)f.onclick=()=>startDrill('free');
  const u=$('#gDuel');if(u)u.onclick=()=>{if(!S.group){tab='league';leagueView='group';render();return}duelPicker()};
}
function duelPicker(){
  const today=dayNum(now());
  sheet(`<h2>Pick an opponent</h2><p class="sub">Beat their score from today. Scores shown are sample data in this prototype.</p><div class="list">${GROUP_SAMPLE.map(([n,c])=>`<div class="lb-row"><span class="lb-av" style="background:${c}">${n.split(' ').map(x=>x[0]).join('')}</span><b>${esc(n)}</b><span class="lb-xp" style="margin-right:8px">${sampleScore(n,today)}</span><button class="btn small" data-duel="${esc(n)}">Duel</button></div>`).join('')}</div><button class="btn ghost block" data-close style="margin-top:12px">Cancel</button>`,s=>{
    $$('[data-duel]',s).forEach(b=>b.onclick=()=>{closeSheet();startDrill('duel',b.dataset.duel)});
  });
}

/* ============ BIBLE LIBRARY: books fill up as you read ============ */
const BOOK_CH=[50,40,27,36,34,24,21,4,31,24,22,25,29,36,10,13,10,42,150,31,12,8,66,52,5,48,12,14,3,9,1,4,7,3,3,3,2,14,4,28,16,24,21,28,16,16,13,6,6,4,4,5,3,6,4,3,1,13,5,5,3,5,1,1,1,22];
const BOOK_SECTIONS=[['Law',0,4,'#3E9A58'],['History',5,16,'#B8762E'],['Wisdom & Poetry',17,21,'#7B5CEF'],['Major Prophets',22,26,'#2F7FB8'],['Minor Prophets',27,38,'#4CB5C0'],['Gospels',39,42,'#13A398'],['Acts',43,43,'#D9711C'],["Paul's Letters",44,56,'#E0794C'],['General Letters',57,64,'#9A5CE0'],['Revelation',65,65,'#5A6E72']];
const bookSection=i=>BOOK_SECTIONS.find(s=>i>=s[1]&&i<=s[2]);
const bsbName=b=>b==='Psalms'?'Psalm':b, appName=b=>b==='Psalm'?'Psalms':b;
// Record every chapter a passage touches as read
function recordRead(ref){
  const m=ref.match(/^(.+) (\d+):(\d+)(?:[–-](?:(\d+):)?(\d+))?$/);if(!m)return;
  const b=appName(m[1]),c1=+m[2],c2=m[4]?+m[4]:c1;S.lib=S.lib||{};const set=new Set(S.lib[b]||[]);
  for(let c=c1;c<=c2;c++)set.add(c);S.lib[b]=[...set].sort((x,y)=>x-y);
}
function libStats(){const lib=S.lib||{};let ch=0,books=0,full=0;BOOKS.forEach((b,i)=>{const n=(lib[b]||[]).length;ch+=n;if(n)books++;if(n>=BOOK_CH[i])full++});return {ch,books,full,total:1189}}
function libraryHTML(){
  const lib=S.lib||{},st=libStats();
  const spine=(b,i)=>{const n=(lib[b]||[]).length,ch=BOOK_CH[i],p=Math.round(n/ch*100),sec=bookSection(i),ht=96+Math.min(28,Math.round(ch*.55));
    return `<button class="spine ${n?'started':''} ${n>=ch?'full':''}" data-book="${i}" aria-label="${esc(b)}: ${n} of ${ch} chapters read" style="--c:${sec[3]};height:${ht}px"><span>${esc(b)}</span>${n&&n<ch?`<i class="prog" style="height:${Math.max(6,p)}%"></i>`:''}${n>=ch?'<b class="done">✓</b>':''}</button>`};
  const shelf=s=>{const ids=[];for(let i=s[1];i<=s[2];i++)ids.push(i);const started=ids.filter(i=>(lib[BOOKS[i]]||[]).length).length;
    return `<div class="sec" style="--c:${s[3]}"><div class="sec-h"><span class="sec-tag">${esc(s[0])}</span><small>${started} of ${ids.length} started</small></div>${Array.from({length:Math.ceil(ids.length/9)},(_,r)=>`<div class="bookshelf">${ids.slice(r*9,r*9+9).map(i=>spine(BOOKS[i],i)).join('')}</div>`).join('')}</div>`};
  return `<div id="library"><h3 class="label" style="margin:22px 0 8px">Choose a book</h3>
   <div class="panel lib">
    <div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><b class="mref2">${st.books} of 66 books opened</b><small style="color:var(--muted);font-weight:700">${st.ch} of 1,189 chapters read</small></div>
    <div class="xpbar"><i style="width:${st.ch/st.total*100}%;min-width:${st.ch?4:0}px;background:var(--primary)"></i></div>
    <h4 class="testament">Old Testament</h4>${BOOK_SECTIONS.filter(s=>s[1]<39).map(shelf).join('')}
    <h4 class="testament">New Testament</h4>${BOOK_SECTIONS.filter(s=>s[1]>=39).map(shelf).join('')}
    <small style="color:var(--muted);font-weight:700">Taller books have more chapters. The gold ribbon fills as you read. Tap any book.</small>
   </div></div>`;
}
function bindLibrary(){$$('.spine').forEach(b=>b.onclick=()=>bookSheet(+b.dataset.book))}
function bookSheet(i){
  const b=BOOKS[i],read=(S.lib||{})[b]||[],sec=bookSection(i),next=Array.from({length:BOOK_CH[i]},(_,k)=>k+1).find(c=>!read.includes(c));
  sheet(`<span class="label" style="color:${sec[3]}">${sec[0]} · book ${i+1} of 66</span><h2 style="margin:4px 0">${esc(b)}</h2><p class="sub">${read.length} of ${BOOK_CH[i]} chapters read</p>
   <div class="ch-grid">${Array.from({length:BOOK_CH[i]},(_,k)=>`<button class="ch ${read.includes(k+1)?'on':''}" data-ch="${k+1}" aria-label="Chapter ${k+1}${read.includes(k+1)?', read':''}">${k+1}</button>`).join('')}</div>
   <div class="list" style="margin-top:14px">${next?`<button class="btn block" id="readNext">Read chapter ${next}</button>`:'<p class="sub" style="margin:0">You have read the whole book!</p>'}<button class="btn ghost block" data-close>Close</button></div>`,s=>{
    const go=c=>{closeSheet();readChapter(i,c)};
    const r=$('#readNext',s);if(r)r.onclick=()=>go(next);
    $$('.ch',s).forEach(x=>x.onclick=()=>go(+x.dataset.ch));
  });
}
/* ============ BIBLE TAB + READER (highlight, memorize) ============ */
const HL_COLORS=[['y','Gold','#F3B12B'],['g','Green','#3FBF7F'],['b','Blue','#4AAEF0'],['p','Pink','#EE7FA8']];
const hlKey=(b,c,v)=>`${bsbName(b)} ${c}:${v}`;
function hlList(){return Object.entries(S.hl||{}).map(([k,v])=>({k,c:v.c,t:v.t})).sort((a,b)=>b.t-a.t)}
function renderBible(){
  const m=$('#main'),at=S.bibleAt,hls=hlList();
  const cont=at?`<button class="panel bible-cont" id="bCont"><span class="label">Continue reading</span><b class="mref2">${esc(BOOKS[at.b])} ${at.c}</b><span class="sub" style="margin:0">Pick up where you left off</span></button>`
    :`<button class="panel bible-cont" id="bStart"><span class="label">Start reading</span><b class="mref2">John 1</b><span class="sub" style="margin:0">A great first book: the life of Jesus</span></button>`;
  m.innerHTML=`<h1 class="h-sec">Bible</h1>
   <div class="say-row" style="margin:6px 0 14px">${barley('','happy')}<div class="bubble">${hls.length?`You've highlighted ${hls.length} verse${hls.length>1?'s':''}. Tap a verse while reading to highlight it or memorize it.`:'Tap any verse while reading to highlight it or add it to your memory verses.'}</div></div>
   ${cont}
   ${libraryHTML()}
   ${hls.length?`<h3 class="label" style="margin:22px 0 8px">My highlights</h3><div class="list">${hls.slice(0,12).map(h=>`<button class="row hl-row" data-k="${esc(h.k)}"><i class="hl-sw" style="background:${(HL_COLORS.find(x=>x[0]===h.c)||HL_COLORS[0])[2]}"></i><b class="mref2" style="flex:1;text-align:left">${esc(appName(h.k.replace(/ \d+:\d+$/,'')))} ${esc(h.k.match(/\d+:\d+$/)[0])}</b><span class="sub" style="margin:0">Open</span></button>`).join('')}</div>`:''}`;
  const st=$('#bStart');if(st)st.onclick=()=>readChapter(BOOKS.indexOf('John'),1);
  const ct=$('#bCont');if(ct)ct.onclick=()=>readChapter(at.b,at.c);
  $$('.book-btn').forEach(b=>b.onclick=()=>bookSheet(+b.dataset.book));
  $$('.hl-row').forEach(r=>r.onclick=()=>{const mm=r.dataset.k.match(/^(.+) (\d+):(\d+)$/);readChapter(BOOKS.indexOf(appName(mm[1])),+mm[2],+mm[3])});
  bindLibrary();
}
function bookBtn(b,i){const n=((S.lib||{})[b]||[]).length,sec=bookSection(i);return `<button class="book-btn" data-book="${i}" style="--c:${sec[3]}"><span>${esc(b)}</span>${n?`<i style="width:${Math.round(n/BOOK_CH[i]*100)}%"></i>`:''}</button>`}
/* Human narration: Bob Souer's public-domain BSB recordings (bereanbible.com/audio, CC0).
   Chapter MP3s ship beside the page in audio/; verse start times were measured from the pauses in each recording. */
const NARR={"Genesis 3":{"f":"BSB_01_Gen_003.mp3","t":[3.1,12.1,18.4,29.4,32.8,41,55.5,64.6,75.4,79.7,86.6,94.1,100.7,108.9,122.4,132.1,143.9,157.8,163.2,174.2,180.2,185.6,198.5,204.5],"e":213.8},"Genesis 12":{"f":"BSB_01_Gen_012.mp3","t":[4.1,11.3,18.2,25.2,33.3,42.2,52.2,61.1,73.3,76,82.6,91.4,96,103.6,108.8,115.5,124.8,130.8,137.1,145.6],"e":151.5},"Genesis 49":{"f":"BSB_01_Gen_049.mp3","t":[4.7,12.8,17.8,24.7,33.4,37.7,46.2,54.9,63,73.4,82.3,91.4,96,102.8,107,116.1,120.8,127.9,130.8,134.8,139.5,144.4,150.5,155.2,163.8,175.4,187.5,194.7,205,213.9,223.5,231.3,235.9],"e":243.2},"2 Samuel 7":{"f":"BSB_10_2Sa_007.mp3","t":[5,11,18.4,24.3,27.5,34.7,44.7,52.1,60.5,71.7,83.1,95.2,109.9,115.3,124.7,132.2,138.1,142.5,151.4,162.4,166.9,174.1,182.9,201.1,208.4,216.2,226.9,238.9,245.7],"e":257.4},"Isaiah 7":{"f":"BSB_23_Isa_007.mp3","t":[2.7,21.6,31.6,42.3,54.7,60.2,68.3,73.8,82.5,92.9,95.6,101.2,106,115.3,124.7,130.2,137.7,148.4,155.7,163,173.5,177.3,184.5,193,198.4],"e":208.1},"Isaiah 9":{"f":"BSB_23_Isa_009.mp3","t":[4.5,18.7,26.4,37,45,51.8,66.2,83.6,88.2,95.2,103.9,109.2,121,126.5,133.1,139.1,144.5,162.1,171.3,179.4,190.9],"e":203.2},"Isaiah 40":{"f":"BSB_23_Isa_040.mp3","t":[4.4,7.8,20.6,28,36.8,44.4,54.1,61.1,66.6,81.6,91,100.7,113.5,117.8,126.9,136,141.7,148.2,152.5,159.2,168.2,177,187.9,192.6,204.9,209.4,223.4,231.6,244.1,248.3,253.4],"e":263.7},"Isaiah 53":{"f":"BSB_23_Isa_053.mp3","t":[4.9,10.3,21.4,32.5,41.4,52.7,61.5,73.5,84.8,93.5,107.6,118.4],"e":133.5},"Micah 5":{"f":"BSB_33_Mic_005.mp3","t":[2.7,13.6,26.1,34.7,46.1,56.6,67.5,77.4,92.1,97.2,103.1,107.7,112.4,120.6,125],"e":129.7},"Malachi 3":{"f":"BSB_39_Mal_003.mp3","t":[4.5,17.2,25.5,37,43.2,61.7,67.2,77.5,85.2,91.7,104.3,114,120.3,126.2,134.9,142,154.2,164.6],"e":170.8},"Matthew 1":{"f":"BSB_40_Mat_001.mp3","t":[3.1,11.7,20.2,29.5,37.2,45.9,54.4,61.9,69.9,77.6,84.8,91.4,98.9,107.2,114.7,122.1,130,142.3,154.8,163.8,178.5,186.7,191.5,201.1,208.2],"e":214.8},"Matthew 2":{"f":"BSB_40_Mat_002.mp3","t":[4.5,13.4,20.7,25.3,32.5,38.2,49.6,56.1,66.9,76.4,80.1,93.1,100.3,116,121,131.6,147,151.2,162.1,167.7,176.1,181.3,192.7],"e":201.2},"Matthew 3":{"f":"BSB_40_Mat_003.mp3","t":[2.8,9.9,14.4,25.7,34.4,40.4,45.6,58,61.4,72.6,81.7,95.1,107.2,112.9,120,130.3,141.9],"e":147.8},"Matthew 4":{"f":"BSB_40_Mat_004.mp3","t":[2.7,10.6,15.3,22.1,30.6,36.1,50.1,56.8,63.8,68.8,76.4,82.1,87.3,94.9,99,106.9,115.5,122.6,135.1,140.4,144,156.6,161.9,172,187.2],"e":194.5},"Matthew 5":{"f":"BSB_40_Mat_005.mp3","t":[5.1,11.3,14.4,19,22.9,26.6,32,35.7,39.8,44.5,51.3,59.2,68.7,82.1,86.9,96.1,104.9,112.7,123.8,138.2,146.8,154.7,170.6,177.2,185.8,198.4,203.7,207,214.5,225.5,236.4,242.5,254.7,261.4,267,273.6,279,286.8,291,299.1,304.3,308.8,314.9,319.4,324.2,335.1,341.7,348.9],"e":352.4},"Mark 15":{"f":"BSB_41_Mrk_015.mp3","t":[4.9,15.4,21.7,25.8,32.2,36.2,41.8,47.8,51.9,55.8,60.5,66.9,72.9,76.1,83.1,93,100.1,105.5,109.6,116.1,124.6,135.2,140.8,145.4,152.8,155.6,160,165.8,167.4,175.1,178.2,185.9,195.5,200.2,212,217.8,229,232.9,237.5,247.1,256.6,266.1,271.5,280.9,287.8,293,305.6],"e":309.8},"Luke 1":{"f":"BSB_42_Luk_001.mp3","t":[5,9.9,15.7,25.8,30.1,41.1,48,54.4,60,67.1,72.8,79.4,83.8,94.1,98.4,108.4,112.7,126.1,132.9,142.1,153.1,158.8,168.4,172.4,179.6,187.4,192.9,200.9,207.9,212.9,218.5,224.1,230.9,236.4,240.7,250.8,258.7,262.1,270.3,274.9,278.9,285.6,291.7,296.2,302.4,307.7,309.1,314.5,321.6,326.9,332.2,338.6,343.7,348.9,352.8,358.2,363.9,368.4,374.1,380.9,384.8,388.9,393.6,398.5,407.2,413.8,422.7,427.1,432.2,437.1,441.1,445.4,449.2,454.4,456.7,461.8,468.6,473.2,478.9,486.2],"e":493.2},"Luke 2":{"f":"BSB_42_Luk_002.mp3","t":[4.8,11,15.7,18.8,27.7,33.4,36.7,46.2,51.7,59,67.2,73.5,80.6,87.2,93,103.2,108.6,113,116.9,121.8,130.5,139.1,147.3,152.9,160.3,170.3,176.2,184.7,188.8,191.1,193.7,198.8,204.2,208.2,218.9,225.5,234.8,243.1,250.6,257.6,264.3,268.2,272.5,281.1,288.2,292.7,301,306,315.9,321.4,325.2,332.4],"e":336.9},"Luke 15":{"f":"BSB_42_Luk_015.mp3","t":[5.1,10.2,17.2,20,30.5,35.1,42.4,53.2,63.2,71.7,78.8,82.8,91.2,100.2,107.7,115.3,122.4,132.4,139.5,145.5,158.2,166.1,174.4,178.8,187.6,193.8,197.7,205.4,212.3,223.9,231.8,238.4],"e":246.7},"Luke 22":{"f":"BSB_42_Luk_022.mp3","t":[5.1,9.9,16.5,21,27.4,30.4,37.9,43.4,49.5,52.4,59.4,67.9,73.8,80.9,85.6,91.6,97.5,103.3,110.5,121,128.8,133.9,140.9,146.2,152.1,161.4,170.7,181,184.4,189.7,197.6,203.1,210.7,216.2,224.6,234,243.5,255.2,261.8,266.8,272.9,278.5,286.3,290.5,298,304.9,311.9,320.2,325.7,332.3,336.8,342.6,352.6,361.7,369.9,376.8,384.3,388.7,397.1,403.7,414.3,422.6,426.4,430.4,435.1,439.3,449.4,455.8,459,464.3,471.2],"e":477},"John 1":{"f":"BSB_43_Jhn_001.mp3","t":[2.9,11,13.5,19.5,23.4,28.7,33,40.2,45.5,49.8,56.6,60.6,67.8,74.3,85.9,97.9,102.1,108,117.5,125.2,131.2,140.1,147.7,156.6,160,166.1,172,178.6,184.4,192.7,199.6,207.7,214.4,226.8,231.5,235.8,241,245.6,256.5,266,272.1,280.4,292.1,299.6,304.6,316,322.6,331.2,339.6,345.2,353.8],"e":362.5},"John 3":{"f":"BSB_43_Jhn_003.mp3","t":[2.7,10,21.8,29.9,37.6,46.3,50.5,54.4,64.8,67.7,73.4,83.1,90.7,97,102.9,106.8,116.3,122.8,134.2,143.4,150.7,160.7,169.4,177.9,181.4,188.3,200,204.9,211.3,223.9,228,239.5,245.5,250.3,256.6,261.1],"e":270.2},"John 6":{"f":"BSB_43_Jhn_006.mp3","t":[5.1,11.7,17.1,22.3,25.4,33.8,38.8,46,50.4,58,67.7,76.6,84.4,92.5,101.6,110.7,114.2,122.8,127.3,136.4,140.5,147.5,160,167.5,176.1,182.5,192.5,204.8,209.7,216.1,223.4,230,240.9,246.2,250.1,259.1,263.9,269.9,276,284.2,294,301.5,311.2,314.9,322.4,331.3,337.9,342.8,344.7,348.5,354.8,366.8,373.6,382.5,389.1,394,399.6,408.6,418.6,422.9,429.5,436.1,440.9,448.7,457.6,465.6,471.8,476.1,482.3,486.3,492.6],"e":500.8},"John 10":{"f":"BSB_43_Jhn_010.mp3","t":[4.9,13.1,16.9,25,31.8,38.4,44.2,49.5,55,62.3,70.5,74.6,86.3,91.9,95.7,102.2,112.4,117.6,128.9,133.1,138.6,146.5,151.5,155.8,164.5,172.6,176.3,180.3,186.2,192.6,195.4,198.9,205.5,213.9,219.1,224.5,233.8,237.8,248.7,253.7,260.2,267],"e":269.6},"John 20":{"f":"BSB_43_Jhn_020.mp3","t":[2.7,14.3,25.2,28.7,34.4,40,46.2,52.1,58,64.2,66.9,73.4,81.1,89.3,97.1,110.1,119,131.6,139.5,151.8,158.9,166.9,172.5,180.2,186,200,211.6,222.5,226.9,235.4,241.7],"e":249.8}};
const narrFor=(book,c)=>NARR[`${bsbName(book)} ${c}`];
let NP=null;
function narrStop(){if(!NP)return;const a=NP.a;NP=null;try{a.pause();a.removeAttribute('src');a.load()}catch(e){}}
function narrPlay(segs,cb){
  narrStop();const a=new Audio();a.preload='auto';NP={a,segs,si:-1,cb,v:0};
  const startSeg=i=>{if(!NP||NP.a!==a)return;NP.si=i;
    if(i>=segs.length){const c=NP.cb;narrStop();if(c.onEnd)c.onEnd();return}
    const s=segs[i],n=narrFor(s.book,s.c);NP.n=n;NP.s=s;NP.v=0;
    const go=()=>{if(!NP||NP.a!==a)return;a.currentTime=Math.max(0,n.t[s.from-1]-0.15);a.playbackRate=cb.rate||1;a.play().catch(()=>{if(cb.onError)cb.onError()})};
    if(a.dataset.f!==n.f){a.dataset.f=n.f;a.src=(typeof AUDIO_BASE==='function'?AUDIO_BASE():'audio/')+n.f;a.addEventListener('loadedmetadata',go,{once:true})}else go()};
  a.addEventListener('timeupdate',()=>{if(!NP||NP.a!==a||!NP.n)return;const {n,s}=NP,t=a.currentTime;
    let v=s.from;while(v<s.to&&n.t[v]<=t+0.05)v++;
    if(v!==NP.v){NP.v=v;if(cb.onVerse)cb.onVerse(s.c,v)}
    const endT=s.to<n.t.length?n.t[s.to]:n.e;if(t>=endT-0.12){a.pause();startSeg(NP.si+1)}});
  a.addEventListener('ended',()=>{if(NP&&NP.a===a)startSeg(NP.si+1)});
  a.addEventListener('error',()=>{if(NP&&NP.a===a&&cb.onError)cb.onError()});
  startSeg(0);
}
function narrSeek(v){if(!NP||!NP.n)return;const {n,s}=NP;v=Math.max(s.from,Math.min(s.to,v));NP.a.currentTime=Math.max(0,n.t[v-1]-0.15);if(NP.a.paused)NP.a.play().catch(()=>{})}
/* Read-aloud: the browser's own text-to-speech voices, one verse at a time */
const SPEAK_ICO='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z" fill="currentColor"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/></svg>';
const PAUSE_ICO='<svg viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14" rx="1.5"/><rect x="14" y="5" width="4" height="14" rx="1.5"/></svg>';
const PLAY_ICO='<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13a1 1 0 0 0 1.5.9l10.4-6.5a1 1 0 0 0 0-1.8L9.5 4.6A1 1 0 0 0 8 5.5z"/></svg>';
let TTOK=0;
const ttsOK=()=>'speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
function ttsStop(){TTOK++;if(ttsOK())speechSynthesis.cancel();narrStop()}
function bestVoice(){if(!ttsOK())return null;const vs=speechSynthesis.getVoices().filter(v=>/^en[-_]/i.test(v.lang)||v.lang==='en');
  for(const p of[/natural/i,/premium|enhanced|neural/i,/^(samantha|ava|allison|daniel|karen|moira|serena)/i,/google us english|aria|jenny|guy/i]){const f=vs.find(v=>p.test(v.name));if(f)return f}
  return vs.find(v=>/en-US/i.test(v.lang))||vs[0]||null}
if(ttsOK()&&speechSynthesis.onvoiceschanged!==undefined)speechSynthesis.onvoiceschanged=()=>{};
async function readChapter(i,c,focusV){
  ttsStop();
  const old=$('#reader');if(old)old.remove();
  const b=BOOKS[i];S.bibleAt={b:i,c};save();
  const ov=document.createElement('div');ov.className='overlay';ov.id='reader';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ttsStop();ov.remove();document.body.style.overflow='';render()};
  const TT={on:false,paused:false,v:1,rate:+(localStorage.getItem('barley-rate')||1)||1};
  const markReading=()=>{$$('#rtext .vs.reading').forEach(s=>s.classList.remove('reading'));if(!TT.on)return;const el=$(`#rtext .vs[data-v="${TT.v}"]`);if(el){el.classList.add('reading');el.scrollIntoView({behavior:'smooth',block:'center'})}const l=$('#ttV');if(l)l.textContent=`Verse ${TT.v} of ${VS.length}`;const pg=$('.tts-prog i');if(pg)pg.style.width=Math.round((TT.v-1)/VS.length*100)+'%'};
  const say=()=>{const tok=++TTOK;speechSynthesis.cancel();
    if(TT.v>VS.length){finishListen();return}
    const u=new SpeechSynthesisUtterance(VS[TT.v-1]);const vo=bestVoice();if(vo){u.voice=vo;u.lang=vo.lang}else u.lang='en-US';u.rate=TT.rate;u.pitch=1;
    u.onend=()=>{if(tok!==TTOK||!TT.on||TT.paused)return;TT.v++;say()};
    u.onerror=e=>{if(tok!==TTOK||e.error==='interrupted'||e.error==='canceled')return;TT.on=false;markReading();foot();toast('Read-aloud stopped. Your browser may not have a voice installed.')};
    markReading();speechSynthesis.speak(u)};
  const NR=narrFor(b,c);TT.mode=NR?'narr':'tts';
  const finishListen=()=>{TT.on=false;markReading();
      if(!((S.lib||{})[b]||[]).includes(c)){recordRead(`${b} ${c}:1`);questEvent('read');save();toast(`You listened to all of ${b} ${c}. Added to your library!`)}
      SFX.fanfare();confetti(undefined,{n:80});foot()};
  const listen=from=>{if(!VS.length)return;sel.clear();TT.on=true;TT.paused=false;TT.v=from||1;
    if(TT.mode==='narr'){paint();narrPlay([{book:b,c,from:TT.v,to:VS.length}],{rate:TT.rate,onVerse:(cc,v)=>{TT.v=v;markReading()},onEnd:finishListen,onError:()=>{TT.mode='tts';toast('Narration couldn’t load, so I switched to your device voice.');if(ttsOK())say()}});return}
    if(!ttsOK()){TT.on=false;return toast("Read-aloud isn't available in this browser.")}paint();say()};
  const sel=new Set();
  const read=((S.lib||{})[b]||[]).includes(c);
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="rx" aria-label="Close">${I.x}</button>
    <button class="rd-nav" id="rPrev" aria-label="Previous chapter" ${i===0&&c===1?'disabled':''}>‹</button>
    <button class="rd-title" id="rPick">${esc(b)} ${c} ${I.down}</button>
    <button class="rd-nav" id="rNext" aria-label="Next chapter" ${i===65&&c===BOOK_CH[65]?'disabled':''}>›</button>
    <button class="rd-listen ${narrFor(b,c)?'narr':''}" id="rListen" aria-label="Listen to this chapter${narrFor(b,c)?', narrated':''}">${SPEAK_ICO}</button></div>
   <div class="lesson-body"><div class="passage reader-text" id="rtext"><p class="sub" style="margin:0">Loading…</p></div><p class="sub" style="text-align:center;font-size:12px;margin:0">Berean Standard Bible · Tap verses to highlight or memorize${narrFor(b,c)?'<br>Audio narrated by Bob Souer (public domain)':''}</p></div>
   <div class="lesson-foot rd-foot"><div class="in" id="rfoot"></div></div>`;
  const foot=()=>{
    const f=$('#rfoot');
    if(!sel.size&&TT.on){
      f.innerHTML=`<div class="tts-bar"><div class="tts-l">${barley('','happy')}<div><b class="mref2">${TT.mode==='narr'?'Narrated by Bob Souer':'Listening · device voice'}</b><small id="ttV">Verse ${TT.v} of ${VS.length}</small></div></div>
       <div class="tts-ctl"><button class="tts-b" id="ttPrev" aria-label="Previous verse">«</button><button class="tts-b play" id="ttPlay" aria-label="${TT.paused?'Play':'Pause'}">${TT.paused?PLAY_ICO:PAUSE_ICO}</button><button class="tts-b" id="ttNext" aria-label="Next verse">»</button>
       <button class="tts-b rate" id="ttRate" aria-label="Reading speed">${TT.rate}×</button><button class="tts-b" id="ttStop" aria-label="Stop listening">${I.x}</button></div>
       <div class="tts-prog"><i style="width:${Math.round((TT.v-1)/VS.length*100)}%"></i></div></div>`;
      $('#ttPlay').onclick=()=>{if(TT.mode==='narr'&&NP){if(TT.paused){TT.paused=false;NP.a.play().catch(()=>{})}else{TT.paused=true;NP.a.pause()}foot();return}if(TT.paused){TT.paused=false;say()}else{TT.paused=true;ttsStop()}foot()};
      $('#ttPrev').onclick=()=>{TT.v=Math.max(1,TT.v-1);TT.paused=false;if(TT.mode==='narr')narrSeek(TT.v);else say();foot()};
      $('#ttNext').onclick=()=>{TT.v=Math.min(VS.length,TT.v+1);TT.paused=false;if(TT.mode==='narr')narrSeek(TT.v);else say();foot()};
      $('#ttRate').onclick=()=>{const r=[0.8,1,1.2,1.5];TT.rate=r[(r.indexOf(TT.rate)+1)%r.length];try{localStorage.setItem('barley-rate',TT.rate)}catch(e){}if(TT.mode==='narr'){if(NP)NP.a.playbackRate=TT.rate}else if(!TT.paused)say();foot()};
      $('#ttStop').onclick=()=>{TT.on=false;ttsStop();markReading();foot()};
      return}
    if(!sel.size){f.innerHTML=read?`<div class="rd-done">${I.check} Chapter read · in your library</div>`:`<button class="btn block" id="rdone">Mark chapter as read</button>`;
      const d=$('#rdone');if(d)d.onclick=()=>{recordRead(`${b} ${c}:1`);questEvent('read');save();SFX.coin();confetti(undefined,{n:60});toast(`${b} ${c} added to your library`);readChapter(...nextCh())};return}
    const vs=[...sel].sort((x,y)=>x-y),contig=vs[vs.length-1]-vs[0]===vs.length-1,ref=`${bsbName(b)} ${c}:${vs[0]}${vs.length>1?'–'+vs[vs.length-1]:''}`;
    const anyHl=vs.some(v=>S.hl[hlKey(b,c,v)]);
    f.innerHTML=`<div class="sel-bar"><div class="sel-top"><b class="mref2">${esc(appName(bsbName(b)))} ${c}:${vs.length>1&&contig?vs[0]+'–'+vs[vs.length-1]:vs.join(', ')}</b><button class="sel-x" id="sX" aria-label="Clear selection">${I.x}</button></div>
     <div class="sel-row">${HL_COLORS.map(([k,n,col])=>`<button class="hl-dot" data-c="${k}" style="background:${col}" aria-label="Highlight ${n}"></button>`).join('')}${anyHl?`<button class="hl-dot clear" id="hlClear" aria-label="Remove highlight">${I.x}</button>`:''}</div>
     <div class="sel-row"><button class="btn small ${contig&&vs.length<=8?'':'ghost'}" id="sMem">${I.scroll} Memorize</button><button class="btn small ghost" id="sListen">${SPEAK_ICO} Listen</button><button class="btn small ghost" id="sCopy">Copy</button></div></div>`;
    $('#sListen').onclick=()=>listen(vs[0]);
    $('#sX').onclick=()=>{sel.clear();paint()};
    $$('.hl-dot[data-c]').forEach(d=>d.onclick=()=>{vs.forEach(v=>S.hl[hlKey(b,c,v)]={c:d.dataset.c,t:Date.now()});save();SFX.tap();
      const r=d.getBoundingClientRect();confetti([HL_COLORS.find(x=>x[0]===d.dataset.c)[2],'#FFFFFF'],{x:r.left+r.width/2,y:r.top,n:18,spread:6,up:6});sel.clear();paint()});
    const hc=$('#hlClear');if(hc)hc.onclick=()=>{vs.forEach(v=>delete S.hl[hlKey(b,c,v)]);save();sel.clear();paint()};
    $('#sCopy').onclick=()=>{const t=vs.map(v=>VS[v-1]).join(' ')+` (${appName(bsbName(b))} ${c}:${vs[0]}${vs.length>1&&contig?'–'+vs[vs.length-1]:''}, BSB)`;try{navigator.clipboard.writeText(t);toast('Copied')}catch(e){toast('Copy not available here')}};
    $('#sMem').onclick=()=>{
      if(!contig)return toast('Pick verses that are next to each other to memorize them.');
      if(vs.length>8)return toast('Pick up to 8 verses at a time.');
      addToMemory(ref,vs.map(v=>VS[v-1]).join(' '));sel.clear();paint()};
  };
  let VS=[];
  const paint=()=>{$$('#rtext .vs').forEach(s=>{const v=+s.dataset.v,h=S.hl[hlKey(b,c,v)];s.className='vs'+(h?' hl-'+h.c:'')+(sel.has(v)?' sel':'')+(TT.on&&v===TT.v?' reading':'')+(S.mem[`${bsbName(b)} ${c}:${v}`]||S.memCustom[`${bsbName(b)} ${c}:${v}`]?' mem':'')});foot()};
  const nextCh=()=>c<BOOK_CH[i]?[i,c+1]:[Math.min(65,i+1),1];
  $('#rx').onclick=close;
  $('#rListen').onclick=()=>{if(TT.on){TT.on=false;ttsStop();markReading();foot()}else listen(sel.size?Math.min(...sel):1)};
  $('#rPick').onclick=()=>bookSheet(i);
  $('#rPrev').onclick=()=>readChapter(...(c>1?[i,c-1]:[i-1,BOOK_CH[i-1]]));
  $('#rNext').onclick=()=>readChapter(...nextCh());
  try{const B=await loadBible();VS=B.books.find(x=>x[0]===bsbName(b))[1][c-1];
    $('#rtext').innerHTML=VS.map((t,k)=>`<span class="vs" data-v="${k+1}"><sup class="vn">${k+1}</sup>${esc(t)} </span>`).join('');
    $$('#rtext .vs').forEach(s=>s.onclick=()=>{const v=+s.dataset.v;sel.has(v)?sel.delete(v):sel.add(v);SFX.tap();paint()});
    paint();
    if(focusV){const el=$(`#rtext .vs[data-v="${focusV}"]`);if(el){el.scrollIntoView({block:'center'});el.classList.add('flash-v')}}
  }catch(e){$('#rtext').innerHTML='<p class="sub" style="margin:0">Couldn’t load this chapter. Read it in your own Bible, then mark it as read.</p>';foot()}
}
function addToMemory(ref,txt){
  if(!MEM_VERSES[ref]&&!VERSES[ref])S.memCustom[ref]=txt.trim().replace(/\s+/g,' ');
  let set=S.memSets.find(s=>s.id==='bible');if(!set){set={id:'bible',name:'From my Bible reading',refs:[]};S.memSets.unshift(set)}
  const fresh=!set.refs.includes(ref);if(fresh)set.refs.push(ref);
  save();SFX.correct();confetti(['#F3B12B','#13A398','#FFFFFF'],{n:70,star:true});
  const nl=newLeft(),known=S.mem[ref];
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','cheer')}<h2 style="margin:0">${fresh?'Added to your verses!':'Already in your verses'}</h2><p class="sub" style="margin:0"><b class="mref2">${esc(appName(ref.replace(/ \d.*$/,'')))}${esc(ref.match(/ \d.*$/)[0])}</b> is in your set “From my Bible reading.”</p></div>
   <div class="list" style="margin-top:14px">${known?'':nl?`<button class="btn block" id="mLearn">Learn it now</button>`:`<p class="sub" style="margin:0;text-align:center">You've started ${NEW_PER_DAY} new verses today. Learn this one tomorrow so it sticks.</p>`}<button class="btn ghost block" data-close>Keep reading</button></div>`,
   s=>{const l=$('#mLearn',s);if(l)l.onclick=()=>{closeSheet();const r=$('#reader');if(r)r.remove();document.body.style.overflow='';memSession([ref],'learn')}});
}

