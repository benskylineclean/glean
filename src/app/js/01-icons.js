
/* ============ ICONS ============ */
const I = {
  bible:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5z"/><path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3"/><path d="M12 6.5v7M9.5 9h5"/></svg>',
  flame:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12.5 2c.8 3.6-2.8 5.2-2.8 8.6a2.6 2.6 0 0 0 5.2.3c0-.9-.3-1.7-.8-2.6 2.2 1.1 4.4 3.6 4.4 6.4a6.5 6.5 0 0 1-13 0c0-5 5.6-7.3 7-12.7z"/></svg>',
  gem:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12.6" r="10.4" fill="#B97A0C" opacity=".35"/><circle cx="12" cy="12" r="10.4" fill="#B97A0C"/><circle cx="12" cy="12" r="8.9" fill="#F6C445"/><circle cx="12" cy="12" r="7.5" fill="none" stroke="#B97A0C" stroke-width="1.1" stroke-linecap="round" stroke-dasharray="0.01 2.05"/><path d="M6.2 8.6a7 7 0 0 1 4.6-3.4" stroke="#FFF4C8" stroke-width="1.4" stroke-linecap="round" fill="none" opacity=".9"/><path d="M12 17.6V7.4" stroke="#8F5A04" stroke-width="1.3" stroke-linecap="round"/><g fill="#8F5A04"><ellipse cx="12" cy="7" rx="1" ry="1.7"/><ellipse cx="10.4" cy="9.6" rx=".95" ry="1.6" transform="rotate(-35 10.4 9.6)"/><ellipse cx="13.6" cy="9.6" rx=".95" ry="1.6" transform="rotate(35 13.6 9.6)"/><ellipse cx="10.4" cy="12.3" rx=".95" ry="1.6" transform="rotate(-35 10.4 12.3)"/><ellipse cx="13.6" cy="12.3" rx=".95" ry="1.6" transform="rotate(35 13.6 12.3)"/></g></svg>',
  heart:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 21s-8.5-5.4-8.5-11.3A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.5 2.9C20.5 15.6 12 21 12 21z"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.2 1.3-6.6-4.9-4.6 6.6-.8z"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  lock:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 5.5C3 4.7 3.7 4 4.5 4H10a2 2 0 0 1 2 2v14a2.5 2.5 0 0 0-2-1H4.5c-.8 0-1.5-.7-1.5-1.5zM21 5.5c0-.8-.7-1.5-1.5-1.5H14a2 2 0 0 0-2 2v14a2.5 2.5 0 0 1 2-1h5.5c.8 0 1.5-.7 1.5-1.5z"/></svg>',
  repeat:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11V9a4 4 0 0 1 4-4h11m-3-3 3 3-3 3M20 13v2a4 4 0 0 1-4 4H5m3 3-3-3 3-3"/></svg>',
  cards:'<svg viewBox="0 0 24 24" fill="currentColor"><rect x="3" y="5" width="11" height="15" rx="2.5" transform="rotate(-10 8.5 12.5)"/><rect x="10" y="3.5" width="11" height="15" rx="2.5" opacity=".6" transform="rotate(10 15.5 11)"/></svg>',
  trophy:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10v6a5 5 0 0 1-10 0z"/><path d="M7 5H4v2a3 3 0 0 0 3 3M17 5h3v2a3 3 0 0 1-3 3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10.5 13.5h3v3.5h-3zM7.5 18h9v3h-9z"/></svg>',
  user:'<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="4.5"/><path d="M3.5 21a8.5 8.5 0 0 1 17 0z"/></svg>',
  x:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  scroll:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3h11a3 3 0 0 1 3 3v1h-4v11a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3v-1h4V6a3 3 0 0 0-1-3z"/><path d="M10 8h4M10 11.5h4M10 15h3" stroke="#fff" stroke-opacity=".6" stroke-width="1.6"/></svg>',
  bolt:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M13.5 2 4.5 13.5H11L9.5 22l9-11.5H12z"/></svg>',
  down:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" width="16" height="16"><path d="M6 9l6 6 6-6"/></svg>',
  dove:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 13c3 0 5-1 7-4 1.5-2.3 3.5-4 6-4 1.5 0 2.5.8 3 2l2 .5-2 1.2c0 5-4 9.3-10 9.3H4l3-2.5C5 15.5 3.5 14.5 3 13z"/></svg>',
};

/* ============ SOUND (synthesized, no files) ============ */
const SFX=(()=>{
  let ctx;
  const on=()=>{try{return localStorage.getItem('manna-sound')!=='off'}catch(e){return true}};
  function ac(){if(!ctx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;ctx=new C()}if(ctx.state==='suspended')ctx.resume();return ctx}
  function tone(freq,start,dur,type='sine',vol=.16,slide){const c=ac();if(!c)return;const t=c.currentTime+start;const o=c.createOscillator(),g=c.createGain();o.type=type;o.frequency.setValueAtTime(freq,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.03)}
  const play={
    tap:()=>tone(700,0,.05,'triangle',.07),
    correct:()=>{tone(784,0,.12,'triangle');tone(1175,.09,.24,'triangle')},
    wrong:()=>{tone(233,0,.16,'square',.05,180);tone(196,.12,.26,'square',.05,150)},
    combo:n=>{[0,1,2,3].forEach(i=>tone(784*Math.pow(1.19,i)*(1+Math.min(n,15)/40),i*.06,.14,'triangle',.12))},
    thunk:n=>{tone(110+n*45,0,.16,'sine',.35,70);tone(400+n*80,0,.04,'triangle',.06)},
    open:()=>{[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.07,.32,'triangle',.13))},
    coin:()=>{tone(988,0,.08,'square',.045);tone(1319,.07,.22,'square',.045)},
    reveal:r=>{const b={common:587,rare:698,epic:784,legendary:880}[r]||587;tone(b,0,.15,'triangle',.12);tone(b*1.5,.1,.4,'sine',.12);if(r==='epic'||r==='legendary')[1.26,1.5,2,2.52].forEach((m,i)=>tone(b*m,.28+i*.09,.45,'triangle',.09))},
    fanfare:()=>{[[523,0],[659,.12],[784,.24],[1047,.4]].forEach(([f,s])=>tone(f,s,.34,'triangle',.14));tone(1319,.56,.7,'sine',.1)},
    heehaw:()=>{[[0,880,600,.2],[.22,370,240,.32],[.62,880,600,.2],[.84,370,240,.36]].forEach(([s,a,b,d])=>{tone(a,s,d,"sawtooth",.05,b);tone(a*1.5,s,d,"square",.018,b*1.5)})},
  };
  const api={};for(const k in play)api[k]=(...a)=>{if(on())try{play[k](...a)}catch(e){}};
  api.isOn=on;api.set=v=>{try{localStorage.setItem('manna-sound',v?'on':'off')}catch(e){}};
  return api;
})();

/* ============ MASCOT (Barley the donkey) ============ */
const D_INK='#2A2420';
function barleyFace(m){
  const cheeks='<ellipse cx="46" cy="68" rx="6" ry="3.5" fill="#F28B8B" opacity=".7"/><ellipse cx="94" cy="68" rx="6" ry="3.5" fill="#F28B8B" opacity=".7"/>';
  const eye=(x,r,p)=>`<circle cx="${x}" cy="53" r="${r}" fill="#fff" stroke="#3A3440" stroke-width="1.6"/><circle cx="${x+.6}" cy="54.4" r="${p}" fill="#1F1B24"/><circle cx="${x-p*.35}" cy="${54.4-p*.42}" r="${p*.42}" fill="#fff"/><circle cx="${x+p*.45}" cy="${54.4+p*.4}" r="${p*.16}" fill="#fff" opacity=".9"/>`;
  const shut=x=>`<path d="M${x-7} 56q7-9 14 0" stroke="${D_INK}" stroke-width="3.6" fill="none" stroke-linecap="round"/>`;
  const eyes={
    happy:[eye(57,10.2,7.4),eye(83,10.2,7.4)],
    closed:[shut(58),shut(82)],
    big:[eye(57,11.6,8.4),eye(83,11.6,8.4)],
    soft:[eye(57,9.4,6.6)+`<path d="M49 46l12 -4" stroke="${D_INK}" stroke-width="2.6" stroke-linecap="round"/>`,eye(83,9.4,6.6)+`<path d="M91 46l-12 -4" stroke="${D_INK}" stroke-width="2.6" stroke-linecap="round"/>`]
  };
  const teeth='<rect x="65" y="83" width="4.6" height="5" rx="1" fill="#fff"/><rect x="70.4" y="83" width="4.6" height="5" rx="1" fill="#fff"/>';
  const mouth={
    smile:`<path d="M61 83q9 8 18 0" stroke="${D_INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`,
    grin:`<path d="M59 82q11 11 22 0z" fill="#B8434B" stroke="${D_INK}" stroke-width="2.4" stroke-linejoin="round"/>${teeth}`,
    open:`<path d="M57 81q13 19 26 0z" fill="#B8434B" stroke="${D_INK}" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="70" cy="90" rx="6" ry="3.4" fill="#F28B8B"/>${teeth}`,
    o:`<ellipse cx="70" cy="86" rx="5" ry="6" fill="#B8434B" stroke="${D_INK}" stroke-width="2.4"/>`,
    small:`<path d="M65 85q5 4 10 0" stroke="${D_INK}" stroke-width="3" fill="none" stroke-linecap="round"/>`
  };
  const map={happy:['happy','smile'],cheer:['closed','open'],wow:['big','o'],kind:['soft','small'],proud:['closed','grin']};
  const [e,mo]=map[m]||map.happy;
  return `<g class="d-eyes"><g class="d-eye l">${eyes[e][0]}</g><g class="d-eye r">${eyes[e][1]}</g></g>${cheeks}<ellipse cx="62" cy="74" rx="2.6" ry="1.9" fill="${D_INK}" opacity=".7"/><ellipse cx="78" cy="74" rx="2.6" ry="1.9" fill="${D_INK}" opacity=".7"/><g class="d-mouth">${mouth[mo]}</g>`;
}
const dSpark=(x,y,s,d=0)=>`<path class="d-spark" style="animation-delay:${d}s" d="M${x} ${y-s}L${x+s*.3} ${y-s*.3}L${x+s} ${y}L${x+s*.3} ${y+s*.3}L${x} ${y+s}L${x-s*.3} ${y+s*.3}L${x-s} ${y}L${x-s*.3} ${y-s*.3}Z" fill="#F3B12B"/>`;
function barleyExtras(m){
  const hoof=(x,r,side)=>`<g class="d-wave ${side}"><g transform="rotate(${r} ${x} 76)"><rect x="${x-6}" y="62" width="12" height="26" rx="6" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="2"/><rect x="${x-6}" y="60" width="12" height="7" rx="3" fill="var(--d-mane)"/></g></g>`;
  const heart=(x,y,d)=>`<path class="d-heart" style="animation-delay:${d}s" d="M${x} ${y+6}c-7-5-9-8-9-11a4.5 4.5 0 0 1 9-1.5a4.5 4.5 0 0 1 9 1.5c0 3-2 6-9 11z" fill="#EE5D57"/>`;
  const pop=(x1,y1,x2,y2)=>`<path class="d-pop" d="M${x1} ${y1}L${x2} ${y2}" stroke="#F3B12B" stroke-width="3.5" stroke-linecap="round"/>`;
  if(m==='cheer')return hoof(26,-34,'l')+hoof(114,34,'r')+dSpark(14,34,7)+dSpark(128,46,6,.4)+dSpark(118,108,5,.8)+dSpark(20,104,4,.2);
  if(m==='wow')return pop(22,30,30,38)+pop(18,48,28,49)+pop(118,30,110,38)+pop(122,48,112,49)+dSpark(28,14,5)+dSpark(112,12,6,.3);
  if(m==='kind')return heart(112,34,0)+heart(26,44,1);
  if(m==='proud')return dSpark(118,26,8)+dSpark(20,38,5,.5)+dSpark(122,98,4,.9);
  return '';
}
const PRAISE=["Amen to that!","Shepherd-approved!","Look at you go!","Well done, good and faithful learner!","Hee-haw-some!","Sharp as a two-edged sword!","Built on the rock!","Your lamp is shining!","Hay, nice work!","You carried that one!","Stubbornly brilliant!","Even Balaam's donkey couldn't have said it better!","Straight from the donkey's mouth: correct!","You saw that one coming, like a donkey sees angels.","Hee-haw-lelujah!","The disciples would be impressed.","That's a mountain-moving answer!","Wisdom of Solomon, right there.","You're a natural!"];
const VERSE_PRAISE=["Hidden in your heart (Psalm 119:11)!","Word perfect!","That verse is sticking!","Your memory is a treasure chest!","Sweeter than honey (Psalm 19:10)!"];
const COMEBACK=["You turned around on the road! Wiser than Balaam already.","Bounced back! That's the spirit.","Back on track!","Nice recovery!","Like Peter after the rooster: restored!"];
const ONFIRE=["You see what others miss. Very donkey of you.","Keep the fire going!","You're on a roll!","Hot streak! Don't stop now.","Burning bright!"];
const WRONG=["Balaam got it wrong three times in a row, with an angel standing right there. You're fine.","Wrong turn! Happens to prophets too (Numbers 22).","Even a prophet needed a donkey to set him straight. That's what I'm here for.","Close! You'll get it next time.","Every disciple learns by trying.","No worries. I'll bring this one back later.","Peter got things wrong too, and look how he turned out!","Grace for the journey. Keep going!"];
const COMBO_LINES={5:["Five smooth stones, five perfect shots. Goliath doesn't stand a chance!","Five for five! You're on fire."],10:["Ten for ten! Even the commandments stopped at ten.","Ten in a row! The crowd is going wild."],15:["Fifteen in a row! You're unstoppable."],20:["Twenty in a row! That's legendary."]};
const LEVEL_T=Array.from({length:30},(_,i)=>i?Math.round(40*Math.pow(i,1.8)/10)*10:0); // about 17,000 XP to reach level 30: over a year at one lesson a day
const LEVEL_N=['Seeker','Listener','Learner','Student','Believer','Disciple','Follower','Friend','Witness','Messenger','Servant','Encourager','Peacemaker','Light-bearer','Fisher of Men','Steward','Builder','Harvester','Watchman','Shepherd','Teacher','Counselor','Scribe','Elder','Pillar','Sage','Scholar','Defender','Faithful One','Theologian'];
const LEVEL_STAGE=lv=>['Planted','Rooted','Growing','Fruitful','Mature'][Math.min(4,Math.floor(lv/6))]; // Colossians 2:7, John 15:5
const lvReward=lv=>({t:20+10*(lv+1),scroll:(lv+1)%5===0,boost:(lv+1)%10===0?3:0});
function lvl(xp){let i=0;while(i+1<LEVEL_T.length&&xp>=LEVEL_T[i+1])i++;return i}
const todayXp=()=>S.dayXpDay===dayNum(now())?S.dayXp:0;
function ring(p){const C=2*Math.PI*20;return `<svg class="ring" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="20" fill="none" stroke="var(--surface-2)" stroke-width="6"/><circle cx="24" cy="24" r="20" fill="none" stroke="${p>=1?'var(--gold)':'var(--primary)'}" stroke-width="6" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-p)}" transform="rotate(-90 24 24)"/>${p>=1?'<path d="M16 24l5 5 11-11" stroke="var(--gold-d)" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':''}</svg>`}
function homeCard(){
  const lv=lvl(S.xp), lo=LEVEL_T[lv], hi=LEVEL_T[lv+1]??lo, pct=hi>lo?Math.round((S.xp-lo)/(hi-lo)*100):100;
  const g=todayXp(), gp=Math.min(1,g/S.goal), nextL=trackLevels(curTrack()).map(levelOf).find(l=>l&&!S.done.includes(l.id))||LEVELS.find(l=>!S.done.includes(l.id));
  const line=g>=S.goal?pick(["Daily goal done! You're glowing.","Goal smashed! Up for a bonus round?"]):S.lessons===0?"Hi, I'm Barley! Tap START and let's learn together.":nextL?`Ready for “${nextL.title}”? Only ${S.goal-g} XP to your daily goal!`:"You finished the track! Keep your verses fresh with a review.";
  return `<div class="home"><div class="home-l">${barley('mini-hop',g>=S.goal?'cheer':'happy')}<div class="bubble">${esc(line)}</div></div>
   <div class="home-r"><div class="lvl"><span class="label">Level ${lv+1} · ${LEVEL_N[lv]} · ${LEVEL_STAGE(lv)}</span><div class="xpbar"><i style="width:${pct}%"></i></div><small>${hi>lo?`${S.xp-lo} / ${hi-lo} XP to Level ${lv+2}`:'Top level reached'}</small></div>
   <div class="goal">${ring(gp)}<div><b>${g}/${S.goal}</b><small>Daily XP</small></div></div></div></div>`;
}
const dEars=(inner=true)=>`<g class="d-ear l"><g transform="rotate(-12 52 27)"><ellipse cx="52" cy="27" rx="10.5" ry="24" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="2"/>${inner?'<ellipse cx="52" cy="29" rx="5.4" ry="16.5" fill="#F2A9B8"/>':''}</g></g>
  <g class="d-ear r"><g transform="rotate(12 88 27)"><ellipse cx="88" cy="27" rx="10.5" ry="24" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="2"/>${inner?'<ellipse cx="88" cy="29" rx="5.4" ry="16.5" fill="#F2A9B8"/>':''}</g></g>`;
