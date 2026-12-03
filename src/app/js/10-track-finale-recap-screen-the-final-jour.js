/* ============ TRACK FINALE: recap screen + the Final Journey round ============ */
const TRACK_FINAL={
 jesus:{scene:'tomb',title:'You walked with Jesus',line:'From the manger to the empty tomb. He is risen!',places:()=>Object.keys(MAP_PLACES)},
 genesis:{scene:'egypt',title:'You walked through Genesis',line:'From “In the beginning” to Joseph in Egypt. God kept every promise.',places:()=>Object.keys(CANAAN_PLACES).concat(Object.keys(GEN_PLACES))}
};
const UNGRADED=['persp','read','respond','step'];
const trackOf=id=>Object.keys(TRACK_UNITS).find(k=>trackLevels(k).includes(id))||null;
const trackDone=k=>trackLevels(k).every(i=>S.done.includes(i));
function trackCast(k,n=5){const lv=trackLevels(k);const pr={legendary:0,epic:1,rare:2,common:3};
  return Object.keys(PROFILES).filter(id=>PROFILES[id].lv.some(x=>lv.includes(x))&&CHARS.find(c=>c.id===id))
    .sort((a,b)=>pr[CHARS.find(c=>c.id===a).r]-pr[CHARS.find(c=>c.id===b).r]).slice(0,n)}
function trackStats(k){const lv=trackLevels(k).map(levelOf).filter(Boolean);
  const vs=[...new Set(lv.flatMap(l=>l.verses||[]))],pl=TRACK_FINAL[k].places(),cast=trackCast(k,99);
  return {lessons:lv.filter(l=>S.done.includes(l.id)).length,total:lv.length,
    qs:lv.reduce((n,l)=>n+l.items.filter(i=>!UNGRADED.includes(i.t)).length,0),
    verses:vs.filter(r=>S.verses[r]).length,vtotal:vs.length,
    stamps:pl.filter(p=>(S.stamps||{})[p]).length,ptotal:pl.length,
    cards:cast.filter(id=>owned().some(c=>c.id===id)).length,ctotal:cast.length}}
function finaleHTML(k){
  const F=TRACK_FINAL[k],st=trackStats(k),cast=trackCast(k),fin=(S.finals||{})[k];
  const pos=cast.map((_,i)=>cast.length===1?50:10+i*(80/(cast.length-1)));
  return `<div class="fin">
    <div class="fin-scene">${sceneSVG(F.scene)}<div class="j-cast">${cast.map((c,i)=>`<div class="j-ch" style="left:${pos[i]}%;width:21%;animation-delay:${.3+i*.15}s">${charFull(c,'cheer','cheer')}</div>`).join('')}</div></div>
    <span class="j-tag" style="align-self:center">${esc(TRACK_NAMES[k])} · complete</span>
    <h1 class="fin-title">${esc(F.title)}</h1><p class="sub" style="margin:-6px 0 0;text-align:center">${esc(F.line)}</p>
    <div class="fin-stats">
      <div><b>${st.lessons}/${st.total}</b><small>Lessons</small></div>
      <div><b>${st.qs}</b><small>Questions</small></div>
      <div><b>${st.verses}/${st.vtotal}</b><small>Verses learned</small></div>
      <div><b>${st.stamps}/${st.ptotal}</b><small>Places stamped</small></div>
      <div><b>${st.cards}/${st.ctotal}</b><small>Cards found</small></div>
      <div><b>${fin?fin.best+'%':'—'}</b><small>Final Journey</small></div>
    </div></div>`;
}
function finalItems(k){
  const lv=trackLevels(k).map(levelOf).filter(Boolean),all=lv.flatMap(l=>l.items);
  const maps=shuffle(all.filter(i=>i.t==='map')).slice(0,3),orders=shuffle(all.filter(i=>i.t==='order')).slice(0,2);
  const asks=shuffle(trackCast(k,99).flatMap(id=>(PROFILES[id].ask||[]).map(a=>askItem(id,a)))).slice(0,3);
  const facts=shuffle(all.filter(i=>(i.t==='mc'||i.t==='tf')&&!i.recall)).slice(0,12-maps.length-orders.length-asks.length);
  return shuffle(maps.concat(orders,asks,facts)).map(x=>({...x,order:null,shuf:null}));
}
function startFinal(k){closeSheet();startLesson({final:k,items:finalItems(k)})}
function openFinale(k){
  const ready=trackDone(k)||S.unlockAll,fin=(S.finals||{})[k];
  if(!ready)return sheet(`<div class="center" style="gap:8px">${I.trophy}<h2 style="margin:0">The Final Journey</h2><p class="sub" style="margin:0">Finish every lesson in ${esc(TRACK_NAMES[k])} to unlock a 12-question final round: maps, timelines and character questions from the whole track.</p><button class="btn block" data-close>OK</button></div>`);
  sheet(`${finaleHTML(k)}<div class="list" style="margin-top:12px">
    <p class="sub" style="margin:0;text-align:center">The Final Journey: 12 questions from the whole track. ${fin?'Beat your best score.':'Clear it for a Legendary Chest and a trophy.'}</p>
    <button class="btn gold block" id="finGo">${fin?'Walk the Final Journey again':'Begin the Final Journey'}</button><button class="btn ghost block" data-close>Not now</button></div>`,
    sc=>{$('#finGo',sc).onclick=()=>startFinal(k);SFX.fanfare()});
}
function finaleScreen(k){setTimeout(()=>{SFX.fanfare();confetti(undefined,{n:220,spread:18,up:16,star:true})},500);
  return `${finaleHTML(k)}<p class="sub" style="margin:0;text-align:center">The <b>Final Journey</b> is waiting at the end of your path.</p>`}

/* ============ TROPHY CABINET: story-themed achievements ============ */
const TRO=()=>S.tro||(S.tro={});
const TROPHIES=[
 {sh:'Firsts',id:'haste',n:'Went with Haste',d:'Finish your first lesson',ref:'Luke 2:16',c:'b',ic:'star',t:()=>S.done.length>=1},
 {sh:'Firsts',id:'nets',n:'Left the Nets',d:'Finish Unit 1 of any track',ref:'Matthew 4:20',c:'b',ic:'fish',t:()=>Object.keys(TRACK_UNITS).some(k=>trackUnits(k)[0].levels.every(i=>S.done.includes(i)))},
 {sh:'Firsts',id:'stepped',n:'Stepped Into the Story',d:'Make 5 choices in story scenes',ref:'Matthew 14:29',c:'b',ic:'wave',t:()=>Object.keys(S.stepsSeen||{}).length>=5},
 {sh:'Firsts',id:'berean',n:'Like the Bereans',d:'Read 25 chapters of the Bible',ref:'Acts 17:11',c:'s',ic:'book',t:()=>Object.values(S.lib||{}).reduce((n,a)=>n+a.length,0)>=25},
 {sh:'Faithfulness',id:'water',n:'Walked on Water',d:'Finish 5 lessons with no mistakes',ref:'Matthew 14:29',c:'s',ic:'wave',t:()=>(S.perfects||0)>=5},
 {sh:'Faithfulness',id:'week',n:'Seven Days',d:'Reach a 7-day streak',ref:'Genesis 2:2',c:'b',ic:'flame',t:()=>(S.best||0)>=7||S.streak>=7},
 {sh:'Faithfulness',id:'forty',n:'Forty Days',d:'Reach a 40-day streak',ref:'Matthew 4:2',c:'g',ic:'flame',t:()=>(S.best||0)>=40||S.streak>=40},
 {sh:'Faithfulness',id:'found',n:'Lost and Found',d:'Win back a lost streak with a rescue',ref:'Luke 15:24',c:'s',ic:'sheep',t:()=>!!TRO().rescue},
 {sh:'Faithfulness',id:'night',n:'Night Visitor',d:'Finish a lesson after 10 p.m.',ref:'John 3:2',c:'b',ic:'moon',t:()=>!!TRO().night},
 {sh:'Faithfulness',id:'early',n:'While It Was Still Dark',d:'Finish a lesson before 7 a.m.',ref:'Mark 1:35',c:'b',ic:'sun',t:()=>!!TRO().early},
 {sh:'The Word',id:'heart',n:'Hidden in My Heart',d:'Memorize 10 verses',ref:'Psalm 119:11',c:'s',ic:'heart',t:()=>memorizedCount()>=10},
 {sh:'The Word',id:'lamp',n:'A Lamp to My Feet',d:'Memorize 25 verses',ref:'Psalm 119:105',c:'g',ic:'lamp',t:()=>memorizedCount()>=25},
 {sh:'The Word',id:'pilgrim',n:'Pilgrim',d:'Collect 10 passport stamps',ref:'Hebrews 11:13',c:'s',ic:'pin',t:()=>Object.keys(S.stamps||{}).length>=10},
 {sh:'The Word',id:'ends',n:'To the Ends of the Earth',d:'Collect every passport stamp',ref:'Acts 1:8',c:'g',ic:'pin',t:()=>Object.keys(ALL_PLACES()).every(p=>(S.stamps||{})[p])},
 {sh:'Journeys',id:'tomb',n:'He Is Risen',d:'Finish the Life of Jesus track',ref:'Matthew 28:6',c:'g',ic:'cross',t:()=>trackDone('jesus')},
 {sh:'Journeys',id:'beginning',n:'In the Beginning',d:'Finish the Genesis track',ref:'Genesis 1:1',c:'g',ic:'star',t:()=>trackDone('genesis')},
 {sh:'Journeys',id:'finalj',n:'Finished the Race',d:'Clear a Final Journey',ref:'2 Timothy 4:7',c:'g',ic:'crown',t:()=>Object.keys(S.finals||{}).length>=1},
 {sh:'Journeys',id:'advent',n:'Faithful Through Advent',d:'Light every Advent candle on its day',ref:'Luke 2:11',c:'g',ic:'candle',t:()=>!!adv().prized},
 {sh:'Generosity',id:'samaritan',n:'Good Samaritan',d:'Gift a Mercy Day to a friend',ref:'Luke 10:33',c:'s',ic:'heart',t:()=>Object.keys((S.gifts||{}).sent||{}).length>=1},
 {sh:'Generosity',id:'steward',n:'Faithful Steward',d:'Save up 2,000 talents',ref:'Matthew 25:21',c:'s',ic:'coin',t:()=>S.gems>=2000},
 {sh:'Generosity',id:'cloud',n:'Great Cloud of Witnesses',d:'Collect 15 character cards',ref:'Hebrews 12:1',c:'g',ic:'people',t:()=>owned().length>=15}
];
const TRO_COL={b:['#C98A4E','#8A5A2E','Bronze'],s:['#C9D1DA','#7C8A99','Silver'],g:['#F3C94B','#B9860B','Gold']};
const TRO_IC={star:'M0-9l2.6 6 6.4.6-4.8 4.2 1.4 6.4L0 4.8-5.6 8.2l1.4-6.4L-9-2.4l6.4-.6z',fish:'M-9 0q8-9 15 0q-7 9-15 0zM6 0l5-5v10z',wave:'M-10 -2q5-6 10 0t10 0M-10 5q5-6 10 0t10 0',book:'M-9-7h8q1 0 1 1v13q0-1-1-1h-8zM9-7h-8q-1 0-1 1v13q0-1 1-1h8z',
 flame:'M0 9c-6 0-8-5-6-9 1 2 3 3 3 3-1-5 2-9 5-12 0 4 6 6 6 12 0 4-3 6-8 6z',sheep:'M-8 0a5 4 0 0 1 16 0a5 4 0 0 1-16 0zM-11-3a3 3 0 1 0 .1 0zM-5 4v4M4 4v4',moon:'M3-8a8 8 0 1 0 0 16a6 6 0 1 1 0-16z',sun:'M0-5a5 5 0 1 0 .1 0zM0-10v2M0 8v2M-10 0h2M8 0h2M-7-7l1.5 1.5M5.5 5.5L7 7M-7 7l1.5-1.5M5.5-5.5L7-7',
 heart:'M0 8L-7 1a4.5 4.5 0 0 1 7-5a4.5 4.5 0 0 1 7 5z',lamp:'M-9 3c0-4 6-5 10-5h6l-3 4c-2 3-6 4-9 4-3 0-4-1-4-3zM6-3c-2-3-1-6 1-8 0 3 3 4 2 7z',pin:'M0 9c-5-6-7-9-7-12a7 7 0 0 1 14 0c0 3-2 6-7 12zM0-6a3 3 0 1 0 .1 0z',cross:'M-2-10h4v6h6v4h-6v10h-4v-10h-6v-4h6z',
 crown:'M-9 6l-1-11 5 5 5-8 5 8 5-5-1 11z',candle:'M-3-2h6v11h-6zM0-4c-2-2-2-5 0-7 2 2 2 5 0 7z',coin:'M0-8a8 8 0 1 0 .1 0zM0-4v8M-3-2h5a2 2 0 0 1 0 4h-4',people:'M-6-4a3 3 0 1 0 .1 0zM6-4a3 3 0 1 0 .1 0zM0-6a3.5 3.5 0 1 0 .1 0zM-11 7q5-8 10 0M1 7q5-8 10 0M-6 8q6-10 12 0'};
