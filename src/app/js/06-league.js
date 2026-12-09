/* ============ LEAGUE ============ */
function renderLeagueTable(){
  const rows=LEAGUE.map(([n,c,x])=>({n,c,x})).concat([{n:'You',c:'var(--primary)',x:S.weekXp,me:true}]).sort((a,b)=>b.x-a.x);
  $('#main').innerHTML=`<h1 class="h-sec">Mustard Seed League</h1><p class="sub">Top 5 move up to the Olive League when the week ends. These players are sample data for the prototype.</p>
  <div class="panel" style="padding:8px">${rows.map((r,i)=>`${i===5?'<div class="zone">— Promotion zone above —</div>':''}<div class="lb-row ${r.me?'me':''}"><span class="lb-rank">${i+1}</span><span class="lb-av" style="background:${r.c}">${r.n.split(' ').map(x=>x[0]).join('')}</span><b>${esc(r.n)}</b><span class="lb-xp">${r.x} XP</span></div>`).join('')}</div>`;
}

/* ============ PROFILE ============ */
function renderProfile(){
  $('#main').innerHTML=`<h1 class="h-sec">${famMe().name==="Me"?"Your progress":esc(famMe().name)+"’s progress"}</h1><p class="sub">Saved in this browser only.</p>${famCard()}${learnerCard()}${homeCard()}${profileExtras()}
  <div class="grid2">
   <div class="tile"><span class="c-flame">${I.flame}</span><div><b>${S.streak}</b><small>Day streak</small></div></div>
   <div class="tile"><span class="c-gold">${I.bolt}</span><div><b>${S.xp}</b><small>Total XP</small></div></div>
   <div class="tile"><span class="c-gem">${I.gem}</span><div><b>${S.gems}</b><small>Talents</small></div></div>
   <div class="tile"><span style="color:var(--primary)">${I.book}</span><div><b>${memorizedCount()}</b><small>Verses memorized</small></div></div>
   <div class="tile"><span style="color:var(--violet)">${I.cards}</span><div><b>${owned().length}/${CHARS.length}</b><small>Cards</small></div></div>
   <div class="tile"><span class="c-gold">${I.scroll}</span><div><b>${S.scrolls}</b><small>Golden Scrolls</small></div></div>
  </div>
  <h3 class="label" style="margin:22px 0 8px">Prototype tools</h3>
  <div class="panel list">
    <p style="margin:0" class="sub">Shortcuts for trying the prototype. They would not exist in the real app.</p>
    <button class="btn ghost block" id="tSound">Sound effects: ${SFX.isOn()?'On':'Off'}</button>
    <button class="btn ghost block" id="tTypo">Forgive keyboard typos: ${S.typoForgive===false?'Off':'On'}</button>
    <button class="btn ghost block" id="tDay">Skip ahead one day</button>
    <button class="btn ghost block" id="tAll">${S.unlockAll?'Lock lessons again':'Unlock every lesson'}</button>
    <button class="btn ghost block" id="tLent">${S.lentPreview?'Hide the Lent event preview':'Preview the Lent event now'}</button>
    <button class="btn ghost block" id="tXmas">${S.xmasPreview?'Hide the Christmas preview':'Preview Christmas Day now'}</button>
     <button class="btn ghost block" id="tChest">Open a Gold Chest</button>
    <button class="btn ghost block" id="tGems">Add 500 talents</button>
    <button class="btn coral block" id="tReset">Reset all progress</button>
  </div>`;
  $('#tSound').onclick=()=>{SFX.set(!SFX.isOn());render();SFX.correct()};
  $('#tTypo').onclick=()=>{S.typoForgive=S.typoForgive===false;save();render()};
  profileBind();
  bindLibrary();
  bindTrophies();
  bindFam();bindLearner();
  $('#tDay').onclick=()=>{S.dayOffset++;const dn=dayNum(now());if(S.lastDay!==null&&dn-S.lastDay>1&&S.streak){toast('A day passed with no lesson. Your streak will reset unless you play today.')}else toast('One day later. Some verses may now be due.');save();render()};
  $('#tAll').onclick=()=>{S.unlockAll=!S.unlockAll;save();render()};
  $('#tLent').onclick=()=>{S.lentPreview=!S.lentPreview;save();if(S.lentPreview){tab='learn';render();scrollTo(0,0);toast('Lent preview on. It appears on the Learn tab.')}else render()};
  $('#tXmas').onclick=()=>{S.xmasPreview=!S.xmasPreview;save();if(S.xmasPreview){tab='learn';learnView=null;render();scrollTo(0,0);toast('Christmas preview on. It appears on the Learn tab.')}else render()};
  $('#tChest').onclick=()=>openChest('gold',()=>render());
  $('#tGems').onclick=()=>{S.gems+=500;save();render()};
  $('#tReset').onclick=()=>sheet(`<h2>Reset everything?</h2><p class="sub">This clears XP, streak, verses, cards and lessons in this browser.</p><div class="list"><button class="btn coral block" id="yes">Reset progress</button><button class="btn ghost block" data-close>Cancel</button></div>`,s=>{$('#yes',s).onclick=()=>{S=fresh();save();closeSheet();tab='learn';render();toast('Progress reset')}});
}

/* ============ SHEETS / TOAST ============ */
function sheet(html,bind){
  closeSheet();
  const sc=document.createElement('div');sc.className='scrim';sc.innerHTML=`<div class="sheet" role="dialog" aria-modal="true">${html}</div>`;
  sc.onclick=e=>{if(e.target===sc||e.target.closest('[data-close]'))closeSheet()};
  document.body.appendChild(sc); if(bind)bind(sc);
  const f=sc.querySelector('button');if(f)f.focus({preventScroll:true});
}
function closeSheet(){$$('.scrim').forEach(s=>s.remove())}
function toast(msg){const t=document.createElement('div');t.textContent=msg;t.style.cssText='position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:10px 16px;border-radius:12px;font-weight:700;z-index:90;max-width:calc(100% - 32px);text-align:center';document.body.appendChild(t);setTimeout(()=>t.remove(),2600)}

/* ============ LESSON ENGINE ============ */
// memory-verse steps keep their order (easiest first) but are spread through the lesson body instead of bunched together.
// The reading, warm-up reviews and the closing response stay where they are. Called on the final list (after any trimming).
function spreadVerseSteps(items,lv){
  const vs=(levelOf(lv)||{}).verses||[],isV=x=>['blank','build','type','speak','letters'].includes(x.t)&&vs.includes(x.ref||x.vref);
  const fixed=x=>x.t==='read'||x.t==='respond'||x.warm;
  let a=0;while(a<items.length&&fixed(items[a]))a++;let b=items.length;while(b>a&&fixed(items[b-1]))b--;
  const body=items.slice(a,b),steps=body.filter(isV),rest=body.filter(x=>!isV(x));
  if(steps.length<2||rest.length<2)return items;
  const out=rest.slice(),gap=rest.length/(steps.length+1);
  for(let k=steps.length-1;k>=0;k--)out.splice(Math.min(out.length,Math.max(1,Math.round(gap*(k+1)))),0,steps[k]);
  return items.slice(0,a).concat(out,items.slice(b))}
