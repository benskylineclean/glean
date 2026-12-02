/* ============ CONFETTI (shared canvas, bursts stack) ============ */
const CONF={cv:null,x:null,ps:[],run:false};
function confetti(colors=['#13A398','#F3B12B','#EE5D57','#2F9BE6','#7B5CEF','#FFFFFF'],o={}){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const {x=innerWidth/2,y=innerHeight*.38,n=120,spread=12,up=12,dx=0,star=false}=o;
  if(!CONF.cv||!CONF.cv.isConnected){const cv=document.createElement('canvas');cv.className='confetti';document.body.appendChild(cv);
    const dpr=devicePixelRatio||1;cv.width=innerWidth*dpr;cv.height=innerHeight*dpr;CONF.x=cv.getContext('2d');CONF.x.scale(dpr,dpr);CONF.cv=cv;CONF.ps=[]}
  for(let i=0;i<n;i++)CONF.ps.push({x:x+(Math.random()-.5)*30,y,vx:dx+(Math.random()-.5)*spread,vy:-Math.random()*up-up*.35,r:Math.random()*7+4,c:pick(colors),a:Math.random()*6,va:(Math.random()-.5)*.35,w:Math.random()*Math.PI*2,
    s:star&&Math.random()<.6?'star':pick(['rect','rect','circle','ribbon']),life:0});
  if(CONF.run)return; CONF.run=true;
  (function loop(){const c=CONF.x;c.clearRect(0,0,innerWidth,innerHeight);
    CONF.ps=CONF.ps.filter(p=>p.y<innerHeight+30&&p.life<260);
    for(const p of CONF.ps){p.life++;p.vy=Math.min(p.vy+.32,7);p.vx*=.985;p.w+=.12;p.x+=p.vx+Math.sin(p.w)*.8;p.y+=p.vy;p.a+=p.va;
      c.save();c.translate(p.x,p.y);c.rotate(p.a);c.fillStyle=p.c;c.globalAlpha=p.life>200?(260-p.life)/60:1;
      const sq=Math.abs(Math.cos(p.w));
      if(p.s==='circle'){c.beginPath();c.arc(0,0,p.r/2.2,0,7);c.fill()}
      else if(p.s==='ribbon'){c.fillRect(-p.r*.9,-p.r/6,p.r*1.8,p.r/3*sq+1)}
      else if(p.s==='star'){c.beginPath();for(let k=0;k<10;k++){const rr=k%2?p.r*.35:p.r*.8,an=k*Math.PI/5;c.lineTo(Math.cos(an)*rr,Math.sin(an)*rr)}c.closePath();c.fill()}
      else c.fillRect(-p.r/2,-p.r/4*sq-1,p.r,p.r/2*sq+2);
      c.restore()}
    if(CONF.ps.length&&CONF.cv.isConnected)requestAnimationFrame(loop);else{CONF.run=false;if(CONF.cv)CONF.cv.remove();CONF.cv=null}})();
}
function countUp(root){
  $$('[data-count]',root).forEach((el,i)=>{const end=+el.dataset.count,suf=el.dataset.suf||'',start=+el.textContent.replace(/\D/g,'')||0;const t0=performance.now()+300+i*220,d=800;
    const step=t=>{const p=Math.min(1,Math.max(0,(t-t0)/d));el.textContent=Math.round(start+(end-start)*(1-Math.pow(1-p,3)))+(p>=1?suf:(suf==='%'?'%':''));if(p<1)requestAnimationFrame(step);else{el.classList.add('bump');SFX.tap()}};requestAnimationFrame(step)});
}

/* ============ TIMELINE + MAP QUESTIONS ============ */
const order=(q,items,ex)=>({t:'order',q,items,ex});
const mapQ=(q,ans,ex)=>({t:'map',q,ans,ex});
// Positions come from real latitude/longitude: x=(lon-34.2)*166.7, y=(33.45-lat)*197
const MAP_PLACES={
 cphilippi:{n:'Caesarea Philippi',x:249,y:40,a:'end',dx:-9,dy:4},
 bethsaida:{n:'Bethsaida',x:238.4,y:104,a:'start',dx:9,dy:-2},
 capernaum:{n:'Capernaum',x:226,y:110,a:'end',dx:-9,dy:-2},
 sea:{n:'Sea of Galilee',lake:1,x:229,y:129,a:'middle',dx:0,dy:33},
 cana:{n:'Cana',x:189.9,y:138.5,a:'end',dx:-9,dy:-2},
 nazareth:{n:'Nazareth',x:184,y:150,a:'end',dx:-9,dy:8},
 sychar:{n:'Sychar (Samaria)',x:180,y:244,a:'start',dx:9,dy:4},
 jericho:{n:'Jericho',x:207.4,y:309,a:'end',dx:-9,dy:-4},
 jordan:{n:'Jordan River',x:224,y:300,a:'start',dx:9,dy:4},
 jerusalem:{n:'Jerusalem',x:172.5,y:329.4,a:'end',dx:-9,dy:2},
 bethlehem:{n:'Bethlehem',x:166.7,y:345,a:'end',dx:-9,dy:6}
};
function bibleMap(o={}){
  const dots=Object.entries(MAP_PLACES).filter(([,p])=>!p.lake).map(([id,p])=>`<g class="mp" data-p="${id}" role="button" aria-label="Map point"><circle class="mp-hit" cx="${p.x}" cy="${p.y}" r="9"/><circle class="mp-dot" cx="${p.x}" cy="${p.y}" r="5.5"/><text class="mp-lab" x="${p.x+p.dx}" y="${p.y+p.dy}" text-anchor="${p.a}">${p.n}</text></g>`).join('');
  const s=MAP_PLACES.sea;
  return `<svg class="bible-map" viewBox="0 0 300 445" aria-label="Map of the land where Jesus lived">
   <rect width="300" height="445" fill="#EEE2C3"/>
   <path d="M0 0L176 0L165 35L150 80L145 104L127 124L122 140L115 187L104 230L92 276L78 312L62 351L42 384L22 445L0 445Z" fill="#B9DCEB"/>
   <path d="M176 0L165 35L150 80L145 104L127 124L122 140L115 187L104 230L92 276L78 312L62 351L42 384L22 445" fill="none" stroke="#8DBFD4" stroke-width="2"/>
   <text class="m-sea" x="52" y="215" transform="rotate(-72 52 215)">Mediterranean Sea</text>
   <path d="M246 44Q236 70 234 92Q232 104 231 111M229 148Q225 172 230 200Q235 226 225 252Q219 278 223 300Q226 318 214 333" fill="none" stroke="#6FB3D2" stroke-width="3" stroke-linecap="round"/>
   <path d="M205 331Q199 362 202 400Q205 445 214 445L222 445Q229 402 228 362Q227 336 214 331Z" fill="#9CCDE3" stroke="#7FB8D0" stroke-width="1.5"/>
   <text class="m-small" x="214" y="392" text-anchor="middle">Dead</text><text class="m-small" x="214" y="402" text-anchor="middle">Sea</text>
   <text class="m-small" x="238" y="228" transform="rotate(80 238 228)">Jordan River</text>
   ${o.plain?'':'<text class="m-reg" x="150" y="88">GALILEE</text><text class="m-reg" x="112" y="232">SAMARIA</text><text class="m-reg" x="92" y="372">JUDEA</text>'}
   ${o.plain?`<ellipse cx="${s.x}" cy="${s.y}" rx="12.5" ry="19" fill="#8FC7E0"/>`:`<g class="mp lake" data-p="sea" role="button" aria-label="Map point"><ellipse class="mp-lake" cx="${s.x}" cy="${s.y}" rx="12.5" ry="19"/><ellipse class="mp-ring" cx="${s.x}" cy="${s.y}" rx="16" ry="22.5"/><circle class="mp-dot" cx="${s.x}" cy="${s.y+2}" r="5.5"/><text class="mp-lab" x="${s.x+s.dx}" y="${s.y+s.dy}" text-anchor="middle">Sea of Galilee</text></g>`}
   ${o.plain?'':dots}${o.extra||''}
   <g transform="translate(272 28)"><circle r="13" fill="#FFF8E6" stroke="#C9B48A"/><path d="M0-9l3 9-3-2-3 2z" fill="#8A6A3A"/><text class="m-small" y="-1" dy="18" text-anchor="middle">N</text></g>
  </svg>`;
}
const EXTRA_ITEMS={
 1:[mapQ('Where was Jesus born?','bethlehem','Luke 2:4–7. Bethlehem, the town of David, sits about six miles south of Jerusalem.'),
    order('Put the Christmas story in order, earliest first.',['Gabriel visits Mary','Jesus is born in Bethlehem','Shepherds visit the baby','Simeon holds Jesus in the temple'],'Luke 1:26–2:35.')],
 2:[mapQ('Where was Jesus baptized?','jordan','Matthew 3:13. John baptized in the Jordan River.'),
    order('Put these in order, earliest first.',['John preaches in the wilderness','Jesus is baptized','Jesus is tempted in the wilderness','Jesus calls fishermen to follow Him'],'Matthew 3:1–4:22.')],
 3:[mapQ('Where did Jesus call Peter and Andrew to follow Him?','sea','Matthew 4:18. They were fishing on the Sea of Galilee.')],
 4:[mapQ('After leaving Nazareth, Jesus made His home in which lakeside town?','capernaum','Matthew 4:13. Capernaum sat on the north shore of the Sea of Galilee.')],
 5:[mapQ('Where did Jesus turn water into wine, His first sign?','cana','John 2:1–11. Cana was a village in Galilee, near Nazareth.'),
    order('Put the raising of Lazarus in order.',['Lazarus falls sick','Jesus stays where He is for two days','Jesus weeps','Lazarus walks out of the tomb'],'John 11.')],
 6:[mapQ('In which city did Zacchaeus climb a tree to see Jesus?','jericho','Luke 19:1–4. Jericho lies near the Jordan, north of the Dead Sea.')],
 7:[mapQ('Where did Peter say, “You are the Christ, the Son of the living God”?','cphilippi','Matthew 16:13–16. Caesarea Philippi was far north, near Mount Hermon.'),
    order('Put these moments from Peter’s life in order.',['Peter leaves his nets','Peter walks on water','Peter says, “You are the Christ”','Peter preaches at Pentecost'],'Matthew 4; 14; 16; Acts 2.')],
 8:[mapQ('In which city did Jesus eat the Last Supper?','jerusalem','Luke 22:7–13. Jesus sent Peter and John into the city to prepare the Passover.'),
    order('Put these events of Jesus’ last week in order.',['Jesus rides into Jerusalem','The Last Supper','Jesus prays in Gethsemane','Peter denies Jesus three times'],'Mark 11–14.')],
 9:[order('Put these events in order.',['Jesus is arrested','Pilate hands Jesus over to be crucified','Simon of Cyrene carries the cross','Jesus dies on the cross'],'Mark 14–15.')],
 10:[mapQ('After rising, where did Jesus meet seven disciples who were fishing?','sea','John 21:1–2. John calls it the Sea of Tiberias, another name for the Sea of Galilee.'),
    order('Put the first Easter in order.',['Mary Magdalene finds the stone rolled away','Peter and John run to the tomb','Jesus appears to Mary Magdalene','Jesus appears to Thomas eight days later'],'John 20.')],
 107:[mapQ('Micah promised a ruler would come from which small town?','bethlehem','Micah 5:2.')],
 110:[order('Put the long wait for the King in order.',['God calls Abraham','Moses leads Israel out of Egypt','David becomes king','Isaiah promises a coming King','Jesus is born'],'From Genesis 12 to Luke 2: roughly 2,000 years of promises.')],
 113:[mapQ('Where was Mary living when Gabriel visited her?','nazareth','Luke 1:26–27.')],
 118:[order('Put these Advent events in order.',['Gabriel meets Zechariah in the temple','Gabriel visits Mary','Mary visits Elizabeth','John the Baptist is born','Jesus is born'],'Luke 1–2.')]
};
for(const [id,arr] of Object.entries(EXTRA_ITEMS)){const L0=LEVELS.find(l=>l.id===+id);if(L0)L0.items.push(...arr)}
// Fill every lesson in the current tracks with map and timeline questions where they fit the passage
const EXTRA_ITEMS2={
 3:[mapQ('Peter and Andrew came from which town?','bethsaida','John 1:44. Bethsaida sat at the north end of the Sea of Galilee, near Capernaum.'),
    order('Put the calling of the first disciples in order.',['Andrew follows Jesus after John points Him out','Andrew brings his brother Simon to Jesus','Jesus calls Peter and Andrew from their nets','Jesus calls Matthew from his tax booth'],'John 1:37–42; Matthew 4:18–20; 9:9.')],
 4:[order('Put these parts of the Sermon on the Mount in order.',['The Beatitudes: “Blessed are the poor in spirit”','“You are the salt of the earth… the light of the world”','The Lord’s Prayer','The wise and foolish builders'],'Matthew 5:3; 5:13–14; 6:9–13; 7:24–27.')],
 5:[mapQ('Luke says Jesus fed the 5,000 near which town?','bethsaida','Luke 9:10. Jesus withdrew with the disciples to a town called Bethsaida.')],
 6:[order('Put these in the order Luke tells them.',['The parable of the lost sheep','The parable of the lost coin','The parable of the lost son','Zacchaeus meets Jesus in Jericho'],'Luke 15:3–32; 19:1–10.')],
 7:[mapQ('Near which town did Jesus tell a Samaritan woman, “I who speak to you am He”?','sychar','John 4:5, 26. Jacob’s well was near Sychar in Samaria.')],
 9:[mapQ('Jesus was crucified just outside which city?','jerusalem','John 19:17–20. Golgotha was near the city, so many people read the sign over the cross.')],
 101:[order('Put the start of the big story in order.',['God creates the world','Adam and Eve sin','God promises a Rescuer','Jesus is born'],'Genesis 1–3; Luke 2.')],
 102:[order('Put the story of Abraham’s family in order.',['God calls Abraham','Isaac is born','Jacob has twelve sons','Joseph is sold into Egypt'],'Genesis 12; 21; 35; 37.')],
 104:[mapQ('David came from which town, where Jesus would later be born?','bethlehem','1 Samuel 16:1; Luke 2:4. Bethlehem was “the town of David.”')],
 106:[mapQ('Matthew says Jesus fulfilled Isaiah 9 when He made His home in which lakeside town?','capernaum','Matthew 4:13–16 quotes Isaiah 9:1–2: “the people living in darkness have seen a great light.”')],
 109:[mapQ('The “voice in the wilderness” baptized people where?','jordan','Isaiah 40:3; Matthew 3:3–6.')],
 111:[mapQ('Gabriel appeared to Zechariah in the temple of which city?','jerusalem','Luke 1:8–11. The temple stood in Jerusalem.')],
 114:[mapQ('The shepherds were in the fields near which town?','bethlehem','Luke 2:8, 15.')],
 119:[order('Put Joseph’s story in order.',['Joseph plans to end the engagement quietly','An angel speaks to Joseph in a dream','Joseph takes Mary as his wife','Jesus is born'],'Matthew 1:19–25.')],
 120:[mapQ('Joseph and Mary traveled to Bethlehem from which town?','nazareth','Luke 2:4.')],
 121:[order('Put the shepherds’ night in order.',['An angel appears to the shepherds','A great multitude of angels praises God','The shepherds find the baby','The shepherds spread the message'],'Luke 2:8–17.')],
 122:[mapQ('Where did Simeon and Anna meet baby Jesus?','jerusalem','Luke 2:22–38. Mary and Joseph brought Him to the temple in Jerusalem.')],
 123:[mapQ('Where did the Magi first ask about the newborn King?','jerusalem','Matthew 2:1–2.'),
    order('Put the Magi’s journey in order.',['The Magi see His star','The Magi ask King Herod','The star leads them to the house','They go home by another route'],'Matthew 2:1–12.')],
 124:[order('Put these in the order John’s Gospel tells them.',['“In the beginning was the Word”','John comes to testify about the Light','“The Word became flesh”','“Look, the Lamb of God!”'],'John 1:1, 6–8, 14, 29.')],
 125:[mapQ('Jesus spoke with Nicodemus while He was in which city?','jerusalem','John 2:23–3:2. It was Passover in Jerusalem.')]
};
for(const [id,arr] of Object.entries(EXTRA_ITEMS2)){const L0=LEVELS.find(l=>l.id===+id);if(L0)L0.items.push(...arr)}
// The last Advent days without a map or timeline
const EXTRA_ITEMS3={
 103:[order('Put the line of the promised King in order.',['Jacob blesses Judah','David becomes king','Isaiah promises a Child who will reign','Jesus is born'],'Genesis 49:10; 2 Samuel 5; Isaiah 9:6–7; Luke 2.')],
 105:[mapQ('Isaiah gave the Immanuel promise to King Ahaz while enemies threatened which city?','jerusalem','Isaiah 7:1–3.')],
 108:[mapQ('The Servant who was “pierced for our transgressions” was crucified just outside which city?','jerusalem','Isaiah 53:5; John 19:17–20.')],
 112:[order('Put these in order.',['Gabriel appears to Zechariah','Zechariah doubts and cannot speak','Elizabeth becomes pregnant','Gabriel visits Mary'],'Luke 1:11–26.')],
 115:[mapQ('Mary hurried to visit Elizabeth, traveling from which town?','nazareth','Luke 1:26–27, 39.')],
 116:[order('Put these lines of Mary’s song in order.',['“My soul magnifies the Lord”','“My spirit rejoices in God my Savior!”','“He has brought down rulers from their thrones”','“He has helped His servant Israel”'],'Luke 1:46–54.')],
 117:[order('Put the naming of John in order.',['Elizabeth gives birth to a son','Relatives want to name him Zechariah','Zechariah writes, “His name is John”','Zechariah speaks again, praising God'],'Luke 1:57–64.')]
};
for(const [id,arr] of Object.entries(EXTRA_ITEMS3)){const L0=LEVELS.find(l=>l.id===+id);if(L0)L0.items.push(...arr)}