function trophySVG(t,got){
  const [a,b]=got?TRO_COL[t.c]:['var(--line)','var(--line)'];
  return `<svg class="tro-svg ${got?'got':''}" viewBox="-30 -34 60 70" aria-hidden="true">
   <path d="M-18-26h36v8c0 14-8 22-18 22s-18-8-18-22z" fill="${a}" stroke="${b}" stroke-width="2"/>
   <path d="M-18-20h-7c0 9 5 13 11 13M18-20h7c0 9-5 13-11 13" fill="none" stroke="${b}" stroke-width="3"/>
   <rect x="-4" y="4" width="8" height="10" fill="${b}"/><rect x="-14" y="14" width="28" height="8" rx="2" fill="${b}"/><rect x="-10" y="22" width="20" height="6" rx="2" fill="${a}" stroke="${b}" stroke-width="1.5"/>
   <path d="${TRO_IC[t.ic]||TRO_IC.star}" transform="translate(0 -12) scale(.85)" fill="${got?'rgba(255,255,255,.85)':'var(--muted)'}" stroke="${got?b:'none'}" stroke-width="1" ${got?'':'opacity=".45"'}/>
   ${got?'<path class="tro-shine" d="M-12-24l4 0-8 22-3-2z" fill="#fff" opacity=".35"/>':''}
  </svg>`;
}
function trophyTick(){S.trophies=S.trophies||{};const fresh=[];
  for(const t of TROPHIES){if(!S.trophies[t.id]){let ok=false;try{ok=t.t()}catch(e){}if(ok){S.trophies[t.id]=dayNum(now());fresh.push(t)}}}
  if(fresh.length){save();fresh.forEach((t,i)=>setTimeout(()=>{toast(`Trophy earned: ${t.n}!`);SFX.coin()},1200+i*1800))}
  return fresh}
function trophyHTML(){
  const got=t=>!!(S.trophies||{})[t.id],n=TROPHIES.filter(got).length,shelves=[...new Set(TROPHIES.map(t=>t.sh))];
  return `<div id="trophies"><h3 class="label" style="margin:22px 0 8px">Trophy cabinet</h3><div class="panel cabinet">
   <div class="row" style="justify-content:space-between"><b class="mref2">${n} of ${TROPHIES.length} trophies</b><small style="color:var(--muted);font-weight:700">Tap one to see its story</small></div>
   ${shelves.map(sh=>`<span class="label">${sh}</span><div class="shelf">${TROPHIES.filter(t=>t.sh===sh).map(t=>`<button class="tro ${got(t)?'got':''}" data-tro="${t.id}">${trophySVG(t,got(t))}<small>${esc(t.n)}</small></button>`).join('')}</div>`).join('')}
  </div></div>`;
}
function bindTrophies(){$$('.tro').forEach(b=>b.onclick=()=>{const t=TROPHIES.find(x=>x.id===b.dataset.tro),g=(S.trophies||{})[t.id];SFX.tap();
  sheet(`<div class="center" style="gap:8px"><div style="width:120px">${trophySVG(t,!!g)}</div><span class="j-tag" style="align-self:center;${g?'':'background:var(--line);color:var(--muted);box-shadow:none'}">${TRO_COL[t.c][2]}</span><h2 style="margin:0">${esc(t.n)}</h2>
   <p class="sub" style="margin:0">${esc(t.d)}.</p><p style="margin:0;font-weight:700">${esc(t.ref)}</p><p class="tro-vs" id="troVs"></p>
   <p class="sub" style="margin:0">${g?`Earned ${new Date(1970,0,1+g).toLocaleDateString(undefined,{month:'long',day:'numeric',year:'numeric'})}`:'Not earned yet'}</p><button class="btn block" data-close>OK</button></div>`);passageText(t.ref.replace(/:(\d+)$/,':$1-$1')).then(v=>{const e=$('#troVs');if(e&&v[0])e.textContent=v[0].t}).catch(()=>{})})}

/* ============ FAMILY PROFILES: several people on one device, plus a shared family streak ============ */
const FAM_KEY='barley-family',FAM_AV=['peter','mary','shep','andrew','martha','zacc','noah','sarah','jacob','eve','thomas','magd'];
function famLoad(){let f=null;try{f=JSON.parse(localStorage.getItem(FAM_KEY)||'null')}catch(e){}
  if(!f||!Array.isArray(f.list)||!f.list.length)f={list:[{id:'p1',name:'Me',av:'peter',key:'manna-proto-v1'}],cur:'p1'};return f}
function famSave(f){try{localStorage.setItem(FAM_KEY,JSON.stringify(f))}catch(e){}}
const famMe=()=>{const f=famLoad();return f.list.find(x=>x.id===f.cur)||f.list[0]};
function famState(m){if(m.key===KEY)return S;try{const r=localStorage.getItem(m.key);return Object.assign(fresh(),r?JSON.parse(r):{})}catch(e){return fresh()}}
function famStreak(){const f=famLoad(),all=new Set();f.list.forEach(m=>(famState(m).days||[]).forEach(d=>all.add(d)));
  const t=dayNum(now());let d=all.has(t)?t:t-1,n=0;while(all.has(d)){n++;d--}return {n,today:all.has(t)}}
function famSwitch(id){const f=famLoad(),m=f.list.find(x=>x.id===id);if(!m||m.key===KEY)return;
  save();f.cur=id;famSave(f);KEY=m.key;S=load();tab='learn';closeSheet();render();scrollTo(0,0);SFX.fanfare();toast(`Hi ${m.name}! Your own path, verses and streak.`);setTimeout(onboard,300)}
function famCard(){
  const f=famLoad(),me=famMe(),fs=famStreak();
  return `<div class="panel fam"><div class="row" style="justify-content:space-between;gap:8px;flex-wrap:wrap"><span class="label" style="margin:0">Family on this device</span>
    ${f.list.length>1?`<span class="fam-streak ${fs.today?'on':''}">${I.flame}<b>${fs.n}</b><small>family streak</small></span>`:''}</div>
   <div class="fam-row">${f.list.map(m=>{const st=famState(m);return `<button class="fam-m ${m.id===me.id?'me':''}" data-fm="${m.id}" aria-label="${esc(m.name)}${m.id===me.id?' (playing now)':''}">
      <span class="fam-av">${portrait(lookIdFor(m))}</span><b>${esc(m.name)}</b><small>${m.id===me.id?'Playing now':`${st.streak} day${st.streak===1?'':'s'} · ${st.xp} XP`}</small></button>`}).join('')}
    ${f.list.length<6?`<button class="fam-m add" id="famAdd" aria-label="Add a family member"><span class="fam-av plus">+</span><b>Add</b><small>Kid or grown-up</small></button>`:''}</div>
   ${f.list.length>1?'<button class="btn ghost small fo-btn" id="famOv">See how everyone is doing</button>':''}<p class="sub" style="margin:0;font-size:13.5px">${f.list.length>1?'The family streak grows on any day at least one of you finishes a lesson.':'Add your spouse or kids. Each person gets their own progress, and you share a family streak.'}</p></div>`;
}
function famForm(edit){const f=famLoad(),m=edit?f.list.find(x=>x.id===edit):null;let av=m?m.av:FAM_AV[f.list.length%FAM_AV.length];
  sheet(`<h2 style="margin:0">${m?'Edit '+esc(m.name):'Add a family member'}</h2>
    <label class="label" for="famName">Name</label><input class="field" id="famName" maxlength="40" autocomplete="off" value="${m?esc(m.name):''}" placeholder="e.g. Sam">
    <span class="label">Pick a character</span><div class="fam-pick">${FAM_AV.map(a=>`<button class="fam-av pk ${a===av?'sel':''}" data-av="${a}" aria-label="${esc(charName(a))}">${portrait(a)}</button>`).join('')}</div>
    <div class="list"><button class="btn block" id="famOk">${m?'Save':'Add to family'}</button>
    ${m&&m.key!==KEY&&m.key!=='manna-proto-v1'?'<button class="btn ghost block" id="famDel">Remove from this device</button>':''}<button class="btn ghost block" data-close>Cancel</button></div><p class="sub" id="famConf" hidden></p>`,
  sc=>{$$('.pk',sc).forEach(b=>b.onclick=()=>{av=b.dataset.av;$$('.pk',sc).forEach(x=>x.classList.toggle('sel',x===b));SFX.tap()});
    $('#famOk',sc).onclick=()=>{const name=$('#famName',sc).value.trim();if(!name){$('#famName',sc).focus();return}
      const f2=famLoad();if(m){const x=f2.list.find(y=>y.id===m.id);x.name=name;x.av=av;famSave(f2);closeSheet();render();return}
      const id='p'+Date.now().toString(36);f2.list.push({id,name,av,key:'barley-p-'+id});famSave(f2);closeSheet();render();toast(`${name} joined the family!`);SFX.coin()};
    const del=$('#famDel',sc);if(del)del.onclick=()=>{const c=$('#famConf',sc);
      if(!del.dataset.sure){del.dataset.sure=1;del.textContent=`Yes, remove ${m.name} and their progress`;del.classList.add('coral');c.hidden=false;c.textContent='This deletes their progress on this device. It cannot be undone.';return}
      const f2=famLoad();f2.list=f2.list.filter(y=>y.id!==m.id);famSave(f2);try{localStorage.removeItem(m.key)}catch(e){}closeSheet();render();toast(`${m.name} was removed.`)}});
  setTimeout(()=>{const n=$('#famName');if(n&&!m)n.focus()},60)}
function bindFam(){
  $$('.fam-m[data-fm]').forEach(b=>b.onclick=()=>{const f=famLoad(),m=f.list.find(x=>x.id===b.dataset.fm);SFX.tap();
    if(m.key===KEY)return famForm(m.id);
    sheet(`<div class="center" style="gap:8px"><span class="fam-av big">${portrait(lookIdFor(m))}</span><h2 style="margin:0">Switch to ${esc(m.name)}?</h2><p class="sub" style="margin:0">Your progress is saved. ${esc(m.name)} picks up right where they left off.</p>
      <div class="list" style="width:100%"><button class="btn block" id="famGo">Play as ${esc(m.name)}</button><button class="btn ghost block" id="famEd">Edit ${esc(m.name)}</button><button class="btn ghost block" data-close>Cancel</button></div></div>`,
      sc=>{$('#famGo',sc).onclick=()=>famSwitch(m.id);$('#famEd',sc).onclick=()=>famForm(m.id)})});
  const a=$('#famAdd');if(a)a.onclick=()=>{SFX.tap();famForm()};
}