let L=null;
function startLesson(opts){
  let items;
  if(opts.items) items=opts.items;
  else if(opts.bonus){ const pool=LEVELS.filter(l=>S.done.includes(l.id)).flatMap(l=>l.items.filter(i=>!['persp','step'].includes(i.t))); items=shuffle(pool).slice(0,7) }
  else{
    items=levelOf(opts.level).items.map((x,i)=>(x.t==='mc'||x.t==='tf')?{...x,newId:`${opts.level}-${i}`}:x);
    // first-letter typing of the lesson's verse (3 rounds), right after its other verse steps
    {const vref=(levelOf(opts.level).verses||[])[0];if(vref&&VERSES[vref]&&typeof lettersStep==='function'){let at=-1;items.forEach((x,i)=>{if((x.ref===vref||x.vref===vref)&&['blank','build','type'].includes(x.t))at=i});items.splice(at>=0?at+1:items.length,0,{t:'letters',ref:vref,retried:true})}}
    // Warm-up: a few due review questions from earlier lessons before new material
    let warm=[];
    if(!S.done.includes(opts.level))warm=shuffle(dueFactIds()).slice(0,3).map(id=>({...srsItem(id),warm:true}));
    // Read the passage first, respond at the end
    const rd=READS[opts.level]?[{t:'read',...READS[opts.level]}]:[], rs=RESPONDS[opts.level]?[{t:'respond',lv:opts.level,...RESPONDS[opts.level]}]:[];
    const cam=cameoFor(opts.level);if(cam)items.splice(Math.max(1,Math.floor(items.length/2)),0,cam);
    // the passage is always read first, then any warm-up reviews, then the lesson; respond at the end
    items=rd.concat(warm,items,rs);
  }
  items=items.map(x=>x.q&&DEEP[x.q]&&!x.ex2?{...x,...DEEP[x.q],ex2:true}:x);
  L={...opts,items:items.map(x=>({...x})),idx:0,correct:0,wrongs:0,firstTry:0,combo:0,maxCombo:0,lastPct:0,xp:0,wrongStreak:0};
  const ov=document.createElement('div');ov.className='overlay';ov.id='lesson';
  document.body.appendChild(ov); document.body.style.overflow='hidden';
  if(!S.metBarley&&!opts.review){S.metBarley=true;save();return showMoment({type:'intro'})}
  showItem();
}
let justDone=null;
function endOverlay(){try{if(typeof L!=='undefined'&&L&&L.cleanup){L.cleanup();L.cleanup=null}}catch(e){}const o=$('#lesson');if(o)o.remove();document.body.style.overflow=''}
/* ---- Streak rescue: 10 in a row wins a lost streak back ---- */
function rescuePool(){const done=LEVELS.filter(l=>S.done.includes(l.id)).flatMap(l=>l.items.filter(i=>(i.t==='mc'||i.t==='tf')&&!i.recall));
  const asks=Object.entries(PROFILES).flatMap(([id,p])=>p.ask.map(a=>askItem(id,a)));
  return shuffle(done).slice(0,6).concat(shuffle(asks)).slice(0,10).map(x=>({...x,order:null}))}