/* ============ MULTIPLE TRACKS ============ */
const GEN_UNITS=[
 {n:1,cls:'g1',title:"Unit 1 · In the Beginning",sub:"Creation, the fall and the first families",tier:"Foundations",levels:[201,202,203],chest:{id:'g1',tier:'silver'}},
 {n:2,cls:'g2',title:"Unit 2 · A World Remade",sub:"The flood, Babel and the call of Abram",tier:"Foundations → Deeper",levels:[204,205,206],chest:{id:'g2',tier:'gold'}},
 {n:3,cls:'g3',title:"Unit 3 · The Promise",sub:"Covenant, Isaac and the test on Moriah",tier:"Deeper",levels:[207,208,209],chest:{id:'g3',tier:'gold'}},
 {n:4,cls:'g4',title:"Unit 4 · Israel's Family",sub:"Jacob, Joseph and the God who turns evil to good",tier:"Theologian",levels:[210,211,212],chest:{id:'g4',tier:'legendary'}}
];
const TRACK_UNITS={jesus:()=>UNITS,genesis:()=>GEN_UNITS};
const TRACK_NAMES={jesus:'Life of Jesus',genesis:'Genesis'};
const curTrack=()=>S.path==='books'?(BOOK_TRACK[curBook()]||'genesis'):S.path==='beliefs'?curBelief():(STORY_TRACKS().includes(S.track)?S.track:'creation');
const trackUnits=(k=curTrack())=>TRACK_UNITS[k]();
const trackLevels=k=>trackUnits(k).flatMap(u=>u.levels);
const genesisOpen=()=>true;

/* ============ MAPS: Jesus-era Israel, Canaan close-up, and the Lands of Genesis ============ */
const CANAAN_PLACES={
 shechem:{n:'Shechem',x:180,y:244,a:'start',dx:9,dy:4},
 bethel:{n:'Bethel',x:170,y:299,a:'end',dx:-9,dy:4},
 moriah:{n:'Mount Moriah (Jerusalem)',x:172.5,y:329.4,a:'end',dx:-9,dy:4},
 hebron:{n:'Hebron',x:150,y:378,a:'end',dx:-9,dy:4},
 beersheba:{n:'Beersheba',x:98.4,y:432,a:'start',dx:9,dy:4}
};
// wide map: x=(lon-30)*16.67, y=(41-lat)*20.1
const GEN_PLACES={
 ararat:{n:'Mountains of Ararat',x:238.4,y:26,a:'end',dx:-9,dy:4},
 haran:{n:'Haran',x:150.5,y:83,a:'start',dx:9,dy:4},
 babel:{n:'Babel (Babylon)',x:240.4,y:170,a:'end',dx:-9,dy:-4},
 ur:{n:'Ur',x:268.4,y:202,a:'end',dx:-9,dy:4},
 egypt:{n:'Egypt',x:30,y:205,a:'start',dx:9,dy:-6}
};
const ALL_PLACES=()=>({...MAP_PLACES,...CANAAN_PLACES,...GEN_PLACES});
const mapOf=id=>GEN_PLACES[id]?'gen':CANAAN_PLACES[id]?'canaan':'jesus';
const placeDots=P=>Object.entries(P).filter(([,p])=>!p.lake).map(([id,p])=>`<g class="mp" data-p="${id}" role="button" aria-label="Map point"><circle class="mp-hit" cx="${p.x}" cy="${p.y}" r="9"/><circle class="mp-dot" cx="${p.x}" cy="${p.y}" r="5.5"/><text class="mp-lab" x="${p.x+p.dx}" y="${p.y+p.dy}" text-anchor="${p.a}">${p.n}</text></g>`).join('');
function genMap(){
  return `<svg class="bible-map" viewBox="0 0 300 260" aria-label="Map of the lands of Genesis">
   <rect width="300" height="260" fill="#EEE2C3"/>
   <path d="M0 80.4L10 84.4L41.7 98.5L66.7 94.5L83.4 84.4L100 88.4L98.4 108.5L93.4 130.7L85 155L81.7 173L71.7 193L38.3 197L0 195Z" fill="#B9DCEB" stroke="#8DBFD4" stroke-width="1.5"/>
   <path d="M41.7 222L52 240L60 260L54 260L44 236Z" fill="#B9DCEB"/><path d="M83 228L80 245L76 260L80 260L85 240Z" fill="#B9DCEB"/>
   <path d="M300 214L286 228L276 246L300 260Z" fill="#B9DCEB"/>
   <path d="M150 42.2L143.4 68.3L140 86.4L150 100.5L168.4 114.6L183.4 132.7L208.4 142.7L226.7 158.8L240 170.9L255 189L273.4 201L291.7 209L300 217" fill="none" stroke="#6FB3D2" stroke-width="2.6" stroke-linecap="round"/>
   <path d="M166.7 52.3L200 74.4L218.4 94.5L225 120.6L240 154.8L258.4 170.9L280 191L293.4 203" fill="none" stroke="#6FB3D2" stroke-width="2.2" stroke-linecap="round"/>
   <path d="M20 260L21 224M21 224L14 200M21 224L27 200" fill="none" stroke="#6FB3D2" stroke-width="2.4" stroke-linecap="round"/>
   <text class="m-sea" x="18" y="150">Mediterranean</text><text class="m-sea" x="30" y="162">Sea</text>
   <text class="m-small" x="156" y="124" transform="rotate(38 156 124)">Euphrates</text><text class="m-small" x="226" y="104" transform="rotate(70 226 104)">Tigris</text><text class="m-small" x="6" y="250">Nile</text>
   <text class="m-reg" x="176" y="200">MESOPOTAMIA</text><text class="m-reg" x="34" y="236">EGYPT</text>
   <circle cx="90" cy="180" r="13" fill="none" stroke="#8A7550" stroke-width="1.5" stroke-dasharray="3 3"/><text class="m-small" x="106" y="184" style="fill:#8A7550">Canaan</text>
   ${placeDots(GEN_PLACES)}
   <g transform="translate(278 236)"><circle r="12" fill="#FFF8E6" stroke="#C9B48A"/><path d="M0-8l3 8-3-2-3 2z" fill="#8A6A3A"/><text class="m-small" y="-1" dy="17" text-anchor="middle">N</text></g>
  </svg>`;
}
function canaanMap(){
  return bibleMap({plain:true,extra:`<text class="m-reg" x="118" y="290">CANAAN</text><text class="m-reg" x="104" y="410" style="font-size:10px">NEGEV</text>${placeDots(CANAAN_PLACES)}`});
}
const mapSVG=k=>k==='gen'?genMap():k==='canaan'?canaanMap():bibleMap();

/* ============ PILGRIM PASSPORT: a stamp for every place you get right ============ */
const STAMP_ICON={bethlehem:'star',nazareth:'home',cana:'jar',capernaum:'boat',sea:'boat',jordan:'wave',jericho:'tree',jerusalem:'temple',cphilippi:'rock',sychar:'well',bethsaida:'fish',
 shechem:'tree',bethel:'ladder',moriah:'altar',hebron:'tent',beersheba:'well',ararat:'ark',haran:'tent',babel:'tower',ur:'moon',egypt:'pyramid'};
const STAMP_COLORS=['#B23A3A','#2F5FA8','#3E8A5A','#7B3FA0','#B97A0C','#1F8A7A'];
function stampPlace(id){S.stamps=S.stamps||{};if(S.stamps[id])return false;S.stamps[id]=dayNum(now());save();return true}
function stampSVG(id,got){
  const p=ALL_PLACES()[id],c=STAMP_COLORS[[...id].reduce((s,ch)=>s+ch.charCodeAt(0),0)%STAMP_COLORS.length];
  const ic={star:'M0-9l2.6 6 6.4.6-4.8 4.2 1.4 6.4L0 4.8-5.6 8.2l1.4-6.4L-9-2.4l6.4-.6z',home:'M-8 2L0-7 8 2V8H-8Z',jar:'M-5-8h10v3q4 3 4 8 0 6-9 6t-9-6q0-5 4-8z',boat:'M-10 2h20l-4 6h-12zM0 2V-9l7 9',wave:'M-10 0q5-6 10 0t10 0M-10 6q5-6 10 0t10 0',tree:'M0-10L8 2H3L8 8H-8L-3 2H-8Z',
   temple:'M-10-2L0-9 10-2ZM-8-2V7M-3-2V7M3-2V7M8-2V7M-10 8h20',rock:'M-10 7L-6-4 0-9 7-3 10 7Z',well:'M-8-2h16v9h-16zM-9-6h18M-6-6v-3h12v3',fish:'M-9 0q8-9 15 0q-7 9-15 0zM6 0l5-5v10z',ladder:'M-5 9V-9M5 9V-9M-5-5h10M-5 0h10M-5 5h10',altar:'M-9 2h18v6h-18zM-6-2h12v4h-12zM0-10q3 4 0 8q-3-4 0-8z',
   tent:'M-10 8L0-8 10 8ZM0-8V8',ark:'M-11 1h22l-4 7h-14zM-6 1v-6h12v6',tower:'M-6 9V-1h12v10zM-4-1V-6h8v5zM-2-6V-10h4v4',moon:'M3-8a8 8 0 1 0 0 16a6 6 0 1 1 0-16z',pyramid:'M-11 8L0-9 11 8Z'}[STAMP_ICON[id]]||'M0-8a8 8 0 1 0 .1 0z';
  return `<svg class="stamp ${got?'got':''}" viewBox="-40 -40 80 80" aria-hidden="true" style="--sc:${c};transform:rotate(${(id.length*7)%17-8}deg)">
   <circle r="36" fill="none" stroke="currentColor" stroke-width="3"/><circle r="29" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 2"/>
   <path d="${ic}" fill="currentColor" transform="translate(0 -4) scale(1.15)"/>
   <defs><path id="sp-${id}" d="M-24 0a24 24 0 1 1 48 0a24 24 0 1 1 -48 0"/></defs>
   <text font-size="9.5" font-weight="800" fill="currentColor" letter-spacing="1"><textPath href="#sp-${id}" startOffset="50%" text-anchor="middle">${esc((p?p.n:id).toUpperCase().replace(/ \(.*\)/,''))}</textPath></text>
   ${got&&S.stamps[id]?`<text y="21" font-size="7" font-weight="800" fill="currentColor" text-anchor="middle">${new Date(1970,0,1+S.stamps[id]).toLocaleDateString(undefined,{month:'short',day:'numeric'})}</text>`:''}
  </svg>`;
}
function passportHTML(){
  const all=ALL_PLACES(),ids=Object.keys(all),got=ids.filter(i=>(S.stamps||{})[i]);
  const groups=[['Land of Jesus',Object.keys(MAP_PLACES)],['Canaan',Object.keys(CANAAN_PLACES)],['Lands of Genesis',Object.keys(GEN_PLACES)]];
  return `<div id="passport"><h3 class="label" style="margin:22px 0 8px">Pilgrim Passport</h3><div class="panel passport"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:6px"><b class="mref2">${got.length} of ${ids.length} places stamped</b><small style="color:var(--muted);font-weight:700">Get a map question right to earn its stamp</small></div>
   ${groups.map(([g,list])=>`<span class="label">${g}</span><div class="stamps">${list.map(i=>`<div class="stamp-cell">${stampSVG(i,!!(S.stamps||{})[i])}<small>${(S.stamps||{})[i]?esc(all[i].n.replace(/ \(.*\)/,'')):'?'}</small></div>`).join('')}</div>`).join('')}</div></div>`;
}