const dMane=`<g class="d-mane"><ellipse cx="62" cy="35" rx="5.5" ry="9" fill="var(--d-mane)" transform="rotate(-24 62 35)"/><ellipse cx="78" cy="35" rx="5.5" ry="9" fill="var(--d-mane)" transform="rotate(24 78 35)"/><ellipse cx="70" cy="32" rx="6" ry="10.5" fill="var(--d-mane)"/><path d="M66 30q12 3 10 16q-3-8-12-10z" fill="var(--d-mane)"/></g>`;
let lastBray=0;
function barley(cls='',mood='happy'){
  const c=cls.split(' ');
  if(mood==='cheer'&&(c.includes('pop-in')||c.includes('hop'))&&Date.now()-lastBray>4000){lastBray=Date.now();setTimeout(()=>SFX.bray?SFX.bray('happy'):SFX.heehaw(),350)}
  const straw=(mood==='happy'||mood==='proud')?`<g class="d-straw"><path d="M80 84Q94 79 110 70" stroke="#D9A43A" stroke-width="2.4" fill="none" stroke-linecap="round"/><ellipse cx="108" cy="70" rx="3.8" ry="1.9" fill="#F3B12B" transform="rotate(-28 108 70)"/><ellipse cx="103" cy="73.5" rx="3.6" ry="1.8" fill="#F3B12B" transform="rotate(-48 103 73.5)"/><ellipse cx="103" cy="69" rx="3.4" ry="1.7" fill="#F3B12B" transform="rotate(-8 103 69)"/><ellipse cx="112" cy="66.5" rx="3.4" ry="1.7" fill="#F3B12B" transform="rotate(-50 112 66.5)"/></g>`:'';
  const hind=(x,k,side)=>`<g class="${k?'d-kick':'d-leg'} lg${x}"><ellipse cx="${side<0?47:93}" cy="117" rx="13" ry="12" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="2"/><ellipse cx="${side<0?41:99}" cy="130" rx="8.5" ry="4.6" fill="var(--d-mane)"/></g>`;
  const front=x=>`<g class="d-leg lg${x}"><rect x="${x}" y="110" width="10" height="21" rx="5" fill="var(--d-hide)" stroke="var(--d-line)" stroke-width="2"/><rect x="${x}" y="125" width="10" height="7" rx="3.2" fill="var(--d-mane)"/></g>`;
  return `<svg class="mascot m-${mood} ${cls}" viewBox="0 0 140 140" aria-hidden="true" style="--bk:${(-Math.random()*4.6).toFixed(2)}s;--d-hide:#9E9AA8;--d-shade:#8A8695;--d-muzzle:#F7EFE3;--d-muzzle-s:#E8DCCD;--d-mane:#4A4652;--d-line:#6E6979;--d-hl:rgba(255,255,255,.32)">
    <ellipse class="d-shadow" cx="70" cy="133" rx="38" ry="5.5" fill="currentColor" opacity=".13"/>
    <g class="d-dust" fill="var(--d-muzzle)" stroke="var(--d-line)" stroke-width="1.2"><circle cx="34" cy="129" r="5"/><circle cx="26" cy="124" r="3"/><circle cx="106" cy="129" r="5"/><circle cx="114" cy="124" r="3"/></g>
    <g class="d-tail"><path d="M48 116q-17 2-20 13" stroke="var(--d-hide)" stroke-width="4.5" fill="none" stroke-linecap="round"/><ellipse cx="26" cy="129" rx="4.6" ry="7" fill="var(--d-mane)" transform="rotate(24 26 129)"/></g>
    ${hind(44,0,-1)}${hind(86,1,1)}
    <ellipse cx="70" cy="106" rx="27" ry="23" fill="var(--d-hide)"/><path d="M84 86A27 23 0 0 1 70 129A22 23 0 0 0 84 86Z" fill="var(--d-shade)"/><ellipse cx="70" cy="106" rx="27" ry="23" fill="none" stroke="var(--d-line)" stroke-width="2"/>
    <ellipse cx="70" cy="109" rx="17" ry="17.5" fill="var(--d-muzzle)"/><path d="M80 95A17 17.5 0 0 1 70 126.5A13 16 0 0 0 80 95Z" fill="var(--d-muzzle-s)"/>
    ${front(57)}${front(73)}
    <g class="d-head">
      ${dEars()}
      <ellipse cx="70" cy="57" rx="35" ry="31" fill="var(--d-hide)"/><path d="M70 26A35 31 0 0 1 70 88A25 31 0 0 0 70 26Z" fill="var(--d-shade)" opacity=".6"/><ellipse cx="70" cy="57" rx="35" ry="31" fill="none" stroke="var(--d-line)" stroke-width="2"/><path d="M42 54Q43 39 56 32" stroke="var(--d-hl)" stroke-width="3.4" fill="none" stroke-linecap="round"/>
      <ellipse cx="70" cy="77" rx="27" ry="15.5" fill="var(--d-muzzle)" stroke="var(--d-line)" stroke-width="1.8"/><path d="M93 69A27 15.5 0 0 1 70 92.5A22 13 0 0 0 93 69Z" fill="var(--d-muzzle-s)"/>
      ${dMane}${barleyFace(mood)}${straw}
    </g>
    ${barleyExtras(mood)}
    <g class="d-shout"><rect x="78" y="0" width="62" height="21" rx="10.5" fill="#F3B12B" stroke="#BF8409" stroke-width="2"/><text x="109" y="15" text-anchor="middle" font-family="Fredoka,Nunito,sans-serif" font-weight="700" font-size="12" fill="#5A3A00">HEE-HAW!</text></g>
  </svg>`;
}

const BARLEY_JOKES=[
 "Fun fact: my great-great-(lots of greats)-grandma once talked a prophet out of a terrible decision. Talking runs in the family.",
 "Balaam's donkey says one sentence in the whole Bible. I'm making up for lost time.",
 "Balaam argued with a talking donkey and didn't even act surprised. Wild times (Numbers 22:29).",
 "Seeing angels before the humans do is kind of a family tradition (Numbers 22:23).",
 "I promise I'll never squash your foot against a wall. Grandma had her reasons (Numbers 22:25).",
 "If I ever lie down in the middle of the road, check for angels. Just saying.",
 "Peter says a donkey \u201crestrained the prophet's madness\u201d (2 Peter 2:16). First donkey life coach in history.",
 "Hee-haw is just donkey for \u201cAmen.\u201d",
 "My family tree: one talking donkey, one Palm Sunday donkey, and me. No pressure.",
 "God opened a donkey's mouth once (Numbers 22:28). He can definitely open your memory for this verse.",
 "Balaam hit his donkey three times. How many times should you give up? Zero.",
 "People say donkeys are stubborn. I prefer \u201cfaithful with strong opinions.\u201d",
 "Grandma's big line: \u201cHave I ever treated you this way before?\u201d Honestly, iconic (Numbers 22:30).",
 "Some donkeys carry kings. Some donkeys save prophets. I carry your streak.",
 "A prophet, a donkey and an angel walk down a road. Only one of them could see clearly. It was the donkey."
];
let jokeBag=[];
function barleyJoke(m){
  if(!jokeBag.length)jokeBag=shuffle(BARLEY_JOKES.slice());
  const t=jokeBag.pop();$$('.joke-pop').forEach(x=>x.remove());
  const r=m.getBoundingClientRect(),j=document.createElement('div');j.className='joke-pop';j.textContent=t;j.dataset.y=scrollY;document.body.appendChild(j);
  const w=Math.min(280,innerWidth-24),x=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2));
  j.style.width=w+'px';j.style.left=x+'px';
  const hb=(($('.top')||{getBoundingClientRect:()=>({bottom:0})}).getBoundingClientRect().bottom||0)+8,below=r.top-j.offsetHeight-10<hb;
  let top=below?r.bottom+10:r.top-j.offsetHeight-10;top=Math.max(hb,Math.min(top,innerHeight-j.offsetHeight-12));j.style.top=top+'px';j.classList.add(below?'below':'above');
  j.style.setProperty('--ax',(r.left+r.width/2-x)+'px');
  j.onclick=()=>j.remove();clearTimeout(barleyJoke.t);barleyJoke.t=setTimeout(()=>j.remove(),5200);
}
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('svg.cf');if(!m)return;m.classList.remove('t-hop');void m.getBoundingClientRect();m.classList.add('t-hop');SFX.tap();setTimeout(()=>m.classList.remove('t-hop'),750)});
/* Barley's antics: tap him for a hee-haw, and he does a random trick every few seconds */
function barleyTrick(m,t){if(!m)return;const all=['t-wink','t-kick','t-ears','t-heehaw','t-tickle'];m.classList.remove(...all);void m.getBoundingClientRect();m.classList.add(t);clearTimeout(m._tt);m._tt=setTimeout(()=>m.classList.remove(t),1100)}
document.addEventListener('click',e=>{const m=e.target.closest&&e.target.closest('svg.mascot');if(!m)return;barleyTrick(m,'t-tickle');SFX.bray?SFX.bray('tap'):SFX.heehaw();barleyJoke(m);const r=m.getBoundingClientRect();confetti(['#ABA49A','#F3EADB','#F3B12B','#F4B8C6'],{x:r.left+r.width/2,y:r.top+r.height*.3,n:28,spread:7,up:7})});
setInterval(()=>{if(document.hidden)return;const ms=[...document.querySelectorAll('svg.mascot')].filter(m=>{const r=m.getBoundingClientRect();return r.width&&r.bottom>0&&r.top<innerHeight});if(!ms.length)return;barleyTrick(ms[Math.floor(Math.random()*ms.length)],pick(['t-wink','t-kick','t-ears','t-heehaw','t-wink','t-kick']))},5200);