// Road to the Cross: a 40-day Lent event for Barley.
// Ash Wednesday Feb 10, 2027 through Holy Saturday Mar 27, 2027 (Sundays not counted). Easter is Mar 28.
// Scripture: Berean Standard Bible (BSB). Relies on app helpers mc, mcN, tf, order, mapQ.
const LENT=(()=>{
const weeks={wild:'Wilderness',face:'Toward Jerusalem',lost:'Lost and Found',life:'Life from Death',shadow:'Shadows of the Cross',road:'The Last Road',holy:'Holy Week'};
const acts={
 wild:["Read Psalm 51 aloud once this week","Set aside one small habit and use that time to pray","Say sorry to someone you have wronged"],
 face:["Do one kind thing that costs you something","Pray every day for someone who doesn't know Jesus yet","Choose to follow Jesus in one hard moment each day"],
 lost:["Thank God for coming to find you","Invite someone who is left out to join you","Forgive someone, even if they haven't asked"],
 life:["Call or visit someone who is sick or grieving","Read John 11 aloud with family or friends","Tell someone why Jesus gives you hope"],
 shadow:["Look for Jesus in an Old Testament story","Thank God each night for one thing Jesus did for you","Memorize Isaiah 53:6"],
 road:["Serve someone without being asked","Bring Jesus one thing you can't fix yourself","Give something away to someone in need"],
 holy:["Read one Gospel's account of the cross","Take the Lord's Supper with your church if you're a believer","Invite someone to Easter worship"],
};
const days=[
 // ---------- WEEK 1: WILDERNESS ----------
 {d:1,wk:'wild',key:true,title:'Return to Me',read:'Joel 2:12–17',why:'On Ash Wednesday, God calls His people to come back to Him with all their hearts.',verse:'Joel 2:13',blank:[['hearts','garments','gracious'],['clothes','merciful','patient']],q:[
  mcN("In Joel 2:13, what does God tell His people to tear?",["Their hearts, not their garments","Their garments and robes","The walls of the city","The scrolls of the law"],"Joel 2:13. Tearing clothes was a common sign of grief, but God wanted more than an outward show. He wanted hearts that truly turned back to Him.",["Tearing garments was the outward custom. God says “not your garments.”","Joel says nothing about tearing down walls.","No scrolls are mentioned. The call is about the heart."]),
  mc("According to Joel 2:13, why should people return to the LORD?",["He is gracious and compassionate","He will make them rich","He needs their offerings","He has run out of patience"],"Joel 2:13 describes God as “gracious and compassionate, slow to anger, abounding in loving devotion.” His kindness is the reason to come back (Romans 2:4)."),
  tf("Joel called for a gathering that included even children and nursing babies.",true,"Joel 2:16 says to “gather the children, even those nursing at the breast.” Returning to God was for everyone, young and old."),
  mcN("What were people told to blow in Zion to call a fast?",["A ram's horn","A silver trumpet","A seashell","A flute"],"Joel 2:15: “Blow the ram’s horn in Zion, consecrate a fast.” The ram's horn (shofar) called God's people together.",["Israel had silver trumpets (Numbers 10:2), but Joel names the ram's horn.","Seashells aren't mentioned.","Flutes were for music, not for calling an assembly here."]),
  mc("Many churches mark foreheads with ashes on Ash Wednesday. What do the ashes recall?",["People are dust and will return to dust","The church is very old","Fire is holy","Some people are better than others"],"Genesis 3:19: “For dust you are, and to dust you shall return.” Ashes are a reminder of human weakness and sin. They are a church custom, not a biblical requirement."),
  tf("The Bible commands Christians to keep Ash Wednesday and Lent.",false,"The Bible never commands Lent. Catholic, Orthodox, Anglican, and Lutheran churches keep it as an ancient tradition, and many Baptists treat it as optional. What Scripture does call for is a heart that turns back to God (Joel 2:13; Acts 3:19).")],
  r:{q:"God says, “Return to Me with all your heart.” What would returning to Him look like for you today?",pray:["His gracious welcome","A part of your heart that has wandered","A fresh start today"]}},
 {d:2,wk:'wild',key:true,title:'A Clean Heart',read:'Psalm 51:1–12',why:"David's prayer after his sin shows how to come back to God honestly.",verse:'Psalm 51:10',blank:[['clean','renew','spirit'],['pure','restore','mind']],q:[
  mcN("What led David to write Psalm 51?",["Nathan confronted him about his sin with Bathsheba","He won a battle against the Philistines","He was crowned king","He was hiding from Saul"],"The heading of Psalm 51 says it was written when Nathan the prophet came to David after his adultery with Bathsheba. David confessed, “I have sinned against the LORD” (2 Samuel 12:13).",["David wrote victory songs, but this psalm is a cry for mercy after sin.","Psalm 51 isn't a coronation song.","Some psalms come from his years fleeing Saul, but not this one."]),
  mc("What does David ask God to blot out?",["His transgressions","His enemies","His memories","His name from the records"],"Psalm 51:1: “blot out my transgressions.” David appeals not to his own goodness but to God's “loving devotion” and “great compassion.”"),
  tf("In Psalm 51:4, David tells God, “Against You, You only, have I sinned.”",true,"Psalm 51:4. David had hurt many people, but he saw that all sin is first of all against God."),
  mcN("David asks to be washed so that he will be whiter than…",["Snow","Wool","Milk","Linen"],"Psalm 51:7: “wash me, and I will be whiter than snow.” Only God can make a stained heart truly clean (1 John 1:9).",["Wool appears in a similar promise in Isaiah 1:18, but Psalm 51:7 says snow.","Milk isn't the picture David uses.","Linen isn't mentioned in this verse."]),
  mc("What does David ask God to restore in Psalm 51:12?",["The joy of His salvation","His palace and wealth","His army","His good reputation"],"Psalm 51:12. Sin steals joy. God's forgiveness brings it back."),
  tf("Psalm 51 says what God wants most is more animal sacrifices.",false,"Psalm 51:16–17: God takes no pleasure in burnt offerings by themselves. “The sacrifices of God are a broken spirit; a broken and a contrite heart.”")],
  r:{q:"David didn't hide or excuse his sin. Is there anything you've been hiding from God that you could bring to Him today?",pray:["His great compassion","A sin to confess honestly","A clean heart"]}},
 {d:3,wk:'wild',key:true,title:'Tempted in the Wilderness',read:'Matthew 4:1–11',why:"Jesus faced the devil's temptations and won by trusting God's Word.",verse:'Matthew 4:4',blank:[['bread','word','mouth'],['food','voice','heart']],q:[
  order("Put the devil's three temptations in the order Matthew gives them.",["Turn stones into bread","Throw Yourself down from the temple","Bow down and worship for the kingdoms of the world"],"Matthew 4:3–9. Luke gives the last two in the other order (Luke 4:5–12), but in every case Jesus answered with Scripture."),
  mcN("How long did Jesus fast in the wilderness?",["Forty days and forty nights","Seven days","Three days","Twelve days"],"Matthew 4:2. Many churches keep Lent for forty days to remember this fast, though the Bible doesn't command a Lenten season.",["Seven days isn't the number given.","Three days appears in other stories, but not here.","Twelve isn't the number in Matthew 4:2."]),
  mc("How did Jesus answer each temptation?",["By quoting Scripture","By calling down fire","By staying silent","By arguing about the devil's past"],"Each time Jesus said, “It is written” (Matthew 4:4, 7, 10), quoting Deuteronomy. His first answer comes from Deuteronomy 8:3. God's Word was His weapon."),
  mapQ("Just before the wilderness, Jesus was baptized in which river?","jordan","Matthew 3:13 says Jesus came from Galilee to the Jordan to be baptized by John. Then the Spirit led Him into the wilderness (Matthew 4:1)."),
  tf("Hebrews says Jesus was tempted in every way, yet never sinned.",true,"Hebrews 4:15. Because He faced temptation and won, He can help people who are tempted today."),
  mcN("Where did the devil take Jesus for the second temptation?",["The pinnacle of the temple","The top of Mount Sinai","A boat on the Sea of Galilee","Herod's palace"],"Matthew 4:5. The devil even quoted Scripture (Psalm 91:11–12), twisting it. Jesus answered with Scripture used rightly (Deuteronomy 6:16).",["Mount Sinai isn't part of this story.","The sea isn't mentioned here.","Herod's palace isn't mentioned."])],
  r:{q:"Jesus fought temptation with God's Word. What temptation do you face most often, and what verse could help you stand?",pray:["Jesus, who never gave in","A temptation you face often","Strength from God's Word"]}},
 {d:4,wk:'wild',title:'Treasure in Heaven',read:'Matthew 6:16–21',why:'Jesus teaches that fasting and giving things up are for God to see, not for show.',verse:'Matthew 6:21',blank:[['treasure','heart'],['money','mind','soul']],q:[
  mcN("Jesus said that when you fast, you should…",["Wash your face so it isn't obvious","Look sad so people notice","Announce it at the synagogue","Fast only on feast days"],"Matthew 6:17–18. Fasting is between a person and the Father, “who sees what is done in secret.”",["That's what the hypocrites did (Matthew 6:16).","Announcing it turns it into a show.","Jesus gives no calendar rule here."]),
  tf("Jesus said “when you fast,” not “if you fast.”",true,"Matthew 6:16–17. Jesus treats fasting as a normal part of following Him, but He doesn't set a schedule for it."),
  mc("What destroys treasures on earth, according to Jesus?",["Moth and rust","Fire and flood","Kings and armies","Wind and rain"],"Matthew 6:19. Earthly things don't last. Treasure in heaven can't be stolen or ruined (Matthew 6:20)."),
  mcN("Many Christians give something up for Lent. Which statement fits the Bible best?",["It's a voluntary practice, and the heart matters most","It is required for salvation","Only pastors should do it","It earns extra forgiveness"],"Catholics, Orthodox, and many Protestants give something up as a kind of fast. Baptists generally see it as optional. Whatever anyone chooses, it should turn the heart toward God, not try to earn His favor (Matthew 6:18; Ephesians 2:8–9).",["Salvation is by grace through faith, not by fasting (Ephesians 2:8–9).","Jesus spoke to all His followers about fasting, not just leaders.","Forgiveness is a gift through Christ, not a reward for giving things up."]),
  tf("Isaiah says the fast God wants includes sharing bread with the hungry.",true,"Isaiah 58:6–7. A true fast turns a person toward God and toward neighbors in need.")],
  r:{q:"Jesus said your heart follows your treasure. What do you spend the most time, money, or thought on, and is there something God wants you to set aside?",pray:["The Father who sees in secret","Something to set aside","Treasure that lasts"]}},

 // ---------- WEEK 2: TOWARD JERUSALEM ----------
 {d:5,wk:'face',key:true,title:'Who Do You Say?',read:'Luke 9:18–27',why:'Peter names Jesus as the Christ, and Jesus explains what following Him will cost.',verse:'Luke 9:23',blank:[['deny','cross','daily'],['forgive','crown','always']],q:[
  mcN("When Jesus asked, “Who do you say I am?” what did Peter answer?",["The Christ of God","John the Baptist","Elijah","One of the old prophets"],"Luke 9:20. “Christ” means the Anointed One, the promised King.",["Some in the crowds said this (Luke 9:19), but not Peter.","Others guessed Elijah (Luke 9:19).","This was another crowd guess (Luke 9:19)."]),
  mapQ("Matthew says this conversation happened in the region of which city?","cphilippi","Matthew 16:13 places it near Caesarea Philippi, in the far north of Israel."),
  tf("Right after Peter's answer, Jesus said He must suffer, be killed, and be raised on the third day.",true,"Luke 9:22. Jesus wanted them to know what kind of Messiah He was: one headed for the cross."),
  mc("How often does Jesus say His followers take up their cross?",["Daily","Once a year","Only at Easter","Only when it's easy"],"Luke 9:23. Following Jesus is an everyday choice to say no to self and yes to Him."),
  mcN("“What does it profit a man to gain the whole world, yet…”",["lose or forfeit his very self?","have no friends?","never travel?","run out of money?"],"Luke 9:25. All the world's riches can't make up for losing one's soul.",["Jesus' point isn't about friendship.","Travel isn't the issue.","Money is part of the “whole world” the man gained."])],
  r:{q:"Jesus asks everyone the same question: “Who do you say I am?” How would you answer Him today?",pray:["Jesus, the Christ of God","What it costs to follow","Grace to carry your cross"]}},
 {d:6,wk:'face',title:'Listen to Him',read:'Luke 9:28–36',why:"On the mountain, three disciples glimpse Jesus' glory before the road to the cross.",verse:'Luke 9:35',blank:[['Son','chosen','Listen'],['servant','loved','Follow']],q:[
  mcN("Which two men appeared and talked with Jesus on the mountain?",["Moses and Elijah","Abraham and David","Isaiah and Jeremiah","Noah and Daniel"],"Luke 9:30. Moses stood for the Law and Elijah for the Prophets. Both point to Jesus.",["Abraham and David aren't in this scene.","Isaiah and Jeremiah aren't mentioned.","Noah and Daniel aren't mentioned."]),
  mc("What did Moses and Elijah talk about with Jesus?",["His departure, which He would accomplish at Jerusalem","Building a new temple","Who was the greatest disciple","The coming harvest"],"Luke 9:31. The Greek word for “departure” is exodus. Jesus was about to lead a greater rescue through His death and resurrection."),
  tf("Peter suggested building one shelter, just for Jesus.",false,"Luke 9:33. Peter wanted three shelters: one each for Jesus, Moses, and Elijah. Luke adds, “He did not know what he was saying.”"),
  mcN("Which three disciples went up the mountain with Jesus?",["Peter, John, and James","Peter, Andrew, and Thomas","Matthew, Philip, and Judas","James, Jude, and Simon"],"Luke 9:28 (also Matthew 17:1). The same three would be closest to Jesus in Gethsemane (Mark 14:33).",["Andrew and Thomas stayed behind.","Matthew, Philip, and Judas weren't taken up.","These disciples weren't named as going up."]),
  tf("After the voice spoke, Moses and Elijah were still standing there.",false,"Luke 9:36: “only Jesus was present with them.” The message was clear: listen to Jesus.")],
  r:{q:"God said, “Listen to Him!” What has Jesus been saying to you through His Word that you need to listen to?",pray:["The glory of Jesus","Ears to hear Him","Obedience this week"]}},
 {d:7,wk:'face',title:'Set for Jerusalem',read:'Luke 9:51–62',why:'Jesus heads for Jerusalem with determination, knowing the cross is waiting.',verse:'Luke 9:62',blank:[['plow','looks','kingdom'],['field','turns','heaven']],q:[
  mcN("Why did a Samaritan village refuse to welcome Jesus?",["He was heading for Jerusalem","He was a tax collector","He had no money","He had healed on the Sabbath"],"Luke 9:53. Jews and Samaritans disagreed sharply about where to worship (John 4:20).",["Jesus wasn't a tax collector.","Money isn't the reason Luke gives.","Luke gives a different reason: His destination."]),
  mc("What did James and John want to do to the village?",["Call down fire from heaven","Pay them to change their minds","Pray for rain","Teach them the Law"],"Luke 9:54–55. Jesus rebuked them. He had come to save, not to destroy."),
  tf("Jesus said foxes have dens, but He had no place to lay His head.",true,"Luke 9:58. Following Jesus might mean giving up comfort."),
  mcN("One man said he would follow Jesus, but first wanted to…",["Bid farewell to his family","Build a house","Sell his boat","Learn the Law"],"Luke 9:61. Jesus isn't against families. He is saying nothing can come before Him.",["Building a house isn't mentioned.","No boat is mentioned in this story.","Learning the Law isn't the excuse given."]),
  tf("Luke 9:51 says Jesus “resolutely set out for Jerusalem.”",true,"Older translations say He “set His face” toward Jerusalem. He knew what waited there, and He went anyway, for the sake of sinners.")],
  r:{q:"Jesus never turned back from the road to the cross. What tends to pull your attention backward when you try to follow Him?",pray:["His determined love","Something pulling you back","A steady heart"]}},
 {d:8,wk:'face',title:'O Jerusalem',read:'Luke 13:31–35',why:'Jesus grieves over the city that will reject Him.',verse:'Luke 13:34',blank:[['Jerusalem','gather','wings'],['Bethlehem','protect','feathers']],q:[
  mcN("Who did the Pharisees say wanted to kill Jesus?",["Herod","Pilate","Caesar","Caiaphas"],"Luke 13:31. Jesus called Herod “that fox” (Luke 13:32) and kept going.",["Pilate appears later, at Jesus' trial (Luke 23:1).","Caesar ruled from Rome and isn't mentioned here.","Caiaphas plotted later (John 11:49–53), but this warning names Herod."]),
  mc("What picture did Jesus use for His longing to gather Jerusalem's people?",["A hen gathering her chicks","A shepherd with a staff","A king with an army","A fisherman with a net"],"Luke 13:34. A mother hen shelters her chicks under her wings. Jesus longed to protect the very people who would reject Him."),
  tf("Jesus said it was “not admissible” for a prophet to perish outside of Jerusalem.",true,"Luke 13:33. Jesus knew Jerusalem was where He would die."),
  tf("The people of Jerusalem gladly accepted Jesus' invitation.",false,"Luke 13:34: “but you were unwilling!” God's love can be refused."),
  mcN("Jesus said they would not see Him again until they said…",["“Blessed is He who comes in the name of the Lord.”","“Crucify Him!”","“Hosanna to the Son of David!”","“Truly this man was the Son of God!”"],"Luke 13:35, quoting Psalm 118:26. Crowds shouted these words when He rode into Jerusalem (Luke 19:38).",["The crowd shouted this later at His trial (Luke 23:21).","Matthew 21:9 records this shout, but Luke 13:35 quotes Psalm 118:26.","A centurion said this at the cross (Mark 15:39)."])],
  r:{q:"Jesus grieved over people who refused Him. Who do you know who hasn't yet come to Jesus, and how could you pray for them?",pray:["His tender, gathering love","Someone far from God","A heart that cares"]}},
 {d:9,wk:'face',title:'Count the Cost',read:'Luke 14:25–33',why:'Jesus tells the crowds honestly what it takes to be His disciple.',verse:'Luke 14:27',blank:[['carry','follow','disciple'],['lift','obey','servant']],q:[
  mcN("What does a wise person do before building a tower?",["Sits down and counts the cost","Asks the king for help","Builds the top first","Hires the cheapest workers"],"Luke 14:28. Following Jesus is worth everything, but He wants people to know what it costs.",["No king helps in this story.","That would make no sense, and isn't in the story.","Workers aren't mentioned."]),
  tf("When Jesus said disciples must “hate” their families, He meant to treat them cruelly.",false,"Luke 14:26 uses strong words to compare loves. Jesus also taught honoring parents (Mark 7:10). Love for Him must come first, so every other love finds its right place."),
  mc("In Jesus' second example, a king with ten thousand men faces an enemy with…",["Twenty thousand","Five thousand","One thousand","Forty thousand"],"Luke 14:31. A wise king considers whether he can win, or he asks for peace."),
  mcN("According to Luke 14:33, a disciple must…",["Give up everything he has","Become a priest","Move to Jerusalem","Stop working"],"Luke 14:33. Christians differ on how literally to apply this, but all agree that nothing a disciple owns may compete with Jesus.",["Jesus doesn't require His followers to become priests.","Moving to Jerusalem isn't the point.","Jesus doesn't tell people to stop working."]),
  tf("Jesus told the large crowds that following Him would cost nothing.",false,"Luke 14:25–33. Jesus wasn't after big crowds. He told them plainly to count the cost, because He wanted true followers.")],
  r:{q:"Jesus asks His followers to count the cost. What has following Jesus cost you, or what might it cost you this year?",pray:["Jesus, worth everything","A cost you're afraid of","Wholehearted love"]}},
 {d:10,wk:'face',title:'Only One Came Back',read:'Luke 17:11–19',why:'Ten men are healed, but only one returns to give thanks.',verse:'Luke 17:15',blank:[['healed','back','praising'],['cleansed','home','singing']],q:[
  order("Put these events in order.",["Ten lepers call out for mercy","Jesus tells them to show themselves to the priests","They are cleansed on the way","One comes back to thank Jesus"],"Luke 17:12–16. They were healed as they obeyed, before they ever reached the priests."),
  mcN("Where was the thankful man from?",["Samaria","Egypt","Rome","Babylon"],"Luke 17:16: “he was a Samaritan.” Jesus called him “this foreigner” (Luke 17:18).",["Egypt isn't mentioned.","Rome isn't mentioned.","Babylon isn't mentioned."]),
  tf("All ten lepers were healed.",true,"Luke 17:17: “Were not all ten cleansed?” Nine received the gift but forgot the Giver."),
  mc("Why did the lepers stand at a distance?",["The Law said people with skin disease must stay apart","They were afraid of the crowd","They were too tired to walk","Jesus told them to"],"Leviticus 13:45–46 said those with skin disease must live apart and cry out, “Unclean, unclean!”"),
  mc("What did Jesus tell the man who came back?",["“Rise and go; your faith has made you well!”","“Go and tell no one.”","“Stay here with Me.”","“Bring an offering.”"],"Luke 17:19. The others were cleansed, but this man also heard Jesus speak of his faith.")],
  r:{q:"Only one of ten came back to say thank you. What has God done for you lately that you haven't thanked Him for?",pray:["His healing kindness","Gifts you've overlooked","A thankful heart"]}},

 // ---------- WEEK 3: LOST AND FOUND ----------
 {d:11,wk:'lost',title:'Not the Healthy',read:'Luke 5:27–32',why:'Jesus calls a tax collector and eats with sinners.',verse:'Luke 5:32',blank:[['righteous','sinners','repentance'],['rich','outcasts','heaven']],q:[
  mcN("What was Levi's job when Jesus called him?",["Tax collector","Fisherman","Carpenter","Priest"],"Luke 5:27. Tax collectors worked for Rome and often cheated people, so many saw them as traitors. Levi is also called Matthew (Matthew 9:9).",["Peter, Andrew, James, and John were fishermen, not Levi.","Jesus Himself was known as a carpenter (Mark 6:3).","Levi wasn't a priest."]),
  tf("Levi left everything and followed Jesus.",true,"Luke 5:28. Then he threw a party so his friends could meet Jesus too (Luke 5:29)."),
  mapQ("Mark says Jesus called Levi while walking beside which body of water?","sea","Mark 2:13–14. Jesus went out beside the Sea of Galilee and saw Levi sitting at the tax booth."),
  mc("Who complained about Jesus eating with tax collectors?",["The Pharisees and their scribes","Roman soldiers","Levi's family","John the Baptist"],"Luke 5:30."),
  mcN("Jesus compared Himself to a…",["Doctor who comes for the sick","Judge who punishes the guilty","Teacher who only teaches the smart","Builder who works with stone"],"Luke 5:31. Everyone needs the Doctor. Only some know it.",["Jesus came to call sinners to repentance, not to shut them out.","He came for those who knew they needed help.","He didn't use a builder picture here."])],
  r:{q:"Jesus came for people who know they're sick. Is it easy or hard for you to admit you need Him?",pray:["Jesus, the great Physician","Your need for Him","Welcome for outsiders"]}},
 {d:12,wk:'lost',title:'Forgiven Much',read:'Luke 7:36–50',why:"A sinful woman's love shows what forgiveness does to a heart.",verse:'Luke 7:50',blank:[['faith','saved','peace'],['love','healed','joy']],q:[
  mcN("What did the woman bring to Jesus?",["An alabaster jar of perfume","A basket of bread","A bag of silver","A young lamb"],"Luke 7:37.",["Bread isn't mentioned.","She brought perfume, not money.","No lamb is mentioned."]),
  mc("What was the Pharisee's name?",["Simon","Nicodemus","Levi","Zacchaeus"],"Luke 7:40. Simon was a common name. This is a different Simon from Peter."),
  tf("In Jesus' story, the one forgiven the smaller debt would love more.",false,"Luke 7:41–43. Simon answered that the one forgiven more would love more, and Jesus agreed. People who know how much they've been forgiven love deeply."),
  mcN("What did Simon fail to give Jesus when He arrived?",["Water for His feet","A seat at the table","Bread","A blessing"],"Luke 7:44–46: no water, no kiss, no oil. The woman gave all three, in a far humbler way.",["Jesus reclined at the table (Luke 7:36).","Food isn't mentioned as missing.","Jesus listed water, a kiss, and oil, not a blessing."]),
  tf("The guests asked, “Who is this who even forgives sins?”",true,"Luke 7:49. Only God can forgive sins (Mark 2:7), so Jesus was showing who He is.")],
  r:{q:"The woman loved much because she was forgiven much. How does remembering your forgiveness change how you love Jesus?",pray:["His full forgiveness","Sins He has covered","Love that overflows"]}},
 {d:13,wk:'lost',title:'The Lost Sheep and Coin',read:'Luke 15:1–10',why:'Heaven celebrates when one lost person comes home.',verse:'Luke 15:10',blank:[['joy','angels','repents'],['singing','saints','returns']],q:[
  mcN("Why did Jesus tell these parables?",["Pharisees grumbled that He welcomed sinners","The disciples asked about farming","A shepherd had lost a sheep","Children wanted a story"],"Luke 15:1–2. The religious leaders couldn't understand why Jesus ate with sinners. These stories answer them.",["Nobody asked about farming.","The shepherd is part of the story, not the reason for it.","No children are mentioned."]),
  mc("How many sheep did the man have?",["One hundred","Ten","Ninety-nine","Fifty"],"Luke 15:4. He left the ninety-nine to find the one."),
  mcN("What did the woman do to find her coin?",["Lit a lamp and swept the house","Asked her neighbors to search","Bought a new coin","Waited until morning"],"Luke 15:8.",["She called her neighbors after she found it (Luke 15:9).","She wanted the lost one back.","She searched carefully until she found it."]),
  tf("The shepherd carried the found sheep home on his shoulders.",true,"Luke 15:5. A picture of Jesus carrying the lost all the way home."),
  tf("In these stories, the sheep and coin find their own way back.",false,"The shepherd and the woman search “until” they find what's lost (Luke 15:4, 8). God is the one who seeks (Luke 19:10).")],
  r:{q:"God searches for the lost like a shepherd. How does it feel to know He came looking for you?",pray:["The Shepherd who searched","Someone still lost","Joy in heaven"]}},
 {d:14,wk:'lost',key:true,title:'The Father Runs',read:'Luke 15:11–24',why:"Jesus' most famous parable shows the Father's welcome to a son who comes home.",verse:'Luke 15:20',blank:[['distance','compassion','ran'],['doorway','anger','waited']],q:[
  order("Put the younger son's story in order.",["He asks for his share of the estate","He wastes it in wild living","He feeds pigs during a famine","He comes to his senses and goes home"],"Luke 15:12–20."),
  mcN("What did the father give his son when he came home?",["A robe, a ring, and sandals","A job as a hired servant","A long lecture","A bag of money"],"Luke 15:22. The son hoped to be a hired servant (Luke 15:19). The father restored him as a son.",["That's what the son asked for, but not what he got.","The father interrupted with a celebration.","The son had already wasted his money. The father gave a robe, ring, and sandals."]),
  tf("The father waited for his son to apologize before running to him.",false,"Luke 15:20. He saw him “while he was still in the distance” and ran. Then the son confessed (Luke 15:21)."),
  mc("What did the son plan to say?",["“Father, I have sinned against heaven and against you.”","“Father, I deserve more.”","“My brother made me leave.”","“The famine wasn't my fault.”"],"Luke 15:18. Real repentance owns sin without excuses."),
  mc("Why did the father celebrate?",["His son was dead and is alive again","His crops did well","The older son asked for a party","It was a holiday"],"Luke 15:24.")],
  r:{q:"The father ran to meet his son. Which picture of God do you carry: a Father who runs to you, or one who waits with arms crossed?",pray:["The Father who runs","Time spent in a far country","Coming home again"]}},
 {d:15,wk:'lost',title:'The Older Brother',read:'Luke 15:25–32',why:'The parable ends with a son who never left home but kept his heart far away.',verse:'Luke 15:32',blank:[['celebrate','brother','found'],['rejoice','son','saved']],q:[
  mcN("How did the older brother react to the party?",["He was angry and refused to go in","He ran to hug his brother","He brought a gift","He played the music"],"Luke 15:28.",["That's what the father did, not the brother.","He brought complaints, not gifts.","He heard the music from outside (Luke 15:25)."]),
  mc("Who went out to plead with the older son?",["The father","A servant","The younger brother","The neighbors"],"Luke 15:28. The father goes out to both sons. Grace pursues the proud as well as the runaway."),
  tf("The older brother complained he never got even a young goat to celebrate with his friends.",true,"Luke 15:29."),
  mcN("These parables answered the grumbling of which group?",["Pharisees and scribes","Tax collectors","Roman soldiers","Jesus' disciples"],"Luke 15:2. The older brother pictures people who obey outwardly but resent grace.",["Tax collectors were coming to listen (Luke 15:1).","Soldiers aren't mentioned.","The disciples weren't the ones grumbling."]),
  tf("Luke tells whether the older brother finally joined the party.",false,"The story ends without saying, as if inviting every listener to decide how to respond to grace.")],
  r:{q:"The older brother stayed home but missed his father's heart. Where are you tempted to feel proud of your own goodness?",pray:["Grace for proud hearts","Resentment you're holding","Joy when others are found"]}},
 {d:16,wk:'lost',title:'Two Men Praying',read:'Luke 18:9–14',why:'God welcomes the humble sinner, not the proud religious man.',verse:'Luke 18:13',blank:[['distance','mercy','sinner'],['altar','grace','fool']],q:[
  mcN("Who was this parable told to?",["Those who trusted in their own righteousness","Tax collectors only","Children","Roman soldiers"],"Luke 18:9.",["Tax collectors are in the story, but it was aimed at the self-righteous.","Children come next, in Luke 18:15.","Soldiers aren't mentioned."]),
  mc("The Pharisee boasted that he fasted how often?",["Twice a week","Every day","Once a year","Forty days at a time"],"Luke 18:12. Fasting is good, but he used it to look down on others."),
  tf("The tax collector, not the Pharisee, went home justified.",true,"Luke 18:14. To be justified means to be declared right with God, a gift received by humble faith (Romans 5:1)."),
  mcN("What did the tax collector do as he prayed?",["Beat his breast","Raised his hands high","Stood at the front","Listed his good deeds"],"Luke 18:13. He stood at a distance and wouldn't even look up to heaven.",["He wouldn't even lift his eyes.","He stood at a distance.","That's what the Pharisee did (Luke 18:11–12)."]),
  mc("“Everyone who exalts himself will be…”",["humbled","rewarded","forgiven","remembered"],"Luke 18:14.")],
  r:{q:"The tax collector simply asked for mercy. Could you pray his prayer honestly today? What makes it hard?",pray:["God's mercy to sinners","Pride to let go of","A humble heart"]}},

 // ---------- WEEK 4: LIFE FROM DEATH ----------
 {d:17,wk:'life',key:true,title:'The Good Shepherd',read:'John 10:7–18',why:'Jesus says He will lay down His life for His sheep, on purpose.',verse:'John 10:11',blank:[['shepherd','lays','sheep'],['king','gives','flock']],q:[
  mcN("Besides “good shepherd,” what else does Jesus call Himself in this passage?",["The gate for the sheep","The true vine","The bread of life","The light of the world"],"John 10:7, 9. Jesus is the only way into safety and pasture.",["He says “I am the true vine” in John 15:1.","“Bread of life” is from John 6:35.","“Light of the world” is from John 8:12."]),
  mc("What does the hired hand do when the wolf comes?",["Runs away","Fights the wolf","Calls the owner","Hides the sheep"],"John 10:12–13. The good shepherd stays and lays down His life."),
  tf("Jesus said no one takes His life from Him; He lays it down of His own accord.",true,"John 10:18. The cross was no accident. Jesus gave His life willingly."),
  mcN("Jesus said He came so His sheep may have…",["Life in all its fullness","Riches and fame","An easy road","A long list of rules"],"John 10:10.",["Jesus didn't promise riches or fame.","He warned His followers of hard roads (John 16:33).","He came to give life, not a heavier load."]),
  tf("Jesus said His flock would include only people from Israel.",false,"John 10:16: “I have other sheep that are not of this fold.” Jesus would gather people from every nation into one flock.")],
  r:{q:"Jesus laid down His life on purpose. How does knowing He chose the cross for His sheep shape how you trust Him?",pray:["The Shepherd's willing love","Fears that feel like wolves","Hearing His voice"]}},
 {d:18,wk:'life',title:'The One You Love',read:'John 11:1–16',why:'Jesus waits on purpose, because something greater than a healing is coming.',verse:'John 11:4',blank:[['death','glory','glorified'],['pain','power','honored']],q:[
  mapQ("Lazarus lived in Bethany, a village close to which city?","jerusalem","John 11:18. Bethany was less than two miles from Jerusalem, where leaders had just tried to stone Jesus (John 11:8)."),
  mcN("After hearing Lazarus was sick, how long did Jesus stay where He was?",["Two days","Two weeks","Four days","One hour"],"John 11:6. The delay wasn't a lack of love (John 11:5). It was for God's glory.",["John says two days, not weeks.","Lazarus had been in the tomb four days when Jesus arrived (John 11:17).","He waited longer than that."]),
  tf("Jesus loved Martha, Mary, and Lazarus.",true,"John 11:5."),
  mc("What did Jesus mean when He said Lazarus had fallen asleep?",["Lazarus had died","Lazarus was resting","Lazarus was pretending","Lazarus was dreaming"],"John 11:11–14. The disciples misunderstood, so Jesus said plainly, “Lazarus is dead.”"),
  mcN("Which disciple said, “Let us also go, so that we may die with Him”?",["Thomas","Peter","John","Judas"],"John 11:16. Thomas is often remembered for doubting, but here he shows brave loyalty.",["Peter's bold words come later (Mark 14:29).","John doesn't speak in this passage.","Judas doesn't speak here."])],
  r:{q:"Jesus waited, and it was hard for the sisters. Where are you waiting on God right now?",pray:["His love in the delay","Something you're waiting for","Trust while you wait"]}},
 {d:19,wk:'life',key:true,title:'The Resurrection and the Life',read:'John 11:17–27',why:'Jesus tells a grieving sister that life itself is found in Him.',verse:'John 11:25',blank:[['resurrection','life','believes'],['way','light','trusts']],q:[
  mcN("How long had Lazarus been in the tomb when Jesus arrived?",["Four days","Three days","One day","Seven days"],"John 11:17. There was no doubt Lazarus was dead (John 11:39).",["John says four days.","He had been there longer.","John says four days."]),
  mc("What were Martha's first words to Jesus?",["“Lord, if You had been here, my brother would not have died.”","“Why did You come?”","“Please go away.”","“He is only sleeping.”"],"John 11:21. She was honest with Jesus and still trusted Him (John 11:22)."),
  tf("Martha already believed her brother would rise again at the last day.",true,"John 11:24. Jesus showed her that resurrection isn't only a future event. It is a Person: “I am the resurrection.”"),
  mcN("What did Martha confess about Jesus?",["He is the Christ, the Son of God","He is a good teacher, nothing more","He is Elijah come back","He is a prophet like Moses"],"John 11:27.",["She confessed much more than that.","She knew He was more than Elijah.","She named Him the Christ, the Son of God."]),
  mc("Where was Mary when Martha went to meet Jesus?",["At home","At the tomb","In Jerusalem","At the temple"],"John 11:20.")],
  r:{q:"Jesus asked Martha, “Do you believe this?” How would you answer if He asked you today?",pray:["Jesus, the resurrection and the life","Grief you carry","Faith that He gives life"]}},
 {d:20,wk:'life',title:'Lazarus, Come Out!',read:'John 11:28–44',why:'Jesus weeps with His friends, then calls a dead man out of the grave.',verse:'John 11:40',blank:[['believed','glory'],['prayed','power','kingdom']],q:[
  order("Put these events in order.",["Mary falls at Jesus' feet","Jesus weeps","The stone is taken away","Jesus calls, “Lazarus, come out!”"],"John 11:32–43."),
  tf("Jesus stayed calm and showed no sorrow at Lazarus's tomb.",false,"John 11:35: “Jesus wept,” even though He knew He was about to raise Lazarus. He shares the sorrow of His friends and hates death."),
  mcN("When Jesus said to take away the stone, what worried Martha?",["The body would smell after four days","The stone was too heavy","The Romans would object","It was the Sabbath"],"John 11:39.",["She didn't mention the stone's weight.","The Romans aren't mentioned.","John doesn't say it was the Sabbath."]),
  mc("How was Lazarus dressed when he came out?",["Bound in strips of linen, face wrapped","In a white robe","In his work clothes","In borrowed armor"],"John 11:44. Jesus told them, “Unwrap him and let him go.”"),
  tf("Jesus prayed aloud so the people would believe the Father had sent Him.",true,"John 11:41–42.")],
  r:{q:"Jesus wept with grieving friends. Who near you is sad, and how could you weep with them this week (Romans 12:15)?",pray:["Jesus, who weeps with you","Someone who is grieving","Hope beyond the grave"]}},
 {d:21,wk:'life',title:'One Man for the People',read:'John 11:45–57',why:'The leaders plot to kill Jesus, but God is working out a bigger plan.',verse:'John 11:50',blank:[['one','die','people'],['all','suffer','city']],q:[
  mcN("Who was high priest that year?",["Caiaphas","Annas","Nicodemus","Gamaliel"],"John 11:49.",["Annas was Caiaphas's father-in-law (John 18:13).","Nicodemus was a Pharisee who came to Jesus at night (John 3:1–2).","Gamaliel was a teacher of the Law (Acts 5:34)."]),
  tf("After Lazarus was raised, everyone who saw it believed in Jesus.",false,"Many believed (John 11:45), but some reported Jesus to the Pharisees (John 11:46). The same miracle softened some hearts and hardened others."),
  mc("What were the leaders afraid the Romans would do?",["Take away their place and their nation","Build a new temple","Make Jesus king","Lower their taxes"],"John 11:48."),
  mcN("John says Caiaphas was unknowingly prophesying that Jesus would…",["Die for the nation and gather God's scattered children","Become ruler of Rome","Leave Judea forever","Rebuild the temple"],"John 11:51–52. Caiaphas meant a political move, but God meant salvation.",["Jesus' kingdom is not of this world (John 18:36).","Jesus would return to Jerusalem for the Passover.","John explains the prophecy as Jesus dying for others."]),
  tf("After this, Jesus withdrew to a town called Ephraim near the wilderness.",true,"John 11:54. The Passover was near, and people were looking for Him (John 11:55–56).")],
  r:{q:"Caiaphas meant evil, but God was working out salvation. Where do you need to trust that God can bring good out of something bad (Genesis 50:20)?",pray:["God's purposes in hard things","A situation that looks bad","Peace in His plan"]}},
 {d:22,wk:'life',key:true,title:'A Seed That Dies',read:'John 12:20–33',why:'Jesus explains that His death will bring a great harvest of life.',verse:'John 12:24',blank:[['wheat','dies','fruit'],['barley','grows','harvest']],q:[
  mapQ("Philip, the disciple the Greeks approached, came from which town?","bethsaida","John 12:21: Philip “was from Bethsaida in Galilee,” a town near the north shore of the Sea of Galilee."),
  mcN("What did the Greeks say to Philip?",["“Sir, we want to see Jesus.”","“Where is the temple?”","“Teach us to pray.”","“Is this the Messiah?”"],"John 12:21. Their request is a hint that Jesus' death would draw people from every nation (John 12:32).",["They were already at the feast in Jerusalem.","The disciples asked this elsewhere (Luke 11:1).","They asked to see Him, not a question about Him."]),
  tf("Jesus said, “The hour has come for the Son of Man to be glorified.”",true,"John 12:23. In John's Gospel, Jesus' glory shines brightest at the cross."),
  mc("When the Father's voice came from heaven, what did some in the crowd think it was?",["Thunder","A trumpet","An earthquake","The wind"],"John 12:29. Others thought an angel had spoken."),
  mc("What did Jesus mean by being “lifted up from the earth”?",["The kind of death He would die","Climbing a mountain","Being crowned king","Riding on a donkey"],"John 12:32–33. Lifted up on a cross, He would draw people of every kind to Himself.")],
  r:{q:"Jesus said a seed must die to bear fruit. What might God be asking you to let go of so something better can grow?",pray:["The fruit of His death","Something to let go of","Life that bears fruit"]}},

 // ---------- WEEK 5: SHADOWS OF THE CROSS ----------
 {d:23,wk:'shadow',title:'The LORD Will Provide',read:'Genesis 22:1–14',why:'God provides a substitute for Isaac, a preview of the Lamb He would one day give.',verse:'Genesis 22:8',blank:[['provide','lamb'],['send','ram','gift']],q:[
  mapQ("Abraham went to the land of Moriah. Later, the temple was built on Mount Moriah in which city?","jerusalem","2 Chronicles 3:1. The place where God provided a substitute for Isaac became the temple mount, in the same city where Jesus would die."),
  mcN("Who carried the wood up the mountain?",["Isaac","Abraham","The servants","The donkey"],"Genesis 22:6. Many Christians see a picture of Jesus carrying His own cross (John 19:17).",["Abraham carried the fire and the knife (Genesis 22:6).","The servants stayed behind (Genesis 22:5).","The donkey stayed behind with the servants (Genesis 22:5)."]),
  tf("God let Abraham go through with sacrificing Isaac.",false,"Genesis 22:12–13. God stopped him and provided a ram in Isaac's place. God did not spare His own Son (Romans 8:32)."),
  mc("What did Abraham name the place?",["The LORD Will Provide","The Mountain of Blessing","The House of God","The Rock of Help"],"Genesis 22:14."),
  tf("Hebrews says Abraham reasoned that God could raise the dead.",true,"Hebrews 11:19. That's why Abraham told his servants that he and the boy would return (Genesis 22:5).")],
  r:{q:"God provided at just the right moment. What do you need God to provide right now?",pray:["The Lamb God provided","A need you're facing","Trust on the mountain"]}},
 {d:24,wk:'shadow',title:'When I See the Blood',read:'Exodus 12:1–13',why:"The first Passover points to Jesus, whose blood rescues from judgment.",verse:'Exodus 12:13',blank:[['blood','sign','pass'],['door','mark','spare']],q:[
  order("Put the Passover instructions in order.",["Choose a lamb on the tenth day","Keep it until the fourteenth day","Slaughter it at twilight","Put its blood on the doorframes"],"Exodus 12:3–7."),
  mcN("What kind of lamb was required?",["An unblemished year-old male","The weakest of the flock","Any lamb at all","An old ram"],"Exodus 12:5. Peter calls Jesus “a lamb without blemish or spot” (1 Peter 1:19).",["God required a perfect lamb, not a weak one.","The lamb had to meet God's standard.","God asked for a year-old lamb."]),
  tf("Paul calls Christ “our Passover lamb.”",true,"1 Corinthians 5:7. Jesus died at Passover time, and His blood shields believers from judgment."),
  mc("How were the Israelites to eat the Passover meal?",["Dressed for travel, in haste","Slowly, lying down","At noon","In the temple courts"],"Exodus 12:11. God was about to set them free that very night."),
  mc("What did they eat with the lamb?",["Unleavened bread and bitter herbs","Honey and figs","Fish and loaves","Grapes and olives"],"Exodus 12:8.")],
  r:{q:"Israel was safe because of the blood, not because they were better than anyone else. What does that teach you about how a person is saved?",pray:["Christ, the Passover Lamb","Trust in His blood alone","Freedom from slavery to sin"]}},
 {d:25,wk:'shadow',title:'The Scapegoat',read:'Leviticus 16:15–22',why:'On the Day of Atonement, a goat carried Israel\'s sins away into the wilderness.',verse:'Leviticus 16:22',blank:[['carry','iniquities','wilderness'],['remove','sins','desert']],q:[
  mcN("What did Aaron do with the live goat?",["Confessed Israel's sins over it and sent it into the wilderness","Sold it in the market","Kept it in the tabernacle","Gave it to the priests to eat"],"Leviticus 16:21–22. The goat carried their sins far away, a picture of Psalm 103:12: “As far as the east is from the west.”",["It wasn't sold.","It was sent away, not kept.","It wasn't eaten. It carried sins away."]),
  tf("The first goat's blood was sprinkled on the mercy seat behind the veil.",true,"Leviticus 16:15."),
  mc("Where did the high priest bring the blood?",["Into the Most Holy Place","To the city gate","Down to the river","To his own house"],"Leviticus 16:15–16. Only the high priest could enter, and only once a year (Hebrews 9:7)."),
  mcN("Hebrews says that without the shedding of blood there is no…",["Forgiveness","Worship","Law","Temple"],"Hebrews 9:22. Jesus entered the Most Holy Place “once for all by His own blood” (Hebrews 9:12).",["Worship is not the word Hebrews uses here.","Hebrews 9:22 is about forgiveness, not the Law itself.","The temple isn't the point of this verse."]),
  tf("Christians still need to offer animal sacrifices each year.",false,"Hebrews 10:10 says believers have been sanctified “through the sacrifice of the body of Jesus Christ once for all.”")],
  r:{q:"The scapegoat carried sins far away. Is there guilt you're still carrying that Jesus has already carried?",pray:["Sins carried far away","Guilt you still hold","Rest in His finished work"]}},
 {d:26,wk:'shadow',title:'Look and Live',read:'Numbers 21:4–9',why:'A bronze snake on a pole became Jesus\' own picture of the cross.',verse:'John 3:14',blank:[['Moses','snake','lifted'],['Aaron','staff','raised']],q:[
  order("Put the bronze snake story in order.",["The people grow impatient and complain","Venomous snakes bite the people","The people confess their sin to Moses","Moses lifts up a bronze snake on a pole"],"Numbers 21:4–9."),
  mcN("What did a bitten person have to do to live?",["Look at the bronze snake","Pay the priest","Wash in the river","Offer a sacrifice"],"Numbers 21:9. Healing came by looking in trust, not by working. Jesus used this picture for faith in Him (John 3:14–15).",["No payment was required.","Washing isn't part of this story.","God's cure was simply to look."]),
  tf("Jesus compared His own death to the snake lifted up in the wilderness.",true,"John 3:14–15: “that everyone who believes in Him may have eternal life.”"),
  mc("What were the people complaining about?",["No bread or water, and “wretched food”","Too much rain","Their leaders were too young","Their journey was too short"],"Numbers 21:5. The “wretched food” was the manna God gave them every day."),
  mc("What was the snake on the pole made of?",["Bronze","Gold","Wood","Stone"],"Numbers 21:9.")],
  r:{q:"The cure was simply to look. What does it mean for you to look to Jesus in faith today (Hebrews 12:2)?",pray:["Jesus, lifted up","Complaints to confess","Eyes fixed on Him"]}},
 {d:27,wk:'shadow',title:'My God, My God',read:'Psalm 22:1–18',why:'David\'s psalm of suffering describes the cross a thousand years ahead of time.',verse:'Psalm 22:4',blank:[['fathers','trusted','delivered'],['children','prayed','rescued']],q:[
  mcN("Which words from Psalm 22:1 did Jesus cry from the cross?",["“My God, my God, why have You forsaken me?”","“The LORD is my shepherd.”","“Into Your hands I commit my spirit.”","“Create in me a clean heart.”"],"Matthew 27:46. Jesus prayed this psalm as He bore sin and its judgment.",["That's Psalm 23:1.","Jesus did say something like this (Luke 23:46), but it isn't Psalm 22:1.","That's Psalm 51:10."]),
  tf("Psalm 22 says the sufferer's enemies would divide his garments and cast lots for his clothing.",true,"Psalm 22:18. Soldiers did exactly this at the cross (John 19:23–24)."),
  mc("Who wrote Psalm 22?",["David","Moses","Solomon","Isaiah"],"The heading says, “A Psalm of David.” He lived about a thousand years before Jesus."),
  mcN("Psalm 22:8 records mockers saying, “He trusts in the LORD, let the LORD…”",["deliver him","bless him","forgive him","crown him"],"Psalm 22:8. The leaders at the cross mocked Jesus with almost the same words (Matthew 27:43).",["The mockers wanted to see a rescue, not a blessing.","Forgiveness isn't what they mocked.","They mocked his trust, not a crown."]),
  tf("Psalm 22 ends in despair with no hope.",false,"The psalm turns to praise: all the ends of the earth will turn to the LORD (Psalm 22:27), and future generations will hear “all that He has done” (Psalm 22:31).")],
  r:{q:"Jesus prayed a psalm of lament when He felt forsaken. What does that teach you about bringing honest feelings to God?",pray:["Jesus, forsaken in your place","Honest feelings to bring","Praise after lament"]}},
 {d:28,wk:'shadow',key:true,title:'Like Sheep Gone Astray',read:'Isaiah 53:1–12',why:'Isaiah describes a Servant who suffers in the place of others.',verse:'Isaiah 53:6',blank:[['sheep','astray','laid'],['goats','lost','placed']],q:[
  mcN("Isaiah 53:7 says the Servant was led like a…",["Lamb to the slaughter","Lion to the hunt","King to his throne","Soldier to battle"],"Isaiah 53:7. Jesus stayed silent before His accusers (Mark 14:61).",["The Servant is gentle and silent, not a hunter.","He goes to suffering, not to a throne.","He goes without fighting back."]),
  tf("Isaiah wrote these words hundreds of years before Jesus was born.",true,"Isaiah lived about 700 years before Jesus. An Ethiopian official was reading this very passage when Philip told him about Jesus (Acts 8:32–35)."),
  mc("Isaiah says the Servant would be assigned a grave with the wicked and with…",["A rich man in His death","A king of Judah","A Roman soldier","His own family"],"Isaiah 53:9. Jesus was buried in the new tomb of a rich man, Joseph of Arimathea (Matthew 27:57–60)."),
  mcN("Isaiah 53:5 says, “by His stripes” people are…",["healed","judged","forgotten","famous"],"Isaiah 53:5, quoted in 1 Peter 2:24. His wounds bring healing from sin.",["He took the judgment so others could be healed.","God does not forget His people.","The point is healing, not fame."]),
  tf("Isaiah says the Servant suffered for His own sins.",false,"Isaiah 53:5–6, 9. He “had done no violence,” yet He was crushed for the iniquities of others. He took their place.")],
  r:{q:"“Each one has turned to his own way.” Where have you gone your own way, and what does it mean to you that the LORD laid it on Jesus?",pray:["The Servant who took your place","Your own way","Coming back to the Shepherd"]}},

 // ---------- WEEK 6: THE LAST ROAD ----------
 {d:29,wk:'road',key:true,title:'To Serve and to Give',read:'Mark 10:32–45',why:'On the road to Jerusalem, Jesus explains why He came: to serve and give His life.',verse:'Mark 10:45',blank:[['served','serve','ransom'],['followed','lead','gift']],q:[
  mcN("What did James and John ask Jesus for?",["To sit at His right and left in His glory","Money for the poor","Permission to go home","A new boat"],"Mark 10:37. Right after Jesus spoke about His death, they asked for status.",["They asked for honor, not money.","They wanted to be close to Him in glory.","Boats aren't part of this story."]),
  tf("Jesus told the Twelve that after three days He would rise again.",true,"Mark 10:34. This was the third time in Mark that Jesus predicted His death and resurrection (Mark 8:31; 9:31)."),
  mc("According to Jesus, whoever wants to be great must be…",["Your servant","The richest","The loudest","The oldest"],"Mark 10:43."),
  mcN("What is a ransom?",["A price paid to set someone free","A crown for a king","An offering for crops","A tax for the temple"],"Mark 10:45. Jesus' life was the price paid to free sinners (1 Timothy 2:6).",["A ransom buys freedom, not honor.","It isn't a harvest offering.","It isn't a temple tax."]),
  tf("The other ten disciples were happy about James and John's request.",false,"Mark 10:41. They were indignant, and Jesus used the moment to teach them about serving.")],
  r:{q:"Jesus came to serve, not to be served. Where could you serve someone this week without being noticed?",pray:["Jesus, the servant King","A chance to serve","Freedom from needing to be first"]}},
 {d:30,wk:'road',title:'Blind Bartimaeus',read:'Mark 10:46–52',why:'A blind beggar sees who Jesus is and follows Him up the road.',verse:'Mark 10:52',blank:[['faith','sight','followed'],['prayer','eyes','praised']],q:[
  mcN("What did Bartimaeus shout?",["“Jesus, Son of David, have mercy on me!”","“Teacher, give me money!”","“Lord, make me rich!”","“Prophet, tell my future!”"],"Mark 10:47. “Son of David” was a title for the Messiah, the promised King.",["He asked for mercy, not money.","He asked for mercy, not riches.","He called Jesus the Son of David, not a fortune teller."]),
  tf("When people told Bartimaeus to be quiet, he stopped calling out.",false,"Mark 10:48. He cried out “all the louder.” He would not miss his chance with Jesus."),
  mc("What did Bartimaeus throw off as he came to Jesus?",["His cloak","His sandals","His begging bowl","His walking stick"],"Mark 10:50. For a beggar, a cloak might be his most valuable possession."),
  mc("What did Bartimaeus do once he could see?",["Followed Jesus along the road","Went home","Ran to the temple","Asked for money"],"Mark 10:52. That road led up to Jerusalem."),
  tf("Jesus asked Bartimaeus the same question He had asked James and John: “What do you want Me to do for you?”",true,"Mark 10:36, 51. James and John asked for glory. Bartimaeus asked for mercy.")],
  r:{q:"Bartimaeus wouldn't stay quiet. If Jesus asked you, “What do you want Me to do for you?”, what would you say?",pray:["Jesus, Son of David","Your honest request","Eyes to see Him"]}},
 {d:31,wk:'road',key:true,title:'Zacchaeus Comes Down',read:'Luke 19:1–10',why:'Jesus calls a cheating tax collector by name, and his life is changed.',verse:'Luke 19:10',blank:[['seek','save','lost'],['find','help','poor']],q:[
  mapQ("Zacchaeus met Jesus in which city?","jericho","Luke 19:1. Jericho was the last big stop before the climb up to Jerusalem."),
  order("Put Zacchaeus's day in order.",["He climbs a sycamore tree","Jesus calls him by name","He welcomes Jesus joyfully","He promises to repay those he cheated"],"Luke 19:4–8."),
  mcN("Why did Zacchaeus climb the tree?",["He was too short to see over the crowd","He was hiding from Jesus","He was picking fruit","He was escaping soldiers"],"Luke 19:3–4.",["He wanted to see Jesus, not hide.","Luke says he wanted to see who Jesus was.","No soldiers are mentioned."]),
  tf("Zacchaeus promised to repay anyone he had cheated four times over.",true,"Luke 19:8. The Law asked for the amount plus a fifth (Leviticus 6:5). Grace made Zacchaeus generous."),
  mc("What did the crowd grumble about?",["Jesus went to be the guest of a sinful man","Jesus walked too fast","Jesus healed on the Sabbath","Jesus didn't stop to teach"],"Luke 19:7.")],
  r:{q:"Jesus called Zacchaeus by name. Who might be surprised to be noticed and welcomed by you?",pray:["Jesus, who seeks the lost","A changed life","Someone to welcome"]}},
 {d:32,wk:'road',title:'Faithful Servants',read:'Luke 19:11–27',why:'Near Jerusalem, Jesus tells a story about a King who goes away and returns.',verse:'Luke 19:17',blank:[['good','faithful','cities'],['wise','loyal','towns']],q:[
  mcN("Why did Jesus tell this parable?",["People thought God's kingdom would appear right away","Someone asked about banking","A nobleman had just visited","The disciples were bored"],"Luke 19:11. He was near Jerusalem, and many expected an instant earthly kingdom.",["No one asked about banking.","The nobleman is part of the story, not a real visitor.","Luke gives a different reason."]),
  mc("How many servants received a mina?",["Ten","Three","Twelve","Two"],"Luke 19:13. Each received one mina to use until the master returned."),
  tf("The servant who hid his mina said he was saving it for the poor.",false,"Luke 19:20–21. He said he was afraid of his master."),
  mcN("What did the nobleman's subjects say about him?",["“We do not want this man to rule over us.”","“Long live the king!”","“We will serve you forever.”","“Give us your money.”"],"Luke 19:14. Within days, Jerusalem's leaders would reject Jesus as King.",["They hated him (Luke 19:14).","They refused to serve him.","They wanted him gone, not his money."]),
  tf("The faithful servant was given authority over ten cities.",true,"Luke 19:17. Faithfulness in small things matters to the King.")],
  r:{q:"The King gave each servant something to use until He returns. What has God given you to use faithfully for Him?",pray:["The returning King","Gifts He has given you","Faithfulness in small things"]}},
 {d:33,wk:'road',title:'The Cornerstone',read:'Psalm 118:19–29',why:'The psalm the Palm Sunday crowds would sing points to a rejected stone that becomes the cornerstone.',verse:'Psalm 118:26',blank:[['Blessed','name','house'],['Holy','power','temple']],q:[
  mcN("“The stone the builders rejected has become the…”",["cornerstone","foundation","altar","gate"],"Psalm 118:22. Jesus applied this to Himself (Mark 12:10), and so did Peter (Acts 4:11).",["Close, but the psalm says cornerstone.","The stone isn't an altar here.","Gates appear in Psalm 118:19–20, but the stone becomes the cornerstone."]),
  tf("Crowds shouted words from Psalm 118 as Jesus rode into Jerusalem.",true,"“Blessed is He who comes in the name of the Lord!” (John 12:13; Psalm 118:26). “Hosanna” comes from the Hebrew of Psalm 118:25, “save us, we pray.”"),
  mc("What does Psalm 118:29 say endures forever?",["His loving devotion","The temple","The king's throne","The walls of Zion"],"Psalm 118:29."),
  mcN("Psalm 118:24 says, “This is the day that the LORD has made; we will…”",["rejoice and be glad in it","rest and be quiet in it","fast and pray in it","work and build in it"],"Psalm 118:24.",["The verse calls for joy, not rest.","The verse calls for gladness, not fasting.","The verse calls for rejoicing, not work."]),
  tf("Zechariah prophesied that Jerusalem's King would come riding on a donkey.",true,"Zechariah 9:9: “humble and riding on a donkey, on a colt.” Matthew says Jesus fulfilled it (Matthew 21:4–5).")],
  r:{q:"Many rejected Jesus, but God made Him the cornerstone. Is Jesus the cornerstone of your life, or one stone among many?",pray:["Jesus, the cornerstone","What you're building on","Gladness in His day"]}},
 {d:34,wk:'road',title:'The King on a Colt',read:'Luke 19:28–40',why:'Tomorrow is Palm Sunday: Jesus rides into Jerusalem as the humble King.',verse:'Luke 19:38',blank:[['King','Peace','glory'],['Son','Hope','praise']],q:[
  order("Put the entry into Jerusalem in order.",["Jesus sends two disciples for a colt","The owners ask why they are untying it","The disciples throw their cloaks on the colt","The crowd praises God as Jesus comes down the Mount of Olives"],"Luke 19:29–37."),
  mapQ("Jesus rode down the Mount of Olives toward which city?","jerusalem","Luke 19:28, 37. This is remembered as Palm Sunday because the crowd waved palm branches (John 12:13)."),
  mcN("What did the disciples tell the colt's owners?",["“The Lord needs it.”","“We will pay you later.”","“Caesar commands it.”","“It belongs to the temple.”"],"Luke 19:31, 34. Everything happened just as Jesus said.",["No payment is mentioned.","Caesar has nothing to do with it.","The temple isn't mentioned."]),
  tf("Jesus said that if the people were silent, the stones would cry out.",true,"Luke 19:40."),
  mc("Riding a donkey's colt fulfilled which prophet's words?",["Zechariah","Jonah","Daniel","Ezekiel"],"Zechariah 9:9. Conquerors rode war horses. Jesus came humble, bringing peace."),
  tf("The Bible commands churches to wave palm branches every Palm Sunday.",false,"Palm Sunday customs are church traditions, not biblical commands. Many churches enjoy them as a way to remember Jesus' entry (John 12:13).")],
  r:{q:"The crowd praised Jesus as King, but many turned against Him days later. What would it look like to honor Jesus as King all week, not just on Sunday?",pray:["Jesus, the humble King","Praise that lasts","Letting Him rule"]}},

 // ---------- HOLY WEEK ----------
 {d:35,wk:'holy',title:'A House of Prayer',read:'Mark 11:12–19',why:'Holy Monday: Jesus clears the temple of business that crowded out prayer.',verse:'Mark 11:17',blank:[['prayer','nations','robbers'],['worship','people','thieves']],q:[
  mcN("What did Jesus find on the fig tree?",["Nothing but leaves","Ripe figs","A bird's nest","Blossoms"],"Mark 11:13. The leafy but fruitless tree pictured busy religion with no real fruit, like the temple that day.",["Mark says He found no fruit.","No nest is mentioned.","Mark says it had leaves but nothing else."]),
  mc("What did Jesus overturn in the temple courts?",["The tables of the money changers","The altar","The lampstand","The ark"],"Mark 11:15. He also overturned the seats of those selling doves."),
  tf("When Jesus cleared the temple, He quoted the prophets Isaiah and Jeremiah.",true,"“A house of prayer for all the nations” comes from Isaiah 56:7, and “a den of robbers” from Jeremiah 7:11."),
  mcN("How did the chief priests and scribes respond?",["They looked for a way to kill Him","They thanked Him","They joined Him","They left the city"],"Mark 11:18.",["They were angry, not thankful.","They opposed Him.","Jesus and His disciples left the city that evening (Mark 11:19), not the leaders."]),
  tf("God meant the temple to be a place of prayer for Israel only.",false,"Mark 11:17, quoting Isaiah 56:7: “a house of prayer for all the nations.” Many scholars think the trading filled the outer court where non-Jews came to pray, crowding out the very people God invited.")],
  r:{q:"Jesus cleared out what got in the way of prayer. What clutters your heart and crowds out prayer?",pray:["A house of prayer","Clutter to clear away","Fruit, not just leaves"]}},
 {d:36,wk:'holy',title:'The Beloved Son',read:'Mark 12:1–12',why:'Holy Tuesday: in a parable, Jesus shows the leaders what they are planning to do.',verse:'Mark 12:10',blank:[['stone','rejected','cornerstone'],['rock','chosen','capstone']],q:[
  mcN("Who did the vineyard owner send last?",["His beloved son","His best servant","An army","His steward"],"Mark 12:6. The son pictures Jesus, sent by the Father after many prophets had been rejected.",["Servants came first and were beaten or killed (Mark 12:2–5).","He sent his son, not soldiers.","No steward is mentioned."]),
  tf("The tenants respected the owner's son.",false,"Mark 12:7–8. They killed him to grab the inheritance."),
  mc("Who did the leaders realize the parable was about?",["Themselves","The Romans","The disciples","The crowds"],"Mark 12:12. They wanted to arrest Him but feared the crowd."),
  mcN("Which psalm did Jesus quote at the end of the parable?",["Psalm 118","Psalm 23","Psalm 1","Psalm 51"],"Mark 12:10–11 quotes Psalm 118:22–23.",["Psalm 23 is about the Shepherd, not the stone.","Psalm 1 isn't quoted here.","Psalm 51 is David's prayer of repentance."]),
  tf("Mark records a long day of teaching in the temple courts after the fig tree withered.",true,"Mark 11:20–12:44. Many Christians remember it as the Tuesday of Holy Week, though the Gospels don't name every weekday.")],
  r:{q:"God sent His beloved Son to people who rejected Him. How does that patience speak to you?",pray:["The Father who sent His Son","Ways you've resisted Him","Welcome for the King"]}},
 {d:37,wk:'holy',title:'A Beautiful Deed',read:'Mark 14:1–11',why:'Holy Wednesday: a woman pours out costly perfume, while Judas agrees to betray Jesus.',verse:'Mark 14:9',blank:[['gospel','world','memory'],['story','land','honor']],q:[
  mcN("Where was Jesus when the woman poured perfume on Him?",["In Bethany, at the home of Simon the Leper","In the temple courts","At Pilate's palace","In a boat"],"Mark 14:3. John tells of Mary, Lazarus's sister, anointing Jesus at Bethany (John 12:3). Many believe it is the same event.",["They were in a home, not the temple.","Pilate comes later.","They were reclining at a table in Bethany."]),
  mc("About how much was the perfume worth?",["Over three hundred denarii","Thirty denarii","Ten denarii","One denarius"],"Mark 14:5. A denarius was a day's wage (Matthew 20:2), so this was nearly a year's pay."),
  tf("Jesus scolded the woman for wasting the perfume.",false,"Mark 14:6–8. Jesus defended her: “She has done a beautiful deed to Me,” anointing His body ahead of time for burial."),
  mcN("What did Judas do right after this?",["Went to the chief priests to betray Jesus","Bought more perfume","Went back to Galilee","Asked Jesus to forgive him"],"Mark 14:10–11. Matthew says they paid him thirty pieces of silver (Matthew 26:15).",["He went to sell Jesus out.","He stayed in Jerusalem to look for his chance.","He looked for a way to betray Jesus instead."]),
  tf("Some Christians call the Wednesday of Holy Week “Spy Wednesday” because of Judas's plot.",true,"It's a church tradition, not a biblical name. Mark 14:1 says these events happened when the Passover was two days away.")],
  r:{q:"She gave Jesus something costly, and others called it a waste. What would wholehearted love for Jesus look like for you?",pray:["Jesus, worthy of everything","A costly gift to give","Love that holds nothing back"]}},
 {d:38,wk:'holy',title:'The Cup',read:'Mark 14:22–42',why:'Maundy Thursday: Jesus shares the bread and cup, then prays in Gethsemane.',verse:'Mark 14:36',blank:[['possible','cup','will'],['easy','pain','want']],q:[
  order("Put the events of that night in order.",["Jesus gives the bread and the cup","They sing a hymn and go to the Mount of Olives","Jesus prays in Gethsemane","Jesus finds the disciples sleeping"],"Mark 14:22–37."),
  mcN("Jesus said the cup was His blood of the…",["covenant","temple","kingdom","law"],"Mark 14:24. A covenant is a binding promise. Jesus' blood begins the new covenant (Luke 22:20).",["The temple isn't named here.","Jesus speaks of the kingdom in Mark 14:25, but the cup is the covenant.","Jesus calls it the covenant, not the law."]),
  tf("Christians differ on how Christ is present in the Lord's Supper.",true,"Catholics and Orthodox believe the bread and cup become the body and blood of Christ, and Lutherans believe He is truly present in them. Baptists hold the memorial view: the bread and cup are symbols that help believers remember His death and proclaim it until He comes (1 Corinthians 11:24–26). The Supper is for believers, who examine themselves before they eat (1 Corinthians 11:28). All agree it points to the cross."),
  mc("What did Jesus predict about Peter?",["He would deny Jesus three times before the rooster crowed twice","He would go back to fishing","He would betray Jesus for money","He would never fall asleep"],"Mark 14:30. It happened that very night (Mark 14:72)."),
  mcN("What did Jesus pray in Gethsemane?",["“Not what I will, but what You will.”","“Destroy My enemies.”","“Send angels to fight now.”","“Let Peter take My place.”"],"Mark 14:36. Jesus truly dreaded the cup of suffering, yet He chose the Father's will. Luke adds that His sweat became like drops of blood (Luke 22:44).",["He prayed for the Father's will, not revenge.","He refused to fight (Matthew 26:53).","No one could take His place. He came to take theirs."]),
  tf("Jesus took all twelve disciples deep into the garden to pray beside Him.",false,"Mark 14:32–33. He told the others to sit and took only Peter, James, and John further in. John says Judas had already left the supper (John 13:30).")],
  r:{q:"Jesus prayed, “Not what I will, but what You will.” What is one area where you need to pray that prayer?",pray:["Jesus, who drank the cup","Your will surrendered","Strength to watch and pray"]}},
 {d:39,wk:'holy',key:true,title:'Father, Forgive Them',read:'Luke 23:32–49',why:'Good Friday: after His trials, Jesus is crucified and dies for sinners.',verse:'Luke 23:43',blank:[['today','Paradise'],['tomorrow','heaven','kingdom']],q:[
  mcN("At Jesus' trial, how many times did Pilate say he found no guilt in Him?",["Three times","Never","Once","Seven times"],"Luke 23:4, 14, 22. Pilate knew Jesus was innocent, but he gave in to the crowd (Luke 23:23–24).",["He declared Jesus innocent more than once.","He said it three times.","Luke records three times, not seven."]),
  mc("Which prisoner did the crowd ask Pilate to release instead of Jesus?",["Barabbas","Peter","Lazarus","Malchus"],"Luke 23:18–19. Barabbas was guilty of rebellion and murder. The guilty man went free while the innocent One died."),
  order("Put these events of Good Friday in order.",["Jesus is crucified between two criminals","Jesus prays, “Father, forgive them”","Darkness covers the land","Jesus commits His spirit to the Father"],"Luke 23:33–46."),
  tf("One of the criminals asked Jesus to remember him when He came into His kingdom.",true,"Luke 23:42–43. He had nothing to offer but faith, and Jesus promised him Paradise that very day."),
  mcN("What was torn when Jesus died?",["The veil of the temple","The sign above the cross","Jesus' seamless tunic","The Roman flag"],"Luke 23:45; Matthew 27:51. The way into God's presence is now open through Jesus (Hebrews 10:19–20).",["The sign stayed above Him (Luke 23:38).","The soldiers cast lots for it instead of tearing it (John 19:23–24).","No flag is mentioned."]),
  tf("The centurion at the cross joined in mocking Jesus.",false,"Luke 23:47. He gave glory to God and said, “Surely this was a righteous man.” Mark records, “Truly this man was the Son of God!” (Mark 15:39).")],
  r:{q:"Jesus forgave His enemies and welcomed a dying criminal. What does Good Friday tell you about how far His grace reaches?",pray:["Jesus, who died for you","Someone you need to forgive","Wonder at the cross"]}},
 {d:40,wk:'holy',title:'The Waiting Saturday',read:'Matthew 27:57–66',why:"Holy Saturday: Jesus' body lies in the tomb, and His friends wait. But morning is coming.",verse:'Psalm 30:5',blank:[['Weeping','joy','morning'],['Sorrow','hope','dawn']],q:[
  mcN("Who asked Pilate for Jesus' body?",["Joseph of Arimathea","Peter","Nicodemus","Mary Magdalene"],"Matthew 27:57–58. Joseph was a rich man and a disciple of Jesus.",["Peter isn't mentioned at the burial.","Nicodemus brought spices to help (John 19:39), but Joseph made the request.","Mary Magdalene watched from opposite the tomb (Matthew 27:61)."]),
  order("Put these events in order.",["Joseph wraps the body in clean linen","He rolls a great stone across the tomb","The chief priests ask Pilate for a guard","The tomb is sealed and guarded"],"Matthew 27:59–66."),
  tf("Jesus' enemies remembered that He had said He would rise after three days.",true,"Matthew 27:63. They sealed the tomb, but no seal could hold Him (Matthew 28:6)."),
  mc("Who sat opposite the tomb?",["Mary Magdalene and the other Mary","Pilate and Herod","The twelve disciples","The Roman guards"],"Matthew 27:61."),
  tf("Jesus' followers rested on the Sabbath, the Saturday after His death.",true,"Luke 23:56. Then very early on the first day of the week, they came to the tomb (Luke 24:1)."),
  mcN("The burial fulfilled Isaiah's words that the Servant would be with…",["A rich man in His death","A king in His glory","A priest in the temple","A prophet in the desert"],"Isaiah 53:9. Joseph of Arimathea was a rich man (Matthew 27:57).",["Isaiah 53:9 mentions a rich man, not a king.","No priest is mentioned in Isaiah 53:9.","No prophet is mentioned in Isaiah 53:9."])],
  r:{q:"Holy Saturday is a day of quiet waiting, and Easter morning is coming. What hope can you hold onto while you wait for God to act?",pray:["Jesus in the tomb, for you","Sorrow that is waiting","Joy in the morning"]}},
];
const verses={
 "Joel 2:13":"So rend your hearts and not your garments, and return to the LORD your God. For He is gracious and compassionate, slow to anger, abounding in loving devotion. And He relents from sending disaster.",
 "Psalm 51:10":"Create in me a clean heart, O God, and renew a right spirit within me.",
 "Matthew 4:4":"But Jesus answered, “It is written: ‘Man shall not live on bread alone, but on every word that comes from the mouth of God.’”",
 "Matthew 6:21":"For where your treasure is, there your heart will be also.",
 "Luke 9:23":"Then Jesus said to all of them, “If anyone wants to come after Me, he must deny himself and take up his cross daily and follow Me.",
 "Luke 9:35":"And a voice came from the cloud, saying, “This is My Son, whom I have chosen. Listen to Him!”",
 "Luke 9:62":"Then Jesus declared, “No one who puts his hand to the plow and then looks back is fit for the kingdom of God.”",
 "Luke 13:34":"O Jerusalem, Jerusalem, who kills the prophets and stones those sent to her, how often I have longed to gather your children together as a hen gathers her chicks under her wings, but you were unwilling!",
 "Luke 14:27":"And whoever does not carry his cross and follow Me cannot be My disciple.",
 "Luke 17:15":"When one of them saw that he was healed, he came back, praising God in a loud voice.",
 "Luke 5:32":"I have not come to call the righteous, but sinners, to repentance.”",
 "Luke 7:50":"And Jesus told the woman, “Your faith has saved you; go in peace.”",
 "Luke 15:10":"In the same way, I tell you, there is joy in the presence of God’s angels over one sinner who repents.”",
 "Luke 15:20":"So he got up and went to his father. But while he was still in the distance, his father saw him and was filled with compassion. He ran to his son, embraced him, and kissed him.",
 "Luke 15:32":"But it was fitting to celebrate and be glad, because this brother of yours was dead and is alive again; he was lost and is found.’”",
 "Luke 18:13":"But the tax collector stood at a distance, unwilling even to lift up his eyes to heaven. Instead, he beat his breast and said, ‘God, have mercy on me, a sinner!’",
 "John 10:11":"I am the good shepherd. The good shepherd lays down His life for the sheep.",
 "John 11:4":"When Jesus heard this, He said, “This sickness will not end in death. No, it is for the glory of God, so that the Son of God may be glorified through it.”",
 "John 11:25":"Jesus said to her, “I am the resurrection and the life. Whoever believes in Me will live, even though he dies.",
 "John 11:40":"Jesus replied, “Did I not tell you that if you believed, you would see the glory of God?”",
 "John 11:50":"You do not realize that it is better for you that one man die for the people than that the whole nation perish.”",
 "John 12:24":"Truly, truly, I tell you, unless a kernel of wheat falls to the ground and dies, it remains only a seed. But if it dies, it bears much fruit.",
 "Genesis 22:8":"Abraham answered, “God Himself will provide the lamb for the burnt offering, my son.” And the two walked on together.",
 "Exodus 12:13":"The blood on the houses where you are staying will be a sign; when I see the blood, I will pass over you. No plague will fall on you to destroy you when I strike the land of Egypt.",
 "Leviticus 16:22":"The goat will carry on itself all their iniquities into a solitary place, and the man will release it into the wilderness.",
 "John 3:14":"Just as Moses lifted up the snake in the wilderness, so the Son of Man must be lifted up,",
 "Psalm 22:4":"In You our fathers trusted; they trusted and You delivered them.",
 "Isaiah 53:6":"We all like sheep have gone astray, each one has turned to his own way; and the LORD has laid upon Him the iniquity of us all.",
 "Mark 10:45":"For even the Son of Man did not come to be served, but to serve, and to give His life as a ransom for many.”",
 "Mark 10:52":"“Go,” said Jesus, “your faith has healed you.” And immediately he received his sight and followed Jesus along the road.",
 "Luke 19:10":"For the Son of Man came to seek and to save the lost.”",
 "Luke 19:17":"His master replied, ‘Well done, good servant! Because you have been faithful in a very small matter, you shall have authority over ten cities.’",
 "Psalm 118:26":"Blessed is he who comes in the name of the LORD. From the house of the LORD we bless you.",
 "Luke 19:38":"“Blessed is the King who comes in the name of the Lord!” “Peace in heaven and glory in the highest!”",
 "Mark 11:17":"Then Jesus began to teach them, and He declared, “Is it not written: ‘My house will be called a house of prayer for all the nations’? But you have made it ‘a den of robbers.’”",
 "Mark 12:10":"Have you never read this Scripture: ‘The stone the builders rejected has become the cornerstone.",
 "Mark 14:9":"And truly I tell you, wherever the gospel is preached in all the world, what she has done will also be told in memory of her.”",
 "Mark 14:36":"“Abba, Father,” He said, “all things are possible for You. Take this cup from Me. Yet not what I will, but what You will.”",
 "Luke 23:43":"And Jesus said to him, “Truly I tell you, today you will be with Me in Paradise.”",
 "Psalm 30:5":"For His anger is fleeting, but His favor lasts a lifetime. Weeping may stay the night, but joy comes in the morning.",
};
return {weeks,acts,days,verses};
})();