/* ============ STEP INTO THE STORY: you're in the scene, you choose, then Scripture shows what happened ============ */
const step=(o)=>({t:'step',...o});
const STEPS={
 1:step({scene:'nativity',ch:'shep',role:'You are a shepherd outside Bethlehem.',setup:'It is the middle of the night. An angel has just told you the Savior is born in Bethlehem, lying in a manger. Then the sky goes quiet again. Your sheep still need watching.',
   choices:[{t:'Go to Bethlehem right now',r:'You would not want to miss this. Neither did they.'},{t:'Wait until morning and go then',r:'That sounds sensible. The shepherds were not sensible. They were excited.'},{t:'Stay with the sheep. Someone has to.',r:'A faithful thought. But this news was for you.'}],
   ref:'Luke 2:15-17',happened:'The shepherds hurried off that night, found the Baby in the manger, and then told everyone what they had heard.'}),
 2:step({scene:'river',ch:'jbapt',role:'You are John the Baptist at the Jordan.',setup:'You have been baptizing crowds who repent of their sins. Then Jesus walks into the water and asks you to baptize Him.',
   choices:[{t:'Baptize Him right away',r:'He asked, so you obey. That is where John ended up, but not where he started.'},{t:'Say, “I should be baptized by You!”',r:'That is exactly what John said. He knew who was standing in front of him.'},{t:'Ask Him why He needs it',r:'A fair question. Jesus gave John an answer.'}],
   ref:'Matthew 3:13-15',happened:'John tried to stop Him. Jesus said it was right “to fulfill all righteousness.” Then John baptized Him.'}),
 3:step({scene:'lake',ch:'andrew',role:'You are Andrew, casting nets with your brother Simon.',setup:'It is a working day on the Sea of Galilee. A teacher walks along the shore, looks right at you and says, “Come, follow Me, and I will make you fishers of men.”',
   choices:[{t:'Drop the nets and go',r:'No plan, no packing. Just go.'},{t:'Finish today’s catch first',r:'Most of us would. The fish were real and so were the bills.'},{t:'Ask where we are going',r:'He did not give them a map. He gave them Himself.'}],
   ref:'Matthew 4:18-20',happened:'Peter and Andrew left their nets “at once” and followed Him.'}),
 5:step({scene:'storm',ch:'peter',role:'You are Peter, in a boat in the storm.',setup:'It is nearly dawn. The wind is fierce. Someone is walking toward you on the water, and He says, “Take courage! It is I. Do not be afraid.”',
   choices:[{t:'Ask Him to call you out onto the water',r:'Bold. That is just what Peter did.'},{t:'Stay in the boat and hold on',r:'Everyone else in the boat did the same. Nobody blamed them.'},{t:'Wait to see if it is really Him',r:'Peter tested it too: “Lord, if it is You…”'}],
   ref:'Matthew 14:28-31',happened:'Peter walked on the water toward Jesus. When he looked at the wind he began to sink, cried “Lord, save me!”, and Jesus caught him at once.'}),
 6:step({scene:'village',ch:'zacc',role:'You are in the crowd at Jericho.',setup:'Jesus is passing through. Zacchaeus, the chief tax collector who has cheated half the town, has climbed a tree to see. Jesus stops, looks up, and says He will stay at Zacchaeus’s house today.',
   choices:[{t:'Grumble. Of all the people in Jericho!',r:'That is what the whole crowd did. It feels fair when someone has hurt you.'},{t:'Cheer for Zacchaeus',r:'That would have made you the only one cheering.'},{t:'Wonder why Jesus picked him',r:'Jesus answered that: He came to seek and to save the lost.'}],
   ref:'Luke 19:5-8',happened:'The crowd grumbled. Zacchaeus welcomed Jesus with joy and promised to give half his goods to the poor and repay anyone he had cheated four times over.'}),
 7:step({scene:'tomb',ch:'martha',role:'You are Martha at your brother’s tomb.',setup:'Lazarus has been dead four days. Jesus has come, and now He says, “Take away the stone.”',
   choices:[{t:'Say, “Lord, it has been four days!”',r:'That is what Martha said. It was honest.'},{t:'Help roll the stone away',r:'Faith that moves before it understands.'},{t:'Ask Him what He is going to do',r:'He had already told her: “I am the resurrection and the life.”'}],
   ref:'John 11:39-41',happened:'Martha protested that the body would smell. Jesus said, “Did I not tell you that if you believed, you would see the glory of God?” They took the stone away.'}),
 8:step({scene:'upper',ch:'peter',role:'You are Peter at the Last Supper.',setup:'Jesus gets up from the table, wraps a towel around His waist, and kneels in front of you with a basin of water. He is about to wash your feet, the job of the lowest servant.',
   choices:[{t:'Refuse. Not You, Lord!',r:'Peter said exactly that: “Never!”'},{t:'Let Him wash your feet',r:'That is where Peter ended up, after Jesus explained.'},{t:'Offer to wash His feet instead',r:'A kind thought. But He had something to teach first.'}],
   ref:'John 13:6-9',happened:'Peter said, “Never shall You wash my feet!” Jesus said, “Unless I wash you, you have no part with Me.” Peter answered, “Then not only my feet, but my hands and my head as well!”'}),
 9:step({scene:'courtyard',ch:'peter',role:'You are Peter, by a fire in the high priest’s courtyard.',setup:'Jesus has been arrested and is on trial inside. A servant girl looks hard at you in the firelight and says, “This man was with Him.”',
   choices:[{t:'Say, “Yes, I am His disciple”',r:'That is what we hope we would say. Peter hoped so too, hours earlier.'},{t:'Deny it to stay safe',r:'That is what Peter did, three times.'},{t:'Slip away into the dark',r:'The others had already fled. Peter at least came this far.'}],
   ref:'Luke 22:56-62',happened:'Peter denied knowing Jesus three times. The rooster crowed, the Lord turned and looked at him, and Peter went out and wept bitterly. After the resurrection Jesus restored him (John 21).'}),
 10:step({scene:'tomb',ch:'thomas',role:'You are Thomas.',setup:'You were not there on Sunday night. Now your friends burst in: “We have seen the Lord!” You saw Him die on Friday.',
   choices:[{t:'Believe them',r:'That would have taken real trust in your friends.'},{t:'Say you need to see it yourself',r:'That is what Thomas said, and Jesus did not turn him away.'},{t:'Think they are seeing things in their grief',r:'Many people since have thought the same.'}],
   ref:'John 20:24-28',happened:'Thomas said he would not believe unless he touched the nail marks. Eight days later Jesus came and invited him to do just that. Thomas answered, “My Lord and my God!”'})
};
for(const [id,s] of Object.entries(STEPS)){const L0=LEVELS.find(l=>l.id===+id);if(L0&&!L0.items.some(i=>i.t==='step'))L0.items.splice(Math.min(3,L0.items.length),0,s)}