/* ============ CHEST ============ */
const CHEST_COLORS = {
  wood:{main:'#B97436',dark:'#6E3D14',trim:'#8E949B',gem:'#E8B54E',name:'Wooden Chest',rank:0},
  silver:{main:'#A3B6C4',dark:'#4E6372',trim:'#E6EEF3',gem:'#2F9BE6',name:'Silver Chest',rank:1},
  gold:{main:'#F3B12B',dark:'#A86F06',trim:'#FFF1C2',gem:'#EE5D57',name:'Golden Chest',rank:2},
  epic:{main:'#7B5CEF',dark:'#3F2399',trim:'#CDBEFF',gem:'#F2ECFF',name:'Amethyst Chest',rank:3},
  legendary:{main:'#F7C640',dark:'#8A5A00',trim:'#6A3FD4',gem:'#E0344A',name:'Legendary Chest',rank:4},
};
// The chest you see matches the best card inside (or the chest's own tier, if that's higher).
function chestLook(tier,loot){
  const best=loot.filter(l=>l.k==='card').reduce((m,l)=>Math.max(m,{common:0,rare:1,epic:3,legendary:4}[l.c.r]),0);
  const r=Math.max(CHEST_COLORS[tier].rank,best);return Object.keys(CHEST_COLORS).find(k=>CHEST_COLORS[k].rank===r);
}
function chestDecor(tier,c){
  const rivet=(x,y)=>`<circle cx="${x}" cy="${y}" r="1.9" fill="${c.dark}" opacity=".75"/>`;
  const gem=(x,y,s,f)=>`<path d="M${x} ${y-s}L${x+s*.75} ${y}L${x} ${y+s}L${x-s*.75} ${y}Z" fill="${f}" stroke="${c.dark}" stroke-width="1.5"/><path d="M${x-s*.25} ${y-s*.45}L${x} ${y-s*.7}" stroke="#fff" stroke-width="1.4" stroke-linecap="round"/>`;
  const spark=(x,y,s)=>`<path class="twinkle" d="M${x} ${y-s}L${x+s*.3} ${y-s*.3}L${x+s} ${y}L${x+s*.3} ${y+s*.3}L${x} ${y+s}L${x-s*.3} ${y+s*.3}L${x-s} ${y}L${x-s*.3} ${y-s*.3}Z" fill="#FFE38A"/>`;
  const d={body:'',front:'',lid:'',extra:''};
  if(tier==='wood'){
    d.body=`<path d="M18 67H102M18 81H102" stroke="${c.dark}" stroke-opacity=".45" stroke-width="2"/><ellipse cx="46" cy="74" rx="4.5" ry="2.5" fill="none" stroke="${c.dark}" stroke-opacity=".45" stroke-width="1.5"/><ellipse cx="73" cy="88" rx="3" ry="1.8" fill="none" stroke="${c.dark}" stroke-opacity=".45" stroke-width="1.5"/>`;
    d.front=`<path d="M16 82v6a8 8 0 0 0 8 8h6v-6h-8v-8z M104 82v6a8 8 0 0 1-8 8h-6v-6h8v-8z" fill="${c.trim}" stroke="${c.dark}" stroke-width="1.5"/>`+rivet(30.5,60)+rivet(30.5,74)+rivet(30.5,88)+rivet(89.5,60)+rivet(89.5,74)+rivet(89.5,88);
    d.lid=`<path d="M20 46Q60 36 100 46" stroke="${c.dark}" stroke-opacity=".4" stroke-width="2" fill="none"/><path d="M62 23c0-7 5-11 11-10-1 6-5 9-11 10z" fill="#4CB872" stroke="#1E6B3E" stroke-width="1.5"/><path d="M60 23c-1-5-5-8-9-7 1 4 4 6 9 7z" fill="#6ACB8B" stroke="#1E6B3E" stroke-width="1.5"/>`;
  } else if(tier==='silver'){
    d.body=[42,50,70,78].map(x=>rivet(x,58)).join('')+`<path d="M40 92L56 70M48 92L64 70" stroke="#fff" stroke-opacity=".35" stroke-width="3" stroke-linecap="round"/>`;
    d.lid=[40,50,70,80].map(x=>rivet(x,x<60?33+Math.abs(60-x)/5:33+Math.abs(60-x)/5)).join('');
  } else if(tier==='gold'){
    d.body=gem(44,78,6,c.gem)+gem(76,78,6,c.gem);
    d.lid=gem(60,32,5,c.gem);
    d.extra=spark(12,44,5)+spark(110,40,6);
  } else if(tier==='epic'){
    d.body=gem(43,80,7,c.gem)+gem(77,80,7,c.gem)+gem(60,86,4.5,c.gem);
    d.lid=gem(46,38,5,c.gem)+gem(74,38,5,c.gem)+`<path d="M52 31Q60 27 68 31" stroke="${c.gem}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
    d.extra=spark(10,40,6)+spark(112,34,7)+spark(108,90,4);
  } else if(tier==='legendary'){
    d.body=gem(43,79,7,c.gem)+gem(77,79,7,c.gem)+gem(60,87,4.5,'#2F9BE6');
    d.lid=`<path d="M43 25L46 8L54 17L60 4L66 17L74 8L77 25Z" fill="#FFD54A" stroke="${c.dark}" stroke-width="2" stroke-linejoin="round"/><circle cx="60" cy="18" r="2.6" fill="${c.gem}"/><circle cx="50" cy="20" r="1.8" fill="#2F9BE6"/><circle cx="70" cy="20" r="1.8" fill="#2F9BE6"/>`;
    d.extra=spark(10,36,7)+spark(112,30,8)+spark(106,92,5)+spark(14,92,4);
  }
  return d;
}
function chestSVG(tier,open=false){
  const c = CHEST_COLORS[tier]; const d=chestDecor(tier,c);
  return `<svg class="chest-svg ${open?'open':''}" viewBox="0 0 120 108" aria-hidden="true">
    <ellipse cx="60" cy="100" rx="44" ry="6" fill="#000" opacity=".18"/>
    <rect x="16" y="52" width="88" height="44" rx="8" fill="${c.main}" stroke="${c.dark}" stroke-width="3.5"/>
    <rect x="16" y="52" width="88" height="10" fill="${c.dark}" opacity=".25"/>${d.body}
    <rect x="26" y="52" width="9" height="44" fill="${c.trim}" stroke="${c.dark}" stroke-width="2"/>
    <rect x="85" y="52" width="9" height="44" fill="${c.trim}" stroke="${c.dark}" stroke-width="2"/>${d.front}
    <g class="lid">
      <path d="M16 56 Q16 22 60 22 Q104 22 104 56 Z" fill="${c.main}" stroke="${c.dark}" stroke-width="3.5" stroke-linejoin="round"/>
      <path d="M26 56 V30 M35 56 V26" stroke="${c.dark}" stroke-width="0"/>
      <path d="M26 56 Q26 31 30.5 28 L35 26.5 Q35 40 35 56 Z" fill="${c.trim}" stroke="${c.dark}" stroke-width="2"/>
      <path d="M94 56 Q94 31 89.5 28 L85 26.5 Q85 40 85 56 Z" fill="${c.trim}" stroke="${c.dark}" stroke-width="2"/>
      <path d="M30 36 Q60 26 90 36" stroke="#fff" stroke-opacity=".35" stroke-width="4" fill="none" stroke-linecap="round"/>
      ${d.lid}
    </g>
    <rect x="51" y="48" width="18" height="18" rx="4" fill="${c.trim}" stroke="${c.dark}" stroke-width="2.5"/>
    ${tier==='wood'?`<circle cx="60" cy="55.5" r="2.6" fill="${c.dark}"/><rect x="58.8" y="56" width="2.4" height="6" rx="1" fill="${c.dark}"/>`:`<path d="M60 51.5L64.5 57L60 62.5L55.5 57Z" fill="${c.gem}" stroke="${c.dark}" stroke-width="1.5"/>`}
    ${d.extra}
  </svg>`;
}

/* ============ CONTENT ============ */
// Verse text: Berean Standard Bible (public domain). Verify every verse against the BSB source before launch.
const VERSES = {
  "Luke 2:11":"Today in the city of David a Savior has been born to you. He is Christ the Lord!",
  "Matthew 4:4":"Man shall not live on bread alone, but on every word that comes from the mouth of God.",
  "Matthew 4:19":"Come, follow Me, and I will make you fishers of men.",
  "Matthew 5:16":"In the same way, let your light shine before men, that they may see your good deeds and glorify your Father in heaven.",
  "John 6:35":"I am the bread of life. Whoever comes to Me will never hunger, and whoever believes in Me will never thirst.",
  "Luke 19:10":"For the Son of Man came to seek and to save the lost.",
  "John 14:6":"I am the way and the truth and the life. No one comes to the Father except through Me.",
  "Luke 22:19":"This is My body, given for you; do this in remembrance of Me.",
  "Mark 10:45":"For even the Son of Man did not come to be served, but to serve, and to give His life as a ransom for many.",
  "John 11:25":"I am the resurrection and the life. Whoever believes in Me will live, even though he dies.",
  "Matthew 28:19":"Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit.",
};
const mc=(q,opts,ex)=>({t:'mc',q,opts,ex});
const tf=(q,ans,ex)=>({t:'tf',q,ans,ex});
const blank=(ref,words,distract)=>({t:'blank',ref,words,distract});
const build=(ref)=>({t:'build',ref});
const typ=(ref)=>({t:'type',ref});
const match=(refs)=>({t:'match',refs});
const persp=(title,intro,views,note)=>({t:'persp',title,intro,views,note});
// Audience tags (see 25-audience.js): who a question is for, how deep it goes, and an optional minimum age.
// Untagged questions count as 'both'; depth is guessed from the question type.
const forKids=x=>({...x,aud:'kid'}), forAdults=x=>({...x,aud:'adult'}), forBoth=x=>({...x,aud:'both'});
const deep=(n,x)=>({...x,depth:n}), minAge=(n,x)=>({...x,minAge:n});

const P_BAPTISM = persp("Who should be baptized, and how?",
 "Christians agree that Jesus commanded baptism (Matthew 28:19). They disagree about who should receive it, how it is done and what it accomplishes.",
 [{name:"Believer's baptism by immersion",held:"Baptists, most non-denominational and Pentecostal churches",home:true,
   why:"Baptism follows a personal profession of faith. Every clear baptism in the New Testament involves someone who has already believed. The Greek word baptizō means to dip or immerse, and going under the water pictures dying, being buried and rising with Christ. Baptism is an act of obedience and a public testimony. It does not save.",
   texts:"Acts 2:41 · Acts 8:36–38 · Romans 6:3–4"},
  {name:"Covenant infant baptism",held:"Presbyterian, Reformed, Methodist and Anglican churches",
   why:"Baptism is the sign of the new covenant, as circumcision was the sign of the old covenant and was given to infants. Whole households were baptized, and Peter says the promise is “for you and your children.” Sprinkling or pouring is accepted.",
   texts:"Colossians 2:11–12 · Acts 2:39 · Acts 16:15, 33"},
  {name:"Baptismal regeneration",held:"Catholic, Orthodox and Lutheran churches (with differences)",
   why:"Baptism is a means of grace through which God washes away sin and gives new birth. Supporters point to being “born of water and the Spirit,” Peter's call to “repent and be baptized... for the forgiveness of your sins,” and “the baptism that now saves you.” Infants are baptized.",
   texts:"John 3:5 · Acts 2:38 · 1 Peter 3:21"}],
 "Baptists answer 1 Peter 3:21 from the rest of the verse: baptism saves “not the removal of dirt from the body, but the pledge of a clear conscience toward God.”");

const P_TRINITY = persp("Is Jesus God?",
 "Every major Christian tradition confesses the Trinity. Some groups that use the Bible reject it. Knowing their reasons helps you answer them.",
 [{name:"The Trinity",held:"Baptists, Catholics, Orthodox, Lutherans, Reformed and other Protestants",home:true,
   why:"There is one God who exists eternally as Father, Son and Holy Spirit. Jesus is fully God and fully man. John says “the Word was God,” Thomas calls Jesus “my God,” and Paul says the fullness of deity lives in Him bodily. The Nicene Creed (AD 325, expanded in 381) states this belief.",
   texts:"Deuteronomy 6:4 · John 1:1 · John 20:28 · Colossians 2:9"},
  {name:"Oneness (modalism)",held:"Oneness Pentecostals, such as the United Pentecostal Church",out:true,
   why:"God is one person who shows Himself in three modes: Father, Son and Spirit. Supporters cite “I and the Father are one.” Historic churches reject this because the Father, Son and Spirit speak to and about each other as distinct persons, as at Jesus' baptism.",
   texts:"John 10:30 · Matthew 3:16–17"},
  {name:"Jesus as a created being",held:"Jehovah's Witnesses (close to the ancient Arian view)",out:true,
   why:"Jesus is God's first creation, a mighty spirit but not Almighty God. Supporters cite “the firstborn over all creation.” Historic churches answer that the next verse says all things were created through Him, so He cannot be one of them. In Scripture “firstborn” can mean rank and inheritance, not birth order.",
   texts:"Colossians 1:15–16 · John 1:3"}],
 "Baptists, Catholics, Orthodox and other Protestants all consider the last two views outside historic Christian belief.");

const P_SUPPER = persp("What happens at the Lord's Supper?",
 "Jesus said, “This is My body.” Christians have understood that sentence in four main ways.",
 [{name:"Memorial",held:"Baptists and many evangelical churches (following Ulrich Zwingli)",home:true,
   why:"The bread and cup are symbols that call Christ's death to mind: “do this in remembrance of Me.” Jesus often spoke in pictures, as when He said “I am the door.” The Supper is an ordinance that proclaims the Lord's death “until He comes.”",
   texts:"Luke 22:19 · John 10:9 · 1 Corinthians 11:26"},
  {name:"Spiritual presence",held:"Presbyterian and Reformed churches (following John Calvin)",
   why:"Christ is truly present, but spiritually rather than physically. By the Holy Spirit, believers who eat in faith are nourished by Christ. Paul calls the cup “a participation in the blood of Christ.”",
   texts:"1 Corinthians 10:16"},
  {name:"Sacramental union",held:"Lutheran churches",
   why:"Christ's true body and blood are present “in, with and under” the bread and wine, which remain bread and wine. Lutherans take “This is My body” at face value and note Paul's warning against eating “in an unworthy manner.”",
   texts:"Matthew 26:26 · 1 Corinthians 11:27"},
  {name:"Transubstantiation",held:"Catholic Church (the Orthodox teach a real change but do not define how)",
   why:"The substance of the bread and wine becomes Christ's body and blood while the appearance stays the same. Catholics cite John 6: “unless you eat the flesh of the Son of Man and drink His blood, you have no life in you.”",
   texts:"John 6:53–56"}],
 "Baptists usually read John 6 as a picture of believing in Christ, since in the same chapter Jesus says “he who believes has eternal life” (John 6:47).");

const P_ATONE = persp("What did the cross accomplish?",
 "Scripture describes the cross from several angles. Traditions differ on which angle sits at the center.",
 [{name:"Penal substitution",held:"Baptists, Reformed churches and most evangelicals",home:true,
   why:"Christ took the penalty our sins deserved, in our place. This satisfies God's justice and shows His love: “He was pierced for our transgressions... and by His stripes we are healed.” Most evangelicals see this as the heart of the cross while also affirming the angles below.",
   texts:"Isaiah 53:5 · Romans 3:25–26 · 2 Corinthians 5:21 · 1 Peter 2:24"},
  {name:"Christus Victor",held:"Early church writers; emphasized by Orthodox churches; affirmed by many others",
   why:"On the cross Christ defeated sin, death and the devil and set captives free. God “disarmed the powers and authorities” and triumphed over them.",
   texts:"Colossians 2:15 · Hebrews 2:14"},
  {name:"Satisfaction",held:"Anselm of Canterbury (1098); shaped Catholic teaching",
   why:"Sin robbed God of the honor He is due. Only someone who is both God and man could repay it, and Christ's death gave God more than enough satisfaction. Penal substitution grew out of this view but focuses on justice and penalty rather than honor.",
   texts:"Hebrews 2:17 · Hebrews 9:26"},
  {name:"Moral influence",held:"Peter Abelard; common in liberal Protestant churches",
   why:"The cross shows God's love so powerfully that it moves us to repent and love Him in return. Baptists and other critics say this is true but incomplete: if no penalty was paid, it is hard to explain why Jesus had to die.",
   texts:"1 John 4:9–10"}],
 "");

const LEVELS = [
 {id:1,title:"The Birth of Jesus",sub:"Bethlehem, shepherds and the Magi",tier:"Foundations",verses:["Luke 2:11"],items:[
  mc("In which town was Jesus born?",["Bethlehem","Nazareth","Jerusalem","Capernaum"],"Luke 2:4–7. The prophet Micah had named Bethlehem as the Messiah's birthplace centuries earlier (Micah 5:2). Jesus grew up in Nazareth."),
  mc("Who came to see Jesus the night He was born, after an angel announced it?",["Shepherds","The Magi (wise men)","King Herod","Temple priests"],"Luke 2:8–20. The Magi came later. Matthew 2:11 says they found the child in a house."),
  blank("Luke 2:11",["Savior","Christ"],["Prophet","King","Messiah"]),
  tf("The Bible says there were three wise men.",false,"Matthew 2 lists three gifts (gold, frankincense and myrrh) but never says how many Magi came. “Three” is a tradition based on the gifts."),
  mc("What does the name “Jesus” (Hebrew Yeshua) mean?",["The LORD saves","God with us","Anointed one","Prince of Peace"],"Matthew 1:21: “you are to give Him the name Jesus, because He will save His people from their sins.” Immanuel means “God with us,” and Christ means “anointed one.”"),
  build("Luke 2:11"),
  mc("Which ruler ordered the killing of the young boys in Bethlehem?",["Herod the Great","Pontius Pilate","Caesar Augustus","Herod Antipas"],"Matthew 2:16. Joseph had already fled to Egypt with Mary and Jesus after a warning in a dream. Herod Antipas, his son, ruled Galilee during Jesus' ministry."),
 ]},
 {id:2,title:"Baptism and Temptation",sub:"The Jordan and the wilderness",tier:"Foundations",verses:["Matthew 4:4"],items:[
  mc("Who baptized Jesus?",["John the Baptist","Peter","John the Apostle","Andrew"],"Matthew 3:13–15. John at first objected, saying he needed to be baptized by Jesus."),
  mc("In which river was Jesus baptized?",["The Jordan","The Nile","The Euphrates","The Kidron"],"Matthew 3:13."),
  mc("At His baptism, what came down on Jesus like a dove?",["The Spirit of God","An angel","A bright star","Fire from heaven"],"Matthew 3:16–17. A voice from heaven said, “This is My beloved Son, in whom I am well pleased!” The Father, Son and Spirit all appear in one scene."),
  mc("How long did Jesus fast in the wilderness before He was tempted?",["40 days and 40 nights","7 days","3 days","12 days"],"Matthew 4:2. It echoes Israel's 40 years in the wilderness. Israel failed its test there; Jesus did not."),
  tf("Jesus answered every temptation by quoting Scripture.",true,"Each answer comes from Deuteronomy (8:3, 6:16 and 6:13)."),
  blank("Matthew 4:4",["bread","word","mouth"],["heart","hand","law"]),
  P_BAPTISM,
  mc("Which passage do Baptists often cite to show that baptism pictures burial and resurrection with Christ?",["Romans 6:3–4","Acts 16:33","John 3:5","Genesis 17:10"],"Romans 6:4: “We were therefore buried with Him through baptism into death, in order that, just as Christ was raised from the dead... we too may walk in newness of life.”"),
 ]},
 {id:3,title:"Calling the Twelve",sub:"Fishermen, a tax collector and a rock",tier:"Foundations",verses:["Matthew 4:19"],items:[
  mc("What did Peter and Andrew do for a living when Jesus called them?",["They were fishermen","They were tax collectors","They were carpenters","They were shepherds"],"Matthew 4:18."),
  build("Matthew 4:19"),
  mc("Which disciple was a tax collector before following Jesus?",["Matthew","Thomas","Philip","Andrew"],"Matthew 9:9. Mark and Luke call him Levi."),
  tf("Peter's original name was Simon.",true,"Jesus named him Cephas (Aramaic) or Peter (Greek). Both mean “rock” (John 1:42)."),
  mc("How many apostles did Jesus choose?",["12","7","70","3"],"Mark 3:14–19. The number echoes the twelve tribes of Israel."),
  mc("Which two brothers did Jesus nickname “Sons of Thunder”?",["James and John","Peter and Andrew","Philip and Bartholomew","Thomas and Matthew"],"Mark 3:17."),
  match(["Luke 2:11","Matthew 4:4","Matthew 4:19"]),
  blank("Matthew 4:19",["follow","fishers"],["serve","teachers","lead"]),
 ]},
 {id:4,title:"The Sermon on the Mount",sub:"Beatitudes, salt and light",tier:"Foundations",verses:["Matthew 5:16"],items:[
  mc("The Beatitudes begin, “Blessed are the ___ in spirit.”",["poor","pure","meek","strong"],"Matthew 5:3: “Blessed are the poor in spirit, for theirs is the kingdom of heaven.”"),
  mc("Jesus called His followers the salt of the earth and the ___ of the world.",["light","hope","bread","rock"],"Matthew 5:13–14."),
  blank("Matthew 5:16",["light","deeds","glorify"],["words","fear","praise"]),
  tf("The Lord's Prayer is part of the Sermon on the Mount.",true,"Matthew 6:9–13. Luke records a shorter version in a different setting (Luke 11:2–4)."),
  mc("Which of these is the “Golden Rule”?",["Do to others as you would have them do to you","Love your neighbor if they love you first","Forgive others seven times","Give a tenth of everything"],"Matthew 7:12. Jesus says this “is the essence of the Law and the Prophets.”"),
  mc("The wise man built his house on...",["the rock","the sand","a hill","the riverbank"],"Matthew 7:24–27. The wise builder is the one who hears Jesus' words and puts them into practice."),
  build("Matthew 5:16"),
  mc("When Jesus says, “You have heard that it was said... but I tell you,” what is He doing?",["Taking the law to the heart, not only outward actions","Abolishing the Old Testament law","Adding new ritual rules","Disagreeing with Moses"],"Matthew 5:17: He came “not to abolish them, but to fulfill them.” He shows that anger and lust break the law's intent, not only murder and adultery (5:21–28)."),
 ]},
 {id:5,title:"Miracles and Signs",sub:"Water to wine, loaves and fish",tier:"Deeper",verses:["John 6:35"],items:[
  mc("In John's Gospel, what was Jesus' first sign?",["Turning water into wine at Cana","Healing a blind man","Walking on water","Feeding the 5,000"],"John 2:1–11."),
  mc("After Jesus fed the 5,000, how many baskets of leftovers were gathered?",["Twelve","Two","Five","Seven"],"John 6:13. The meal began with five barley loaves and two small fish (John 6:9)."),
  tf("Apart from the resurrection, the feeding of the 5,000 is the only miracle recorded in all four Gospels.",true,"Matthew 14, Mark 6, Luke 9 and John 6."),
  blank("John 6:35",["bread","hunger","thirst"],["water","light","die"]),
  mc("Who walked on the water toward Jesus before he began to sink?",["Peter","John","Thomas","Andrew"],"Matthew 14:28–31."),
  mc("How long had Lazarus been in the tomb when Jesus raised him?",["Four days","One day","Three days","A week"],"John 11:17, 39."),
  mc("Why does John call Jesus' miracles “signs”?",["They point to who Jesus is, so people will believe","They were symbolic and did not really happen","They were signals to the Roman authorities","They were rarer than in the other Gospels"],"John 20:31: “these are written so that you may believe that Jesus is the Christ, the Son of God.”"),
  build("John 6:35"),
 ]},
 {id:6,title:"Parables and the Lost",sub:"Sheep, a son and a Samaritan",tier:"Deeper",verses:["Luke 19:10"],items:[
  mc("What is a parable?",["A short story from everyday life that teaches a spiritual truth","A historical report","A prophecy about the end times","A song of praise"],"Jesus used farms, coins, sheep and families to teach about the kingdom of God."),
  mc("In the parable of the lost sheep, how many sheep does the shepherd leave to find the lost one?",["99","9","49","11"],"Luke 15:4."),
  mc("The prodigal son became so poor that he was sent to feed...",["pigs","goats","camels","sheep"],"Luke 15:15–16. For a Jewish listener, feeding pigs was about as low as anyone could fall."),
  mc("The parable of the Good Samaritan answers which question?",["“Who is my neighbor?”","“How often should I forgive?”","“Who is the greatest?”","“When will the end come?”"],"Luke 10:29. Jews and Samaritans were bitter rivals, so a Samaritan hero shocked the listeners."),
  tf("Zacchaeus climbed a tree to see Jesus because he was short.",true,"Luke 19:3–4."),
  build("Luke 19:10"),
  mc("According to Matthew 13:10–15, why did Jesus often teach in parables?",["To reveal truth to willing hearts while hiding it from hardened ones","To make His teaching easy for everyone to understand","Because Roman law stopped Him speaking openly","To entertain the crowds"],"Jesus quotes Isaiah 6:9–10. Parables drew followers in and left the hard-hearted outside."),
  match(["Matthew 5:16","John 6:35","Luke 19:10"]),
 ]},
 {id:7,title:"“I Am”: Who Is Jesus?",sub:"The seven sayings in John",tier:"Deeper",verses:["John 14:6"],items:[
  mc("Which of these is NOT one of the seven “I am” sayings in John?",["“I am the King of the Jews”","“I am the bread of life”","“I am the good shepherd”","“I am the true vine”"],"The seven are the bread of life, the light of the world, the gate, the good shepherd, the resurrection and the life, the way and the truth and the life, and the true vine."),
  blank("John 14:6",["way","truth","life"],["door","light","word"]),
  mc("In John 8:58 Jesus said, “Before Abraham was born, I am!” Why did the crowd pick up stones?",["They heard Him claim God's own name","He insulted Abraham","He broke the Sabbath","He claimed to be a prophet"],"God revealed His name to Moses as “I AM” (Exodus 3:14). The crowd understood Jesus to be claiming to be God, which they took as blasphemy."),
  P_TRINITY,
  mc("Which disciple, seeing the risen Jesus, said “My Lord and my God!”?",["Thomas","Peter","Nathanael","Philip"],"John 20:28. Jesus accepted the worship instead of correcting him."),
  mc("What does the good shepherd do for the sheep?",["Lays down His life for them","Counts them every night","Sells the weakest","Leads them to the city"],"John 10:11."),
  typ("John 14:6"),
 ]},
 {id:8,title:"The Last Supper",sub:"Passover, a towel and a cup",tier:"Theologian",verses:["Luke 22:19"],items:[
  mc("Which feast were Jesus and the disciples celebrating at the Last Supper?",["Passover","Pentecost","Tabernacles","Purim"],"Luke 22:7–15. Passover remembered the lamb whose blood protected Israel in Egypt (Exodus 12)."),
  mc("What did Jesus do for the disciples during the meal in John 13?",["Washed their feet","Anointed their heads with oil","Gave each a coin","Read from Isaiah"],"John 13:4–15. He told them to serve one another in the same way."),
  mc("How much was Judas paid to betray Jesus?",["30 pieces of silver","10 gold coins","100 denarii","A field"],"Matthew 26:15. The amount echoes Zechariah 11:12–13."),
  blank("Luke 22:19",["body","remembrance"],["blood","honor","memory"]),
  P_SUPPER,
  mc("Which view of the Lord's Supper do most Baptists hold?",["Memorial: the bread and cup are symbols that help us remember","Transubstantiation","Sacramental union","None; Baptists do not observe it"],"Baptists call the Supper an ordinance: a command to obey in remembrance, not a means of saving grace."),
  mc("“This cup is the new covenant in My blood” (Luke 22:20) fulfills a promise made through which prophet?",["Jeremiah","Jonah","Elijah","Amos"],"Jeremiah 31:31–34 promised a new covenant in which God would write His law on hearts and forgive sin."),
  tf("Jesus predicted that Peter would deny Him three times.",true,"Luke 22:34. It happened that same night (Luke 22:54–62)."),
 ]},
 {id:9,title:"The Cross",sub:"Golgotha and “It is finished”",tier:"Theologian",verses:["Mark 10:45"],items:[
  mc("Which Roman governor sentenced Jesus to be crucified?",["Pontius Pilate","Herod Antipas","Caiaphas","Tiberius Caesar"],"Matthew 27:24–26. Caiaphas was the high priest. Herod Antipas questioned Jesus and sent Him back to Pilate (Luke 23:6–12)."),
  mc("Who was made to carry Jesus' cross?",["Simon of Cyrene","Joseph of Arimathea","Simon Peter","Barabbas"],"Mark 15:21."),
  mc("What does “Golgotha” mean?",["Place of the Skull","Hill of Olives","Garden of Sorrow","City of David"],"Matthew 27:33."),
  tf("When Jesus died, the temple curtain was torn from top to bottom.",true,"Matthew 27:51. Hebrews 10:19–20 connects this to believers' new access to God through Christ."),
  build("Mark 10:45"),
  P_ATONE,
  mc("2 Corinthians 5:21 says God made Him who knew no sin to be sin on our behalf. Which view does this verse support most directly?",["Penal substitution","Moral influence","Christus Victor","None of them"],"Christ stood in our place and bore our sin, “so that in Him we might become the righteousness of God.”"),
  mc("Jesus' cry “It is finished” (John 19:30) is one Greek word. Which one?",["Tetelestai","Hosanna","Maranatha","Abba"],"Tetelestai was used of tasks completed and debts paid. Hosanna means “save, please,” Maranatha means “Come, Lord,” and Abba is Aramaic for “Father.”"),
 ]},
 {id:10,title:"Risen!",sub:"The empty tomb and the Great Commission",tier:"Theologian",verses:["John 11:25","Matthew 28:19"],items:[
  mc("Who was the first person to see the risen Jesus?",["Mary Magdalene","Peter","John","Mary, His mother"],"John 20:11–18 and Mark 16:9."),
  mc("On which day did Jesus rise?",["The first day of the week (Sunday)","The Sabbath (Saturday)","Friday","Seven days after the crucifixion"],"Matthew 28:1. This is why Christians have gathered on Sunday, “the Lord's Day,” since the early church."),
  blank("John 11:25",["resurrection","life","believes"],["light","way","follows"]),
  mc("According to 1 Corinthians 15:6, the risen Jesus appeared to more than how many people at once?",["500","120","70","12"],"Paul adds that most of them were still alive, so his readers could go and ask them."),
  mc("Paul writes that if Christ has not been raised, then...",["your faith is futile and you are still in your sins","His teaching is still worth following","He was still a great prophet","the Old Testament is false"],"1 Corinthians 15:17. The resurrection is the center of the faith, not an optional extra."),
  build("Matthew 28:19"),
  mc("What are the main commands of the Great Commission in Matthew 28:19–20?",["Make disciples, baptize them and teach them to obey","Build churches, appoint elders and collect offerings","Pray, fast and give","Go to Jerusalem and wait"],"Jesus adds a promise: “And surely I am with you always, even to the end of the age.”"),
  match(["John 14:6","Mark 10:45","John 11:25","Matthew 28:19"]),
 ]},
];
// In-depth explanations, keyed by question text. `nots` explains each wrong option, in the same order as the options above.
const DEEP = {
 "In which town was Jesus born?":{ex:"Luke 2:1–7 explains that Caesar Augustus ordered a census, so Joseph traveled from Nazareth to Bethlehem, his ancestral town as a descendant of King David. Mary gave birth there and laid Jesus in a manger. Seven centuries earlier, Micah 5:2 had foretold that a ruler of Israel would come from Bethlehem, and Matthew 2:5–6 quotes that prophecy. Bethlehem means “house of bread,” a fitting birthplace for the one who would call Himself the bread of life (John 6:35).",
  nots:["Nazareth is where Jesus grew up (Luke 2:39–40), which is why He was called “Jesus of Nazareth.” He was not born there.","Jerusalem is about six miles north of Bethlehem. Jesus was presented at the temple there as a baby (Luke 2:22), but He was born in Bethlehem.","Capernaum, on the Sea of Galilee, became Jesus' home base during His adult ministry (Matthew 4:13)."]},
 "Who came to see Jesus the night He was born, after an angel announced it?":{ex:"Luke 2:8–20 says an angel appeared to shepherds keeping watch over their flocks at night and announced that a Savior had been born. They hurried to Bethlehem, found the baby in a manger, and spread the news. Shepherds were ordinary, low-status workers. God announcing the birth to them first fits a theme Luke returns to often: good news for the humble and overlooked.",
  nots:["The Magi came later. Matthew 2:11 says they found “the child” in a “house,” and Herod's order to kill boys up to two years old (Matthew 2:16) suggests Jesus may have been as old as a toddler.","Herod never visited. He pretended he wanted to worship the child but plotted to kill Him (Matthew 2:8, 16).","No priests came to the birth. Simeon and Anna met Jesus at the temple about 40 days later (Luke 2:22–38)."]},
 "The Bible says there were three wise men.":{ex:"Matthew 2:1–12 calls them Magi “from the east,” probably scholar-astrologers from Persia or Babylon. The text lists three gifts: gold, frankincense and myrrh. Because there were three gifts, tradition settled on three men, and later legends even named them Caspar, Melchior and Balthasar. But Matthew never gives a number. Many interpreters see meaning in the gifts themselves: gold for a king, frankincense for worship and myrrh for burial."},
 "What does the name “Jesus” (Hebrew Yeshua) mean?":{ex:"Jesus is the Greek form of the Hebrew name Yeshua (Joshua), meaning “the LORD saves.” The angel told Joseph to give Him this name “because He will save His people from their sins” (Matthew 1:21). The name was common at the time, but for Jesus it describes exactly what He came to do.",
  nots:["“God with us” is the meaning of Immanuel, a title Matthew applies to Jesus from Isaiah 7:14 (Matthew 1:23). It describes who He is, but it is not what the name Jesus means.","“Anointed one” is what Christ (Greek) and Messiah (Hebrew) mean. Christ is a title, not Jesus' last name.","“Prince of Peace” is one of the royal titles in Isaiah 9:6, which Christians apply to Jesus. It is not the meaning of His name."]},
 "Which ruler ordered the killing of the young boys in Bethlehem?":{ex:"Matthew 2:16 says Herod the Great, furious that the Magi had not reported back, ordered all boys two years old and under in and around Bethlehem to be killed. This fits what history records of Herod, who killed several members of his own family to protect his throne. An angel had already warned Joseph in a dream, and the family fled to Egypt (Matthew 2:13–15).",
  nots:["Pontius Pilate was the Roman governor about 30 years later who sentenced Jesus to be crucified.","Caesar Augustus was the Roman emperor whose census brought Joseph to Bethlehem (Luke 2:1). He did not order the killing.","Herod Antipas was Herod the Great's son. He ruled Galilee during Jesus' adult ministry and had John the Baptist beheaded (Mark 6:14–29)."]},
 "Who baptized Jesus?":{ex:"John the Baptist was preaching repentance and baptizing in the Jordan River (Matthew 3:1–6). When Jesus came, John objected: “I need to be baptized by You.” Jesus answered that it was fitting “to fulfill all righteousness” (Matthew 3:15). Jesus had no sin to repent of, so most interpreters see His baptism as Him identifying with sinners and beginning His public ministry.",
  nots:["Peter had not met Jesus yet. He became a disciple after Jesus' baptism (John 1:40–42).","This is a different John. John the Apostle was a fisherman and one of the Twelve. John the Baptist was Jesus' relative (Luke 1:36) and the prophet who prepared His way.","Andrew was first a disciple of John the Baptist and then followed Jesus (John 1:35–40). He did not baptize Jesus."]},
 "In which river was Jesus baptized?":{ex:"The Jordan runs from the Sea of Galilee down to the Dead Sea, and it is full of meaning in Israel's story. Israel crossed it to enter the promised land under Joshua (Joshua 3), and Naaman was healed by washing in it (2 Kings 5). John baptized people in the Jordan as they confessed their sins (Matthew 3:5–6).",
  nots:["The Nile is in Egypt. Jesus was taken to Egypt as a child but was baptized in Israel.","The Euphrates is in Mesopotamia (modern Iraq), near ancient Babylon.","The Kidron is a small valley stream outside Jerusalem. Jesus crossed it on the night He was arrested (John 18:1)."]},
 "At His baptism, what came down on Jesus like a dove?":{ex:"Matthew 3:16–17 says the heavens opened and Jesus saw the Spirit of God descending like a dove and resting on Him. Then the Father's voice said, “This is My beloved Son, in whom I am well pleased!” It is one of the clearest pictures of the Trinity in Scripture: the Son is baptized, the Spirit descends and the Father speaks. Many see an echo of the dove that returned to Noah after the flood, a sign of new beginnings.",
  nots:["No angel appears in the baptism accounts. Angels came and served Jesus after His temptation (Matthew 4:11).","The star belongs to the birth story, where it guided the Magi (Matthew 2:9).","John said the one coming after him would baptize “with the Holy Spirit and with fire” (Matthew 3:11), but no fire fell at Jesus' baptism."]},
 "How long did Jesus fast in the wilderness before He was tempted?":{ex:"Matthew 4:1–2 says the Spirit led Jesus into the wilderness, where He fasted 40 days and 40 nights before the devil tempted Him. The number connects to Israel's 40 years in the wilderness and to Moses, who fasted 40 days on Mount Sinai (Exodus 34:28). Israel was tested in the wilderness and failed; Jesus was tested and stayed faithful, succeeding where God's people had fallen.",
  nots:["Seven is an important number in the Bible, but the text says 40 days.","Three days connects to Jonah and the resurrection, not the wilderness fast.","Twelve connects to the tribes of Israel and the apostles, not the fast."]},
 "Jesus answered every temptation by quoting Scripture.":{ex:"Each time, Jesus answered “It is written” and quoted Deuteronomy: 8:3 about bread, 6:16 about testing God and 6:13 about worship. These verses come from Moses' words to Israel about their own wilderness testing. Jesus shows how to resist temptation: with God's Word, understood in context. Notice that the devil also quoted Scripture (Psalm 91:11–12 in Matthew 4:6), but twisted it."},
 "Which passage do Baptists often cite to show that baptism pictures burial and resurrection with Christ?":{ex:"Romans 6:3–4 says believers were “buried with Him through baptism into death” so that, just as Christ was raised, “we too may walk in newness of life.” Baptists see immersion as the clearest picture of this: going under the water pictures burial with Christ, and coming up pictures rising to new life. It is one reason Baptists baptize by immersion rather than sprinkling.",
  nots:["Acts 16:33 records the Philippian jailer and his household being baptized. Churches that baptize infants often cite it as an example of household baptism.","John 3:5 (“born of water and the Spirit”) is cited by traditions that see baptism as a means of new birth. Baptists usually read “water” as cleansing or natural birth, not baptism.","Genesis 17:10 is God's command of circumcision to Abraham. Churches that baptize infants connect it to baptism through Colossians 2:11–12."]},
 "What did Peter and Andrew do for a living when Jesus called them?":{ex:"Matthew 4:18 says Jesus saw Simon (Peter) and his brother Andrew casting a net into the Sea of Galilee, “for they were fishermen.” James and John were nearby, mending nets with their father Zebedee (4:21). Jesus called ordinary working men, not religious scholars, and they left their nets at once.",
  nots:["Matthew was the tax collector (Matthew 9:9).","Jesus Himself worked as a carpenter or builder, like Joseph (Mark 6:3; Matthew 13:55).","Shepherds appear in the birth story (Luke 2). Peter and Andrew fished."]},
 "Which disciple was a tax collector before following Jesus?":{ex:"Matthew 9:9 says Jesus saw Matthew sitting at the tax booth and said, “Follow Me,” and he got up and followed. Tax collectors worked for Rome and often overcharged, so Jews saw them as traitors and sinners. When the Pharisees complained that Jesus ate with such people, He said, “It is not the healthy who need a doctor, but the sick” (Matthew 9:12).",
  nots:["Thomas is best known for doubting the resurrection (John 20:24–29). His job is not recorded.","Philip came from Bethsaida, the same town as Peter and Andrew (John 1:44). His job is not recorded.","Andrew was a fisherman (Matthew 4:18)."]},
 "Peter's original name was Simon.":{ex:"In John 1:42 Jesus looked at Simon and said, “You will be called Cephas” (which means Peter). Cephas is Aramaic and Petros is Greek; both mean “rock.” Later, after Peter confessed Jesus as the Christ, Jesus said, “on this rock I will build My church” (Matthew 16:18). Traditions read that differently: Catholics see Peter himself as the foundation of the papacy, while many Protestants, including Baptists, see the rock as Peter's confession of faith in Christ."},
 "How many apostles did Jesus choose?":{ex:"Mark 3:14–19 lists the twelve Jesus appointed “to be with Him” and to send out to preach. Twelve mirrors the twelve tribes of Israel, signaling that Jesus was gathering a renewed people of God around Himself. After Judas died, the apostles chose Matthias to keep the number at twelve (Acts 1:26).",
  nots:["Seven men were later chosen to serve the early church in Acts 6. They are often seen as the first deacons.","Jesus sent out seventy (or seventy-two, depending on the manuscript) other followers on a mission in Luke 10:1.","Peter, James and John were an inner circle of three, present at moments like the Transfiguration (Mark 9:2)."]},
 "Which two brothers did Jesus nickname “Sons of Thunder”?":{ex:"Mark 3:17 says Jesus named James and John “Boanerges,” meaning “Sons of Thunder.” It probably describes their fiery temperament: in Luke 9:54 they asked whether to call down fire from heaven on a Samaritan village that rejected Jesus. John later became known for writing about love (1 John 4:7–8), a picture of how Jesus changes people.",
  nots:["Peter and Andrew were brothers too, but Peter's nickname was “rock.”","Philip and Bartholomew (often identified with Nathanael) were not brothers and have no recorded nicknames.","Thomas was called Didymus, “the Twin” (John 11:16), but he and Matthew were not brothers."]},
 "The Beatitudes begin, “Blessed are the ___ in spirit.”":{ex:"Matthew 5:3 opens the Beatitudes: “Blessed are the poor in spirit, for theirs is the kingdom of heaven.” Being poor in spirit means recognizing your spiritual need: knowing you bring nothing to God on your own. Jesus starts here because entering the kingdom begins with humility, not achievement. The Beatitudes turn the world's values upside down.",
  nots:["“Blessed are the pure in heart” is the sixth Beatitude (5:8).","“Blessed are the meek” is the third Beatitude (5:5).","No Beatitude blesses the strong. Jesus blesses the humble, the mourning and the persecuted."]},
 "Jesus called His followers the salt of the earth and the ___ of the world.":{ex:"Matthew 5:13–14: “You are the salt of the earth... You are the light of the world.” Salt preserved food and added flavor; light shows the way. Jesus says His followers will make a visible difference. He also calls Himself “the light of the world” (John 8:12), so believers shine by reflecting Him, like the moon reflects the sun.",
  nots:["Hope is a key Christian theme, but this verse says light.","Jesus calls Himself the bread of life (John 6:35), but not here.","The rock appears at the end of the sermon as the foundation of the wise builder's house (7:24)."]},
 "The Lord's Prayer is part of the Sermon on the Mount.":{ex:"Matthew 6:9–13 sits in the middle of the Sermon on the Mount, where Jesus teaches about praying without showing off. It moves from God's name, kingdom and will to our daily bread, forgiveness and protection from temptation. The familiar ending, “For Yours is the kingdom and the power and the glory forever,” is not in the oldest manuscripts, which is why many Bibles put it in a footnote."},
 "Which of these is the “Golden Rule”?":{ex:"Matthew 7:12: “In everything, then, do to others as you would have them do to you. For this is the essence of the Law and the Prophets.” Other ancient teachers taught a negative version: don't do to others what you wouldn't want done to you. Jesus states it positively, as an active duty to do good, not only to avoid harm.",
  nots:["Jesus taught the opposite: love even your enemies (Matthew 5:44).","When Peter suggested forgiving seven times, Jesus said seventy-seven times (Matthew 18:22), meaning forgiveness without limit.","Tithing comes from the Old Testament (Malachi 3:10). Jesus mentions it (Matthew 23:23), but it is not the Golden Rule."]},
 "The wise man built his house on...":{ex:"Matthew 7:24–27 ends the sermon with two builders. Both houses faced the same storm; the difference was the foundation. The wise man is the one who hears Jesus' words and puts them into practice. Knowing Jesus' teaching is not enough. Obeying it is what holds when trouble comes.",
  nots:["The foolish man built on sand, and his house fell with a great crash.","A city on a hill appears earlier in the sermon (5:14), but the wise builder's foundation was rock.","A riverbank is not in the parable. Luke's version says the wise builder dug deep and laid the foundation on rock (Luke 6:48)."]},
 "When Jesus says, “You have heard that it was said... but I tell you,” what is He doing?":{ex:"In Matthew 5:17 Jesus says He came “not to abolish the Law or the Prophets... but to fulfill them.” In six contrasts (5:21–48) He shows the law's deeper intent: anger is murder at heart, lust is adultery at heart, and love must reach even enemies. He is not adding rules but showing that God cares about the heart. It also shows His authority: He speaks as the one who gave the law.",
  nots:["Jesus explicitly denies this in Matthew 5:17–18.","Jesus actually criticized man-made rules that buried God's commands (Matthew 15:1–9).","Jesus contrasts how the law had been taught (“you have heard”), not Moses himself. He says not the smallest stroke of the law will pass away (5:18)."]},
 "In John's Gospel, what was Jesus' first sign?":{ex:"John 2:1–11: at a wedding in Cana the wine ran out, and Jesus turned six large stone jars of water, about 120 to 180 gallons, into excellent wine. John says this “first of His signs... revealed His glory, and His disciples believed in Him.” Running out of wine would have shamed the family, so Jesus' first sign was an act of kindness at a celebration.",
  nots:["Healing the man born blind is John's sixth sign (John 9).","Walking on water comes in John 6, right after the feeding of the 5,000.","The feeding of the 5,000 is in John 6, later in His ministry."]},
 "After Jesus fed the 5,000, how many baskets of leftovers were gathered?":{ex:"John 6:9–13: a boy had five barley loaves and two small fish. Jesus gave thanks, fed about 5,000 men plus women and children (Matthew 14:21), and the leftovers filled twelve baskets. Twelve may symbolize the twelve tribes of Israel: abundance for all God's people. The next day Jesus said, “I am the bread of life.”",
  nots:["Two is the number of fish.","Five is the number of loaves.","Seven baskets were left over at a different miracle, the feeding of the 4,000 (Mark 8:8)."]},
 "Apart from the resurrection, the feeding of the 5,000 is the only miracle recorded in all four Gospels.":{ex:"It appears in Matthew 14:13–21, Mark 6:30–44, Luke 9:10–17 and John 6:1–14. Its place in every Gospel shows how important the early church considered it. John links it to Jesus' teaching that He is the bread of life, and many see an echo of God feeding Israel with manna in the wilderness."},
 "Who walked on the water toward Jesus before he began to sink?":{ex:"Matthew 14:28–31: Peter said, “Lord, if it is You, command me to come to You on the water.” He walked toward Jesus, but when he saw the wind he became afraid and began to sink. Jesus caught him and said, “You of little faith, why did you doubt?” The story pictures faith: Peter stood while his eyes were on Jesus.",
  nots:["John was in the boat but did not walk on the water.","Thomas is known for doubting the resurrection, not for sinking.","Andrew was probably in the boat too, but only Peter stepped out."]},
 "How long had Lazarus been in the tomb when Jesus raised him?":{ex:"John 11:17 says Lazarus had been in the tomb four days, and Martha warned that there would be a smell (11:39). Some later Jewish writings held that the soul stayed near the body for three days, so a fourth day left no doubt he was truly dead. Jesus had delayed on purpose so that God would be glorified (11:4–6). Then He called, “Lazarus, come out!”",
  nots:["Jesus waited two more days after hearing Lazarus was sick (11:6), but Lazarus had been buried four days when He arrived.","Three days is when Jesus Himself rose.","The text says four days, not a week."]},
 "Why does John call Jesus' miracles “signs”?":{ex:"John 20:30–31 explains the purpose of his Gospel: Jesus did many other signs, “but these are written so that you may believe that Jesus is the Christ, the Son of God, and that by believing you may have life in His name.” John chose seven signs, each pointing to who Jesus is: He brings joy (the wine), gives life (the healings), satisfies (the bread) and conquers death (Lazarus).",
  nots:["John presents them as real events with witnesses, such as the servants at Cana and the crowd at Lazarus' tomb.","The signs were for anyone who saw them. They had nothing to do with signaling Rome.","John records fewer miracles than the other Gospels, but that is not why he calls them signs."]},
 "What is a parable?":{ex:"A parable compares something familiar, like seeds, coins or a lost sheep, to a truth about God's kingdom. Jesus told dozens of them, usually with one main point and often a surprising twist that challenged listeners. A parable is not meant as a news report; it is a story designed to make you think and respond.",
  nots:["Some parables feel realistic, but they are illustrations, not reports of events.","A few parables touch on the end times (Matthew 25), but that is not what makes something a parable.","That describes a psalm or hymn."]},
 "In the parable of the lost sheep, how many sheep does the shepherd leave to find the lost one?":{ex:"Luke 15:4–7: a shepherd with 100 sheep leaves the 99 to search for the one that's lost, then carries it home rejoicing. Jesus told it when Pharisees complained that He welcomed sinners (15:1–2). The point: “there will be more joy in heaven over one sinner who repents than over ninety-nine righteous ones who do not need repentance.”",
  nots:["Nine belongs to the next parable in the same chapter: a woman with ten coins loses one and searches for it (Luke 15:8).","The shepherd had 100 sheep and left 99.","The shepherd had 100 sheep and left 99."]},
 "The prodigal son became so poor that he was sent to feed...":{ex:"Luke 15:13–16: the younger son wasted his inheritance, a famine came, and he took a job feeding pigs, so hungry he longed to eat their food. Pigs were unclean under Jewish law, so this was total disgrace. Yet the father ran to meet him when he came home. The father pictures God's eager welcome, and the resentful older brother pictures the Pharisees.",
  nots:["Goats appear in the older brother's complaint: “you never gave me even a young goat” (15:29).","Camels appear in a different saying, about a camel going through the eye of a needle.","Sheep were clean animals. Feeding pigs was the point of his disgrace."]},
 "The parable of the Good Samaritan answers which question?":{ex:"Luke 10:25–37: an expert in the law asked “Who is my neighbor?”, perhaps hoping to limit whom he had to love. In Jesus' story a priest and a Levite pass by a beaten man, but a Samaritan, from a group Jews despised, stops and cares for him. Jesus flips the question from “who qualifies as my neighbor?” to “who acted like a neighbor?” and says, “Go and do likewise.”",
  nots:["Peter asked how often to forgive, which led to the parable of the unforgiving servant (Matthew 18:21–35).","The disciples argued about who was the greatest (Luke 9:46).","The disciples asked about the end of the age in Matthew 24:3."]},
 "Zacchaeus climbed a tree to see Jesus because he was short.":{ex:"Luke 19:1–10: Zacchaeus, a wealthy chief tax collector in Jericho, was short, so he ran ahead and climbed a sycamore-fig tree. Jesus called him by name and invited Himself to his house. The crowd grumbled, but Zacchaeus repented, giving half his possessions to the poor and repaying anyone he had cheated four times over. Jesus said, “Today salvation has come to this house.”"},
 "According to Matthew 13:10–15, why did Jesus often teach in parables?":{ex:"In Matthew 13:10–15 the disciples asked why Jesus spoke in parables. He said the mysteries of the kingdom had been given to them but not to others, and quoted Isaiah 6:9–10 about people who hear but never understand. Parables reward those who come closer and ask, as the disciples did, while hardened listeners walk away with only a story. Jesus often explained the parables privately to His followers (13:36).",
  nots:["The parables were often puzzling, which is why even the disciples asked for explanations.","There is no evidence of this. Jesus spoke openly in the temple and synagogues (John 18:20).","They were engaging, but Jesus' stated reason was about revealing and concealing truth."]},
 "Which of these is NOT one of the seven “I am” sayings in John?":{ex:"John records seven “I am” sayings: the bread of life (6:35), the light of the world (8:12), the gate (10:9), the good shepherd (10:11), the resurrection and the life (11:25), the way, the truth and the life (14:6), and the true vine (15:1). Each echoes God's name “I AM” (Exodus 3:14). “King of the Jews” was the charge written above Jesus on the cross (John 19:19), not one of His sayings.",
  nots:["“I am the bread of life” is one of the seven (John 6:35).","“I am the good shepherd” is one of the seven (John 10:11).","“I am the true vine” is one of the seven (John 15:1)."]},
 "In John 8:58 Jesus said, “Before Abraham was born, I am!” Why did the crowd pick up stones?":{ex:"Jesus did not say “before Abraham was born, I was.” He said “I am,” the present tense God uses in Exodus 3:14: “I AM WHO I AM.” His listeners understood it as a claim to be God, and they picked up stones to kill Him for blasphemy (John 8:59; see Leviticus 24:16). It is one of the clearest claims to deity in the Gospels.",
  nots:["Jesus honored Abraham, saying “Abraham rejoiced to see My day” (8:56).","Sabbath disputes happen elsewhere, such as John 5:16–18.","Claiming to be a prophet was not a stoning offense, and many already called Him a prophet (John 9:17)."]},
 "Which disciple, seeing the risen Jesus, said “My Lord and my God!”?":{ex:"John 20:24–28: Thomas was absent when the risen Jesus first appeared and said he would not believe without touching the wounds. A week later Jesus invited him to do exactly that, and Thomas answered, “My Lord and my God!” Jesus accepted the worship and added, “Blessed are those who have not seen and yet have believed” (20:29), a blessing for every believer since.",
  nots:["Peter's great confession came earlier: “You are the Christ, the Son of the living God” (Matthew 16:16).","Nathanael said, “Rabbi, You are the Son of God! You are the King of Israel!” when he first met Jesus (John 1:49).","Philip asked, “Lord, show us the Father” (John 14:8)."]},
 "What does the good shepherd do for the sheep?":{ex:"John 10:11: “I am the good shepherd. The good shepherd lays down His life for the sheep.” A hired hand runs when the wolf comes; the true shepherd dies to protect the flock. In the Old Testament God Himself is Israel's shepherd (Psalm 23; Ezekiel 34), so Jesus is taking God's role. He adds that He lays down His life of His own accord and will take it up again (10:18).",
  nots:["Not in John 10, though the shepherd does know each sheep by name (10:3).","A good shepherd protects the weak. Ezekiel 34 condemns shepherds who neglect them.","He leads them in and out to find pasture (10:9), not to the city."]},
 "Which feast were Jesus and the disciples celebrating at the Last Supper?":{ex:"Luke 22:7–15 sets the Last Supper at Passover, the feast remembering how the blood of a lamb on Israel's doorposts made death pass over their homes in Egypt (Exodus 12). Jesus said, “I have eagerly desired to eat this Passover with you before I suffer.” Paul later wrote, “Christ, our Passover lamb, has been sacrificed” (1 Corinthians 5:7). Jesus reinterpreted the meal around His own death.",
  nots:["Pentecost came 50 days later, when the Holy Spirit came on the disciples (Acts 2).","The Feast of Tabernacles is in the fall. Jesus taught at it in John 7.","Purim celebrates the rescue of the Jews in the book of Esther."]},
 "What did Jesus do for the disciples during the meal in John 13?":{ex:"John 13:4–15: Jesus took off His outer garment, wrapped a towel around His waist and washed His disciples' feet, the job of the lowest servant. Peter refused at first, and Jesus said, “Unless I wash you, you have no part with Me.” Then He said, “I have set you an example so that you should do as I have done for you.” A few churches, including some Baptist groups, practice foot washing as an ordinance; most read it as a call to humble service.",
  nots:["A woman anointed Jesus with perfume shortly before the supper (Mark 14:3).","No coins were handed out. Judas kept the money bag (John 13:29).","Jesus read from Isaiah in the Nazareth synagogue at the start of His ministry (Luke 4:16–21)."]},
 "How much was Judas paid to betray Jesus?":{ex:"Matthew 26:14–16: Judas asked the chief priests what they would give him, and they paid thirty pieces of silver, the compensation for a slave in Exodus 21:32. Zechariah 11:12–13 mentions the same sum being thrown to the potter. Matthew 27:3–10 records that a remorseful Judas threw the money into the temple, and the priests used it to buy a potter's field.",
  nots:["The price was silver, not gold.","The perfume poured on Jesus was valued at more than 300 denarii (Mark 14:5).","The field was bought later with the returned money (Matthew 27:7)."]},
 "Which view of the Lord's Supper do most Baptists hold?":{ex:"Most Baptists hold the memorial view: the bread and cup are symbols that help believers remember Christ's death and proclaim it until He returns (1 Corinthians 11:26). Baptists call it an ordinance, a practice Christ commanded, rather than a sacrament that conveys saving grace. Many Baptists also stress that Christ is spiritually present with His people as they gather, so the meal is far from empty ritual.",
  nots:["Transubstantiation is the Catholic view: the bread and wine become Christ's actual body and blood.","Sacramental union is the Lutheran view: Christ's body and blood are truly present “in, with and under” the bread and wine.","Baptists do observe it, usually monthly or quarterly."]},
 "“This cup is the new covenant in My blood” (Luke 22:20) fulfills a promise made through which prophet?":{ex:"Jeremiah 31:31–34 promised a new covenant, unlike the one at Sinai that Israel broke. God would write His law on hearts, everyone would know Him, and He would forgive sin and remember it no more. Hebrews 8:8–12 quotes the passage in full and applies it to Christ. At the Supper, Jesus announced that this covenant is established through His blood.",
  nots:["Jesus used Jonah's three days in the fish as a sign of His resurrection (Matthew 12:40).","Elijah appeared with Jesus at the Transfiguration (Matthew 17:3).","Amos preached justice to Israel's northern kingdom."]},
 "Jesus predicted that Peter would deny Him three times.":{ex:"Luke 22:34: Jesus said, “before the rooster crows today, you will deny three times that you know Me.” That night, in the high priest's courtyard, Peter did exactly that. When the rooster crowed, the Lord turned and looked at Peter, and he went out and wept bitterly (22:61–62). After the resurrection Jesus restored him by asking “Do you love Me?” three times (John 21:15–17)."},
 "Which Roman governor sentenced Jesus to be crucified?":{ex:"Pontius Pilate governed Judea from about AD 26 to 36. The Jewish leaders could not carry out an execution themselves (John 18:31), so they brought Jesus to him. Pilate found no basis for a charge and washed his hands before the crowd, but still handed Jesus over to be crucified (Matthew 27:24–26). The Apostles' Creed names him (“suffered under Pontius Pilate”), anchoring the cross in real history.",
  nots:["Herod Antipas ruled Galilee. Pilate sent Jesus to him, and Herod mocked Him and sent Him back (Luke 23:6–12).","Caiaphas was the high priest who led the Jewish trial, but he had no power to crucify.","Tiberius was the emperor in Rome at the time (Luke 3:1). He never met Jesus."]},
 "Who was made to carry Jesus' cross?":{ex:"Mark 15:21: soldiers forced Simon of Cyrene, who was coming in from the country, to carry Jesus' cross. Cyrene was in North Africa (modern Libya). Mark names his sons, Alexander and Rufus, which suggests Mark's first readers knew them. A Rufus is greeted in Romans 16:13, possibly the same man.",
  nots:["Joseph of Arimathea buried Jesus' body in his own new tomb (Matthew 27:57–60).","Simon Peter had fled after denying Jesus.","Barabbas was the prisoner released instead of Jesus (Mark 15:15)."]},
 "What does “Golgotha” mean?":{ex:"Golgotha is Aramaic for “place of the skull” (Matthew 27:33). The name Calvary comes from the Latin word for skull. It was outside the city walls (Hebrews 13:12), probably near a road where passersby would see. The Church of the Holy Sepulchre in Jerusalem marks the traditional site.",
  nots:["The Mount of Olives is where Jesus prayed in Gethsemane the night before.","Gethsemane, where Jesus prayed in anguish, means “olive press.”","The City of David is the oldest part of Jerusalem, or Bethlehem in Luke 2:11."]},
 "When Jesus died, the temple curtain was torn from top to bottom.":{ex:"Matthew 27:51: when Jesus died, the temple curtain was torn in two from top to bottom. This curtain closed off the Most Holy Place, which only the high priest could enter, once a year (Hebrews 9:7). Torn from the top down, it shows that God did it. Hebrews 10:19–20 says believers can now enter God's presence with confidence “by the new and living way opened for us through the curtain, that is, His body.”"},
 "2 Corinthians 5:21 says God made Him who knew no sin to be sin on our behalf. Which view does this verse support most directly?":{ex:"2 Corinthians 5:21 describes an exchange: Christ, who knew no sin, was made sin on our behalf, “so that in Him we might become the righteousness of God.” Our sin goes to Him; His righteousness comes to us. This substitution is the heart of penal substitution, sometimes called the “great exchange.” The other views capture real truths, but they do not explain this verse's substitution language.",
  nots:["Moral influence focuses on the cross changing our hearts. This verse is about what happened to our sin.","Christus Victor focuses on Christ defeating evil powers (Colossians 2:15), not on taking our place.","The verse fits penal substitution directly."]},
 "Jesus' cry “It is finished” (John 19:30) is one Greek word. Which one?":{ex:"Tetelestai is in the perfect tense: something completed, with lasting results. Jesus was not saying “I am finished” but “it is finished”: His saving work was complete. The word was used of finished tasks, and some scholars note its use on receipts for debts paid. Hebrews 10:12–14 makes the same point: Christ offered one sacrifice for sins for all time and then sat down.",
  nots:["Hosanna means “save, please!” The crowds shouted it on Palm Sunday.","Maranatha is Aramaic for “Come, Lord!” (1 Corinthians 16:22).","Abba is Aramaic for “Father.” Jesus prayed it in Gethsemane (Mark 14:36)."]},
 "Who was the first person to see the risen Jesus?":{ex:"John 20:11–18: Mary Magdalene stayed weeping at the empty tomb. Jesus spoke to her, and she recognized Him when He said her name. He sent her to tell the disciples, which is why some early writers called her “the apostle to the apostles.” In that culture women's testimony was often discounted, so a made-up story would hardly name women as the first witnesses. Many scholars see this as a mark of authenticity.",
  nots:["Peter ran to the tomb and found it empty (John 20:6). Jesus appeared to him separately later that day (Luke 24:34).","John saw the empty tomb and believed (John 20:8), but did not see Jesus there.","The Gospels do not record a resurrection appearance to Mary, His mother."]},
 "On which day did Jesus rise?":{ex:"Matthew 28:1: the women came to the tomb “after the Sabbath, at dawn on the first day of the week.” Jesus died on Friday and rose early Sunday, the third day by Jewish counting, where part of a day counts as a day. The early church gathered on the first day of the week (Acts 20:7; 1 Corinthians 16:2) and called it the Lord's Day (Revelation 1:10).",
  nots:["Jesus' body lay in the tomb on the Sabbath (Luke 23:56).","Jesus died on Friday, the day of preparation (Mark 15:42).","He rose on the third day, as He predicted (Matthew 16:21)."]},
 "According to 1 Corinthians 15:6, the risen Jesus appeared to more than how many people at once?":{ex:"1 Corinthians 15:3–8 is one of the earliest Christian statements of faith; many scholars think Paul received it within a few years of the crucifixion. It lists appearances to Peter, the Twelve, more than 500 at once, James, all the apostles and finally Paul. Paul adds that most of the 500 were still living, in effect inviting readers to check.",
  nots:["About 120 believers gathered in Acts 1:15.","Jesus sent out seventy (or seventy-two) in Luke 10.","He did appear to the Twelve, but verse 6 says more than 500 at once."]},
 "Paul writes that if Christ has not been raised, then...":{ex:"1 Corinthians 15:14–19: if Christ has not been raised, preaching is useless, faith is futile, believers are still in their sins, and Christians are to be pitied more than anyone. Paul stakes everything on a historical event. Christianity is not only a set of moral teachings; it stands or falls on whether Jesus actually rose.",
  nots:["Paul says the opposite: without the resurrection, Christians are the most to be pitied (15:19).","Paul says that if Christ was not raised, the apostles are false witnesses about God (15:15).","Paul says the resurrection happened “according to the Scriptures” (15:4), fulfilling the Old Testament."]},
 "What are the main commands of the Great Commission in Matthew 28:19–20?":{ex:"Matthew 28:18–20: Jesus claims all authority in heaven and on earth, then commands His followers to make disciples of all nations, baptizing them in the name of the Father, Son and Holy Spirit, and teaching them to obey everything He commanded. In Greek the main verb is “make disciples”; going, baptizing and teaching describe how. It ends with a promise: “surely I am with you always.”",
  nots:["Churches, elders and offerings come later, in Acts and the letters.","Jesus taught about prayer, fasting and giving in the Sermon on the Mount (Matthew 6).","In Luke 24:49 Jesus told them to wait in Jerusalem for the Spirit, but that is not the Great Commission."]},
};
// Background for each memory verse, shown after verse exercises.
const VERSE_NOTES = {
 "Luke 2:11":"The angel's words to the shepherds. The City of David here is Bethlehem, David's hometown (1 Samuel 16). In one sentence the angel gives Jesus three titles: Savior (He rescues), Christ (the promised anointed King) and Lord (the word the Greek Old Testament uses for God's name).",
 "Matthew 4:4":"Jesus quotes Deuteronomy 8:3 when the devil tempts Him to turn stones into bread after 40 days of fasting. Moses said God fed Israel manna to teach them that life depends on God's word, not only on food. Jesus trusts the Father instead of using His power for Himself.",
 "Matthew 4:19":"Jesus' call to Peter and Andrew at the Sea of Galilee. He uses their own trade as a picture: instead of catching fish, they will bring people into God's kingdom. They left their nets at once (4:20).",
 "Matthew 5:16":"From the Sermon on the Mount, right after Jesus calls His followers the light of the world. Notice the goal: people see your good deeds and glorify your Father, not you. Good works point to God.",
 "John 6:35":"Spoken the day after Jesus fed the 5,000. The crowd wanted more bread and brought up the manna Moses gave. Jesus says He is the true bread from heaven: coming to Him and believing in Him satisfies the deepest hunger. It is the first of John's seven “I am” sayings.",
 "Luke 19:10":"Jesus' summary after Zacchaeus repented. It echoes Ezekiel 34, where God promises to seek His lost sheep Himself. Many see it as the theme verse of Luke's whole Gospel.",
 "John 14:6":"Spoken at the Last Supper when Thomas asked how they could know the way. Jesus does not just show the way; He is the way. This verse is central to the Christian belief that salvation comes only through Christ.",
 "Luke 22:19":"Jesus' words over the bread at the Last Supper. “Do this in remembrance of Me” is the basis for the Lord's Supper in every Christian tradition, though traditions understand Christ's presence in it differently.",
 "Mark 10:45":"Jesus said this after James and John asked for places of honor. A ransom was the price paid to free a slave or captive. Jesus defines greatness as service and points to His death as the price that frees many, echoing the suffering servant of Isaiah 53.",
 "John 11:25":"Spoken to Martha before Jesus raised her brother Lazarus. Martha believed in a resurrection at the last day; Jesus says the resurrection is a person: Himself. Then He asks her, and us, “Do you believe this?” (11:26).",
 "Matthew 28:19":"Part of the Great Commission, Jesus' final command in Matthew. Note “in the name” (singular) of the Father, Son and Holy Spirit: one name, three persons. It is a key verse for both the Trinity and baptism.",
};

const UNITS = [
 {n:1,cls:'u1',title:"Unit 1 · From the Manger",sub:"Birth, baptism and the first disciples",tier:"Foundations",levels:[1,2,3],chest:{id:'c1',tier:'silver'}},
 {n:2,cls:'u2',title:"Unit 2 · Teaching and Wonders",sub:"The sermon, the signs and the stories",tier:"Foundations → Deeper",levels:[4,5,6],chest:{id:'c2',tier:'gold'}},
 {n:3,cls:'u3',title:"Unit 3 · The Lamb of God",sub:"Who Jesus is, the cross and the empty tomb",tier:"Deeper → Theologian",levels:[7,8,9,10],chest:{id:'c3',tier:'legendary'}},
];
const CHARS = [
 {id:'shep',n:"The Shepherds",ini:"SH",r:'common',fact:"The first people told of the Savior's birth, by an angel at night (Luke 2:8–20)."},
 {id:'andrew',n:"Andrew",ini:"AN",r:'common',fact:"Brought his brother Simon Peter to Jesus (John 1:40–42)."},
 {id:'martha',n:"Martha",ini:"MA",r:'common',fact:"Confessed “You are the Christ, the Son of God” before Lazarus was raised (John 11:27)."},
 {id:'zacc',n:"Zacchaeus",ini:"ZA",r:'common',fact:"Chief tax collector of Jericho who promised to repay anyone he cheated four times over (Luke 19:8)."},
 {id:'simon',n:"Simon of Cyrene",ini:"SC",r:'common',fact:"Made to carry Jesus' cross; father of Alexander and Rufus (Mark 15:21)."},
 {id:'bart',n:"Bartimaeus",ini:"BA",r:'common',fact:"Blind beggar who cried “Son of David, have mercy on me!” and received his sight (Mark 10:46–52)."},
 {id:'joseph',n:"Joseph",ini:"JO",r:'rare',fact:"A righteous man who obeyed God's messages in dreams (Matthew 1:19–24)."},
 {id:'matthew',n:"Matthew",ini:"MT",r:'rare',fact:"Left his tax booth when Jesus said “Follow Me” (Matthew 9:9)."},
 {id:'thomas',n:"Thomas",ini:"TH",r:'rare',fact:"Doubted, then declared “My Lord and my God!” (John 20:28)."},
 {id:'nico',n:"Nicodemus",ini:"NI",r:'rare',fact:"Pharisee who came at night and heard “You must be born again”; later helped bury Jesus (John 3; 19:39)."},
 {id:'magi',n:"The Magi",ini:"MG",r:'rare',fact:"Followed a star and brought gold, frankincense and myrrh (Matthew 2:11)."},
 {id:'jbapt',n:"John the Baptist",ini:"JB",r:'epic',fact:"Called Jesus “the Lamb of God, who takes away the sin of the world” (John 1:29)."},
 {id:'magd',n:"Mary Magdalene",ini:"MM",r:'epic',fact:"The first to see the risen Jesus (John 20:11–18)."},
 {id:'japost',n:"John the Apostle",ini:"JN",r:'epic',fact:"“The disciple whom Jesus loved”; took Mary into his home at Jesus' request (John 19:26–27)."},
 {id:'lazarus',n:"Lazarus",ini:"LZ",r:'epic',fact:"Raised after four days in the tomb (John 11)."},
 {id:'peter',n:"Peter",ini:"PE",r:'legendary',fact:"Confessed “You are the Christ, the Son of the living God” and was restored after his denial (Matthew 16:16; John 21)."},
 {id:'mary',n:"Mary, Mother of Jesus",ini:"MY",r:'legendary',fact:"Answered the angel, “I am the Lord's servant” (Luke 1:38)."},
];
// XP bonus per card at Level 1. Each level above 1 adds half the base again (Level 5 = 3× base).
const PERK = {common:.01, rare:.015, epic:.02, legendary:.025};
// Cost to go from Level N to N+1: duplicate copies + memory points (earned by practising lessons about that character). Level 5 is max.
const CARD_COST = {1:{copies:2,mem:20},2:{copies:4,mem:50},3:{copies:8,mem:100},4:{copies:15,mem:180}};
const cardMem=id=>(S.cardMem||{})[id]||0;
const cardLv=id=>(S.cardLv||{})[id]||1;
const cardPerk=(c,lv=cardLv(c.id))=>PERK[c.r]*(1+.5*(lv-1));
function canUpgrade(c){const n=S.cards[c.id]||0,cost=CARD_COST[cardLv(c.id)];return !!(n&&cost&&n-1>=cost.copies&&cardMem(c.id)>=cost.mem)}
const RAR = ['common','rare','epic','legendary'];
const LOOT = {
  wood:{gems:[5,15],cards:1,odds:[80,18,2,0],scroll:.05,boost:.08},
  silver:{gems:[20,40],cards:2,odds:[60,32,7,1],scroll:.12,boost:.15},
  gold:{gems:[50,80],cards:3,odds:[40,40,16,4],scroll:.25,boost:.25},
  legendary:{gems:[120,150],cards:3,odds:[0,40,40,20],scroll:1,boost:.5,guarantee:'legendary'},
};
// Tracks are islands, in the order of the Bible story. `era` labels the timeline strip.
const TRACKS = [
  {kind:'genesis',era:'Act 1',name:"Creation and Fall",desc:"God makes a very good world, people break it, and God makes the first promise",play:'creation',test:()=>true},
  {kind:'genesis',era:'Act 2',name:"The Promise",desc:"Abraham, Isaac, Jacob and Joseph: God chooses a family to bless the world",test:()=>true},
  {kind:'exodus',era:'Act 3',name:"Rescue",desc:"Passover, the Red Sea and Sinai: God saves His people and lives among them",test:()=>true},
  {kind:'kings',era:'Act 4',name:"The Kingdom",desc:"David, the temple and the promise of a forever King",test:()=>true},
  {kind:'psalms',era:'Act 5',name:"Exile and Hope",desc:"Judgment, exile and the prophets' promise of a new covenant",test:()=>true},
  {kind:'jesus',era:'Act 6',name:"The King Arrives",desc:"The life of Jesus, from Bethlehem to the empty tomb",play:'jesus',test:()=>true},
  {kind:'paul',era:'Act 7',name:"The Church",desc:"The Spirit comes and the good news spreads to the nations",test:()=>true},
  {kind:'doctrine',era:'Act 8',name:"New Creation",desc:"Jesus returns and makes all things new",test:()=>true},
];
const LEAGUE = [["Grace H.",'#E0794C',212],["Daniel O.",'#4C8BE0',188],["Ruth M.",'#9A5CE0',164],["Caleb S.",'#3EAA6A',151],["Priya K.",'#D9568E',120],["Eli W.",'#C29A20',96],["Hannah B.",'#4CB5C0',74],["Marcus T.",'#7A8C3E',52],["Lydia P.",'#C0604C',31],["Sam R.",'#607080',12]];