function startRescue(){if(!S.lostStreak)return;S.lostStreak.tried=true;save();startLesson({review:true,rescue:true,items:shuffle(rescuePool())})}
function rescueFail(){S.lostStreak=null;save();endOverlay();render();SFX.wrong();
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','kind')}<h2 style="margin:0">So close!</h2><p class="sub" style="margin:0">You got ${L.correct} in a row. The rescue needs 10 with no mistakes. Today still counts as day 1 of a new streak. His mercies are new every morning!</p></div><div class="list" style="margin-top:14px"><button class="btn block" data-close>OK</button></div>`)}
function rescueWin(){TRO().rescue=1;endOverlay();const n=S.lostStreak?S.lostStreak.n:0;if(S.lostStreak){S.streak+=n;S.lostStreak=null}save();render();SFX.fanfare();
  confetti(['#F08A24','#F3B12B','#EE5D57','#FFFFFF'],{n:220,spread:16,up:15,star:true});
  sheet(`<div class="center" style="gap:8px">${barley('pop-in','cheer')}<h2 style="margin:0">Streak rescued!</h2><p class="sub" style="margin:0">10 in a row! Your streak is back at <b>${S.streak} days</b>. “His mercies never fail” (Lamentations 3:22).</p></div><div class="list" style="margin-top:14px"><button class="btn gold block" data-close>Hee-haw!</button></div>`)}
function quitLesson(){sheet(`<h2>Quit this lesson?</h2><p class="sub">You will lose the progress you made in it.</p><div class="list"><button class="btn block" data-close>Keep learning</button><button class="btn coral block" id="q">Quit</button></div>`,s=>{$('#q',s).onclick=()=>{closeSheet();endOverlay();render()}})}

function showItem(){
  if(L.cleanup){L.cleanup();L.cleanup=null}
  const ov=$('#lesson'); const it=L.items[L.idx]; const pct=Math.round(L.idx/L.items.length*100);
  ov.innerHTML=`<div class="lesson-top"><button class="x" id="quit" aria-label="Quit lesson">${I.x}</button><div class="bar ${L.combo>=3?'hot':''}"><i style="width:${L.lastPct}%"></i></div>
    <span class="combo" id="combo" ${L.combo>=2?'':'hidden'}>${I.flame}<span>${L.combo}</span></span>
    <span class="xp-pill" id="xpPill" title="XP this lesson">${I.bolt}<span>${L.xp}</span></span>
    ${L.review?'':`<span class="stat c-heart">${I.heart}<span>${S.hearts}</span></span>`}</div>
    <div class="lesson-body" id="lb"></div>
    <div class="lesson-foot" id="lf"><div class="in"><button class="btn block" id="check" disabled>Check</button></div></div>`;
  requestAnimationFrame(()=>requestAnimationFrame(()=>{const b=$('.bar i');if(b)b.style.width=pct+'%'}));L.lastPct=pct;
  $('#quit').onclick=quitLesson;
  const body=$('#lb'); L.answer=null;
  const enable=v=>{$('#check').disabled=!v};
  const kicker=t=>`<span class="kicker">${(L.rescue?`Streak rescue · ${L.idx+1} of 10 · `:'')+(L.bonus?'Golden Scroll · ':'')+(it.warm?'Quick review · ':'')+t}</span>`;
  if(L.bonus) $('.bar i').style.background='var(--gold)';

  if(it.t==='mc'){
    if(!it.order) it.order=shuffle(it.opts.map((_,i)=>i));
    body.innerHTML=`${kicker(it.kick||'Choose the correct answer')}${it.obj?`<div class="obj-card"><span class="label">A friend says</span><p>“${esc(it.obj)}”</p></div>`:''}${askQ(it)}<div class="opts">${it.order.map((oi,n)=>`<button class="opt" data-i="${oi}"><span class="k">${n+1}</span>${esc(it.opts[oi])}</button>`).join('')}</div>`;
    $$('.opt',body).forEach(b=>b.onclick=()=>{$$('.opt',body).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');L.answer=+b.dataset.i;enable(true);SFX.tap()});
    if(it.recall){const o=$('.opts',body);o.hidden=true;o.insertAdjacentHTML('beforebegin','<div class="recall"><p>Recall the answer in your head first. Then check yourself.</p><button class="btn ghost block" id="reveal">I have an answer · show choices</button></div>');
      $('#reveal').onclick=()=>{$('.recall',body).remove();o.hidden=false;SFX.tap()}}
    it.check=()=>({ok:L.answer===0,ans:it.opts[0]});
  }
  else if(it.t==='tf'){
    body.innerHTML=`${kicker('True or false?')}${askQ(it)}<div class="tf"><button class="opt" data-v="1">True</button><button class="opt" data-v="0">False</button></div>`;
    $$('.opt',body).forEach(b=>b.onclick=()=>{$$('.opt',body).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');L.answer=b.dataset.v==='1';enable(true);SFX.tap()});
    it.check=()=>({ok:L.answer===it.ans,ans:it.ans?'True':'False'});
  }
  else if(it.t==='blank'){
    const words=VERSES[it.ref].split(' '); const need=it.words.slice(); const used=new Set();
    const parts=words.map(w=>{const s=strip(w);const k=need.findIndex((x,i)=>x===s&&!used.has(i));if(k>-1){used.add(k);const [pre,post]=w.split(s);return `${esc(pre)}<button class="slot" data-k="${k}">&nbsp;</button>${esc(post)}`}return esc(w)});
    const bank=shuffle(it.words.concat(it.distract));
    body.innerHTML=`${kicker('Fill in the missing words')}<div class="verse-card">${parts.join(' ')}<span class="ref">${it.ref}</span></div><div class="bank">${bank.map((w,i)=>`<button class="chip" data-b="${i}">${esc(w)}</button>`).join('')}</div>`;
    const fill=Array(it.words.length).fill(null);
    const paint=()=>{$$('.slot',body).forEach(s=>{const k=+s.dataset.k;s.innerHTML=fill[k]!==null?esc(bank[fill[k]]):'&nbsp;';s.classList.toggle('next',k===fill.indexOf(null))});$$('.chip',body).forEach(c=>c.classList.toggle('used',fill.includes(+c.dataset.b)));enable(!fill.includes(null))};
    $$('.chip',body).forEach(c=>c.onclick=()=>{const k=fill.indexOf(null);if(k<0)return;fill[k]=+c.dataset.b;paint();SFX.tap()});
    $$('.slot',body).forEach(s=>s.onclick=()=>{fill[+s.dataset.k]=null;paint()});
    paint();
    it.check=()=>({ok:fill.every((b,k)=>bank[b]===it.words[k]),ans:VERSES[it.ref]});
  }
  else if(it.t==='build'){
    const ch=chunks(VERSES[it.ref]); const bank=shuffle(ch.map((c,i)=>({c,i}))); const line=[];
    body.innerHTML=`${kicker('Put the verse in order')}<div class="q">${it.ref}</div><div class="answer-line" id="al"></div><div class="bank" id="bk">${bank.map((b,n)=>`<button class="chip" data-n="${n}">${esc(b.c)}</button>`).join('')}</div>`;
    $('.kicker',body).insertAdjacentHTML('afterend','<span class="sub" style="margin:-10px 0 0;font-size:14px">Tap or drag the words. Drop between words to insert one.</span>');
    const al=$('#al'), bk=$('#bk'); const caret=document.createElement('span');caret.className='caret';
    const paint=()=>{al.innerHTML=line.map(n=>`<button class="chip" data-n="${n}">${esc(bank[n].c)}</button>`).join('');$$('.chip',bk).forEach(c=>c.classList.toggle('used',line.includes(+c.dataset.n)));enable(line.length===ch.length)};
    const dropIndex=(x,y)=>{const cs=$$('.chip',al);for(let i=0;i<cs.length;i++){const r=cs[i].getBoundingClientRect();if(y<r.top-4)return i;if(y<=r.bottom+4&&x<r.left+r.width/2)return i}return cs.length};
    const clickChip=(n,from)=>{if(from==='bank'){if(!line.includes(n))line.push(n)}else line.splice(line.indexOf(n),1);SFX.tap();paint()};
    let drag=null;
    const onDown=e=>{const c=e.target.closest('.chip');if(!c||c.disabled||c.classList.contains('used')||!c.closest('#al,#bk'))return;
      drag={c,n:+c.dataset.n,from:c.closest('#al')?'line':'bank',x0:e.clientX,y0:e.clientY,moved:false};};
    const onMove=e=>{if(!drag)return;
      if(!drag.moved){if(Math.hypot(e.clientX-drag.x0,e.clientY-drag.y0)<6)return;drag.moved=true;
        const r=drag.c.getBoundingClientRect();drag.ox=drag.x0-r.left;drag.oy=drag.y0-r.top;
        drag.ghost=drag.c.cloneNode(true);drag.ghost.className='chip drag-ghost';document.body.appendChild(drag.ghost);
        if(drag.from==='line'){line.splice(line.indexOf(drag.n),1);paint()}else drag.c.classList.add('used');SFX.tap()}
      e.preventDefault();
      drag.ghost.style.left=(e.clientX-drag.ox)+'px';drag.ghost.style.top=(e.clientY-drag.oy)+'px';
      const ar=al.getBoundingClientRect();const over=e.clientY>ar.top-30&&e.clientY<ar.bottom+30&&e.clientX>ar.left-20&&e.clientX<ar.right+20;
      caret.remove();al.classList.toggle('over',over);
      if(over){const i=dropIndex(e.clientX,e.clientY);const cs=$$('.chip',al);if(i<cs.length)al.insertBefore(caret,cs[i]);else al.appendChild(caret)}};
    const onUp=()=>{if(!drag)return;const d=drag;drag=null;
      if(!d.moved)return clickChip(d.n,d.from);
      d.ghost.remove();const over=al.classList.contains('over');let idx=[...al.children].indexOf(caret);if(idx<0)idx=line.length;
      caret.remove();al.classList.remove('over');
      if(over){line.splice(idx,0,d.n);SFX.tap()}
      paint();const p=$(`.chip[data-n="${d.n}"]`,al);if(p)p.classList.add('drop-in')};
    const onKeyClick=e=>{if(e.detail!==0)return;const c=e.target.closest('.chip');if(!c||c.disabled||!c.closest('#al,#bk'))return;clickChip(+c.dataset.n,c.closest('#al')?'line':'bank')};
    body.addEventListener('pointerdown',onDown);body.addEventListener('click',onKeyClick);
    document.addEventListener('pointermove',onMove,{passive:false});document.addEventListener('pointerup',onUp);document.addEventListener('pointercancel',onUp);
    L.cleanup=()=>{document.removeEventListener('pointermove',onMove);document.removeEventListener('pointerup',onUp);document.removeEventListener('pointercancel',onUp);const g=$('.drag-ghost');if(g)g.remove()};
    paint();
    it.check=()=>({ok:norm(line.map(n=>bank[n].c).join(' '))===norm(VERSES[it.ref]),ans:VERSES[it.ref]});
  }
  else if(it.t==='letters'){lettersStep(it,body,kicker,enable)}
  else if(it.t==='type'){
    const v=VERSES[it.ref];
    body.innerHTML=`${kicker('Type the verse from memory')}<div class="q">${it.ref}</div><label class="label" for="ty">Your answer</label><textarea id="ty" autocomplete="off" autocapitalize="sentences" spellcheck="false" placeholder="Start typing…"></textarea><button class="btn ghost small" id="hintBtn" style="align-self:flex-start">Show first letters</button><div class="hint" id="hint" hidden>${esc(v.split(' ').map(w=>w.replace(/([A-Za-z])[A-Za-z']*/, (m,a)=>a+'_'.repeat(Math.min(m.length-1,6)))).join(' '))}</div>`;
    const ta=$('#ty');ta.oninput=()=>enable(ta.value.trim().length>3);setTimeout(()=>ta.focus({preventScroll:true}),50);
    $('#hintBtn').onclick=()=>{$('#hint').hidden=false;$('#hintBtn').remove()};
    if(it.hintOn)$('#hintBtn').click();
    it.check=()=>{const a=accuracy(ta.value,v);return {ok:a>=.85,ans:v,note:`${Math.round(a*100)}% word accuracy. 85% passes, so small typos are OK.`}};
  }
  else if(it.t==='match'){
    const L2=shuffle(it.refs), R=shuffle(it.refs); let sel=null, left=it.refs.length; it.miss=0;
    body.innerHTML=`${kicker('Match each reference to its verse')}<div class="match"><div class="col">${L2.map(r=>`<button class="mi ref" data-r="${r}">${r}</button>`).join('')}</div><div class="col">${R.map(r=>`<button class="mi" data-v="${r}">${esc(snippet(VERSES[r]))}</button>`).join('')}</div></div>`;
    $$('.mi.ref',body).forEach(b=>b.onclick=()=>{$$('.mi.ref',body).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');sel=b});
    $$('.mi[data-v]',body).forEach(b=>b.onclick=()=>{if(!sel)return;if(sel.dataset.r===b.dataset.v){sel.classList.add('done');b.classList.add('done');sel.classList.remove('sel');sel=null;SFX.coin();const r=b.getBoundingClientRect();confetti(undefined,{x:r.left+r.width/2,y:r.top+r.height/2,n:18,spread:6,up:6});if(--left===0)enable(true)}else{it.miss++;SFX.thunk(0);b.classList.add('bad');setTimeout(()=>b.classList.remove('bad'),350)}});
    it.check=()=>({ok:true,ans:'',note:it.miss?`${it.miss} mismatch${it.miss>1?'es':''} along the way.`:'All matched on the first try.'});
  }
  else if(it.t==='order'){
    if(!it.shuf){do{it.shuf=shuffle(it.items.map((_,i)=>i))}while(it.shuf.every((v,k)=>v===k))}
    const placed=[];let locked=false;
    body.innerHTML=`${kicker('Timeline · put them in order')}${askQ(it)}<div class="tq"><div class="tq-slots">${it.items.map((_,k)=>`<button class="tq-slot" data-s="${k}"><span class="tq-n">${k+1}</span><span class="tq-t"></span></button>`).join('')}</div><span class="tq-hint">Earliest at the top. Tap an event to place it. Tap a placed event to undo.</span><div class="tq-bank">${it.shuf.map(i=>`<button class="tq-card" data-i="${i}">${esc(it.items[i])}</button>`).join('')}</div></div>`;
    const paint=()=>{$$('.tq-slot',body).forEach((s,k)=>{const i=placed[k];s.classList.toggle('on',i!=null);s.classList.toggle('next',k===placed.length);$('.tq-t',s).textContent=i!=null?it.items[i]:(k===placed.length?(k?'Then…':'Earliest event'):'')});
      $$('.tq-card',body).forEach(c=>c.classList.toggle('used',placed.includes(+c.dataset.i)));enable(placed.length===it.items.length)};
    $$('.tq-card',body).forEach(c=>c.onclick=()=>{if(locked)return;const i=+c.dataset.i;if(placed.includes(i))return;placed.push(i);SFX.tap();paint()});
    $$('.tq-slot',body).forEach(s=>s.onclick=()=>{if(locked)return;const k=+s.dataset.s;if(placed[k]==null)return;placed.splice(k,1);SFX.tap();paint()});
    paint();
    it.check=()=>{locked=true;$$('.tq-slot',body).forEach((s,k)=>s.classList.add(placed[k]===k?'right':'wrong'));return {ok:placed.every((i,k)=>i===k),ans:it.items.join(' → ')}};
  }
  else if(it.t==='map'){
    let picked=null,locked=false;
    body.innerHTML=`${kicker('Map · tap the place')}${askQ(it)}<div class="bmap">${mapSVG(mapOf(it.ans))}</div><p class="map-pick" id="mpick">Tap a dot. Lakes and rivers count too!</p>`;
    $$('.mp',body).forEach(g=>g.onclick=()=>{if(locked)return;picked=g.dataset.p;$$('.mp',body).forEach(x=>x.classList.toggle('sel',x===g));$('#mpick').textContent=`${ALL_PLACES()[picked].n} · tap Check to lock it in`;enable(true);SFX.tap()});
    it.check=()=>{locked=true;const ok=picked===it.ans;$$('.mp',body).forEach(x=>{const pp=x.dataset.p;if(pp===it.ans)x.classList.add('right','show');else if(pp===picked)x.classList.add('wrong','show')});
      setTimeout(()=>{const el=$(`.mp[data-p="${it.ans}"]`,body),lb=$('#lb');if(el&&lb){const d=el.getBoundingClientRect().top-lb.getBoundingClientRect().top;lb.scrollTo({top:lb.scrollTop+d-70,behavior:'smooth'})}},380);
      const AP=ALL_PLACES();$('#mpick').textContent=ok?`Yes: ${AP[it.ans].n}`:`You tapped ${AP[picked].n}. It was ${AP[it.ans].n}.`;
      if(ok&&stampPlace(it.ans))setTimeout(()=>{toast(`New passport stamp: ${AP[it.ans].n}!`);SFX.coin()},900);
      return {ok,ans:AP[it.ans].n}};
  }
  else if(it.t==='read'){
    const showIntro=BOOK_INFO[it.book]&&!(S.seenBook||{})[it.book];
    body.innerHTML=`${kicker('Read first')}<div class="q">${esc(it.ref)}</div><p class="sub" style="margin:-8px 0 0">${esc(it.why)}</p>
      ${BOOK_INFO[it.book]?`<details class="how" ${showIntro?'open':''}><summary>About the book of ${esc(it.book)}</summary><p>${esc(BOOK_INFO[it.book])}</p></details>`:''}
      <div class="ps-tools" id="pstools" hidden><button class="listen-btn" id="psListen" type="button">${SPEAK_ICO}<span>Listen</span></button><small>Narrated by Bob Souer</small></div>
      <div class="passage" id="psg"><p class="sub" style="margin:0">Loading the passage…</p></div>`;
    $('#lf .in').innerHTML=`<button class="btn block" id="cont">I’ve read it</button>`;
    $('#cont').onclick=()=>{narrStop();S.seenBook=S.seenBook||{};S.seenBook[it.book]=1;recordRead(it.ref);questEvent('read');save();SFX.tap();next()};
    const loadPsg=()=>passageText(it.ref).then(vs=>{const p=$('#psg');if(!p)return;p.innerHTML=vs.map((x,i)=>`<span class="vs-p" data-c="${x.c}" data-v="${x.v}"><sup class="vn">${i===0||x.v===1?x.c+':'+x.v:x.v}</sup>${esc(x.t)} </span>`).join('');
      const bk=it.ref.replace(/ \d+:.*$/,''),segs=[];vs.forEach(x=>{const g=segs[segs.length-1];if(g&&g.c===x.c)g.to=x.v;else segs.push({book:bk,c:x.c,from:x.v,to:x.v})});
      if(!segs.every(g=>narrFor(g.book,g.c)))return;
      const tools=$('#pstools'),btn=$('#psListen');tools.hidden=false;let state='idle';
      const setBtn=(ico,l)=>{btn.innerHTML=`${ico}<span>${l}</span>`};
      const clear=()=>$$('#psg .vs-p.reading').forEach(s=>s.classList.remove('reading'));
      btn.onclick=()=>{
        if(state==='play'){NP&&NP.a.pause();state='pause';setBtn(PLAY_ICO,'Resume');return}
        if(state==='pause'&&NP){NP.a.play().catch(()=>{});state='play';setBtn(PAUSE_ICO,'Pause');return}
        state='play';setBtn(PAUSE_ICO,'Pause');SFX.tap();
        narrPlay(segs,{rate:+(localStorage.getItem('barley-rate')||1)||1,
          onVerse:(c,v)=>{clear();const el=$(`#psg .vs-p[data-c="${c}"][data-v="${v}"]`);if(el){el.classList.add('reading');el.scrollIntoView({behavior:'smooth',block:'center'})}},
          onEnd:()=>{clear();state='idle';setBtn(SPEAK_ICO,'Listen again')},
          onError:()=>{clear();state='idle';setBtn(SPEAK_ICO,'Listen');toast('Narration couldn’t load here.')}})};
    })
      .catch(()=>{const p=$('#psg');if(!p)return;p.innerHTML='<p class="sub" style="margin:0 0 10px">The passage is taking too long to load. Try again, or read '+esc(it.ref)+' in your own Bible, then continue.</p><button class="btn ghost small" id="psRetry" type="button">Try again</button>';
        $('#psRetry').onclick=()=>{p.innerHTML='<p class="sub" style="margin:0">Loading the passage…</p>';loadPsg()}});
    loadPsg();
    return;
  }
  else if(it.t==='respond'){
    if(typeof respondStep==='function'){respondStep(it,body,kicker);return}
    body.innerHTML=`${kicker('Respond')}<div class="say-row">${barley('','kind')}<div class="bubble">Knowing is good. Living it is better. Take a minute with this.</div></div>
      <div class="respond-card"><span class="label">Reflect</span><p class="rq">${esc(it.q)}</p><textarea class="field" id="jn" rows="3" placeholder="Write a thought (optional, saved to your journal)"></textarea></div>
      <div class="respond-card"><span class="label">This week I will…</span><div class="acts">${it.acts.map((a,i)=>`<button class="act" data-a="${i}">${esc(a)}</button>`).join('')}</div></div>
      <div class="respond-card pray"><span class="label">Pray in your own words</span><p class="pp-intro">No script needed. Talk to God about what you just read.</p><div class="pp">${['Thank Him for','Be honest about','Ask Him for'].map((k,i)=>`<div class="pp-row"><span class="pp-k">${k}</span><span class="pp-chip">${esc(it.pray[i])}</span></div>`).join('')}</div><button class="pray-timer" id="ptim" type="button"><svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="18" cy="18" r="15" class="pt-bg"/><circle cx="18" cy="18" r="15" class="pt-fg" id="ptfg"/></svg><span id="ptl">Take a quiet minute</span></button></div>`;
    const pt=$('#ptim',body);pt.onclick=()=>{if(pt.classList.contains('run'))return;pt.classList.add('run');$('#ptl',body).textContent='Praying… take your time';setTimeout(()=>{if(!pt.isConnected)return;pt.classList.remove('run');pt.classList.add('done');$('#ptl',body).textContent='Amen';SFX.tap()},60000)};
    let act=null;$$('.act',body).forEach(b=>b.onclick=()=>{$$('.act',body).forEach(x=>x.classList.remove('sel'));b.classList.add('sel');act=+b.dataset.a;SFX.tap()});
    $('#lf .in').innerHTML=`<button class="btn block" id="cont">Amen</button>`;
    $('#cont').onclick=()=>{const note=$('#jn').value.trim();if(note||act!=null){S.journal.unshift({t:now(),lv:it.lv,title:levelOf(it.lv).title,note,act:act!=null?it.acts[act]:''});save();toast('Saved to your journal')}next()};
    return;
  }
  else if(it.t==='step'){
    body.innerHTML=`${kicker('Step into the story')}<div class="step-scene">${sceneSVG(it.scene)}<div class="step-ch">${charFull(it.ch,'ask','talk')}</div><span class="step-you">You</span></div>
      <p class="step-role">${esc(it.role)}</p><p class="step-setup">${esc(it.setup)}</p>
      <span class="label">What do you do?</span><div class="opts step-opts">${it.choices.map((c,i)=>`<button class="opt" data-i="${i}">${esc(c.t)}</button>`).join('')}</div>
      <div id="stepOut" hidden></div>`;
    $('#lf .in').innerHTML='<p class="sub" style="margin:0;text-align:center;font-size:14px">There is no wrong choice here. Pick what you would honestly do.</p>';
    $$('.step-opts .opt',body).forEach(b=>b.onclick=()=>{
      const c=it.choices[+b.dataset.i];$$('.step-opts .opt',body).forEach(x=>{x.disabled=true;x.classList.toggle('sel',x===b)});SFX.tap();
      const out=$('#stepOut');out.hidden=false;
      out.innerHTML=`<div class="say-row">${barley('','kind')}<div class="bubble">${esc(c.r)}</div></div>
        <div class="step-truth"><span class="label">What really happened · ${esc(it.ref.replace('-','–'))}</span><p class="step-hap">${esc(it.happened)}</p><div class="step-psg" id="stepPsg"></div></div>`;
      const loadPsg=()=>passageText(it.ref).then(vs=>{const p=$('#stepPsg');if(p)p.innerHTML=vs.map(x=>`<sup class="vn">${x.v}</sup>${esc(x.t)} `).join('')}).catch(()=>{});
      $('#lf .in').innerHTML=`<button class="btn block" id="cont">Continue</button>`;
      $('#cont').onclick=()=>{S.stepsSeen=S.stepsSeen||{};S.stepsSeen[it.ref]=1;save();next()};
      setTimeout(()=>{const lb=$('#lb');if(lb)lb.scrollTo({top:out.offsetTop-80,behavior:'smooth'})},250);
    });
    return;
  }
  else if(it.t==='persp'){
    if(typeof perspBlind==='function'&&perspBlind(it,body,kicker))return;
    body.innerHTML=`${kicker('Go deeper · Different views')}<div class="q">${esc(it.title)}</div>${it.weight?`<div class="weight w-${it.weight}"><b>${WEIGHTS[it.weight]}</b><span>${esc(it.weightNote)}</span></div>`:''}<p class="persp-intro">${esc(it.intro)}</p>
      ${it.views.map((v,i)=>`<details class="view ${v.home?'home':''}" ${i===0?'open':''}><summary><b>${esc(v.name)}${v.home?'<span class="tag">Baptist view</span>':''}${v.out?'<span class="tag out">Outside historic orthodoxy</span>':''}</b><small>${esc(v.held)}</small></summary><div class="vb"><p>${esc(v.why)}</p><div class="texts">${esc(v.texts)}</div></div></details>`).join('')}
      ${it.note?`<p class="note">${esc(it.note)}</p>`:''}
      <p class="sub" style="margin:0;font-size:14px">Further reading: <a href="https://www.gotquestions.org" target="_blank" rel="noopener">GotQuestions.org</a></p>`;
    $('#lf .in').innerHTML=`<button class="btn block" id="cont">Continue</button>`;
    $('#cont').onclick=next; return;
  }
  $('#check').onclick=()=>doCheck(it);
}

function doCheck(it){
  const r=it.check(); const foot=$('#lf'); const lb=$('#lb');
  $$('#lb button, #lb textarea').forEach(b=>b.disabled=true);
  lb.classList.add(r.ok?'is-right':'is-wrong');
  const sel=$('#lb .opt.sel');
  if(sel){sel.classList.remove('sel');sel.classList.add(r.ok?'right':'wrong');
    if(!r.ok){const right=it.t==='mc'?$('#lb .opt[data-i="0"]'):$(`#lb .opt[data-v="${it.ans?1:0}"]`);if(right)right.classList.add('right')}}
  const MILESTONE=[3,5,8,10,15,20];
  if(r.ok){ L.correct++; if(!it.retried)L.firstTry++; L.combo++; L.maxCombo=Math.max(L.maxCombo,L.combo);
    L.gain=it.retried?1:(L.combo>=5?3:2); L.xp+=L.gain; questEvent('correct'); if(L.combo===5)questEvent('combo5');
    const np=Math.round((L.idx+1)/L.items.length*100);const bi=$('.bar i');if(bi)bi.style.width=np+'%';L.lastPct=np;
    $('.bar').classList.toggle('hot',L.combo>=3);
    const cb=$('#combo');if(cb&&L.combo>=2){cb.hidden=false;cb.querySelector('span').textContent=L.combo;cb.classList.remove('bump');void cb.offsetWidth;cb.classList.add('bump')}
    if(MILESTONE.includes(L.combo)){SFX.combo(L.combo);confetti(['#F08A24','#F3B12B','#FFE38A','#EE5D57'],{y:innerHeight-150,n:90,spread:14,up:15})}
    else{SFX.correct();confetti(undefined,{y:innerHeight-140,n:34,spread:8,up:11})}
  }
  else { L.wrongs++; L.combo=0; L.gain=0; const cb=$('#combo');if(cb)cb.hidden=true; $('.bar').classList.remove('hot'); SFX.wrong(); if(!it.retried){const copy={...it,retried:true,order:null},ri=L.items.findIndex(x=>x.t==='respond');if(ri>L.idx)L.items.splice(ri,0,copy);else L.items.push(copy)} if(!L.review){S.hearts=Math.max(0,S.hearts-1);save();const h=$('.lesson-top .c-heart span');if(h)h.textContent=S.hearts} }
  const isVerse=['blank','build','type','match'].includes(it.t);
  let line,mood;
  if(r.ok){line=L.lastWrong?pick(COMEBACK):(L.combo>=3&&!MILESTONE.includes(L.combo)&&Math.random()<.5)?pick(ONFIRE):(isVerse&&Math.random()<.6)?pick(VERSE_PRAISE):pick(PRAISE);mood=pick(['happy','cheer','proud']);L.wrongStreak=0}
  else{line=pick(WRONG);mood='kind';L.wrongStreak++}
  if(it.by)line=pick(r.ok?CH_RIGHT:CH_WRONG);
  {const cameo=!r.ok&&!it.by&&typeof mistakeCameo==='function'?mistakeCameo():null;if(cameo)setTimeout(()=>showCameo({...cameo,ans:r.ans}),350)}
  L.lastWrong=!r.ok;
  if(r.ok&&[5,10,15,20].includes(L.combo))L.moment={type:'combo',n:L.combo};
  else if(!r.ok&&L.wrongStreak>=2&&!L.kindShown){L.moment={type:'kind'};L.kindShown=true}
  else if(r.ok&&!L.halfShown&&L.items.length>=6&&L.idx+1===Math.floor(L.items.length/2)){L.moment={type:'half'};L.halfShown=true}
  const ex=it.ex||'';
  let picked='',whyNot='';
  if(!r.ok&&it.t==='mc'&&L.answer!=null){picked=it.opts[L.answer];whyNot=it.nots?it.nots[L.answer-1]||'':''}
  if(!r.ok&&it.t==='tf')picked=L.answer?'True':'False';
  const vnote=isVerse&&it.ref?VERSE_NOTES[it.ref]||'':'';
  // spaced-review bookkeeping: only the first attempt in a session counts
  if(!it.retried){if(it.srsId)(L.sres||(L.sres={}))[it.srsId]=r.ok;if(it.vref)(L.vres||(L.vres={}))[it.vref]=r.ok;if(it.newId)(L.nres||(L.nres={}))[it.newId]=r.ok}
  foot.className='lesson-foot '+(r.ok?'good':'bad');
  foot.innerHTML=`<div class="in"><div class="fb-h">${r.ok?I.check.replace('<svg','<svg width="28" height="28"'):I.x.replace('<svg','<svg width="26" height="26"')} ${r.ok?pick(['Nice!','Well done!','Correct!','Excellent!','Amen!','You got it!']):'Not quite'}${r.ok&&MILESTONE.includes(L.combo)?`<span class="fb-combo">${I.flame}${L.combo} in a row!</span>`:''}</div>
    <div class="fb-say">${it.by?charFull(it.by,r.ok?'cheer':'kind'):barley('',mood)}<div class="bubble">${esc(line)}</div></div>
    <div class="learn-card">
      ${picked?`<div class="lc-you"><span class="label">You answered</span><b>${esc(picked)}</b>${whyNot?`<p>${esc(whyNot)}</p>`:''}</div>`:''}
      ${r.ans&&(!r.ok||isVerse||it.t==='mc')?`<div class="lc-ans"><span class="label">${isVerse?'The verse':r.ok?'Your answer is right':'Correct answer'}</span><b>${esc(r.ans)}</b></div>`:''}
      ${ex?`<div class="lc-why"><span class="label">${r.ok?'Why it’s right':'Explanation'}</span><p>${esc(ex)}</p></div>`:''}
      ${vnote?`<div class="lc-why"><span class="label">About ${esc(it.ref)}</span><p>${esc(vnote)}</p></div>`:''}
      ${r.note?`<p class="lc-note">${esc(r.note)}</p>`:''}</div>
    <button class="btn block hold" id="cont" disabled><span class="fill"></span><span class="t">Continue in ${HOLD_SECONDS}</span></button></div>`;
  const cont=$('#cont');
  cont.onclick=()=>{ if(cont.disabled)return; if(L.rescue&&L.wrongs>0)return rescueFail(); if(!L.review&&S.hearts<=0) return outOfHearts(); next() };
  // Hold on the feedback for a few seconds so the explanation gets read.
  let left=HOLD_SECONDS; const tEl=cont.querySelector('.t'); cont.style.setProperty('--hold',HOLD_SECONDS+'s');
  const iv=setInterval(()=>{ if(!cont.isConnected)return clearInterval(iv); left--;
    if(left<=0){clearInterval(iv);cont.disabled=false;cont.classList.remove('hold');tEl.textContent='Continue';const f=cont.querySelector('.fill');if(f)f.remove();cont.focus({preventScroll:true});SFX.tap()}
    else tEl.textContent=`Continue in ${left}`},1000);
  if(r.ok&&L.gain){const fr=foot.getBoundingClientRect();const f=document.createElement('div');f.className='xp-float';f.textContent=`+${L.gain} XP${L.gain===3?' combo':''}`;f.style.top=(fr.top-40)+'px';document.body.appendChild(f);setTimeout(()=>f.remove(),1300);
    const p=$('#xpPill');if(p){p.querySelector('span').textContent=L.xp;p.classList.remove('bump');void p.offsetWidth;p.classList.add('bump')}}
  if(!r.ok&&!L.review){const h=$('.lesson-top .c-heart');if(h){h.classList.remove('lose');void h.offsetWidth;h.classList.add('lose')}}
}
const pick=a=>a[Math.floor(Math.random()*a.length)];
const HOLD_SECONDS=3; // how long the feedback stays up after correct and wrong answers
function next(){if(L.cleanup){L.cleanup();L.cleanup=null} L.idx++; if(L.idx>=L.items.length) return finish(); if(L.moment){const m=L.moment;L.moment=null;return showMoment(m)} showItem()}
function showMoment(m){
  const M={
    combo:{mood:'cheer',h:`${m.n} in a row!`,p:pick(COMBO_LINES[m.n]||["What a streak!"]),bonus:m.n},
    half:{mood:'wow',h:'Halfway there!',p:pick(["You're doing great. Keep that lamp burning!","Halfway up the mountain. The view only gets better.","Look how far you've come already!"])},
    kind:{mood:'kind',h:"It's okay to miss some",p:pick(["Even Peter sank before Jesus pulled him up. Take a breath and try the next one.","Mistakes are how we learn. I'll bring those questions back so you can master them.","Grace upon grace! Let's keep going together."])},
    intro:{mood:'cheer',h:"Hi, I'm Barley!",p:"Yes, a talking donkey. It's happened before (Numbers 22:28). My family has carried a King into Jerusalem and talked a prophet out of trouble. Tap me any time for a joke! I'll cheer you on, bring verses back before you forget them, and celebrate every win with you. One thing first: nothing here earns God's love. That's already yours in Christ. This is about knowing Him better. Let's go!"},
  }[m.type];
  if(M.bonus)L.xp+=M.bonus;
  $('#lesson').innerHTML=`<div class="center moment">${barley('pop-in',M.mood)}<h1>${esc(M.h)}</h1><div class="bubble big">${esc(M.p)}</div>${M.bonus?`<span class="perfect">+${M.bonus} XP combo bonus</span>`:''}<button class="btn block" id="mgo">${m.type==='intro'?"Let's go!":'Keep going'}</button></div>`;
  if(m.type==='kind')SFX.tap(); else if(m.type==='half'){SFX.reveal('rare');confetti(undefined,{n:90,spread:14,up:13})}
  else{SFX.fanfare();confetti(['#F08A24','#F3B12B','#FFE38A','#EE5D57','#FFFFFF'],{n:170,spread:17,up:16,star:m.type==='combo'})}
  const b=$('#mgo');b.onclick=()=>showItem();b.focus();
}
function outOfHearts(){
  $('#lesson').innerHTML=`<div class="center">${barley()}<h1 style="color:var(--coral-d)">You're out of hearts</h1><p class="sub">Refill to keep going, or review verses to earn a heart back.</p><div class="list" style="width:100%"><button class="btn block" id="rf">Refill · 350 talents (you have ${S.gems})</button><button class="btn ghost block" id="qq">End lesson</button></div></div>`;
  $('#rf').onclick=()=>{if(S.gems<350)return toast('Not enough talents. End the lesson and review to earn a heart.');S.gems-=350;S.hearts=5;save();next()};
  $('#qq').onclick=()=>{endOverlay();render()};
}

function finish(){
  if(L.rescue)return rescueWin();
  if(L.cq)cqFinish(L.cq,L.wrongs===0);
  const graded=L.items.filter(i=>!['persp','read','respond','step'].includes(i.t)&&!i.retried).length||1;
  const acc=Math.round(L.firstTry/graded*100);
  let base=L.xp+(L.review?5:10); if(L.wrongs===0&&!L.review)base+=5;
  let mult=xpMult(); let boosted=false;
  if(L.bonus)mult*=2;
  if(S.boost>0&&!L.review){mult*=2;S.boost--;boosted=true}
  const xp=Math.round(base*mult);
  const lvBefore=lvl(S.xp), goalBefore=todayXp();
  S.xp+=xp;S.weekXp+=xp;S.lessons++;
  if(!L.review&&!L.bonus&&L.wrongs===0)S.perfects=(S.perfects||0)+1;
  {const hr=new Date().getHours();if(hr>=22||hr<4)TRO().night=1;if(hr>=4&&hr<7)TRO().early=1}
  {const dn=dayNum(now());if(S.dayXpDay!==dn){S.dayXpDay=dn;S.dayXp=0}S.dayXp+=xp}
  const lvAfter=lvl(S.xp), goalHit=goalBefore<S.goal&&S.dayXp>=S.goal;
  for(let l=lvBefore+1;l<=lvAfter;l++){const r=lvReward(l);S.gems+=r.t;if(r.scroll)S.scrolls++;if(r.boost)S.boost+=r.boost}
  questEvent('xp',xp);
  if(L.review)questEvent('review',Object.keys(L.sres||{}).length+Object.keys(L.vres||{}).length);
  else{questEvent('lesson');if(L.wrongs===0)questEvent('perfect')}
  // streak
  const today=dayNum(now()); let streakUp=false;
  streakUp=bumpStreak(today);
  // level completion
  let firstTime=false, newVerses=[];
  if(L.level&&!S.done.includes(L.level)){S.done.push(L.level);firstTime=true;
    for(const r of levelOf(L.level).verses){if(!S.verses[r]){S.verses[r]={s:0,due:now()+DAY,last:today};newVerses.push(r)}}}
  // Advent: finishing a lesson on its own day counts toward the Advent streak and grand prize
  let advPrize=false, advNote='';
  if(firstTime&&L.level>100&&L.level<200){const a=adv();if(L.level===101&&a.start==null)a.start=today;
    if(today===advDay(L.level)&&!a.onTime.includes(L.level)){a.onTime.push(L.level);advNote=`Candle lit! ${a.onTime.length} of 25 on time.`}
    else advNote='Candle lit, but not on its day, so the on-time streak is over. Every lesson still counts!';
    if(a.onTime.length===ADV_IDS.length&&!a.prized){a.prized=true;advPrize=true;S.gems+=200}}
  // spaced review: update cards that were reviewed, create cards for a newly finished lesson
  for(const [id,ok] of Object.entries(L.sres||{})){const rec=S.srs[id];if(rec)schedule(rec,ok)}
  for(const [ref,ok] of Object.entries(L.vres||{})){const rec=S.verses[ref];if(rec)schedule(rec,ok)}
  if(firstTime)makeCards(L.level,L.nres||{},today);
  if(L.review)S.hearts=Math.min(5,S.hearts+1);
  save();
  let lentPrize=false;
  if(firstTime&&L.level>300&&L.level<400){const a=lent();if(L.level===301&&a.start==null)a.start=today;
    if(today===lentDay(L.level)&&!a.onTime.includes(L.level))a.onTime.push(L.level);
    if(LENT_IDS.every(i=>S.done.includes(i))&&!a.prized){a.prized=true;lentPrize=true;S.gems+=200}save()}
  let finalFirst=false;if(L.final){S.finals=S.finals||{};const pf=S.finals[L.final];finalFirst=!pf;S.finals[L.final]={best:Math.max(pf?pf.best:0,acc),at:today};save()}
  const trackFinished=firstTime&&trackOf(L.level)&&trackDone(trackOf(L.level));
  const chestTier=finalFirst?'legendary':L.final?null:L.review?null:(L.bonus?'silver':(firstTime?((advPrize||lentPrize)?'legendary':EVENT_CARD[L.level]?'gold':'wood'):null));
  const chestLoot=chestTier?rollLoot(chestTier):null;
  if(chestLoot&&firstTime&&EVENT_CARD[L.level])chestLoot.push({k:'card',c:CHARS.find(c=>c.id===EVENT_CARD[L.level])});
  const look=chestTier?chestLook(chestTier,chestLoot):null;
  const resLine=acc===100?pick(["Flawless! Shepherd-approved.","Perfect! Well done, good and faithful learner."]):acc>=80?pick(["Great work! Your lamp is shining.","So good! That's sticking."]):"You finished! Every lesson makes the Word stick a little more.";
  $('#lesson').innerHTML=`<div class="center">${barley('hop','cheer')}<div class="bubble big">${esc(resLine)}</div>
    <h1>${L.final?'Final Journey complete!':L.review?'Review complete!':L.bonus?'Bonus lesson complete!':'Lesson complete!'}</h1>
    ${L.wrongs===0&&!L.review?'<span class="perfect">Perfect lesson! +5 XP</span>':''}
    <div class="res-tiles">
      <div class="res" style="border-color:var(--gold)"><div class="rh" style="background:var(--gold)">Total XP</div><b class="c-gold" data-count="${xp}">0</b></div>
      <div class="res" style="border-color:var(--primary)"><div class="rh" style="background:var(--primary)">Accuracy</div><b style="color:var(--primary)" data-count="${acc}" data-suf="%">0%</b></div>
      <div class="res ${streakUp?'streak-up':''}" id="stTile" style="border-color:#F08A24"><div class="rh" style="background:#F08A24">Streak</div><b style="color:#F08A24" data-count="${S.streak}" data-suf="${streakUp?' ↑':''}">${Math.max(0,S.streak-(streakUp?1:0))}</b></div>
    </div>
    <div class="goalbar" id="goalbar"><div class="row" style="justify-content:space-between"><span class="label" id="goalLbl">Daily goal</span><b>${Math.min(S.dayXp,S.goal)}/${S.goal} XP</b></div><div class="xpbar"><i id="gbar" style="width:${Math.min(100,goalBefore/S.goal*100)}%"></i></div></div>
    <p class="sub" style="margin:0">${[mult>1.001?`XP × ${mult.toFixed(2)} (${[boosted?'Double XP':'',L.bonus?'Golden Scroll':'',xpMult()>1?'card bonus':''].filter(Boolean).join(' + ')})`:'',
      newVerses.length?`New memory verse: ${newVerses.join(', ')}. It comes back for review tomorrow.`:'',
      L.review?`+1 heart for reviewing (you have ${S.hearts} of 5).`:'' ].filter(Boolean).join('<br>')}</p>
    <div class="list" style="width:100%" id="endbtns"></div></div>`;
  if(firstTime)justDone=L.level;
  SFX.fanfare(); countUp($('#lesson'));
  confetti(undefined,{n:160,spread:16,up:16});
  setTimeout(()=>confetti(undefined,{x:innerWidth*.15,y:innerHeight*.75,n:80,spread:7,up:17,dx:5}),250);
  setTimeout(()=>confetti(undefined,{x:innerWidth*.85,y:innerHeight*.75,n:80,spread:7,up:17,dx:-5}),400);
  if(L.wrongs===0&&!L.review)setTimeout(()=>confetti(['#F3B12B','#FFE38A','#FFFFFF','#BF8409'],{y:innerHeight*.3,n:120,spread:18,up:12,star:true}),700);
  if(streakUp)setTimeout(()=>{const t=$('#stTile');if(!t)return;const r=t.getBoundingClientRect();confetti(['#F08A24','#F3B12B','#EE5D57'],{x:r.left+r.width/2,y:r.top,n:50,spread:7,up:10})},1100);
  setTimeout(()=>{const g=$('#gbar');if(!g)return;g.style.width=Math.min(100,S.dayXp/S.goal*100)+'%';
    if(goalHit)setTimeout(()=>{const gb=$('#goalbar');if(!gb)return;gb.classList.add('done');$('#goalLbl').textContent='Daily goal complete!';SFX.coin();const r=gb.getBoundingClientRect();confetti(['#F3B12B','#FFE38A','#FFFFFF'],{x:r.left+r.width/2,y:r.top,n:90,spread:12,up:11,star:true})},950)},1000);
  // End-of-lesson sequence: results → streak → level up → chest
  const steps=[];
  // the streak now gets its own full-screen celebration the moment it grows (20i-streak-celebrate.js)
  if(lvAfter>lvBefore)steps.push(()=>levelScreen(lvAfter));
  if(advPrize)steps.push(adventPrizeScreen);
  if(lentPrize)steps.push(lentPrizeScreen);
  if(trackFinished)steps.push(()=>finaleScreen(trackOf(L.level)));
  if(advNote)setTimeout(()=>toast(advNote),1800);
  let si=0;
  const bindEnd=()=>{const d=$('#done');d.onclick=()=>{endOverlay();render()};const c=$('#claim');if(c)c.onclick=()=>{endOverlay();openChest(chestTier,()=>render(),chestLoot)}};
  const fillBtns=()=>{const b=$('#endbtns');
    if(si<steps.length){b.innerHTML='<button class="btn block" id="stepgo">Continue</button>';$('#stepgo').onclick=advance}
    else{b.innerHTML=`${look?`<div class="chest-preview">${chestSVG(look)}</div><button class="btn gold block" id="claim">Open your ${CHEST_COLORS[look].name}</button>`:''}<button class="btn ${look?'ghost':''} block" id="done">Continue</button>`;bindEnd()}};
  const advance=()=>{$('#lesson').innerHTML=`<div class="center">${steps[si++]()}<div class="list" style="width:100%" id="endbtns"></div></div>`;fillBtns()};
  fillBtns();
}

function streakScreen(){
  const days=['S','M','T','W','T','F','S'], today=new Date(now()-DAY_START).getDay();
  setTimeout(()=>{const n=$('#bigStreak');if(n){n.textContent=S.streak;n.classList.add('flip')}SFX.fanfare();confetti(['#F08A24','#F3B12B','#EE5D57','#FFE38A'],{y:innerHeight*.3,n:170,spread:16,up:15})},700);
  return `<div class="big-flame">${I.flame}<span id="bigStreak">${S.streak-1}</span></div><h1 style="color:#F08A24">${S.streak}-day streak!</h1>
   <div class="week">${[6,5,4,3,2,1,0].map(k=>{const on=k<S.streak;return `<div class="wd ${on?'on':''} ${k===0?'today':''}"><span>${days[(today-k+7)%7]}</span><i>${on?I.check:''}</i></div>`}).join('')}</div>
   <div class="say-row">${barley('','proud')}<div class="bubble">${esc(pick([`Come back tomorrow to make it ${S.streak+1}!`,'Little by little, day by day. That is how faith grows.','Daily bread, daily Word. See you tomorrow!']))}</div></div>`;
}
function levelScreen(lv){
  setTimeout(()=>{SFX.reveal('legendary');confetti(['#F3B12B','#FFE38A','#FFFFFF','#13A398'],{y:innerHeight*.3,n:200,spread:18,up:16,star:true})},400);
  return `<div class="lvl-badge"><span>LEVEL</span><b>${lv+1}</b></div><h1>Level up!</h1><p class="sub" style="margin:0;font-size:18px">You're now a <b>${LEVEL_N[lv]}</b> · ${LEVEL_STAGE(lv)} stage</p>
   ${(()=>{const r=lvReward(lv);return `<div class="lv-rew"><span>${I.gem}+${r.t} talents</span>${r.scroll?`<span>${I.scroll}Golden Scroll</span>`:''}${r.boost?`<span>${I.bolt}Double XP ×${r.boost}</span>`:''}</div>`})()}
   <div class="say-row">${barley('','cheer')}<div class="bubble">${esc(pick(["From strength to strength (Psalm 84:7)!","Look at you grow!","Growing in wisdom, one lesson at a time."]))}</div></div>`;
}