// Barley · Walk Through the Bible · GENESIS module (lessons 201–212)
// Scripture quotations: Berean Standard Bible (public domain).
// Requires app helpers: mc, mcN, tf, blank, build, order, mapQ, persp.
const GEN = (() => {

const lessons = [
// ───────────────────────── 201 ─────────────────────────
{ id:201, title:"Creation", sub:"God makes everything, and it is good",
  chapters:"Genesis 1–2", tier:"Foundations", verses:["Genesis 1:1"], items:[
  mc("What are the very first words of the Bible?",
    ["In the beginning God created the heavens and the earth","In the beginning was the Word","Let there be light","God saw that it was good"],
    "Genesis 1:1 opens the Bible with God already there before anything else existed. John 1:1–3 echoes it: “In the beginning was the Word,” and through Him all things were made."),
  mc("What did God create on the first day?",
    ["Light","The sun and moon","Dry land and plants","Fish and birds"],
    "Genesis 1:3–5: God said, “Let there be light,” and separated the light from the darkness. The sun, moon and stars do not come until day four (1:14–19), a reminder that God Himself is the source of light."),
  order("Put these days of creation in order, earliest first.",
    ["Light and darkness","Sky separating the waters","Dry land and plants","Sun, moon and stars","Land animals and people"],
    "Genesis 1 moves from forming to filling: light (1:3–5), the expanse of sky (1:6–8), land and plants (1:9–13), lights in the sky (1:14–19), sea creatures and birds (1:20–23), then land animals and mankind (1:24–31)."),
  mcN("What makes human beings different from everything else God made in Genesis 1?",
    ["They are made in the image of God","They were made first","They were made from water","They were made to rule the angels"],
    "Genesis 1:27 says God created man “in His own image.” That is why every human life has dignity, from the womb to old age (Genesis 9:6).",
    ["People were made last, on the sixth day (Genesis 1:26–31).","Adam was formed from the dust of the ground (Genesis 2:7).","God gave people rule over the fish, birds and creatures of the earth (Genesis 1:28), not over angels."]),
  tf("God rested on the seventh day because He was tired.", false,
    "God never grows tired or weary (Isaiah 40:28). Genesis 2:2–3 says He rested because His work was finished, and He blessed the seventh day as a pattern for His people (Exodus 20:11)."),
  mc("How did the LORD God make the man in Genesis 2?",
    ["He formed him from dust and breathed life into him","He called him up out of the sea","He shaped him from a tree in the garden","He made him from light on the first day"],
    "Genesis 2:7: God formed man from the dust of the ground and breathed into his nostrils the breath of life. We are humble creatures of dust, yet made for close fellowship with God."),
  mc("Why did God make the woman?",
    ["“It is not good for the man to be alone”","Adam asked for a servant","The animals needed a keeper","Adam could not name the animals"],
    "Genesis 2:18: God said He would make a suitable helper for the man, and He made the woman from Adam’s rib (2:22). Jesus later quoted Genesis 1–2 to teach God’s design for marriage (Matthew 19:4–5)."),
  Object.assign(persp("How long were the days of creation?",
    "Christians agree that God created everything out of nothing by His word (Hebrews 11:3) and that Genesis 1 is true. Bible-believing Christians differ on how long the “days” of Genesis 1 were.",
    [
      { name:"Six ordinary days", held:"Many Baptists and evangelicals (young-earth creation)", home:true,
        why:"Each day is marked by “evening” and “morning” and numbered, which normally means an ordinary day (Genesis 1:5). The Sabbath command bases our seven-day week on God’s six days of work and one of rest (Exodus 20:11). This view also holds that death among people came only after Adam’s sin (Romans 5:12).",
        texts:"Genesis 1:5 · Exodus 20:11 · Romans 5:12" },
      { name:"Long ages (day-age)", held:"Some evangelicals (old-earth creation)",
        why:"The Hebrew word for day can mean a longer period, as in Genesis 2:4, which speaks of the whole creation week as “the day” God made the heavens and earth. Scripture reminds us that with the Lord a thousand years are like a day (2 Peter 3:8; Psalm 90:4). This view sees the days as real, ordered ages.",
        texts:"Genesis 2:4 · 2 Peter 3:8 · Psalm 90:4" },
      { name:"Literary framework", held:"Some evangelical scholars",
        why:"Days 1–3 form realms (light, sky and sea, land) and days 4–6 fill them (lights, birds and fish, animals and people), suggesting a carefully crafted pattern. On this view the week is a God-given framework that teaches who made the world and why, rather than how long it took. The seventh day has no closing line of evening and morning, which some read as pointing beyond an ordinary day (Genesis 2:2–3).",
        texts:"Genesis 1:3–31 · Genesis 2:2–3" }
    ],
    "All three views affirm that God alone is Creator, that He made everything from nothing, that Adam and Eve were real people made in His image, and that creation was “very good” (Genesis 1:31)."),
    { weight:'secondary', weightNote:"Faithful Christians differ here; the essential truth is that God created all things, not the exact length of the days." }),
  mc("The New Testament says all things were made through whom?",
    ["The Word, Jesus Christ","Adam","The angels","Moses"],
    "John 1:3: “Through Him all things were made.” The Son was present at creation, which helps explain God’s words in Genesis 1:26: “Let Us make man in Our image.”"),
  build("Genesis 1:1")
]},

// ───────────────────────── 202 ─────────────────────────
{ id:202, title:"The Fall and the First Promise", sub:"Sin enters, and God promises a Rescuer",
  chapters:"Genesis 3", tier:"Foundations", verses:["Genesis 3:15"], items:[
  mc("Which tree had God told Adam not to eat from?",
    ["The tree of the knowledge of good and evil","The tree of life","The fig tree","The olive tree"],
    "Genesis 2:17. Both trees stood in the middle of the garden (2:9). After the Fall the way to the tree of life was guarded (3:24), and it appears again in the new creation (Revelation 22:2)."),
  mc("What did the serpent ask the woman first?",
    ["“Did God really say...?”","“Are you hungry?”","“Where are you?”","“Who told you that you were naked?”"],
    "Genesis 3:1. The first temptation began by casting doubt on God’s word. Revelation 12:9 calls the devil “that ancient serpent.” The other questions are God’s, asked after the Fall (3:9, 11)."),
  mcN("What did Adam and Eve do right after they ate?",
    ["Sewed fig leaves together and hid from God","Ran to tell God what had happened","Ate from the tree of life","Left the garden on their own"],
    "Genesis 3:7–8. Sin brought shame and fear, so they tried to cover themselves and hide. But God came looking for them: “Where are you?” (3:9).",
    ["They hid among the trees instead of coming to God (Genesis 3:8).","God guarded the way to the tree of life (Genesis 3:22–24).","God drove them out (Genesis 3:23–24); they did not leave by choice."]),
  tf("When God asked what had happened, Adam took full responsibility.", false,
    "Adam blamed “the woman whom You gave me,” and the woman blamed the serpent (Genesis 3:12–13). Blame-shifting is as old as sin itself; honest confession is the way back to God (1 John 1:9)."),
  mc("In Genesis 3:15, God said the woman’s seed would do what to the serpent?",
    ["Crush his head","Make peace with him","Chase him from Eden","Hide from him"],
    "Genesis 3:15 is often called the “first gospel.” The serpent would strike the seed’s heel, but the seed would crush his head, a promise fulfilled when Jesus defeated the devil through His death (Hebrews 2:14; Romans 16:20)."),
  mc("What did God make to clothe Adam and Eve?",
    ["Garments of skin","Robes of linen","Better fig-leaf coverings","Cloaks of wool"],
    "Genesis 3:21. Their own fig leaves were not enough, so God Himself provided a covering, which meant an animal died. Many Christians see here an early picture of God covering our sin through sacrifice."),
  tf("God placed cherubim and a whirling sword of flame to guard the way to the tree of life.", true,
    "Genesis 3:24. Sin separated people from God’s presence. The rest of the Bible tells how God opens the way back, finally through Jesus."),
  order("Put these events in order, earliest first.",
    ["God forbids one tree","The serpent tempts the woman","Adam and Eve eat and hide","God promises the crushing seed","They are sent out of Eden"],
    "Genesis 2:17; 3:1–6; 3:7–8; 3:15; 3:23–24. Notice that God spoke His promise of rescue before He sent them out of the garden."),
  mc("How does the New Testament connect Adam and Jesus?",
    ["As in Adam all die, so in Christ all will be made alive","Both were born in Bethlehem","Jesus undid sin by returning to Eden","Adam wrote prophecies about Jesus"],
    "1 Corinthians 15:22. Sin and death came through one man’s disobedience (Romans 5:12); Christ, “the last Adam” (1 Corinthians 15:45), brings life to all who belong to Him."),
  blank("Genesis 3:15", ["enmity","crush"], ["peace","bless","heal"])
]},

// ───────────────────────── 203 ─────────────────────────
{ id:203, title:"Cain and Abel", sub:"Sin crouches at the door",
  chapters:"Genesis 4–5", tier:"Foundations", verses:["Genesis 4:7"], items:[
  mc("What work did Abel do?",
    ["He kept sheep","He farmed the soil","He built cities","He made bronze tools"],
    "Genesis 4:2: Abel kept sheep and Cain worked the soil. Neither job was wrong; the difference lay in their hearts and their offerings (4:3–5)."),
  mcN("Why did God look with favor on Abel’s offering?",
    ["Abel offered in faith, bringing the best of his firstborn","Abel was the older brother","Abel’s offering was the largest","God did not accept farmers"],
    "Genesis 4:4 says Abel brought “the best portions of the firstborn of his flock,” and Hebrews 11:4 says he offered it “by faith.” God looks at the heart behind the gift.",
    ["Cain was born first; Abel came later (Genesis 4:1–2).","The text stresses quality and faith, not size (Genesis 4:4; Hebrews 11:4).","God told Cain he too could be accepted if he did what was right (Genesis 4:7)."]),
  mc("What did God warn Cain was “crouching at your door”?",
    ["Sin","A lion","His brother","A curse"],
    "Genesis 4:7. Sin is pictured like a wild animal waiting to pounce. God gave Cain a warning and a choice: “you must master it.”"),
  mc("What did Cain answer when the LORD asked where Abel was?",
    ["“Am I my brother’s keeper?”","“He is in the field.”","“I have killed him.”","“Ask my father.”"],
    "Genesis 4:9. Cain lied and brushed off responsibility. Scripture’s answer is that we should love one another and not be like Cain (1 John 3:11–12)."),
  tf("The LORD placed a mark on Cain so that no one who found him would kill him.", true,
    "Genesis 4:15. Even while judging Cain, God showed him mercy and protected his life."),
  mc("Who was born to Adam and Eve after Abel’s death?",
    ["Seth","Enoch","Noah","Lamech"],
    "Genesis 4:25. Eve said God had granted “another seed in place of Abel.” In Seth’s family people “began to call upon the name of the LORD” (4:26), and his line leads to Noah (Genesis 5)."),
  mc("What does Genesis 5 say about Enoch?",
    ["He walked with God, and God took him away","He built the ark","He lived 969 years","He named the animals"],
    "Genesis 5:24. In a chapter that keeps repeating “and then he died,” Enoch stands out. Hebrews 11:5 says he was commended as one who pleased God."),
  mc("Who lived the longest of anyone recorded in the Bible?",
    ["Methuselah","Adam","Noah","Enoch"],
    "Methuselah lived 969 years (Genesis 5:27); Adam lived 930 (5:5) and Noah 950 (9:29). Yet even these long lives ended, because death has reigned since Adam (Romans 5:14)."),
  order("Put these events in order, earliest first.",
    ["Cain and Abel bring offerings","God warns Cain about sin","Cain kills Abel","Seth is born","Enoch walks with God"],
    "Genesis 4:3–4; 4:7; 4:8; 4:25; 5:22–24. Even after the first murder, God kept the promised line going through Seth."),
  blank("Genesis 4:7", ["right","crouching","master"], ["wrong","sleeping","obey"])
]},

// ───────────────────────── 204 ─────────────────────────
{ id:204, title:"Noah and the Flood", sub:"Judgment, rescue and a rainbow",
  chapters:"Genesis 6–9", tier:"Foundations", verses:["Genesis 9:13"], items:[
  mc("Why did God decide to send the flood?",
    ["People’s wickedness was great and their thoughts were evil all the time","People had stopped building cities","The earth was too crowded with animals","Noah asked God to judge the world"],
    "Genesis 6:5–6. The LORD was grieved in His heart. The flood shows both how seriously God takes sin and how deeply it grieves Him."),
  mc("What does Genesis 6:8 say about Noah?",
    ["He found favor in the eyes of the LORD","He was the strongest man alive","He was the oldest man on earth","He had never sinned"],
    "Genesis 6:8. Noah was righteous and walked with God (6:9), but the story begins with grace, favor he received. Hebrews 11:7 says he built the ark by faith."),
  mc("What kind of wood was the ark made from?",
    ["Gopher wood","Cedar","Acacia","Olive"],
    "Genesis 6:14. The ark was 300 cubits long, 50 wide and 30 high (6:15), roughly 450 feet long. Noah did everything precisely as God commanded him (6:22)."),
  tf("Noah took only one pair of every kind of animal onto the ark.", false,
    "Genesis 6:19–20 gives pairs of every kind, but 7:2–3 adds seven pairs of every clean animal and bird. Some clean animals were later offered on Noah’s altar (8:20)."),
  mcN("What did the dove bring back to Noah?",
    ["A freshly plucked olive leaf","A cedar twig","A raven’s feather","A bunch of grapes"],
    "Genesis 8:11. The olive leaf showed that the waters had gone down. The dove and olive leaf have become symbols of peace and new beginnings.",
    ["Genesis names an olive leaf, not cedar (Genesis 8:11).","The raven was sent out earlier and kept flying back and forth (Genesis 8:7).","Noah planted a vineyard later (Genesis 9:20), but the dove brought a leaf."]),
  mapQ("Where did the ark come to rest?", "ararat",
    "Genesis 8:4: “on the mountains of Ararat,” in the far north of the lands of Genesis. The text says mountains, a whole range, not one peak."),
  order("Put these events in order, earliest first.",
    ["God tells Noah to build the ark","The LORD shuts Noah’s family in","Rain falls forty days and nights","The ark rests on Ararat","God sets His rainbow in the clouds"],
    "Genesis 6:14; 7:16; 7:12; 8:4; 9:13. The waters prevailed 150 days (7:24) before the ark came to rest."),
  Object.assign(persp("Was the flood global or regional?",
    "Christians agree the flood really happened as God’s judgment on sin and that God saved Noah’s family by grace. They differ on whether the waters covered the whole globe or the whole region where people lived.",
    [
      { name:"A global flood", held:"Most Baptists and many evangelicals", home:true,
        why:"Genesis says “all the high mountains under all the heavens were covered” (7:19–20). God promised never again to destroy the earth by flood (9:11), and since local floods still happen, the promise fits a worldwide flood best. If the flood were only regional, Noah and the animals could have moved away, yet God had him build an ark to keep every kind alive (Genesis 6:19–20). Peter says “the world of that time perished in the flood” (2 Peter 3:6).",
        texts:"Genesis 7:19–20 · Genesis 9:11 · 2 Peter 3:6" },
      { name:"A regional flood", held:"Some evangelical scholars",
        why:"The Hebrew word for “earth” often means “land,” and “all the earth” can describe a whole region, as when every nation came to Egypt for grain (Genesis 41:57). On this view the flood covered the whole inhabited world of that time and still destroyed all mankind outside the ark (7:21–23).",
        texts:"Genesis 41:57 · Genesis 7:21–23" }
    ],
    "Both views affirm that the flood was a real event, that all people outside the ark perished, that God saved eight souls through water (1 Peter 3:20), and that His rainbow promise still stands (Genesis 9:13)."),
    { weight:'secondary', weightNote:"The extent of the flood matters, but believers who trust Scripture land in different places; the flood’s reality and its lesson of judgment and rescue are what all share." }),
  mc("How does the New Testament use the story of Noah?",
    ["As a warning of judgment and a picture of salvation","As proof God will never judge again","As a story only about animals","As a reason to fear water"],
    "Jesus compared the days of Noah to His coming (Matthew 24:37–39). Peter says eight souls were saved through water, a picture tied to baptism (1 Peter 3:20–21). Like the ark, Christ is the one place of safety."),
  build("Genesis 9:13")
]},

// ───────────────────────── 205 ─────────────────────────
{ id:205, title:"The Tower of Babel", sub:"Proud builders and scattered nations",
  chapters:"Genesis 10–11", tier:"Deeper", verses:["Genesis 11:9"], items:[
  mc("At the start of Genesis 11, how many languages did the world have?",
    ["One","Two","Seventy","Twelve"],
    "Genesis 11:1. Genesis 10 lists the nations spreading out after the flood; chapter 11 explains how their languages were divided."),
  mc("What did the builders use instead of stone?",
    ["Baked bricks, with tar for mortar","Cedar logs","Gold and silver","Woven reeds"],
    "Genesis 11:3. Baked brick was the building material of Mesopotamia. Babel is the Hebrew name for Babylon, which began in the land of Shinar (10:10)."),
  mcN("Why did the people want to build the city and tower?",
    ["To make a name for themselves and not be scattered","To worship the LORD together","To escape another flood God had announced","To store grain for a famine"],
    "Genesis 11:4. God had told Noah’s family to fill the earth (9:1), but they gathered to make their own name great. In the next chapter God promises Abram, “I will make your name great” (12:2).",
    ["The tower was about their own glory, not God’s (Genesis 11:4).","God had already promised never again to destroy the earth by flood (Genesis 9:11).","Storing grain for a famine is part of Joseph’s story (Genesis 41)."]),
  tf("The LORD confused their language so they could not understand one another.", true,
    "Genesis 11:7–8. Then they stopped building the city. At Pentecost God gave a beautiful reversal: each person heard the gospel in his own language (Acts 2:6)."),
  mapQ("Where was the tower built, in the land of Shinar?", "babel",
    "Genesis 11:2, 9. Babel (Babylon) later becomes a Bible-wide symbol of proud human power set against God."),
  mc("Which of Noah’s sons was the ancestor of Abram?",
    ["Shem","Ham","Japheth","Lamech"],
    "Genesis 11:10–26 traces Shem’s line down to Terah and Abram. The promised seed of Genesis 3:15 keeps narrowing to one family. Lamech was Noah’s father (5:28–29)."),
  mapQ("Where did Abram’s family come from?", "ur",
    "Genesis 11:31: Terah took Abram, Sarai and Lot and set out from Ur of the Chaldeans for Canaan, but they settled in Haran."),
  order("Put these events in order, earliest first.",
    ["The flood ends","Noah’s descendants spread out","People build a tower in Shinar","God confuses the languages","Terah’s family leaves Ur"],
    "Genesis 8–9; 10; 11:1–4; 11:7–9; 11:31. Babel’s scattering sets the stage for God’s call of Abram."),
  mc("How does God answer Babel in the very next chapter?",
    ["He calls Abram, through whom all families of the earth will be blessed","He sends another flood","He builds His own tower","He gives everyone one language again"],
    "Babel scattered the nations under judgment; in Genesis 12:3 God promises that through Abram “all the families of the earth will be blessed.” Galatians 3:8 calls that promise the gospel announced in advance."),
  blank("Genesis 11:9", ["confused","scattered"], ["united","gathered","blessed"])
]},

// ───────────────────────── 206 ─────────────────────────
{ id:206, title:"The Call of Abram", sub:"Leaving everything to follow God",
  chapters:"Genesis 12–14", tier:"Deeper", verses:["Genesis 12:3"], items:[
  mc("What did the LORD tell Abram to leave?",
    ["His country, his kindred and his father’s household","Only his flocks","His wife Sarai","The land of Egypt"],
    "Genesis 12:1. God called Abram away from everything familiar without naming the destination. Hebrews 11:8 says he “obeyed and went, without knowing where he was going.”"),
  mc("How old was Abram when he left Haran?",
    ["75","100","40","99"],
    "Genesis 12:4. God’s call is not limited by age. Isaac would not be born until Abraham was 100 (21:5)."),
  mapQ("From which city did Abram set out for Canaan?", "haran",
    "Genesis 12:4–5. Terah’s family had stopped in Haran on the way from Ur (11:31). Abram left Haran with Sarai, Lot and all their possessions."),
  mapQ("Where did the LORD appear to Abram and promise the land to his offspring?", "shechem",
    "Genesis 12:6–7: at the Oak of Moreh at Shechem. Abram answered God’s promise by building an altar there."),
  mcN("Why did Abram go down to Egypt?",
    ["There was a severe famine in the land","Pharaoh invited him","God told him to settle there","He was running from Lot"],
    "Genesis 12:10. In Egypt Abram feared for his life and asked Sarai to say she was his sister (12:11–13). Even the father of faith stumbled, yet God protected His promise.",
    ["Pharaoh only became involved after Sarai was taken to the palace (Genesis 12:15).","The text says famine drove him there (Genesis 12:10); God did not command it.","Abram and Lot separated later, back in Canaan (Genesis 13)."]),
  tf("When Abram and Lot separated, Abram let Lot choose the land first.", true,
    "Genesis 13:8–11. Abram chose peace over getting the best land. Lot chose the well-watered plain and pitched his tent toward Sodom (13:12), a choice that led to trouble."),
  mc("Who was the king of Salem who brought bread and wine and blessed Abram?",
    ["Melchizedek","Pharaoh","Abimelech","Nimrod"],
    "Genesis 14:18–20. He was “priest of God Most High,” and Abram gave him a tenth of everything. Hebrews 7 presents him as a picture of Jesus, our priest-king forever."),
  order("Put these events in order, earliest first.",
    ["Terah’s family settles in Haran","God calls Abram to leave","Abram builds an altar at Shechem","Abram goes down to Egypt","Abram rescues Lot"],
    "Genesis 11:31; 12:1–4; 12:6–7; 12:10; 14:14–16. Abram’s 318 trained men rescued Lot (14:14)."),
  mc("Galatians 3:8 says God “foretold the gospel to Abraham.” Which promise does it quote?",
    ["All nations will be blessed through you","You will be king of Salem","Your name will be Israel","You will never face famine"],
    "Genesis 12:3. The blessing for all nations comes through Abraham’s seed, who is Christ (Galatians 3:16). The gospel was God’s plan from the beginning."),
  blank("Genesis 12:3", ["bless","families","blessed"], ["love","kingdoms","saved"])
]},

// ───────────────────────── 207 ─────────────────────────
{ id:207, title:"God’s Covenant with Abraham", sub:"Counted righteous by faith",
  chapters:"Genesis 15–17", tier:"Deeper", verses:["Genesis 15:6"], items:[
  mc("What did God tell Abram to count?",
    ["The stars","The grains of sand","His sheep","His years"],
    "Genesis 15:5: “So shall your offspring be.” Abram was old and childless, yet he trusted God’s word."),
  mc("What happened when Abram believed the LORD?",
    ["It was credited to him as righteousness","He was made a king","He had a son that same year","He was given the land at once"],
    "Genesis 15:6. Paul quotes this verse to show that we are made right with God by faith, not by our works (Romans 4:3; Galatians 3:6)."),
  mcN("In the covenant ceremony, what passed between the pieces of the animals?",
    ["A smoking firepot and a flaming torch","Abram and Sarai","An angel with a sword","A dove and a pigeon"],
    "Genesis 15:17. In that culture both parties walked between the pieces, but here only God did, while Abram was in a deep sleep (15:12). God bound Himself to keep the promise.",
    ["Abram was in a deep sleep (Genesis 15:12); God alone passed through.","No angel with a sword appears here; cherubim with a whirling sword of flame guarded Eden (Genesis 3:24).","The birds were offered but not cut in half (Genesis 15:10)."]),
  mc("When Sarai had no children, whom did she give to Abram?",
    ["Her Egyptian maidservant Hagar","Her sister-in-law Milcah","Rebekah","Leah"],
    "Genesis 16:1–3. Trying to reach God’s promise their own way brought conflict. Yet God saw Hagar in her distress, and she called Him “the God who sees me” (16:13)."),
  tf("God changed Abram’s name to Abraham because He had made him a father of many nations.", true,
    "Genesis 17:5. God renamed him at age ninety-nine (17:1), before he had the son of promise. God speaks of His promises as already done."),
  mc("What new name did God give Sarai?",
    ["Sarah","Hannah","Rachel","Miriam"],
    "Genesis 17:15. God promised that Sarah herself would bear a son, and that his name would be Isaac (17:19)."),
  mc("What sign of the covenant did God give Abraham in Genesis 17?",
    ["Circumcision","The rainbow","The Sabbath","A stone pillar"],
    "Genesis 17:10–11. The rainbow was the sign of God’s covenant with Noah (9:13). The New Testament teaches that what God most wants is a heart changed by His Spirit (Romans 2:29)."),
  order("Put these events in order, earliest first.",
    ["God promises offspring like the stars","God passes between the pieces","Hagar bears Ishmael","Abram becomes Abraham","Sarai becomes Sarah"],
    "Genesis 15:5; 15:17; 16:15; 17:5; 17:15. About thirteen years passed between Ishmael’s birth and the name changes (16:16; 17:1)."),
  mc("Paul notes Abraham was counted righteous before he was circumcised. What does that show?",
    ["Righteousness comes by faith, not by a ritual","Circumcision was a mistake","Abraham earned his righteousness","Only Abraham’s family can be saved"],
    "Romans 4:9–11. Abraham was credited righteous in Genesis 15, years before circumcision in Genesis 17. So he is “the father of all who believe.”"),
  build("Genesis 15:6")
]},

// ───────────────────────── 208 ─────────────────────────
{ id:208, title:"Promise and Test", sub:"Sodom, Isaac and Mount Moriah",
  chapters:"Genesis 18–22", tier:"Deeper", verses:["Genesis 22:8"], items:[
  mc("How many visitors came to Abraham’s tent at the Oaks of Mamre?",
    ["Three","Two","Seven","Twelve"],
    "Genesis 18:1–2. Abraham ran to welcome them. The LORD Himself promised that Sarah would have a son (18:10). Hebrews 13:2 encourages hospitality, since some “have entertained angels without knowing it.”"),
  mc("What did the LORD ask after Sarah laughed at His promise?",
    ["“Is anything too difficult for the LORD?”","“Where are you?”","“Who told you?”","“Why are you afraid?”"],
    "Genesis 18:14. The answer is no. Gabriel told Mary something similar: “no word from God will ever fail” (Luke 1:37)."),
  mcN("For how many righteous people did Abraham finally ask God to spare Sodom?",
    ["Ten","Fifty","One","Forty"],
    "Genesis 18:32. Abraham began at fifty and prayed his way down, appealing to God’s justice: “Will not the Judge of all the earth do what is right?” (18:25).",
    ["Fifty was where Abraham started (Genesis 18:24).","Abraham stopped at ten (Genesis 18:32).","Forty was one step along the way (Genesis 18:29)."]),
  tf("Lot’s wife looked back and became a pillar of salt.", true,
    "Genesis 19:26. Jesus said, “Remember Lot’s wife!” (Luke 17:32), a warning not to cling to a world under God’s judgment."),
  mc("What does the name Isaac mean?",
    ["He laughs","Gift","Strong one","Promise"],
    "Isaac means “he laughs.” Sarah once laughed in doubt (18:12), but at his birth she said, “God has made me laugh” (21:6). God turned doubt into joy."),
  mapQ("Where did God send Abraham to offer Isaac?", "moriah",
    "Genesis 22:2: “the land of Moriah.” Centuries later Solomon built the temple on Mount Moriah in Jerusalem (2 Chronicles 3:1)."),
  mc("Who carried the wood up the mountain?",
    ["Isaac","Abraham","The two servants","The donkey"],
    "Genesis 22:6. Many Christians see a picture of Jesus, the beloved Son, who carried His own cross (John 19:17). Hebrews 11:19 says Abraham reasoned that God could raise the dead."),
  mc("What did God provide in place of Isaac?",
    ["A ram caught by its horns in a thicket","A lamb from Abraham’s flock","A dove","A calf"],
    "Genesis 22:13. Abraham named the place “The LORD Will Provide” (22:14). John the Baptist later pointed to Jesus as “the Lamb of God, who takes away the sin of the world” (John 1:29)."),
  order("Put these events in order, earliest first.",
    ["Three visitors come to Abraham’s tent","Abraham pleads for Sodom","Sodom is destroyed","Isaac is born","God tests Abraham on Moriah"],
    "Genesis 18:2; 18:23–32; 19:24–25; 21:2; 22:1–2. Abraham was 100 when Isaac was born (21:5)."),
  build("Genesis 22:8")
]},

// ───────────────────────── 209 ─────────────────────────
{ id:209, title:"Isaac, Rebekah, Jacob and Esau", sub:"The promise passes to the next generation",
  chapters:"Genesis 23–27", tier:"Deeper", verses:["Genesis 26:24"], items:[
  mapQ("Where did Abraham bury Sarah, in the cave of Machpelah?", "hebron",
    "Genesis 23:19: near Mamre, that is, Hebron. This field was the first piece of the promised land Abraham owned, and later Abraham, Isaac and Jacob were buried there too (25:9; 49:31; 50:13)."),
  mc("What sign did Abraham’s servant ask God for at the spring?",
    ["A young woman who would offer water to him and his camels","A star over the right tent","A dream in the night","A young woman wearing a gold ring"],
    "Genesis 24:14. Before he finished praying, Rebekah came out with her jar (24:15). Watering ten thirsty camels (24:10) was hard work that showed her generous heart."),
  tf("Isaac loved Rebekah and was comforted after his mother’s death.", true,
    "Genesis 24:67. Isaac was forty when he married Rebekah (25:20)."),
  mc("What did Isaac do when Rebekah could not have children?",
    ["He prayed to the LORD for her","He took another wife","He moved to Egypt","He gave up hope"],
    "Genesis 25:21: “the LORD heard his prayer.” Isaac was sixty when the twins were born (25:26), so they waited about twenty years."),
  mc("What did God tell Rebekah about the twins in her womb?",
    ["The older will serve the younger","The younger will serve the older","Both will be kings of Egypt","They will never quarrel"],
    "Genesis 25:23. Paul uses this to show that God’s choice rests on His calling, not on human works (Romans 9:12)."),
  mcN("What did Esau trade his birthright for?",
    ["Bread and lentil stew","A flock of sheep","His father’s blessing","A bow and arrows"],
    "Genesis 25:29–34: “Thus Esau despised his birthright.” Hebrews 12:16 warns us not to trade what lasts for a single meal.",
    ["Esau traded it for a meal, not livestock (Genesis 25:34).","The blessing was separate; Jacob took it later by deceit (Genesis 27:36).","Esau was a skillful hunter (Genesis 25:27), but he traded the birthright for food."]),
  mc("How did Jacob trick his father Isaac?",
    ["He pretended to be Esau","He hid Isaac’s food","He moved Isaac’s tent","He sent Esau far away"],
    "Genesis 27:18–19: Jacob said, “I am Esau, your firstborn.” God’s promise never needed trickery, and the lie brought years of fear and family pain (27:41–43)."),
  order("Put these events in order, earliest first.",
    ["Sarah dies and is buried","Rebekah meets the servant at the spring","Jacob and Esau are born","Esau sells his birthright","Jacob takes Esau’s blessing"],
    "Genesis 23:19; 24:15; 25:24–26; 25:33; 27:27."),
  mc("God told Isaac, “through your offspring all nations of the earth will be blessed.” Whose promise was being passed on?",
    ["The promise God made to Abraham","A promise Esau made","A promise from Pharaoh","A promise from Laban"],
    "Genesis 26:3–4. The covenant passes from Abraham to Isaac to Jacob, and Matthew 1:2 traces Jesus through this same family."),
  blank("Genesis 26:24", ["afraid","with","bless"], ["ashamed","before","test"])
]},

// ───────────────────────── 210 ─────────────────────────
{ id:210, title:"Jacob’s Ladder and Wrestling with God", sub:"A schemer meets God and gets a new name",
  chapters:"Genesis 28–36", tier:"Theologian", verses:["Genesis 28:15"], items:[
  mapQ("Where did Jacob dream of a ladder reaching to heaven?", "bethel",
    "Genesis 28:19. Jacob called the place Bethel, saying, “This is none other than the house of God” (28:17). He was on his way from Beersheba to Haran (28:10)."),
  mc("What did Jacob see going up and down the ladder?",
    ["God’s angels","Stars","Birds","His brothers"],
    "Genesis 28:12. Jesus told Nathanael that the angels of God would ascend and descend on the Son of Man (John 1:51). Jesus Himself is the true bridge between heaven and earth."),
  mc("What did Jacob say when he woke up?",
    ["“Surely the LORD is in this place, and I was unaware of it.”","“I will never return to this place.”","“This is the tower of Babel.”","“My brother has found me.”"],
    "Genesis 28:16. Jacob was running for his life after deceiving his family, yet God met him with promises he did not deserve. That is grace."),
  mcN("How many years did Jacob first agree to work for Rachel?",
    ["Seven","One","Fourteen","Twenty"],
    "Genesis 29:18–20: “it seemed but a few days because of his love for her.” Then Laban gave him Leah instead (29:25). The deceiver was deceived, and he served seven more years.",
    ["One year is far too short; Jacob offered seven (Genesis 29:18).","Fourteen was the total for both daughters, after Laban’s trick (Genesis 31:41).","Twenty was Jacob’s whole stay with Laban (Genesis 31:41)."]),
  mc("Which son of Leah became the tribe of kings, from which Jesus came?",
    ["Judah","Reuben","Levi","Joseph"],
    "Genesis 29:35: Leah said, “This time I will praise the LORD.” Jacob later said the scepter would not depart from Judah (49:10). Joseph was Rachel’s son."),
  tf("Jacob refused to let go of the man he wrestled until the man blessed him.", true,
    "Genesis 32:26. Jacob limped away with a dislocated hip (32:25), but blessed. Hosea 12:4 says he “wept and sought His favor.”"),
  mc("What new name was Jacob given after wrestling?",
    ["Israel","Abraham","Edom","Judah"],
    "Genesis 32:28: “because you have struggled with God and with men, and you have prevailed.” The whole nation would carry this name. God confirmed it at Bethel (35:10)."),
  Object.assign(persp("Who wrestled with Jacob?",
    "Genesis 32:24 calls him “a man,” yet afterward Jacob said, “I have seen God face to face” (32:30). Christians agree Jacob truly met God that night, but explain the wrestler in different ways.",
    [
      { name:"Christ before His birth", held:"Many Baptist and Reformed teachers",
        why:"Jacob says he saw God face to face (32:30), yet no one has seen God the Father; the Son is the one who makes God known (John 1:18). So many see here an appearance of the eternal Son in human form, long before Bethlehem.",
        texts:"Genesis 32:30 · John 1:18" },
      { name:"The angel of the LORD", held:"Many Jewish and some Christian interpreters",
        why:"Hosea says Jacob “struggled with the angel and prevailed” (Hosea 12:4). On this view God met Jacob through a heavenly messenger who spoke with God’s full authority, so meeting him was meeting God.",
        texts:"Hosea 12:3–4" },
      { name:"God, left as a mystery", held:"Some cautious interpreters",
        why:"The man refused to tell Jacob his name (Genesis 32:29), and Hosea simply calls him “the LORD God of Hosts” (Hosea 12:5). This view affirms that God Himself was present but avoids saying more than the text says.",
        texts:"Genesis 32:29–30 · Hosea 12:5" }
    ],
    "All agree that Jacob truly met God, that God humbled him and blessed him, and that the new name Israel came by grace."),
    { weight:'secondary', weightNote:"This is a question of interpretation; it does not change the gospel or the main lesson of the passage." }),
  order("Put these events in order, earliest first.",
    ["Jacob dreams of a ladder at Bethel","Jacob marries Leah and Rachel","Jacob wrestles at Peniel","Esau runs to embrace Jacob","Rachel dies giving birth to Benjamin"],
    "Genesis 28:12; 29:25–28; 32:24–30; 33:4; 35:18–19. Esau, who once planned to kill him, ran to embrace him, and they both wept (33:4)."),
  blank("Genesis 28:15", ["watch","leave","promised"], ["judge","test","spoken"])
]},

// ───────────────────────── 211 ─────────────────────────
{ id:211, title:"Joseph Sold into Egypt", sub:"From the pit to Pharaoh’s court",
  chapters:"Genesis 37–41", tier:"Theologian", verses:["Genesis 39:2"], items:[
  mc("What did Israel (Jacob) make for Joseph that stirred his brothers’ jealousy?",
    ["A robe of many colors","A gold ring","A silver cup","A sword"],
    "Genesis 37:3–4. Jacob loved Joseph more than his other sons, and favoritism bred hatred, just as it had in Jacob’s own childhood (25:28)."),
  mc("In Joseph’s second dream, what bowed down to him?",
    ["The sun, moon and eleven stars","Seven heads of grain","Seven fat cows","His father’s camels"],
    "Genesis 37:9. In the first dream his brothers’ sheaves bowed to his sheaf (37:7). Years later his brothers bowed before him in Egypt (42:6)."),
  mapQ("Joseph’s father sent him from Hebron to find his brothers near which town?", "shechem",
    "Genesis 37:13–14. Joseph went to Shechem, then on to Dothan, where his brothers saw him coming and plotted against him (37:17–18)."),
  mcN("For how much was Joseph sold?",
    ["Twenty shekels of silver","Thirty pieces of silver","Fifty shekels of gold","A goat"],
    "Genesis 37:28. Judah suggested selling him instead of killing him (37:26–27). Jesus too was handed over for silver by one of His own (Matthew 26:15).",
    ["Thirty pieces of silver was the price paid to Judas for Jesus (Matthew 26:15).","The price was silver, not gold (Genesis 37:28).","The brothers dipped Joseph’s robe in goat’s blood to fool their father (Genesis 37:31)."]),
  tf("Even as a slave in Potiphar’s house and later in prison, the LORD was with Joseph.", true,
    "Genesis 39:2, 21. God’s presence did not make life easy, but Joseph was never alone. Tempted by Potiphar’s wife, he said, “How could I do such a great evil and sin against God?” (39:9)."),
  mc("Who did Joseph say gives the meaning of dreams?",
    ["God","Joseph himself","Pharaoh’s magicians","The stars"],
    "Genesis 40:8 and 41:16. Joseph refused to take the credit: “I myself cannot do it,” he said, “but God will give Pharaoh a sound answer.”"),
  mc("What did Pharaoh’s dreams of seven fat cows and seven thin cows mean?",
    ["Seven years of plenty, then seven years of famine","Seven kings would rule Egypt","Egypt would win seven battles","The Nile would flood for seven days"],
    "Genesis 41:25–30. God revealed what He was about to do so that Egypt, and Jacob’s family, could be saved."),
  mc("How old was Joseph when he entered Pharaoh’s service?",
    ["Thirty","Seventeen","Forty","Twenty"],
    "Genesis 41:46. He was seventeen in Genesis 37:2, so about thirteen years of slavery and prison came first. God’s timing can feel slow, but it is never late."),
  order("Put these events in order, earliest first.",
    ["Joseph dreams of sheaves and stars","His brothers sell him","He serves in Potiphar’s house","He interprets dreams in prison","Pharaoh puts him over Egypt"],
    "Genesis 37:5–9; 37:28; 39:1–2; 40:8; 41:41."),
  build("Genesis 39:2")
]},

// ───────────────────────── 212 ─────────────────────────
{ id:212, title:"Joseph Forgives His Brothers", sub:"What they meant for evil, God meant for good",
  chapters:"Genesis 42–50", tier:"Theologian", verses:["Genesis 50:20"], items:[
  mc("When Joseph’s brothers came to Egypt to buy grain, what did they do?",
    ["Bowed down before him with their faces to the ground","Recognized him at once","Tried to buy him back","Refused to speak to him"],
    "Genesis 42:6. Joseph’s boyhood dreams came true (37:7–9). Joseph recognized his brothers, but they did not recognize him (42:8)."),
  mapQ("Where did Jacob’s family move to survive the famine?", "egypt",
    "Genesis 46:3–4: God told Jacob, “Do not be afraid to go down to Egypt, for I will make you into a great nation there.” Seventy members of the family were counted (46:27)."),
  mcN("Which brother offered to stay as a slave in Benjamin’s place?",
    ["Judah","Reuben","Simeon","Levi"],
    "Genesis 44:18, 33. The brother who once proposed selling Joseph (37:26–27) now offered himself in place of another. From Judah’s line came Jesus, who gave Himself in our place.",
    ["Reuben offered his two sons as a pledge to Jacob earlier (Genesis 42:37), but Judah made the plea to stand in Benjamin’s place.","Simeon was the brother held in Egypt (Genesis 42:24).","Levi does not speak in this scene."]),
  mc("What did Joseph say when he revealed himself?",
    ["“I am Joseph! Is my father still alive?”","“Now you will pay for what you did.”","“Go home and never return.”","“I have forgotten you all.”"],
    "Genesis 45:3. His brothers were terrified, but Joseph wept, drew them near (45:4) and spoke words of grace instead of revenge."),
  tf("Joseph told his brothers that God had sent him ahead of them to save lives.", true,
    "Genesis 45:5, 7. Joseph saw God’s hand even behind the evil done to him. That did not excuse their sin; it showed God’s greater purpose (Romans 8:28)."),
  mc("What did Jacob prophesy about Judah?",
    ["The scepter will not depart from Judah","Judah will be a priest forever","Judah will return to Ur","Judah will rule Egypt"],
    "Genesis 49:10. A promise of a royal line, fulfilled in King David and finally in Jesus, “the Lion of the tribe of Judah” (Revelation 5:5)."),
  mc("How is Joseph a picture of Jesus?",
    ["Rejected by his brothers, he was raised high and saved many lives","He was born in Bethlehem","He was a carpenter","He never faced temptation"],
    "Like Joseph, Jesus was rejected by His own, sold for silver, and raised to the highest place (Acts 7:9–10; Philippians 2:9), and He offers forgiveness to those who wronged Him."),
  mc("What did Joseph ask his family to do with his bones?",
    ["Carry them up to the promised land when God visits them","Bury them beside Pharaoh","Scatter them in the Nile","Keep them in Jacob’s tent"],
    "Genesis 50:24–25. Joseph died trusting God’s promise to Abraham, Isaac and Jacob. Moses carried his bones out in the exodus (Exodus 13:19), and Hebrews 11:22 calls it faith."),
  order("Put these events in order, earliest first.",
    ["Ten brothers go to Egypt for grain","Judah offers himself for Benjamin","Joseph reveals himself","Jacob’s family moves to Egypt","Joseph reassures his brothers after Jacob dies"],
    "Genesis 42:3; 44:33; 45:3; 46:5–7; 50:15–21. Genesis ends in Egypt, waiting for God to keep His promise (50:24)."),
  blank("Genesis 50:20", ["evil","good","preserve"], ["harm","glory","punish"])
]}
];

const reads = {
  201:{ ref:"Genesis 1:1–27", book:"Genesis", why:"God speaks the world into being, day by day, and crowns it with people made in His image." },
  202:{ ref:"Genesis 3:1–24", book:"Genesis", why:"The serpent’s lie, the first sin, and God’s first promise of a Rescuer all happen in this one chapter." },
  203:{ ref:"Genesis 4:1–16", book:"Genesis", why:"Two brothers, two offerings, and a warning about sin that still speaks today." },
  204:{ ref:"Genesis 6:5–22", book:"Genesis", why:"In a world full of violence, God finds one man who walks with Him and tells him to build an ark." },
  205:{ ref:"Genesis 11:1–9", book:"Genesis", why:"Proud builders try to reach heaven, and God scatters the nations." },
  206:{ ref:"Genesis 12:1–20", book:"Genesis", why:"God calls Abram, gives him huge promises, and stays faithful even when Abram stumbles." },
  207:{ ref:"Genesis 15:1–21", book:"Genesis", why:"Abram believes God’s promise, and God binds Himself to keep it." },
  208:{ ref:"Genesis 22:1–19", book:"Genesis", why:"Abraham’s greatest test points ahead to the Father who did not spare His own Son." },
  209:{ ref:"Genesis 25:19–34", book:"Genesis", why:"Twins wrestle before birth, and a hungry hunter trades away his birthright." },
  210:{ ref:"Genesis 28:10–22", book:"Genesis", why:"Running from home, Jacob meets God at a ladder to heaven and hears His promise." },
  211:{ ref:"Genesis 37:1–28", book:"Genesis", why:"A favored son with big dreams is thrown into a pit and sold by his own brothers." },
  212:{ ref:"Genesis 45:1–15", book:"Genesis", why:"Joseph reveals himself and forgives the brothers who sold him." }
};

const responds = {
  201:{ q:"Where did you notice God’s creativity and care this week, in nature or in another person?",
    pray:["the beauty of creation","forgetting I am His creature","eyes to see His glory"],
    acts:["Spend ten minutes outside and thank God for three things He made","Treat someone you find difficult as an image-bearer of God","Take a real day of rest this week and use part of it to worship"] },
  202:{ q:"When you sin, is your first move to hide, to blame, or to come back to God?",
    pray:["the promise of the crushing seed","the sins I try to hide","courage to confess honestly"],
    acts:["Confess one specific sin to God without making excuses","Apologize to someone without blaming anyone else","Thank Jesus that He covers your shame"] },
  203:{ q:"What sin is “crouching at your door” right now, and how will you master it with God’s help?",
    pray:["His mercy even in judgment","jealousy or anger in my heart","help to master sin"],
    acts:["Name one temptation and plan how to avoid it","Do something kind for a brother, sister or friend","Give God your best this week, not your leftovers"] },
  204:{ q:"Where do you need to trust God and obey Him even when others think it is foolish?",
    pray:["His promise-keeping faithfulness","fear of what others think","steady obedience like Noah"],
    acts:["Notice a rainbow or the sky and remember God keeps His promises","Do one thing God has asked of you that you have put off","Tell someone how Jesus is your place of safety"] },
  205:{ q:"Where are you tempted to make a name for yourself instead of honoring God’s name?",
    pray:["a God who humbles the proud","pride and wanting credit","a heart that seeks His glory"],
    acts:["Do one good deed this week in secret","Pray for a people group who speak a different language","Give credit to someone else for something you did together"] },
  206:{ q:"What might God be asking you to leave behind so you can follow Him?",
    pray:["His call and His promises","clinging to comfort and security","faith to obey without seeing everything"],
    acts:["Write down one step of obedience and take it this week","Let someone else have the first choice, as Abram did","Ask God how you can be a blessing to a neighbor"] },
  207:{ q:"Are you trusting what Jesus has done for you, or trying to earn God’s approval?",
    pray:["righteousness given by faith","trying to earn His love","faith to believe His promises"],
    acts:["Look at the night sky and thank God for His promises","Memorize Genesis 15:6","Tell a friend the difference between grace and earning"] },
  208:{ q:"What is the hardest thing for you to hold with an open hand before God?",
    pray:["the Lamb God provided","holding tightly to good gifts","trust that the LORD will provide"],
    acts:["Pray for a city or person you care about, as Abraham did for Sodom","Give something you value to someone in need","Read John 3:16 and compare it with Genesis 22"] },
  209:{ q:"Is there anything lasting you are tempted to trade for something quick and easy?",
    pray:["His promises passed down through generations","impatience and shortcuts","patience to wait on Him"],
    acts:["Pray for someone in an older or younger generation of your family","Turn down one quick pleasure that pulls you from God","Serve someone generously, as Rebekah did at the well"] },
  210:{ q:"Where have you met God in a place you did not expect Him?",
    pray:["His presence wherever I go","scheming to get my own way","a new identity in Him"],
    acts:["Take a quiet walk and pray honestly about a struggle","Make peace with someone you have wronged","Write down a promise from God to carry with you this week"] },
  211:{ q:"How can you stay faithful to God in a hard place you did not choose?",
    pray:["His presence in hard places","bitterness toward those who hurt me","faithfulness when no one is watching"],
    acts:["Do your work this week as if for the Lord","Say no to a temptation, as Joseph did","Encourage someone who is going through an unfair situation"] },
  212:{ q:"Is there someone you need to forgive, trusting God to bring good from what happened?",
    pray:["God’s good purposes in pain","grudges I still hold","grace to forgive fully"],
    acts:["Pray by name for someone who hurt you","Speak a kind word to someone who has wronged you","Write down a hard thing God has used for good in your life"] }
};

const verses = {
  "Genesis 1:1":"In the beginning God created the heavens and the earth.",
  "Genesis 3:15":"And I will put enmity between you and the woman, and between your seed and her seed. He will crush your head, and you will strike his heel.”",
  "Genesis 4:7":"If you do what is right, will you not be accepted? But if you refuse to do what is right, sin is crouching at your door; it desires you, but you must master it.”",
  "Genesis 9:13":"I have set My rainbow in the clouds, and it will be a sign of the covenant between Me and the earth.",
  "Genesis 11:9":"That is why it is called Babel, for there the LORD confused the language of the whole world, and from that place the LORD scattered them over the face of all the earth.",
  "Genesis 12:3":"I will bless those who bless you and curse those who curse you; and all the families of the earth will be blessed through you.”",
  "Genesis 15:6":"Abram believed the LORD, and it was credited to him as righteousness.",
  "Genesis 22:8":"Abraham answered, “God Himself will provide the lamb for the burnt offering, my son.” And the two walked on together.",
  "Genesis 26:24":"and that night the LORD appeared to him and said, “I am the God of your father Abraham. Do not be afraid, for I am with you. I will bless you and multiply your descendants for the sake of My servant Abraham.”",
  "Genesis 28:15":"Look, I am with you, and I will watch over you wherever you go, and I will bring you back to this land. For I will not leave you until I have done what I have promised you.”",
  "Genesis 39:2":"And the LORD was with Joseph, and he became a successful man, serving in the household of his Egyptian master.",
  "Genesis 50:20":"As for you, what you intended against me for evil, God intended for good, in order to accomplish a day like this—to preserve the lives of many people."
};

const verseNotes = {
  "Genesis 1:1":"The Bible’s first sentence tells us who God is: the eternal Creator of everything. Every other truth in Scripture stands on this foundation.",
  "Genesis 3:15":"Called the “first gospel,” this promise announces that a descendant of the woman would defeat the serpent. Christians see it fulfilled in Jesus’ victory at the cross.",
  "Genesis 4:7":"God warns that sin is like a crouching animal, eager to pounce. He also tells us we must master it, and through Christ we can.",
  "Genesis 9:13":"The rainbow is God’s own sign that He keeps His promises. Every rainbow is a reminder of His mercy and faithfulness.",
  "Genesis 11:9":"Human pride ends in confusion and scattering. It sets the stage for God’s plan to bless all the scattered nations through Abraham.",
  "Genesis 12:3":"God’s promise to Abram reaches far beyond one family: all the families of the earth will be blessed. Paul calls this the gospel announced in advance (Galatians 3:8).",
  "Genesis 15:6":"This verse shows that God counts people righteous by faith. Paul builds his teaching on salvation by grace through faith on it (Romans 4:3).",
  "Genesis 22:8":"Abraham trusted that God would provide the lamb. God did, and ultimately He provided His own Son, the Lamb of God (John 1:29).",
  "Genesis 26:24":"God repeats His promise to the next generation: do not be afraid, for He is with them. His faithfulness does not end when one generation passes.",
  "Genesis 28:15":"Jacob was running away, yet God promised to be with him and never leave him. God’s presence does not depend on our deserving it.",
  "Genesis 39:2":"Joseph was a slave in a foreign land, yet the LORD was with him. God’s presence is not limited by our circumstances.",
  "Genesis 50:20":"Joseph saw that God can turn even evil acts toward good purposes. It is one of the Bible’s clearest windows into God’s sovereign care."
};

const chars = [
  { id:"adam",     n:"Adam",                    ini:"AD", r:"rare",      fact:"Adam was formed from the dust of the ground and given the breath of life by God (Genesis 2:7)." },
  { id:"eve",      n:"Eve",                     ini:"EV", r:"rare",      fact:"Adam named her Eve because she would be the mother of all the living (Genesis 3:20)." },
  { id:"noah",     n:"Noah",                    ini:"NO", r:"epic",      fact:"Noah found favor in the eyes of the LORD and built the ark exactly as God commanded (Genesis 6:8, 22)." },
  { id:"abraham",  n:"Abraham",                 ini:"AB", r:"legendary", fact:"Abram believed the LORD, and it was credited to him as righteousness (Genesis 15:6)." },
  { id:"sarah",    n:"Sarah",                   ini:"SA", r:"rare",      fact:"Sarah laughed at God’s promise, then laughed for joy when Isaac was born in her old age (Genesis 18:12; 21:6)." },
  { id:"isaac",    n:"Isaac",                   ini:"IS", r:"common",    fact:"Isaac carried the wood up Mount Moriah, where God provided a ram in his place (Genesis 22:6, 13)." },
  { id:"rebekah",  n:"Rebekah",                 ini:"RE", r:"common",    fact:"Rebekah offered to draw water for a stranger’s camels, answering his prayer before he finished it (Genesis 24:15, 19)." },
  { id:"jacob",    n:"Jacob",                   ini:"JA", r:"epic",      fact:"After wrestling through the night, Jacob received the new name Israel (Genesis 32:28)." },
  { id:"josephg",  n:"Joseph (son of Jacob)",   ini:"JO", r:"legendary", fact:"Joseph told the brothers who sold him that God had intended it for good, to preserve many lives (Genesis 50:20)." }
];

const looks = {
  adam:    { skin:'c', hair:'brn', style:'curly', beard:'short', robe:'#8a6a45', trim:'#6f8f4e', acc:'none' },
  eve:     { skin:'c', hair:'blk', fem:1, head:'veil', headC:'#9fb57a', robe:'#6f8f4e', trim:'#8a6a45', acc:'leaf' },
  noah:    { skin:'b', hair:'wht', style:'long', beard:'long', age:'old', head:'cloth', headC:'#ddd0b0', band:'#6b4f33', robe:'#3f6a8f', trim:'#cdb37a', acc:'leaf' },
  abraham: { skin:'c', hair:'gry', style:'long', beard:'long', age:'old', head:'turban', headC:'#efe6d2', band:'#8a3b2e', robe:'#7b2e3a', trim:'#d9b45a', acc:'star' },
  sarah:   { skin:'b', hair:'gry', fem:1, head:'veil', headC:'#ead7c6', age:'old', joy:1, robe:'#b0657d', trim:'#e3c27a', acc:'gift' },
  isaac:   { skin:'b', hair:'brn', style:'cap', beard:'short', head:'cloth', headC:'#d9cfb8', band:'#5b4a2e', robe:'#c08a3e', trim:'#5b4a2e', acc:'beam' },
  rebekah: { skin:'b', hair:'brn', fem:1, head:'veil', headC:'#cfe0e8', age:'young', robe:'#2f7f86', trim:'#e0c070', acc:'jar' },
  jacob:   { skin:'c', hair:'blk', style:'curly', beard:'full', head:'cloth', headC:'#cbb994', band:'#3f4f7a', robe:'#3f4f7a', trim:'#c8a24a', acc:'crook' },
  josephg: { skin:'c', hair:'blk', style:'cap', beard:'none', age:'young', robe:'#d9822b', trim:'#3a8fb7', acc:'cloak' }
};

const profiles = {
  adam:{ title:"The first man",
    bio:"Adam was formed by God from the dust and placed in Eden to work and keep the garden. When he disobeyed, sin and death entered the world. The New Testament calls Jesus “the last Adam,” who brings the life Adam lost.",
    story:[["Formed from the dust","Genesis 2:7"],["Placed in Eden to keep it","Genesis 2:15"],["Names the animals","Genesis 2:20"],["Eats the forbidden fruit","Genesis 3:6"],["Clothed by God and sent out","Genesis 3:21"],["Dies at 930","Genesis 5:5"]],
    said:"Genesis 2:23",
    links:[["eve","wife"],["noah","descendant"]],
    lv:[201,202,203],
    ask:[
      ["From what did the LORD God form Adam?","The dust of the ground","A rib","Clay from the Nile","The light of day one","Genesis 2:7: God formed man from the dust and breathed life into him."],
      ["Where did God place Adam to cultivate and keep it?","The Garden of Eden","The land of Shinar","Ur of the Chaldeans","Mount Ararat","Genesis 2:15: work was part of God’s good design before the Fall."],
      ["Which tree was Adam told not to eat from?","The tree of the knowledge of good and evil","The tree of life","The fig tree","The olive tree","Genesis 2:17."],
      ["Who gave names to the livestock, birds and beasts?","Adam","Eve","Noah","The angels","Genesis 2:19–20: whatever the man called each creature, that was its name."],
      ["Whom did Adam blame after eating the fruit?","The woman God had given him","The serpent","An angel","Nobody","Genesis 3:12: “The woman whom You gave me, she gave me fruit from the tree.”"],
      ["How long did Adam live?","930 years","969 years","120 years","950 years","Genesis 5:5. Methuselah lived 969 years and Noah 950."],
      ["The New Testament calls Jesus “the last Adam.” What does He give that Adam lost?","Life","Land","Riches","A new garden on earth","1 Corinthians 15:22, 45: in Adam all die, but in Christ all will be made alive."]
    ]},
  eve:{ title:"Mother of all the living",
    bio:"Eve was made from Adam’s rib to be his suitable helper. Deceived by the serpent, she ate the forbidden fruit, yet she heard God’s first promise that her seed would crush the serpent’s head.",
    story:[["Made from Adam’s rib","Genesis 2:22"],["Tempted by the serpent","Genesis 3:1"],["Eats and gives fruit to Adam","Genesis 3:6"],["Hears the promise of her seed","Genesis 3:15"],["Named Eve","Genesis 3:20"],["Gives birth to Seth","Genesis 4:25"]],
    said:"Genesis 3:13",
    links:[["adam","husband"]],
    lv:[201,202,203],
    ask:[
      ["From what did God make the woman?","A rib taken from the man","The dust of the ground","A branch from a tree","The waters","Genesis 2:22."],
      ["Why was she named Eve?","She would be the mother of all the living","She was made in the evening","She came from the east","She was the last thing God made","Genesis 3:20."],
      ["What did the serpent first cast doubt on?","What God had said","Adam’s love","The beauty of the garden","The names of the animals","Genesis 3:1: “Did God really say...?”"],
      ["What drew the woman to the forbidden fruit?","It looked good for food, pleasing to the eyes, and desirable for wisdom","Its sweet smell alone","Adam’s urging","A dream the night before","Genesis 3:6; compare 1 John 2:16."],
      ["Whom did God say would crush the serpent’s head?","The woman’s seed","The woman herself","Adam","An angel","Genesis 3:15, the first promise of a Savior."],
      ["Which son did Eve name, saying God had granted another seed in place of Abel?","Seth","Cain","Enoch","Noah","Genesis 4:25."],
      ["What did God make to clothe Adam and Eve?","Garments of skin","Fig leaves","Linen robes","Woven grass","Genesis 3:21."]
    ]},
  noah:{ title:"Builder of the ark",
    bio:"Noah lived in a violent, corrupt world, yet he found favor with God and walked with Him. By faith he built the ark, and God saved his family and the animals through the flood, then made a covenant sealed with the rainbow.",
    story:[["Finds favor with the LORD","Genesis 6:8"],["Builds the ark as God commanded","Genesis 6:22"],["Enters the ark with his family","Genesis 7:7"],["Sends out the dove","Genesis 8:11"],["Builds an altar","Genesis 8:20"],["Receives the rainbow covenant","Genesis 9:13"]],
    said:"Genesis 9:26",
    links:[["adam","ancestor"],["abraham","descendant"]],
    lv:[203,204,205],
    ask:[
      ["What did Noah find in the eyes of the LORD?","Favor","Gold","A vision of Eden","A new name","Genesis 6:8."],
      ["What wood was the ark made from?","Gopher wood","Cedar","Acacia","Oak","Genesis 6:14."],
      ["How long did the rain fall?","Forty days and forty nights","Seven days","One full year","Twelve days","Genesis 7:12. The waters then prevailed for 150 days (7:24)."],
      ["Who shut the door of the ark?","The LORD","Noah","Shem","An angel","Genesis 7:16: “Then the LORD shut him in.”"],
      ["What did the dove bring back?","A freshly plucked olive leaf","A cedar branch","A grape vine","A small stone","Genesis 8:11."],
      ["Where did the ark come to rest?","The mountains of Ararat","Mount Sinai","Mount Moriah","The plain of Shinar","Genesis 8:4."],
      ["What is the sign of God’s covenant never again to destroy the earth by flood?","The rainbow","Circumcision","A stone pillar","The Sabbath","Genesis 9:11–13."]
    ]},
  abraham:{ title:"Father of the faithful",
    bio:"God called Abram out of Ur and Haran with promises of land, offspring and blessing for all nations. He believed God and was counted righteous, and he trusted God even when asked to offer Isaac. Paul calls him the father of all who believe.",
    story:[["Called to leave his country","Genesis 12:1"],["Believes God’s promise","Genesis 15:6"],["Renamed Abraham","Genesis 17:5"],["Welcomes three visitors","Genesis 18:2"],["Offers Isaac on Moriah","Genesis 22:9"],["Buries Sarah at Hebron","Genesis 23:19"]],
    said:"Genesis 22:8",
    links:[["sarah","wife"],["isaac","son"],["jacob","grandson"],["noah","ancestor"]],
    lv:[205,206,207,208,209],
    ask:[
      ["From which city did Abram’s family first set out?","Ur of the Chaldeans","Egypt","Babel","Bethel","Genesis 11:31."],
      ["How old was Abram when he left Haran?","75","99","100","40","Genesis 12:4."],
      ["What did God say all the families of the earth would receive through Abram?","Blessing","Land","Riches","Judgment","Genesis 12:3; Galatians 3:8 calls this the gospel announced in advance."],
      ["What was credited to Abram as righteousness?","Believing the LORD","Building altars","Giving a tenth","Being circumcised","Genesis 15:6; Romans 4:3."],
      ["What does the name Abraham signify?","Father of many nations","Friend of kings","He laughs","Wanderer","Genesis 17:5."],
      ["To whom did Abram give a tenth of everything?","Melchizedek","Pharaoh","Lot","Terah","Genesis 14:20."],
      ["What did God provide on Mount Moriah in place of Isaac?","A ram caught in a thicket","A lamb from the flock","A dove","A young bull","Genesis 22:13."],
      ["What did Jesus say Abraham did about His day?","Rejoiced to see it","Never heard of it","Feared it","Wrote a book about it","John 8:56: “He saw it and was glad.”"]
    ]},
  sarah:{ title:"Mother of the promised son",
    bio:"Sarai was barren for many years and once laughed at God’s promise. God renamed her Sarah and gave her Isaac in her old age, at the very time He had promised. Hebrews honors her faith in the God who keeps His word.",
    story:[["Barren for many years","Genesis 11:30"],["Gives Hagar to Abram","Genesis 16:2"],["Renamed Sarah","Genesis 17:15"],["Laughs at the promise","Genesis 18:12"],["Bears Isaac in old age","Genesis 21:2"],["Buried at Hebron","Genesis 23:19"]],
    said:"Genesis 21:6",
    links:[["abraham","husband"],["isaac","son"]],
    lv:[205,206,207,208,209],
    ask:[
      ["What new name did God give Sarai?","Sarah","Rebekah","Hagar","Milcah","Genesis 17:15."],
      ["Whom did Sarai give to Abram to build a family?","Hagar, her Egyptian maidservant","Rebekah","Leah","Milcah","Genesis 16:1–3."],
      ["Why did Sarah laugh when she heard the promise of a son?","She thought she was too old","She was happy for Hagar","The visitors told a joke","She misheard the visitors","Genesis 18:11–12."],
      ["What question did the LORD ask after Sarah laughed?","“Is anything too difficult for the LORD?”","“Where are you?”","“Who told you?”","“Why are you afraid?”","Genesis 18:14."],
      ["What did Sarah say when Isaac was born?","“God has made me laugh”","“This is too hard to believe”","“Name him Israel”","“Let us go to Egypt”","Genesis 21:6."],
      ["How old was Abraham when Isaac was born?","100","75","99","120","Genesis 21:5."],
      ["Hebrews 11:11 says Sarah could conceive because she considered whom faithful?","Him who had promised","Her husband","Her maidservant","The three visitors","Hebrews 11:11."]
    ]},
  isaac:{ title:"The son of promise",
    bio:"Isaac was born to Abraham and Sarah in their old age, just as God had promised. As a young man he carried the wood up Mount Moriah, where God provided a ram in his place. He married Rebekah and passed the covenant promise on to Jacob.",
    story:[["Born as God promised","Genesis 21:2"],["Carries the wood up Moriah","Genesis 22:6"],["Marries Rebekah","Genesis 24:67"],["Receives God’s promise","Genesis 26:3"],["Blesses Jacob","Genesis 27:27"],["Dies at 180","Genesis 35:28"]],
    said:"Genesis 22:7",
    links:[["abraham","father"],["sarah","mother"],["rebekah","wife"],["jacob","son"]],
    lv:[208,209,210],
    ask:[
      ["What does the name Isaac mean?","He laughs","Gift of God","Strong one","Wanderer","Genesis 21:3–6: Sarah said, “God has made me laugh.”"],
      ["What did Isaac carry up Mount Moriah?","The wood for the burnt offering","The knife","A lamb","A water jar","Genesis 22:6."],
      ["What did Isaac ask his father on the way up the mountain?","Where the lamb for the burnt offering was","Why the servants stayed behind","How far they still had to go","When they would eat","Genesis 22:7."],
      ["Whom did Isaac marry?","Rebekah","Rachel","Leah","Hagar","Genesis 24:67."],
      ["How old was Isaac when he married Rebekah?","40","60","100","25","Genesis 25:20."],
      ["Which son did Isaac love because he had a taste for wild game?","Esau","Jacob","Ishmael","Joseph","Genesis 25:28."],
      ["How long did Isaac live?","180 years","175 years","120 years","110 years","Genesis 35:28. Abraham lived 175 years (25:7)."]
    ]},
  rebekah:{ title:"The kind woman at the spring",
    bio:"Rebekah answered a servant’s prayer by offering water to him and his camels, and she bravely agreed to go far from home to marry Isaac. She sought the LORD about her struggling twins, though she later helped Jacob deceive his father.",
    story:[["Waters the servant’s camels","Genesis 24:19"],["Agrees to go with the servant","Genesis 24:58"],["Marries Isaac","Genesis 24:67"],["Inquires of the LORD about her twins","Genesis 25:22"],["Helps Jacob take the blessing","Genesis 27:13"],["Sends Jacob to Laban","Genesis 27:43"]],
    said:"Genesis 24:58",
    links:[["isaac","husband"],["jacob","son"]],
    lv:[209,210],
    ask:[
      ["What was Rebekah carrying when she met Abraham’s servant?","A jar on her shoulder","A basket of bread","A young lamb","A lamp","Genesis 24:15."],
      ["What did Rebekah offer to do for the servant’s camels?","Draw water for them","Feed them grain","Brush them down","Lead them home","Genesis 24:19."],
      ["Who was Rebekah’s brother?","Laban","Lot","Esau","Nahor","Genesis 24:29."],
      ["What did Rebekah answer when asked if she would go with the servant?","“I will go.”","“Let me wait a year.”","“Ask my father.”","“I cannot leave.”","Genesis 24:58."],
      ["What did God tell Rebekah about her twins?","The older will serve the younger","The younger will serve the older","Both will be priests","They will never quarrel","Genesis 25:23."],
      ["Which son did Rebekah love?","Jacob","Esau","Joseph","Ishmael","Genesis 25:28."],
      ["Where did Rebekah send Jacob when Esau planned to kill him?","To her brother Laban in Haran","To Pharaoh in Egypt","To Melchizedek in Salem","To Abraham’s servant","Genesis 27:43."]
    ]},
  jacob:{ title:"The one renamed Israel",
    bio:"Jacob grabbed his brother’s heel at birth and spent years scheming for blessing. God met him at Bethel and again at Peniel, where he wrestled through the night and was renamed Israel. His twelve sons became the tribes of Israel.",
    story:[["Born grasping Esau’s heel","Genesis 25:26"],["Buys Esau’s birthright","Genesis 25:33"],["Dreams of a ladder at Bethel","Genesis 28:12"],["Serves Laban for Rachel","Genesis 29:20"],["Wrestles and is renamed Israel","Genesis 32:28"],["Goes down to Egypt","Genesis 46:3"]],
    said:"Genesis 28:16",
    links:[["isaac","father"],["rebekah","mother"],["josephg","son"],["abraham","grandfather"]],
    lv:[209,210,211,212],
    ask:[
      ["What was Jacob holding when he was born?","Esau’s heel","His mother’s hand","A red thread","Nothing at all","Genesis 25:26."],
      ["What did Jacob give Esau for his birthright?","Bread and lentil stew","A flock of sheep","Twenty shekels of silver","His robe","Genesis 25:34."],
      ["What did Jacob see in his dream at Bethel?","A ladder to heaven with angels going up and down","A burning bush","Seven fat cows","The sun, moon and stars bowing","Genesis 28:12."],
      ["How many years did Jacob first agree to serve for Rachel?","Seven","Two","Twenty","Forty","Genesis 29:18–20. They seemed but a few days because of his love for her."],
      ["Whom did Laban give Jacob in place of Rachel?","Leah","Bilhah","Dinah","Zilpah","Genesis 29:25."],
      ["What new name was Jacob given after wrestling?","Israel","Abraham","Edom","Benjamin","Genesis 32:28."],
      ["What did Jacob name the place where he wrestled?","Peniel","Bethel","Beersheba","Hebron","Genesis 32:30: “I have seen God face to face.”"],
      ["Which son did Rachel bear as she was dying?","Benjamin","Joseph","Judah","Reuben","Genesis 35:18."]
    ]},
  josephg:{ title:"Dreamer, slave, ruler",
    bio:"Joseph, Rachel’s son and Jacob’s favorite, was sold by his jealous brothers into slavery in Egypt. The LORD was with him through slavery and prison until Pharaoh set him over all Egypt. He saved many lives, including his family’s, and forgave the brothers who had wronged him.",
    story:[["Given a robe of many colors","Genesis 37:3"],["Sold for twenty shekels of silver","Genesis 37:28"],["Faithful in Potiphar’s house","Genesis 39:2"],["Interprets Pharaoh’s dreams","Genesis 41:25"],["Made ruler over Egypt","Genesis 41:41"],["Forgives his brothers","Genesis 50:20"]],
    said:"Genesis 50:20",
    links:[["jacob","father"],["isaac","grandfather"]],
    lv:[211,212],
    ask:[
      ["What did Jacob make for Joseph?","A robe of many colors","A bow","A golden cup","A sling","Genesis 37:3."],
      ["How old was Joseph when he was tending the flock with his brothers?","Seventeen","Twelve","Thirty","Twenty-five","Genesis 37:2."],
      ["Which brother tried to rescue Joseph from the pit?","Reuben","Simeon","Judah","Levi","Genesis 37:21–22."],
      ["For how much was Joseph sold?","Twenty shekels of silver","Thirty pieces of silver","Fifty shekels of gold","A young goat","Genesis 37:28."],
      ["What did Joseph say when Potiphar’s wife tempted him?","“How could I do such a great evil and sin against God?”","Nothing at all","“Ask again tomorrow.”","“No one will know.”","Genesis 39:9."],
      ["Where did the LORD show Joseph kindness after he was falsely accused?","In prison","In Pharaoh’s palace","At Dothan","In Canaan","Genesis 39:20–21."],
      ["What did Joseph name his firstborn son?","Manasseh","Ephraim","Benjamin","Judah","Genesis 41:51: “God has made me forget all my hardship.”"],
      ["What did Joseph say about the evil his brothers had intended?","God intended it for good","It could never be forgiven","It was only an accident","It no longer mattered","Genesis 50:20."]
    ]}
};

const scenes = {
  201:'creation', 202:'garden', 203:'desert', 204:'flood', 205:'babel', 206:'desert',
  207:'tent', 208:'tent', 209:'well', 210:'ladder', 211:'egypt', 212:'egypt'
};

return { lessons, reads, responds, verses, verseNotes, chars, looks, profiles, scenes };
})();

/* merge the Genesis module into the app's tables */
LEVELS.push(...GEN.lessons.filter(l=>!LEVELS.some(x=>x.id===l.id)));
Object.assign(READS,GEN.reads);Object.assign(RESPONDS,GEN.responds);Object.assign(VERSES,GEN.verses);Object.assign(VERSE_NOTES,GEN.verseNotes);
for(const c of GEN.chars)if(!CHARS.some(x=>x.id===c.id))CHARS.push(c);
Object.assign(LOOK,GEN.looks);Object.assign(PROFILES,GEN.profiles);
