/* ============ CHEST OPENING ============ */
function rollLoot(tier){
  const t=LOOT[tier]; const out=[{k:'gems',n:rand(...t.gems)}];
  for(let i=0;i<t.cards;i++){
    let r;
    if(i===0&&t.guarantee)r=t.guarantee;
    else{let x=Math.random()*100,c=0;r='common';for(let j=0;j<4;j++){c+=t.odds[j];if(x<c){r=RAR[j];break}}}
    out.push({k:'card',c:pick(CHARS.filter(ch=>ch.r===r&&!ch.event))});
  }
  if(Math.random()<t.boost)out.push({k:'boost'});
  if(Math.random()<t.scroll)out.push({k:'scroll'});
  return out;
}
function openChest(tier,done,pre){
  const loot=pre||rollLoot(tier); const look=chestLook(tier,loot);
  if(pre)tier=look; // lesson chests already show their true look
  const upgrade=look!==tier; let c=CHEST_COLORS[tier];
  const ov=document.createElement('div');ov.className='overlay chest-ov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  let taps=0;
  const best=loot.filter(l=>l.k==='card').reduce((m,l)=>Math.max(m,RAR.indexOf(l.c.r)),0);
  const glow=['#FFFFFF','#4AAEF0','#A68BFF','#FFC93C'][best];
  const RCOL={common:['#B9C9CC','#FFFFFF','#13A398'],rare:['#2F9BE6','#9FD3FF','#FFFFFF'],epic:['#7B5CEF','#B9A6FF','#FFFFFF','#F3B12B'],legendary:['#F3B12B','#FFE38A','#FFFFFF','#FF9F1C']};
  ov.innerHTML=`<div class="center"><h1>${c.name}</h1><div class="chest-stage" id="stage" role="button" tabindex="0" aria-label="Tap to open" style="--glow:${glow}"><div class="rays"></div><div class="big-chest" id="bc">${chestSVG(tier)}</div></div><div class="taps">${[0,1,2].map(()=>'<i></i>').join('')}</div><p class="tap-hint">Tap the chest to open it</p></div>`;
  const stage=$('#stage',ov), bc=$('#bc',ov);
  const tap=()=>{ if(taps>=3)return; taps++; $$('.taps i',ov)[taps-1].classList.add('on'); bc.classList.remove('shake');void bc.offsetWidth;bc.classList.add('shake');
    stage.dataset.t=taps; SFX.thunk(taps);
    const sr=stage.getBoundingClientRect();
    confetti(['#FFFFFF',CHEST_COLORS[tier].trim,glow],{x:sr.left+sr.width/2,y:sr.top+sr.height*.55,n:12+taps*10,spread:8,up:7});
    if(taps===2&&best>=2)$('.tap-hint',ov).textContent=best===3?'It’s glowing gold…':'Something rare is inside…';
    if(taps===2&&upgrade){setTimeout(()=>{tier=look;c=CHEST_COLORS[look];bc.innerHTML=chestSVG(look);$('h1',ov).textContent='Upgraded! '+c.name;
      bc.classList.remove('shake');void bc.offsetWidth;bc.classList.add('shake');
      const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),600);SFX.reveal('epic');
      confetti(['#FFFFFF',c.main,c.trim,c.gem],{x:sr.left+sr.width/2,y:sr.top+sr.height*.5,n:120,spread:15,up:14,star:true})},250)}
    if(taps===3){ setTimeout(()=>{ $('.chest-svg',ov).classList.add('open');stage.classList.add('open');SFX.open();
      const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),600);
      confetti(['#FFFFFF',CHEST_COLORS[tier].trim,CHEST_COLORS[tier].main,glow,'#F3B12B'],{x:sr.left+sr.width/2,y:sr.top+sr.height*.4,n:170,spread:18,up:17});
      setTimeout(()=>reveal(0),750) },300) } };
  stage.onclick=tap; stage.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tap()}}; stage.focus();
  // apply loot
  for(const l of loot){ if(l.k==='gems')S.gems+=l.n; if(l.k==='card'){l.dupe=!!S.cards[l.c.id];S.cards[l.c.id]=(S.cards[l.c.id]||0)+1} if(l.k==='boost')S.boost+=2; if(l.k==='scroll')S.scrolls++ }
  save();
  function rewardHTML(l){
    if(l.k==='gems')return `<div class="reward"><span class="big-ico c-gem">${I.gem}</span><h3>+${l.n} talents</h3><p>Spend talents to refill hearts.</p></div>`;
    if(l.k==='boost')return `<div class="reward"><span class="big-ico" style="color:var(--primary)">${I.bolt}</span><span class="rar" style="color:var(--primary-d)">Bonus</span><h3>Double XP</h3><p>Your next 2 lessons earn twice the XP.</p></div>`;
    if(l.k==='scroll')return `<div class="reward"><span class="big-ico c-gold">${I.scroll}</span><span class="rar" style="color:var(--gold-d)">Rare find</span><h3>Golden Scroll</h3><p>Unlocks a bonus lesson worth double XP.</p></div>`;
    const ch=l.c;const cost=CARD_COST[cardLv(ch.id)];const have=(S.cards[ch.id]||1)-1;
    return `<div class="reward r-${ch.r}">${charMedal(ch.id)}<span class="rar">${ch.r}${l.dupe?' · +1 copy':' · new!'}</span><h3>${esc(ch.n)}</h3><p>${esc(ch.fact)}</p>${l.dupe&&cost?`<div class="copies on-white"><i style="width:${Math.min(100,have/cost.copies*100)}%"></i><em>${have}/${cost.copies} to Level ${cardLv(ch.id)+1}${have>=cost.copies?' · ready!':''}</em></div>`:''}</div>`;
  }
  function reveal(i){
    const ctr=$('.center',ov);
    if(i>=loot.length){
      ctr.innerHTML=`<h1>You got</h1><div class="loot-sum">${loot.map(l=>l.k==='gems'?`<div class="ls-i"><span class="ls-ico c-gem">${I.gem}</span><b>+${l.n}</b><em>talents</em></div>`:l.k==='boost'?`<div class="ls-i"><span class="ls-ico" style="color:var(--primary)">${I.bolt}</span><b>Double XP</b><em>2 lessons</em></div>`:l.k==='scroll'?`<div class="ls-i"><span class="ls-ico c-gold">${I.scroll}</span><b>Golden Scroll</b><em>bonus lesson</em></div>`:`<div class="ls-i r-${l.c.r}"><span class="ls-med">${charMedal(l.c.id)}</span><b>${esc(l.c.n)}</b><em>${l.c.r}${l.dupe?' · +1':' · new!'}</em></div>`).join('')}</div><button class="btn gold" id="collect">Collect</button>`;
      SFX.fanfare();confetti(undefined,{y:innerHeight*.35,n:110,spread:15,up:13});
      $('#collect',ov).onclick=()=>{ov.remove();document.body.style.overflow='';done&&done()};$('#collect',ov).focus();return;
    }
    const l=loot[i]; const leg=l.k==='card'&&(l.c.r==='legendary'||l.c.r==='epic');
    ctr.innerHTML=`${rewardHTML(l)}<p class="tap-hint">${i+1} of ${loot.length} · tap to continue</p>`;
    if(l.k==='card'){const rr=l.c.r;SFX.reveal(rr);const n={common:40,rare:70,epic:140,legendary:220}[rr];
      confetti(RCOL[rr],{y:innerHeight*.42,n,spread:leg?18:12,up:leg?16:12,star:rr==='legendary'});
      if(leg){const f=document.createElement('div');f.className='flash';document.body.appendChild(f);setTimeout(()=>f.remove(),600);
        setTimeout(()=>{confetti(RCOL[rr],{x:0,y:innerHeight*.8,n:90,spread:6,up:18,dx:7,star:true});confetti(RCOL[rr],{x:innerWidth,y:innerHeight*.8,n:90,spread:6,up:18,dx:-7,star:true})},300)}}
    else if(l.k==='gems'){SFX.coin();confetti(['#2F9BE6','#9FD3FF','#FFFFFF'],{y:innerHeight*.42,n:50,spread:11,up:11})}
    else{SFX.reveal('rare');confetti(l.k==='scroll'?['#F3B12B','#FFE38A','#FFFFFF']:['#13A398','#7FE0CF','#FFFFFF'],{y:innerHeight*.42,n:90,spread:13,up:13,star:l.k==='scroll'})}
    const go=()=>{ov.onclick=null;document.removeEventListener('keydown',kd);reveal(i+1)};
    const kd=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go()}};
    setTimeout(()=>{ov.onclick=go;document.addEventListener('keydown',kd)},250);
  }
}

/* ============ EXPANSION: read & respond, quests, grace, advent, drill, groups, card sets ============ */
// Verse text below was copied from the BSB file (bsb.json), trimmed of lead-ins like “But the angel said to them.”
Object.assign(VERSES,{
 "Isaiah 9:6":"For unto us a child is born, unto us a son is given, and the government will be upon His shoulders. And He will be called Wonderful Counselor, Mighty God, Everlasting Father, Prince of Peace.",
 "Luke 2:14":"Glory to God in the highest, and on earth peace to men on whom His favor rests!",
 "Luke 2:10":"Do not be afraid! For behold, I bring you good news of great joy that will be for all the people.",
 "1 John 4:9":"This is how God’s love was revealed among us: God sent His one and only Son into the world, so that we might live through Him.",
});
Object.assign(VERSE_NOTES,{
 "Isaiah 9:6":"Isaiah wrote this about 700 years before Jesus, during dark days for Judah. The child would carry royal authority and divine titles: “Mighty God” and “Everlasting Father.” Christians have read it as a promise fulfilled in Jesus since the earliest church.",
 "Luke 2:14":"The song of the angel army to the shepherds. Peace here means peace with God, given to those who receive His favor, not peace earned by being good.",
 "Luke 2:10":"The angel's first words to the shepherds. The news is “for all the people”: not only Israel's leaders, but shepherds, outsiders and eventually every nation.",
 "1 John 4:9":"John, who knew Jesus personally, says God's love was made visible when the Father sent the Son. Christmas is the proof that God loves first.",
});
Object.assign(MEM_VERSES,{
 "Romans 8:28":"And we know that God works all things together for the good of those who love Him, who are called according to His purpose.",
 "Psalm 23:1–3":"The LORD is my shepherd; I shall not want. He makes me lie down in green pastures; He leads me beside quiet waters. He restores my soul; He guides me in the paths of righteousness for the sake of His name.",
 "Romans 12:2":"Do not be conformed to this world, but be transformed by the renewing of your mind. Then you will be able to test and approve what is the good, pleasing, and perfect will of God.",
 "Jeremiah 29:11":"For I know the plans I have for you, declares the LORD, plans to prosper you and not to harm you, to give you a future and a hope.",
 "Lamentations 3:22–23":"Because of the loving devotion of the LORD we are not consumed, for His mercies never fail. They are new every morning; great is Your faithfulness!",
});

/* ---- Advent event: four limited-time lessons with exclusive cards ---- */
const ADVENT_END=new Date(2026,11,25).getTime();
const mcN=(q,opts,ex,nots)=>({...mc(q,opts,ex),nots});
/* ---- Advent: 25 daily lessons. Verse text copied from bsb.json (lead-ins and closing quote marks trimmed). ---- */
Object.assign(VERSES,{
 "Genesis 3:15":"And I will put enmity between you and the woman, and between your seed and her seed. He will crush your head, and you will strike his heel.",
 "Genesis 12:3":"I will bless those who bless you and curse those who curse you; and all the families of the earth will be blessed through you.",
 "Genesis 49:10":"The scepter will not depart from Judah, nor the staff from between his feet, until Shiloh comes and the allegiance of the nations is his.",
 "2 Samuel 7:16":"Your house and kingdom will endure forever before Me, and your throne will be established forever.",
 "Isaiah 7:14":"Therefore the Lord Himself will give you a sign: Behold, the virgin will be with child and give birth to a son, and will call Him Immanuel.",
 "Micah 5:2":"But you, Bethlehem Ephrathah, who are small among the clans of Judah, out of you will come forth for Me One to be ruler over Israel—One whose origins are of old, from the days of eternity.",
 "Isaiah 53:5":"But He was pierced for our transgressions, He was crushed for our iniquities; the punishment that brought us peace was upon Him, and by His stripes we are healed.",
 "Isaiah 40:3":"Prepare the way for the LORD in the wilderness; make a straight highway for our God in the desert.",
 "Malachi 3:1":"Behold, I will send My messenger, who will prepare the way before Me.",
 "Luke 1:13":"Do not be afraid, Zechariah, because your prayer has been heard. Your wife Elizabeth will bear you a son, and you are to give him the name John.",
 "Luke 1:20":"And now you will be silent and unable to speak until the day this comes to pass, because you did not believe my words, which will be fulfilled at their proper time.",
 "Luke 1:37":"For no word from God will ever fail.",
 "Luke 1:45":"Blessed is she who has believed that the Lord’s word to her will be fulfilled.",
 "Luke 1:46–47":"My soul magnifies the Lord, and my spirit rejoices in God my Savior!",
 "Luke 1:63":"Zechariah asked for a tablet and wrote, “His name is John.” And they were all amazed.",
 "Luke 1:68":"Blessed be the Lord, the God of Israel, because He has visited and redeemed His people.",
 "Matthew 1:21":"She will give birth to a Son, and you are to give Him the name Jesus, because He will save His people from their sins.",
 "Luke 2:7":"And she gave birth to her firstborn, a Son. She wrapped Him in swaddling cloths and laid Him in a manger, because there was no room for them in the inn.",
 "Luke 2:30–32":"For my eyes have seen Your salvation, which You have prepared in the sight of all people, a light for revelation to the Gentiles, and for glory to Your people Israel.",
 "Matthew 2:2":"Where is the One who has been born King of the Jews? We saw His star in the east and have come to worship Him.",
 "John 1:14":"The Word became flesh and made His dwelling among us. We have seen His glory, the glory of the one and only Son from the Father, full of grace and truth.",
});
const ADV_WEEKS={hope:'Hope',peace:'Peace',joy:'Joy',love:'Love'};
const ADV_ACTS={
 hope:["Light a candle and pray each evening","Write down one promise of God to hold onto","Encourage someone who is waiting on God"],
 peace:["Make peace with someone you're at odds with","Spend 5 quiet minutes with God each day","Pray Philippians 4:6–7 when you feel anxious"],
 joy:["List 10 things you're thankful for","Listen closely to the words of a Christmas hymn","Share good news with someone who needs joy"],
 love:["Give a gift to someone who won't expect it","Invite someone to a Christmas service","Read Luke 2 aloud with family or friends"],
};
const ADV=[
 {d:1,wk:'hope',title:'The First Promise',read:'Genesis 3:8–15',why:'God answers the very first sin with the very first promise.',verse:'Genesis 3:15',blank:[['crush','heel'],['bruise','hand','foot']],q:[
  mcN("Right after Adam and Eve sinned, what did God tell the serpent?",["The woman's seed would crush its head","It would rule over the earth","It would be forgiven","It would guard the garden"],"Genesis 3:15. Even while announcing judgment, God promised a descendant of Eve who would defeat the serpent, though He would be wounded (“you will strike his heel”). Christians see this fulfilled at the cross, where Jesus was wounded but defeated the devil (Hebrews 2:14).",["The serpent was cursed above all the animals (3:14), not given rule.","No forgiveness is offered to the serpent. It is condemned.","Cherubim guarded the way to the tree of life (3:24), not the serpent."]),
  tf("Theologians call Genesis 3:15 the “first gospel” because it is the Bible's first hint of a coming Savior.",true,"Its Latin name is the protoevangelium. From the Bible's first pages, God's answer to sin is a promised person."),
  mcN("What did God make for Adam and Eve before they left the garden?",["Garments of skin","A boat","A new garden","An altar"],"Genesis 3:21: “the LORD God made garments of skin for Adam and his wife, and He clothed them.” Many see a picture of grace: God covered their shame at the cost of an animal's life, pointing ahead to the sacrifice that would one day cover sin.",["The ark comes later, with Noah.","They were sent out of Eden (3:23).","The first altar mentioned is Noah's, after the flood (8:20)."])],
  r:{q:"God's rescue plan started the moment things went wrong. Where do you need to remember that God isn't surprised by your mess?",pray:["His promise, right in the mess", "A mess you're in right now", "Trust in His plan"]}},
 {d:2,wk:'hope',title:'A Blessing for All Nations',read:'Genesis 12:1–4',why:'God calls Abram and promises to bless the whole world through him.',verse:'Genesis 12:3',blank:[['families','blessed'],['nations','saved','kings']],q:[
  mcN("God told Abram to leave his country and go…",["To the land I will show you","To Egypt","Back to Ur","To Jerusalem"],"Genesis 12:1. Abram didn't know the destination; he went by faith (Hebrews 11:8).",["Abram went to Egypt later during a famine (12:10), not because God called him there.","Abram's family had already left Ur (11:31). God called him onward from Haran.","The city of Jerusalem isn't named yet. Abram went to the land of Canaan."]),
  mcN("God promised that through Abram, who would be blessed?",["All the families of the earth","Only his own family","Only the land of Canaan","The kings of Egypt"],"Genesis 12:3. Paul says this was the gospel announced ahead of time: God planned to bless every nation through Abraham's offspring, Christ (Galatians 3:8, 16).",["The promise reached far beyond his own family.","The land was promised too, but the blessing was for all families.","Egypt isn't singled out. The promise is for every family on earth."]),
  tf("Abram was a young man when God called him.",false,"Genesis 12:4 says Abram was seventy-five years old when he left Haran. God's promises often come to people who seem too old or too small, which shows the power is His.")],
  r:{q:"God promised to bless the whole world through one family. Who outside your usual circle could God bless through you this week?",pray:["The ways He has blessed you", "Someone you tend to overlook", "A chance to bless someone this week"]}},
 {d:3,wk:'hope',title:'A King from Judah',read:'Genesis 49:8–10',why:'Jacob blesses his son Judah and speaks of a coming ruler.',verse:'Genesis 49:10',blank:[['scepter','Judah'],['sword','Levi','crown']],q:[
  mcN("Jacob said the scepter would not depart from which tribe?",["Judah","Levi","Joseph","Benjamin"],"Genesis 49:10. A scepter is a king's staff. Israel's royal line, David and his descendants, came from Judah, and Jesus was born into it (Matthew 1:2–3).",["Levi became the priestly tribe.","Joseph received a double share through his sons, but not the scepter.","Israel's first king, Saul, was from Benjamin, but his line didn't last."]),
  mcN("In Revelation 5:5, Jesus is called the Lion of the tribe of…",["Judah","Dan","David","Zion"],"“Behold, the Lion of the tribe of Judah, the Root of David, has triumphed.” Jacob had compared Judah to a lion (Genesis 49:9).",["Dan is compared to a serpent in Genesis 49:17.","David is in the same verse, but as “the Root of David.”","Zion is Jerusalem's hill, not a tribe."]),
  tf("Jacob gave these blessings to his twelve sons near the end of his life.",true,"Genesis 49:1, 28. Jacob, also called Israel, gathered his sons, the fathers of the twelve tribes, to tell them what would happen in the days to come.")],
  r:{q:"Jesus is both the Lamb and the Lion. Which do you need to see more clearly right now: His gentleness or His strength?",pray:["Jesus, the Lion who won", "Where you feel weak", "Rest in His strength"]}},
 {d:4,wk:'hope',title:"David's Forever Throne",read:'2 Samuel 7:8–16',why:'God promises David a kingdom that will never end.',verse:'2 Samuel 7:16',blank:[['forever','throne'],['always','crown','temple']],q:[
  mcN("Which prophet brought God's promise to David that his throne would last forever?",["Nathan","Samuel","Elijah","Gad"],"2 Samuel 7:4–17. David wanted to build God a house, a temple. Instead God promised to build David a house: a royal family line that would last forever.",["Samuel anointed David as a boy (1 Samuel 16), but had died before this (1 Samuel 25:1).","Elijah lived about a century later.","Gad was also a prophet to David (2 Samuel 24:11), but Nathan delivered this promise."]),
  mcN("Gabriel told Mary that God would give Jesus the throne of His father…",["David","Abraham","Moses","Solomon"],"Luke 1:32–33: “The Lord God will give Him the throne of His father David, and He will reign over the house of Jacob forever. His kingdom will never end!” The forever promise to David lands on Jesus.",["Abraham received the promise of blessing for the nations, not a throne.","Moses was a prophet and lawgiver, not a king.","Solomon was David's son who built the temple, but Gabriel names David."]),
  tf("David's son Solomon built the temple David had wanted to build.",true,"1 Kings 6. Solomon partly fulfilled the promise, but the kingdom split after his death. Only Jesus, the greater Son of David, reigns forever.")],
  r:{q:"David wanted to do something for God, and God answered by doing something far bigger for David. Where are you trying to earn what God wants to give?",pray:["A kingdom that never ends", "What you'd rather rule yourself", "A heart that bows to King Jesus"]}},
 {d:5,wk:'hope',title:'Immanuel',read:'Isaiah 7:10–14',why:'God gives a sign to a king who would not ask for one.',verse:'Isaiah 7:14',blank:[['virgin','Immanuel'],['prophet','Messiah','daughter']],q:[
  mcN("Isaiah gave the Immanuel sign to which king of Judah?",["Ahaz","Hezekiah","David","Herod"],"Isaiah 7:10–14. King Ahaz faced an invasion and refused to ask God for a sign, so God gave one anyway. Matthew 1:22–23 shows its fullest meaning in Jesus' birth.",["Hezekiah was Ahaz's son, a later and more faithful king.","David lived over 250 years earlier.","Herod ruled when Jesus was born, centuries later."]),
  mcN("What does Immanuel mean?",["God with us","The LORD saves","Prince of Peace","Son of David"],"Matthew 1:23 translates it: “God with us.” Christmas isn't only about a good man being born. It is God Himself coming to be with His people.",["“The LORD saves” is the meaning of Jesus.","Prince of Peace is a title from Isaiah 9:6.","Son of David is a royal title for the Messiah."]),
  tf("Ahaz eagerly asked God for a sign.",false,"Isaiah 7:12: “I will not ask; I will not test the LORD.” It sounded humble, but Ahaz was refusing to trust God. God gave the sign anyway.")],
  r:{q:"Immanuel means God is with us, not just for us. Where do you most need to remember that God is near?",pray:["God with us", "Where you feel alone", "Eyes to notice Him today"]}},
 {d:6,wk:'hope',key:true,title:'The Prince of Peace',read:'Isaiah 9:2–7',why:'Light in the darkness and a child with royal names.',verse:'Isaiah 9:6',blank:[['child','son','Peace'],['King','light','Lord']],q:[
  mcN("Isaiah 9:6 calls the coming child Wonderful Counselor, Mighty God, Everlasting Father and…",["Prince of Peace","King of Kings","Lamb of God","Bright Morning Star"],"Four royal names for one child. “Mighty God” is striking: the promised King would be more than human. Christians see these names fulfilled in Jesus, the Son who is also God.",["“King of Kings” is a title for Jesus in Revelation 19:16.","John the Baptist called Jesus “the Lamb of God” (John 1:29).","Jesus calls Himself “the bright Morning Star” in Revelation 22:16."]),
  mcN("Isaiah 9:2 says the people walking in darkness have seen…",["A great light","A bright star","A mighty army","A pillar of fire"],"Isaiah 9:2. Matthew 4:14–16 quotes it when Jesus begins preaching in Galilee: the light had come.",["The star belongs to the Magi in Matthew 2.","Isaiah promises a child, not an army.","The pillar of fire led Israel through the wilderness in Exodus."]),
  tf("Isaiah 9:7 says of the increase of His government and peace there will be no end.",true,"The child's kingdom keeps growing. He will reign on David's throne with justice and righteousness forever.")],
  r:{q:"Which of Jesus' names in Isaiah 9:6 do you need most this week, and why?",pray:["His four names in Isaiah 9", "Which name you need most", "His peace in your heart"]}},
 {d:7,wk:'hope',title:'Little Bethlehem',read:'Micah 5:2–5',why:'A prophet names the town where the ruler will be born.',verse:'Micah 5:2',blank:[['Bethlehem','eternity'],['Nazareth','Jerusalem','glory']],q:[
  mcN("Which prophet named Bethlehem as the birthplace of a ruler “whose origins are of old, from the days of eternity”?",["Micah","Isaiah","Hosea","Zechariah"],"Micah 5:2. Notice the ruler from little Bethlehem has origins “from the days of eternity,” a hint that the promised King existed before He was born.",["Isaiah promised the virgin birth and the Prince of Peace, but Micah named Bethlehem.","Hosea wrote “out of Egypt I called My son” (Hosea 11:1), which Matthew 2:15 applies to Jesus.","Zechariah foretold the King riding on a donkey (Zechariah 9:9)."]),
  mcN("When Herod asked where the Messiah would be born, the chief priests quoted…",["Micah","Isaiah","Jeremiah","Moses"],"Matthew 2:4–6. The religious leaders knew the answer from Micah 5:2, but only the foreign Magi went to worship.",["Isaiah is quoted elsewhere in the Christmas story, but not here.","Jeremiah is quoted after Herod's massacre (Matthew 2:17–18).","Moses wrote the Law but didn't name Bethlehem."]),
  tf("Bethlehem was also King David's hometown.",true,"1 Samuel 16:1, 13. That's why Luke calls it “the city of David” (Luke 2:4).")],
  r:{q:"God chose a small town for His Son's birth. Where might God be at work in something you've dismissed as small?",pray:["How He uses small things", "Feeling small or unseen", "Faithfulness in little things"]}},
 {d:8,wk:'peace',title:'The Suffering Servant',read:'Isaiah 53:3–6',why:'The Prince of Peace brings peace by taking our punishment.',verse:'Isaiah 53:5',blank:[['pierced','peace','healed'],['saved','crowned','comfort']],q:[
  mcN("Isaiah 53:5 says He was pierced for our…",["Transgressions","Good works","Nation","Enemies"],"“He was pierced for our transgressions, He was crushed for our iniquities.” Written about 700 years before the cross, it describes someone suffering in our place.",["He was pierced for our sins, not our good works.","The verse is about our sins, not our nation.","It is about us, His people, not our enemies."]),
  mcN("Why does Isaiah 53 belong in Advent?",["The baby was born to die for our sins","It is about King David","It describes the Magi","It was read at Jesus' birth"],"The Prince of Peace brings peace by taking our punishment: “the punishment that brought us peace was upon Him.” The manger leads to the cross (Mark 10:45).",["Isaiah 53 describes a suffering servant, not David's reign.","The Magi aren't in Isaiah 53.","There's no record of it being read at His birth."]),
  tf("In Acts 8, Philip explained Isaiah 53 to an Ethiopian official and told him about Jesus.",true,"Acts 8:30–35. The official asked who the prophet was talking about, and Philip “told him the good news about Jesus.” He was baptized that day.")],
  r:{q:"The peace Jesus offers cost Him everything. How does that change the way you think about His peace?",pray:["Jesus pierced for you", "Your sin, named plainly", "The peace He bought"]}},
 {d:9,wk:'peace',title:'Prepare the Way',read:'Isaiah 40:1–5',why:"Comfort for God's people and a voice in the wilderness.",verse:'Isaiah 40:3',blank:[['Prepare','highway'],['Build','road','temple']],q:[
  mcN("Isaiah 40 opens with which words?",["“Comfort, comfort My people”","“Woe to you”","“In the beginning”","“Hear, O Israel”"],"Isaiah 40:1. After chapters of warning, God speaks tenderly to His people. Advent begins with comfort.",["Many prophets announce woe, but not here.","“In the beginning” opens Genesis and John.","“Hear, O Israel” is the Shema (Deuteronomy 6:4)."]),
  mcN("The Gospels apply “a voice of one calling… prepare the way” to whom?",["John the Baptist","Elijah","Isaiah himself","Peter"],"Matthew 3:3, Mark 1:3, Luke 3:4 and John 1:23. John called people to repent so they would be ready for the Lord.",["John came in the spirit and power of Elijah (Luke 1:17), but the voice is John himself.","Isaiah wrote the words; John fulfilled them.","Peter was a fisherman who followed Jesus later."]),
  tf("John the Baptist ate locusts and wild honey.",true,"Matthew 3:4. He wore camel's hair like the prophet Elijah (2 Kings 1:8), a sign that his message was a prophet's call to turn back to God.")],
  r:{q:"John prepared people by calling them to turn from sin. What needs clearing out of your life to make room for Jesus this Christmas?",pray:["His coming", "What crowds Him out", "A prepared heart"]}},
 {d:10,wk:'peace',title:'The Messenger',read:'Malachi 3:1–4',why:'The last prophet promises a messenger before the Lord comes.',verse:'Malachi 3:1',blank:[['messenger','way'],['angel','prophet','path']],q:[
  mcN("Malachi is the last book of the Old Testament. About how long until the next prophet spoke?",["About 400 years","About 40 years","About 4 years","About 1,000 years"],"Malachi wrote around 430 BC. Roughly four centuries passed without a new prophet until John the Baptist. People call them the silent years, but God was setting the stage.",["Much longer than that: about four centuries.","Much longer than that: about four centuries.","Not that long: about four centuries."]),
  mcN("Jesus said the messenger of Malachi 3:1 was…",["John the Baptist","Himself","Gabriel","Elijah in person"],"Matthew 11:10 applies Malachi 3:1 to John, and in 11:14 Jesus says John “is the Elijah who was to come” (see Malachi 4:5).",["Jesus is the Lord who comes; the messenger prepares His way.","Gabriel announced births but isn't Malachi's messenger.","John came in Elijah's spirit and power (Luke 1:17); Elijah didn't return as the forerunner."]),
  tf("Malachi 3:1 says the Lord whom you seek will suddenly come to His temple.",true,"Jesus was presented at the temple as a baby (Luke 2:22) and later taught there. The Lord they had waited for came in person.")],
  r:{q:"God's people waited about 400 years in silence. What are you waiting on God for, and how can you wait well?",pray:["His work in the silence", "A prayer that feels unanswered", "Patience to keep trusting"]}},
 {d:11,wk:'peace',title:'Zechariah in the Temple',read:'Luke 1:5–17',why:'An angel appears to an old priest with surprising news.',verse:'Luke 1:13',blank:[['prayer','John'],['temple','Jesus','Elijah']],q:[
  mcN("Zechariah and Elizabeth were…",["Righteous, but old and childless","Young newlyweds","Wealthy rulers","Gentile converts"],"Luke 1:6–7. Both walked blamelessly before God, yet had no children, a deep sorrow in their culture. God's answer came late, but it came.",["They were “well along in years” (1:7).","Zechariah was a priest, not a ruler.","Zechariah was a priest and Elizabeth a descendant of Aaron (1:5)."]),
  mcN("What was Zechariah doing when the angel appeared?",["Burning incense in the temple","Offering a lamb at the altar","Teaching in a synagogue","Praying at home"],"Luke 1:9. Priests were chosen by lot for this honor, which many received only once in a lifetime. While the people prayed outside, God answered inside.",["He was burning incense inside the temple (1:9).","He was serving in the temple in Jerusalem.","He was in the temple, on duty as a priest."]),
  tf("The angel said John would go before the Lord in the spirit and power of Elijah.",true,"Luke 1:17, echoing Malachi 4:5–6. John would turn hearts back to God and make a people ready for the Lord.")],
  r:{q:"Zechariah's prayer was answered after years of waiting. What long-standing prayer could you bring to God again today?",pray:["A God who hears", "A request you've almost stopped praying", "Hope to keep asking"]}},
 {d:12,wk:'peace',title:'Zechariah Silenced',read:'Luke 1:18–25',why:'Doubt, silence and a gift of grace.',verse:'Luke 1:20',blank:[['silent','believe'],['blind','trust','listen']],q:[
  mcN("Why was Zechariah unable to speak until his son was born?",["He didn't believe the angel's message","He laughed at the angel","He told the news too early","He left the temple during his duty"],"Luke 1:18–20: Zechariah asked how he could be sure, because he and Elizabeth were old. Gabriel said he would be silent “because you did not believe my words.”",["Sarah laughed at God's promise in Genesis 18:12, not Zechariah.","He couldn't tell anyone; he came out unable to speak (Luke 1:22).","He finished his service before going home (Luke 1:23)."]),
  mcN("When she became pregnant, Elizabeth said the Lord had…",["Taken away her disgrace","Punished Zechariah","Made her a prophetess","Sent her to Jerusalem"],"Luke 1:25: “The Lord has done this for me… and taken away my disgrace among the people.” Childlessness carried shame in her culture. God saw her and lifted it.",["She speaks of God's favor, not punishment.","Anna is the prophetess in Luke 2.","She stayed in seclusion at home (1:24)."]),
  mcN("How long did Elizabeth remain in seclusion?",["Five months","Five days","One year","Nine months"],"Luke 1:24. In the sixth month, Gabriel was sent to Mary (1:26).",["Luke says five months.","Luke says five months.","Luke says five months."])],
  r:{q:"Zechariah's silence turned into praise. Is there a doubt you could bring honestly to God instead of hiding it?",pray:["His patience with doubters", "Your honest doubts", "Faith to believe Him"]}},
 {d:13,wk:'peace',title:'Gabriel Visits Mary',read:'Luke 1:26–38',why:'An angel brings the most surprising news in history.',verse:'Luke 1:37',blank:[['word','fail'],['promise','change','end']],q:[
  mcN("Which angel announced the birth of John the Baptist to Zechariah and the birth of Jesus to Mary?",["Gabriel","Michael","Raphael","An unnamed angel"],"Luke 1:19 and 1:26 both name Gabriel, who says he stands in the presence of God. Gabriel also appeared to Daniel (Daniel 8:16; 9:21).",["Michael is an archangel who fights for God's people (Daniel 10:13; Jude 9), but he isn't in the Christmas story.","Raphael appears only in the book of Tobit, which Protestants don't include in the Bible.","Luke names the angel: Gabriel."]),
  mcN("Where did Mary live when Gabriel visited her?",["Nazareth in Galilee","Bethlehem","Jerusalem","Capernaum"],"Luke 1:26–27. Nazareth was so small that Nathanael later asked, “Can anything good come from Nazareth?” (John 1:46). God chose a humble young woman in a humble place.",["Jesus was born in Bethlehem, but Mary lived in Nazareth.","Jerusalem was the capital; Mary lived in a small Galilean town.","Capernaum became Jesus' base as an adult."]),
  mcN("How did Mary respond to Gabriel?",["“I am the Lord’s servant”","She laughed","She refused a sign, like Ahaz","She ran away"],"Luke 1:38: “I am the Lord’s servant,” Mary answered. “May it happen to me according to your word.” Her earlier question asked how, not whether.",["Sarah laughed at God's promise (Genesis 18:12), not Mary.","Ahaz refused a sign. Mary trusted.","She stayed and believed."])],
  r:{q:"Mary said yes to God without knowing how it would all work out. What is God asking you to say yes to?",pray:["Mary's yes", "Where you're holding back", "A willing heart"]}},
 {d:14,wk:'peace',key:true,title:'Peace on Earth',read:'Luke 2:8–14',why:'An angel choir sings over the shepherds.',verse:'Luke 2:14',blank:[['Glory','peace'],['Honor','joy','love']],q:[
  mcN("What did the angels sing to the shepherds?",["“Glory to God in the highest, and on earth peace…”","“Holy, holy, holy is the LORD of Hosts”","“Hosanna in the highest!”","“Worthy is the Lamb who was slain”"],"Luke 2:14. Peace on earth comes from God reaching down, given to those “on whom His favor rests.”",["“Holy, holy, holy” is the seraphim's song in Isaiah 6:3.","The crowds shouted “Hosanna” when Jesus entered Jerusalem (Matthew 21:9).","“Worthy is the Lamb” is sung in heaven in Revelation 5:12."]),
  mcN("The Hebrew word for peace, shalom, means more than the absence of conflict. It means…",["Wholeness and well-being","Silence","Victory in battle","Rest on the Sabbath"],"Shalom describes everything being as it should be: with God, with others and within yourself. Jesus said, “My peace I give to you” (John 14:27).",["Silence can be peaceful, but shalom is much richer.","Military victory isn't the core meaning.","Sabbath rest is related, but shalom is the broader idea of wholeness."]),
  tf("Romans 5:1 says that since we have been justified through faith, we have peace with God through Jesus.",true,"Peace with God is the first and deepest peace Jesus brings. Through faith we are no longer God's enemies but His children, and peace with others flows from that.")],
  r:{q:"Jesus brings peace with God first, then peace with others. Where do you need His peace this week?",pray:["Peace on earth", "What's unsettling you", "A peacemaker's heart"]}},
 {d:15,wk:'joy',title:'Mary Visits Elizabeth',read:'Luke 1:39–45',why:'Two expecting mothers, and a baby who leaps for joy.',verse:'Luke 1:45',blank:[['Blessed','believed'],['Happy','trusted','heard']],q:[
  mcN("When Mary greeted Elizabeth, what did the baby in Elizabeth's womb do?",["Leaped for joy","Stayed perfectly still","Was born right away","Cried out"],"Luke 1:41–44. Even before birth, John was pointing to Jesus.",["The baby leaped, and Elizabeth said it was for joy (1:44).","John was born about three months later (1:56–57).","It was Elizabeth who cried out, blessing Mary (1:42)."]),
  mcN("Elizabeth called Mary…",["“The mother of my Lord”","“The queen of heaven”","“My little sister”","“The new Eve”"],"Luke 1:43. Filled with the Holy Spirit, Elizabeth recognized that the child Mary carried was her Lord.",["That title doesn't appear in Scripture.","They were relatives, but she didn't call her that.","Some later writers used that image, but Elizabeth didn't."]),
  tf("Mary stayed with Elizabeth for about three months.",true,"Luke 1:56. Two women with impossible pregnancies encouraged each other in faith.")],
  r:{q:"Elizabeth and Mary strengthened each other's faith. Who could you encourage this week, and who encourages you?",pray:["People who encourage you", "Someone who needs encouragement", "Words that build up"]}},
 {d:16,wk:'joy',title:"Mary's Song",read:'Luke 1:46–56',why:'Mary sings about the God who lifts the humble.',verse:'Luke 1:46–47',blank:[['magnifies','rejoices'],['praises','sings','honors']],q:[
  mcN("Mary's song of praise in Luke 1:46–55 is traditionally called…",["The Magnificat","The Benedictus","The Nunc Dimittis","The Gloria"],"Its first line in Latin is “Magnificat anima mea Dominum”: “My soul magnifies the Lord.”",["The Benedictus is Zechariah's song (Luke 1:68–79).","The Nunc Dimittis is Simeon's song (Luke 2:29–32).","The Gloria is the angels' song (Luke 2:14)."]),
  mcN("Mary's song echoes the prayer of which Old Testament mother?",["Hannah","Sarah","Ruth","Eve"],"Hannah prayed after God gave her Samuel (1 Samuel 2:1–10). Both songs praise God for lifting the humble and bringing down the proud.",["Sarah laughed when promised a son, but her prayer isn't recorded.","Ruth's story has no song like this.","Eve's words at Cain's birth are brief (Genesis 4:1)."]),
  tf("In her song, Mary calls God “my Savior.”",true,"Luke 1:47: “my spirit rejoices in God my Savior!” Mary herself needed a Savior and rejoiced in Him.")],
  r:{q:"Mary sang because “the Mighty One has done great things for me.” What great things has God done for you this year?",pray:["His good gifts", "Grumbling or pride", "A heart that magnifies Him"]}},
 {d:17,wk:'joy',title:'John Is Born',read:'Luke 1:57–66',why:'A surprising name and a father who can speak again.',verse:'Luke 1:63',blank:[['tablet','John'],['scroll','Joseph','Jesus']],q:[
  mcN("Relatives wanted to name the baby after his father. What was he named?",["John","Zechariah","Elijah","Samuel"],"Luke 1:59–63. Elizabeth said, “He shall be called John,” and Zechariah confirmed it in writing. John means “the LORD is gracious.”",["The relatives wanted Zechariah, but his parents obeyed the angel.","He came in Elijah's spirit, but his name was John.","Samuel was Hannah's son, centuries earlier."]),
  mcN("What happened right after Zechariah wrote “His name is John”?",["He could speak again and praised God","He was taken up to heaven","The baby spoke","An angel appeared"],"Luke 1:64. Months of silence ended in praise.",["Elijah was taken to heaven (2 Kings 2), not Zechariah.","The baby didn't speak.","No angel appears here."]),
  tf("People who heard asked, “What then will this child become?”",true,"Luke 1:66. Everyone could see “the Lord’s hand was with him.”")],
  r:{q:"Zechariah's first words after his silence were praise. What would you praise God for if you'd been quiet for months?",pray:["Promises He has kept", "A promise you're waiting on", "A mouth that praises"]}},
 {d:18,wk:'joy',title:"Zechariah's Song",read:'Luke 1:67–79',why:'A father sings about God keeping His promises.',verse:'Luke 1:68',blank:[['visited','redeemed'],['saved','forgiven','rescued']],q:[
  mcN("Zechariah's song in Luke 1:68–79 is traditionally called…",["The Benedictus","The Magnificat","The Gloria","The Nunc Dimittis"],"From its first Latin word, Benedictus: “Blessed.” It opens, “Blessed be the Lord, the God of Israel.”",["The Magnificat is Mary's song.","The Gloria is the angels' song.","The Nunc Dimittis is Simeon's song."]),
  mcN("Zechariah sang that his son would be called…",["A prophet of the Most High","The Son of God","A king in Israel","A priest forever"],"Luke 1:76. John would go before the Lord to prepare His way.",["“Son of God” is said of Jesus (Luke 1:35).","John was never a king.","“A priest forever” is said of the Messiah (Psalm 110:4; Hebrews 7:17)."]),
  tf("Zechariah was filled with the Holy Spirit when he sang this song.",true,"Luke 1:67. The same Spirit filled Elizabeth (1:41) and later Simeon (2:25).")],
  r:{q:"Zechariah praised God for visiting His people. Where have you seen God “visit” your life lately?",pray:["His rescue", "What still feels stuck", "Freedom to serve Him"]}},
 {d:19,wk:'joy',title:"Joseph's Dream",read:'Matthew 1:18–25',why:"Joseph learns the truth and chooses to trust.",verse:'Matthew 1:21',blank:[['Jesus','save','sins'],['Immanuel','free','enemies']],q:[
  mcN("Before the angel spoke to him, Joseph planned to…",["Divorce Mary quietly","Marry her right away","Leave for Egypt","Tell the priests"],"Matthew 1:19. Joseph was righteous and also merciful: he didn't want to disgrace her publicly.",["He planned to end the engagement until the angel spoke.","The trip to Egypt came later, after the Magi (2:13–14).","He wanted to protect her from public shame."]),
  mcN("How did the angel speak to Joseph?",["In a dream","At the temple","Through Mary","Through a prophet"],"Matthew 1:20. Joseph received four dreams in Matthew 1–2, and each time he obeyed right away.",["Zechariah met an angel at the temple; Joseph was told in a dream.","The angel spoke to Joseph directly.","No prophet is involved; an angel appeared in a dream."]),
  tf("When Joseph woke up, he did what the angel had commanded.",true,"Matthew 1:24. Joseph says almost nothing in the Gospels, but his quick obedience speaks loudly.")],
  r:{q:"Joseph obeyed quickly, even when it cost him his reputation. Is there something you know God wants you to do that you've been putting off?",pray:["Joseph's obedience", "A hard thing God is asking of you", "Quick, quiet obedience"]}},
 {d:20,wk:'joy',title:'The Road to Bethlehem',read:'Luke 2:1–7',why:'A census, a long journey and no room.',verse:'Luke 2:7',blank:[['manger','inn'],['stable','house','cave']],q:[
  mcN("Why did Joseph and Mary travel to Bethlehem?",["A census ordered by Caesar Augustus","To visit Elizabeth","To flee Herod","For the Passover festival"],"Luke 2:1–4. A Roman emperor's paperwork put Jesus' birth exactly where Micah said it would be.",["Mary visited Elizabeth months earlier, in Judea's hill country.","They fled Herod later, to Egypt.","Passover isn't connected with Jesus' birth."]),
  mcN("Where did Mary lay the newborn Jesus?",["In a manger","In a cradle","In the temple","In a basket"],"Luke 2:7. A manger is a feeding trough for animals. The King of kings began life in a borrowed feeding box.",["Luke specifically says a manger.","He was presented at the temple about 40 days later.","Baby Moses was placed in a basket (Exodus 2:3)."]),
  tf("The Bible says Jesus was born in a stable.",false,"Luke mentions a manger and no room in the “inn” (possibly a guest room), but never a stable. A stable or cave is a reasonable tradition, but the text doesn't say.")],
  r:{q:"There was no room for Jesus. What crowds Him out of your days in December?",pray:["Jesus in a manger", "What's filling your room", "Making Him first"]}},
 {d:21,wk:'joy',key:true,title:'Good News of Great Joy',read:'Luke 2:8–20',why:'Shepherds hear the news and go to see.',verse:'Luke 2:10',blank:[['afraid','joy'],['alone','peace','hope']],q:[
  mcN("What sign did the angel give the shepherds?",["A baby wrapped in swaddling cloths, lying in a manger","A star over Bethlehem","A rainbow","A voice from heaven"],"Luke 2:12. An ordinary sign for an extraordinary Savior.",["The star guided the Magi (Matthew 2:9), not the shepherds.","The rainbow was God's sign to Noah (Genesis 9:13).","A voice from heaven spoke at Jesus' baptism, not His birth."]),
  mcN("What did the shepherds do after seeing Jesus?",["Spread the message and glorified God","Kept it a secret","Stayed in Bethlehem","Went to tell Herod"],"Luke 2:17, 20. The first Christmas witnesses were ordinary working men.",["They spread the message they'd heard (2:17).","They returned to their flocks, glorifying God (2:20).","Herod learned of the birth from the Magi, not the shepherds."]),
  tf("The angel said the good news of great joy would be for all the people.",true,"Luke 2:10. The joy of Christmas wasn't for an elite few. It came first to shepherds and was meant for everyone.")],
  r:{q:"The shepherds couldn't keep the news to themselves. Who could you share the good news with this Christmas?",pray:["The shepherds' joy", "Fear of speaking up", "Courage to share"]}},
 {d:22,wk:'love',title:'Simeon and Anna',read:'Luke 2:25–38',why:'Two faithful elders finally see the One they waited for.',verse:'Luke 2:30–32',blank:[['salvation','light','Gentiles'],['Savior','darkness','Jews']],q:[
  mcN("Who held baby Jesus at the temple and said he could now depart in peace?",["Simeon","Zechariah","Anna","Joseph"],"Luke 2:25–32: the Holy Spirit had promised Simeon he would see the Lord's Christ before he died. Holding Jesus, he said, “my eyes have seen Your salvation.”",["Zechariah was John's father; his song is the Benedictus.","Anna came up at that moment and spoke about the child (2:38), but Simeon held Him.","Joseph was there, marveling at what was said (2:33)."]),
  mcN("Anna, who spoke about the child at the temple, is described as a…",["Prophetess","Priest","Queen","Scribe"],"Luke 2:36–38: Anna, a prophetess of the tribe of Asher, worshiped at the temple night and day. She gave thanks and spoke about Jesus to all who were waiting for redemption.",["Priests were men from Aaron's line, like Zechariah.","Anna was a widow devoted to the temple, not royalty.","Scribes were teachers of the law, usually men."]),
  tf("Simeon called Jesus “a light for revelation to the Gentiles.”",true,"Luke 2:32. From the start, Jesus came for every nation, not only Israel.")],
  r:{q:"Simeon and Anna waited faithfully for decades. Who is an older believer whose faithfulness you could thank this week?",pray:["Simeon and Anna's faithful waiting", "Where you're impatient", "Endurance"]}},
 {d:23,wk:'love',title:'The Magi',read:'Matthew 2:1–12',why:'Scholars from the east follow a star to worship a King.',verse:'Matthew 2:2',blank:[['King','star','worship'],['Prince','light','see']],q:[
  mcN("How did the Magi react when the star stopped over the place where the child was?",["They rejoiced with great delight","They were afraid","They went back to Herod","They wept"],"Matthew 2:10. Then they bowed down and worshiped Him and offered their gifts (2:11). These foreign scholars rejoiced, while Jerusalem's leaders, who knew the prophecies, stayed home.",["It was Herod and Jerusalem who were disturbed (2:3).","God warned them in a dream not to return to Herod (2:12).","There is no weeping in the account, only joy and worship."]),
  mcN("Which gifts did the Magi bring?",["Gold, frankincense and myrrh","Gold, silver and bronze","Bread, wine and oil","Lambs, doves and grain"],"Matthew 2:11. Many see gold for a king, frankincense (incense) for God and myrrh (a burial spice) pointing to His death.",["Matthew lists gold, frankincense and myrrh.","Those are temple offerings, not the Magi's gifts.","Those are sacrifices, not the Magi's gifts."]),
  tf("The Magi found Jesus in a house.",true,"Matthew 2:11: “On coming to the house, they saw the Child with His mother Mary.” They likely arrived some time after the birth.")],
  r:{q:"The Magi traveled far and gave their best to Jesus. What could you give Him this Christmas?",pray:["A King worth worshiping", "What you hold back from Him", "Giving your best gladly"]}},
 {d:24,wk:'love',title:'The Word Became Flesh',read:'John 1:1–14',why:'John tells the Christmas story from eternity.',verse:'John 1:14',blank:[['flesh','dwelling','grace'],['man','home','love']],q:[
  mcN("John 1:14 says, “The Word became flesh and made His dwelling among us.” What is this called?",["The incarnation","The atonement","The ascension","Justification"],"Incarnation means “becoming flesh.” The eternal Son of God took on a full human nature without stopping being God. “Made His dwelling” literally means “pitched His tent,” echoing God's presence in the tabernacle.",["The atonement is Christ's death for our sins.","The ascension is Jesus returning to heaven 40 days after His resurrection (Acts 1:9).","Justification is God declaring sinners righteous through faith."]),
  mcN("Philippians 2:7 says that Christ “emptied Himself, taking the form of a…”",["Servant","King","Priest","Prophet"],"Philippians 2:6–8: Jesus, though in very nature God, took the form of a servant and humbled Himself to death on a cross. Christmas is the beginning of that humble descent.",["Jesus is King, but here Paul stresses that He came humbly.","Hebrews calls Jesus our great High Priest, but not in this verse.","Jesus was a prophet, but this verse says servant."]),
  tf("When the Son of God became human, He stopped being God.",false,"Jesus is fully God and fully man (Colossians 2:9). He added a human nature; He didn't give up His divine nature. Baptists, Catholics, Orthodox and other Protestants all affirm this.")],
  r:{q:"The eternal Word became a baby. What does it mean to you that God understands human life from the inside?",pray:["The Word made flesh", "How far He came for you", "A heart full of wonder"]}},
 {d:25,wk:'love',key:true,title:'God So Loved the World',read:'John 3:16–21',why:'Christmas Day: why the Son came.',verse:'1 John 4:9',blank:[['love','Son','live'],['glory','Spirit','rest']],q:[
  mcN("1 John 4:10 says love is this: not that we loved God, but that He loved us and sent His Son as…",["The atoning sacrifice for our sins","A teacher of wisdom","A king over Israel","An example to follow"],"Love starts with God, not us. The manger leads to the cross: the Son came in order to die as the sacrifice that takes away our sin.",["Jesus taught wisdom, but this verse is about His sacrifice.","Jesus is King, but this verse is about atonement.","Jesus is our example (1 Peter 2:21), but this verse is about what He did for us."]),
  mcN("Galatians 4:4 says God sent His Son when…",["The time had fully come","Israel had finally repented","Rome had fallen","The temple was rebuilt"],"“But when the time had fully come, God sent His Son, born of a woman, born under the law.” God's timing was deliberate.",["Israel had not repented. Jesus came to sinners.","Rome was at its height during Jesus' life.","Herod's temple was standing and being expanded when Jesus was born."]),
  mcN("John 3:17 says God sent His Son into the world not to condemn the world, but to…",["Save the world through Him","Judge the nations","Rule from Jerusalem","Teach the law"],"John 3:17. Christmas is a rescue mission. Merry Christmas!",["He came to save, not to condemn (3:17).","Judgment is real (3:18), but His mission at Christmas was rescue.","His mission was salvation, not an earthly throne."])],
  r:{q:"God showed His love by sending His Son. How will you show His love to someone today?",pray:["His love that came first", "Anyone you've written off", "Love to pass on"]}},
];
for(const a of ADV){
  const id=100+a.d;
  LEVELS.push({id,event:true,day:a.d,wk:a.wk,title:`Day ${a.d} · ${a.title}`,short:ADV_WEEKS[a.wk],sub:a.why,tier:`Advent · ${ADV_WEEKS[a.wk]}`,verses:a.key?[a.verse]:[],
    items:[...a.q,blank(a.verse,a.blank[0],a.blank[1])]});
}
// Exclusive event cards. They drop only from Advent lessons, never from random chests.
CHARS.push(
 {id:'simeon',n:"Simeon",ini:"SI",r:'rare',event:true,fact:"Promised by the Holy Spirit that he would see the Lord's Christ before he died (Luke 2:25–35)."},
 {id:'elizabeth',n:"Elizabeth",ini:"EL",r:'rare',event:true,fact:"Mother of John the Baptist. She called Mary “the mother of my Lord” (Luke 1:43)."},
 {id:'anna',n:"Anna",ini:"AN",r:'rare',event:true,fact:"An elderly prophetess who gave thanks and spoke about Jesus to all awaiting redemption (Luke 2:36–38)."},
 {id:'gabriel',n:"Gabriel",ini:"GA",r:'epic',event:true,fact:"The angel who announced the births of John the Baptist and Jesus (Luke 1:19, 26–33)."});
const EVENT_CARD={107:'simeon',114:'elizabeth',121:'anna',125:'gabriel'}; // one exclusive card at the end of each Advent week
function candleSVG(){return `<svg viewBox="0 0 24 54" class="cdl-svg" aria-hidden="true"><g class="flame"><ellipse cx="12" cy="10" rx="5" ry="8.5" fill="#FFB52E"/><ellipse cx="12" cy="12.5" rx="2.4" ry="4.4" fill="#FFF3B0"/></g><line x1="12" y1="18" x2="12" y2="22" stroke="#3A2A1A" stroke-width="1.6" stroke-linecap="round"/><rect x="5" y="22" width="14" height="30" rx="3" class="wax"/><rect x="7" y="25" width="2.5" height="22" rx="1.2" fill="#fff" opacity=".3"/></svg>`}
// The candle to light next: today's lesson if it's open, otherwise the earliest one left to catch up on.
function advNext(){const t=dayNum(now());const open=ADV_IDS.filter(id=>!S.done.includes(id)&&unlocked(id));return open.find(id=>advDay(id)==null||advDay(id)===t)||open[0]}
function adventCard(){
  const a=adv(),t=dayNum(now()),left=Math.ceil((ADVENT_END-now())/DAY),lit=a.onTime.length,done=ADV_IDS.filter(i=>S.done.includes(i)).length,next=advNext();
  const cell=id=>{const L0=levelOf(id),d=S.done.includes(id),u=unlocked(id),day=advDay(id),on=a.onTime.includes(id);
    const st=d?(on?'lit':'late'):(u&&(day==null||day===t))?'today':u?'catch':'locked';
    const lab=d?(on?'lit on its day':'done late'):st==='today'?'today':st==='catch'?'catch up':day==null?'locked':(day-t===1?'unlocks tomorrow':`unlocks in ${day-t} days`);
    return `<button class="cd ${st} ${L0.day===25?'christ':'wk-'+L0.wk}" data-level="${id}" aria-label="${esc(L0.title)}, ${lab}">${candleSVG()}<small>${L0.day}</small></button>`};
  const weeks=[['hope',1,7],['peace',8,14],['joy',15,21],['love',22,25]];
  const fold=!!(S.fold||{}).ev;
  return `<div class="event ${fold?'folded':''}"><button class="fold-h ev-h" data-fold="ev" aria-expanded="${!fold}"><span class="ev-tag">Limited event</span><small>${left>0?`${left} day${left>1?'s':''} until Christmas`:'Merry Christmas!'}</small><svg class="fold-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
   <h2>Advent: The Coming King</h2>${fold?`<p class="ev-sum">${lit} of 25 candles lit on time · ${done} lessons done</p>`:`<p>Light one candle a day for 25 days. Each lesson unlocks the day after the last. Light every candle on its own day to win <b>Faithful Through Advent</b>: a Legendary Chest and 200 talents. Days 7, 14, 21 and 25 also give exclusive cards.</p>
   <div class="wreath">${weeks.map(([w,s,e])=>`<div class="wk-row"><span class="wk-lab">${ADV_WEEKS[w]}</span><div class="wk-cds">${ADV_IDS.filter(id=>{const dd=levelOf(id).day;return dd>=s&&dd<=e}).map(cell).join('')}</div></div>`).join('')}</div>
   <div class="adv-streak">${a.prized?`<span class="c-gold" style="width:22px;display:block">${I.star}</span><b>Faithful Through Advent: prize won!</b>`:advMissed()?`<b>${lit} candle${lit===1?'':'s'} lit on time.</b><span>The on-time streak ended, but every lesson still counts.</span>`:`<span class="c-flame" style="width:22px;display:block">${I.flame}</span><b>${lit} of 25 candles lit on time</b>`}</div>`}
   ${next?`<button class="btn gold block" id="advGo" data-level="${next}">${advDay(next)==null||advDay(next)===t?`Light today's candle · Day ${levelOf(next).day}`:`Catch up · Day ${levelOf(next).day}`}</button>`:done<25?`<p class="adv-next">The next candle unlocks tomorrow.</p>`:''}</div>`;
}
/* ---- Read & Respond ---- */
const BOOK_INFO={
 Matthew:"Written by Matthew (Levi), the former tax collector, probably between AD 50 and 70, mainly for Jewish readers. It presents Jesus as the promised Messiah and King, again and again showing how He fulfills the Old Testament.",
 Mark:"Written by John Mark, traditionally drawing on Peter's preaching, probably in the AD 50s or 60s. The shortest and fastest-moving Gospel, it presents Jesus as the suffering Servant who came “to give His life as a ransom for many” (10:45).",
 Luke:"Written by Luke, a physician and Paul's travel companion, probably between AD 60 and 80. He carefully researched eyewitness accounts so that Theophilus could be certain of what he'd been taught (1:1–4). Luke highlights Jesus' care for the poor, outsiders and women.",
 John:"Written by the apostle John, “the disciple whom Jesus loved,” probably around AD 85–95. He wrote “so that you may believe that Jesus is the Christ, the Son of God” (20:31), focusing on Jesus' signs and His “I am” claims.",
 Isaiah:"Isaiah prophesied in Judah from about 740 to 700 BC, warning of judgment and promising rescue. It is sometimes called “the fifth Gospel” for its prophecies of the Messiah: the virgin birth (7:14), the Prince of Peace (9:6) and the suffering servant (53).",
};
const READS={
 1:{ref:"Luke 2:1–20",book:"Luke",why:"The birth of Jesus, as Luke tells it."},
 2:{ref:"Matthew 3:13–4:11",book:"Matthew",why:"Jesus is baptized, then tested in the wilderness."},
 3:{ref:"Matthew 4:18–22",book:"Matthew",why:"Jesus calls His first disciples."},
 4:{ref:"Matthew 5:1–16",book:"Matthew",why:"The opening of the Sermon on the Mount."},
 5:{ref:"John 6:1–15",book:"John",why:"Jesus feeds the 5,000."},
 6:{ref:"Luke 15:1–7",book:"Luke",why:"The parable of the lost sheep."},
 7:{ref:"John 10:7–18",book:"John",why:"Jesus, the gate and the good shepherd."},
 8:{ref:"Luke 22:7–20",book:"Luke",why:"The Last Supper."},
 9:{ref:"Mark 15:16–39",book:"Mark",why:"The crucifixion, as Mark tells it."},
 10:{ref:"John 20:1–18",book:"John",why:"The empty tomb and Mary Magdalene."},
};
const RESPONDS={
 1:{q:"God announced Jesus' birth to ordinary shepherds first. Where do you feel overlooked, and what does this say about how God sees you?",pray:["Jesus coming humbly", "Feeling overlooked", "Boldness to share good news"],acts:["Tell one person something you learned today","Thank God each morning this week for coming near","Read Luke 2 again before bed"]},
 2:{q:"Jesus answered temptation with Scripture. What temptation do you face most, and which verse could you stand on?",pray:["Jesus staying faithful when tested", "Your hardest temptation", "His Word in the moment"],acts:["Write Matthew 4:4 on a card and carry it","Tell a trusted friend about one temptation","Memorize a verse for your hardest temptation"]},
 3:{q:"Peter and Andrew left their nets at once. What might Jesus be asking you to loosen your grip on?",pray:["Jesus calling you to follow", "What you're gripping tightly", "Courage to let go"],acts:["Spend 10 minutes in prayer without your phone","Invite someone to coffee and talk about faith","Give up one distraction for a day"]},
 4:{q:"Jesus says good deeds should point people to the Father, not to us. What good could you do quietly this week?",pray:["The light He gives", "Wanting the credit", "A changed heart"],acts:["Do one anonymous kindness","Pray the Lord's Prayer slowly each day","Apologize to someone you've wronged"]},
 5:{q:"Jesus says He is the bread of life. What have you been looking to for satisfaction instead of Him?",pray:["Jesus, the bread of life", "What you chase instead", "Being satisfied in Him"],acts:["Skip one snack or meal and pray instead","Read John 6:25–40","Thank God for three ways He has provided"]},
 6:{q:"Heaven celebrates over one sinner who repents. Who in your life might God be seeking right now?",pray:["Being sought and found", "Someone far from God", "His heart for the lost"],acts:["Pray by name for someone far from God","Reach out to someone who has drifted from church","Read Luke 15 and notice the father's response"]},
 7:{q:"Jesus claimed to be the way, the truth and the life. How does that shape the way you talk about Him?",pray:["Jesus, the good shepherd", "Where you doubt Him", "Trusting Him fully"],acts:["Write down why you believe Jesus is who He said","Ask someone what they think of Jesus, and listen","Read John 1:1–18"]},
 8:{q:"Jesus washed feet the night before He died. Who could you serve in a humble, unseen way?",pray:["His body given for you", "Pride about serving", "A servant's heart"],acts:["Do a chore no one asked you to do","Come to the Lord's Supper thoughtfully next time","Serve someone who can't repay you"]},
 9:{q:"Christ took your sin and gave you His righteousness. What changes when you believe that about yourself today?",pray:["Christ taking your place", "Guilt you still carry", "Rest in His finished work"],acts:["Read Isaiah 53 slowly","Write a prayer of thanks for the cross","Forgive someone as you've been forgiven"]},
 10:{q:"If Christ is risen, death doesn't have the last word. What fear does the resurrection answer for you?",pray:["The risen Lord", "A fear you carry", "Being sent to others"],acts:["Share your story of faith with one person","Pray for one nation by name","Encourage a believer who is grieving"]},
};
async function passageText(ref){
  // lesson passages are built into the app (02b-passages.js): instant and offline
  if(typeof PASSAGES!=='undefined'&&PASSAGES[ref])return PASSAGES[ref].map(([c,v,t])=>({c,v,t}));
  const B=await loadBible(); const m=ref.match(/^(.+) (\d+):(\d+)[–-](?:(\d+):)?(\d+)$/);
  const bk=B.books.find(b=>b[0]===m[1]); const c1=+m[2],v1=+m[3],c2=m[4]?+m[4]:c1,v2=+m[5]; const out=[];
  for(let c=c1;c<=c2;c++){const vs=bk[1][c-1];for(let v=(c===c1?v1:1);v<=(c===c2?v2:vs.length);v++)out.push({c,v,t:vs[v-1]})}
  return out;
}

// Advent: each day's passage and response
Object.assign(BOOK_INFO,{
 Genesis:"Traditionally written by Moses. Genesis means “beginnings”: creation, the fall, the flood and God's covenant with Abraham's family. It sets up the whole story the rest of the Bible tells.",
 "2 Samuel":"Part of Israel's history covering King David's reign, about 1010–970 BC. Its center is God's covenant with David (chapter 7), the promise of a forever King.",
 Micah:"Micah prophesied in Judah around 735–700 BC, in the same era as Isaiah. He called out injustice (6:8) and named Bethlehem as the birthplace of Israel's coming ruler (5:2).",
 Malachi:"The last book of the Old Testament, written around 430 BC after the return from exile. It ends by promising a messenger, “Elijah,” who would come before the Lord.",
});
for(const a of ADV){READS[100+a.d]={ref:a.read,book:a.read.replace(/ \d+:.*$/,''),why:a.why};RESPONDS[100+a.d]={...a.r,acts:ADV_ACTS[a.wk]}}

/* ---- Doctrine weight: which disagreements matter most ---- */
const WEIGHTS={essential:'Essential belief',important:'Important, but Christians disagree',mixed:'Essential core, debated details',secondary:'Secondary'};
P_TRINITY.weight='essential'; P_TRINITY.weightNote="A first-order belief. Historic churches see denying the Trinity as leaving the Christian faith itself.";
P_BAPTISM.weight='important'; P_BAPTISM.weightNote="Jesus commanded baptism and all agree it matters. Believers disagree in good faith about who and how. It shapes which church you join, but it isn't a test of whether someone is a Christian.";
P_SUPPER.weight='important'; P_SUPPER.weightNote="All agree Jesus commanded the Supper. Views on Christ's presence differ and shape church practice, but genuine believers hold each of them.";
P_ATONE.weight='mixed'; P_ATONE.weightNote="That Christ died for our sins and rose again is essential (1 Corinthians 15:3–4). How best to explain what the cross accomplished is debated, and evangelicals hold penal substitution as central.";

/* ---- Collapsible home cards ---- */
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-fold]');if(!b)return;S.fold=S.fold||{};const k=b.dataset.fold;S.fold[k]=!S.fold[k];save();SFX.tap();const y=scrollY;render();scrollTo(0,y)});
/* ---- Daily quests ---- */
const QUESTS=[{id:'l1',text:'Finish a lesson',goal:1,ev:'lesson'},{id:'l2',text:'Finish 2 lessons',goal:2,ev:'lesson'},{id:'c15',text:'Answer 15 questions correctly',goal:15,ev:'correct'},{id:'k5',text:'Get 5 in a row',goal:1,ev:'combo5'},{id:'r5',text:'Review 5 cards',goal:5,ev:'review'},{id:'v1',text:'Learn or review a memory verse',goal:1,ev:'verse'},{id:'x40',text:'Earn 40 XP',goal:40,ev:'xp'},{id:'d8',text:'Score 8+ in Sword Drill',goal:1,ev:'drill8'},{id:'p1',text:'Finish a lesson with no mistakes',goal:1,ev:'perfect'},{id:'rd',text:'Read a Bible passage',goal:1,ev:'read'}];
function seeded(arr,seed){const a=arr.slice();let s=(Math.abs(seed)%2147483646)+1;for(let i=a.length-1;i>0;i--){s=s*16807%2147483647;const j=s%(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
function quests(){const d=dayNum(now());if(!S.q||S.q.d!==d)S.q={d,list:seeded(QUESTS,d).slice(0,3).map(q=>({id:q.id,p:0})),claimed:false};return S.q}
const qdef=id=>QUESTS.find(x=>x.id===id);
function questEvent(ev,n=1){const q=quests();for(const it of q.list){const def=qdef(it.id);if(def.ev!==ev||it.p>=def.goal)continue;it.p=Math.min(def.goal,it.p+n);if(it.p>=def.goal)setTimeout(()=>{toast(`Quest complete: ${def.text}`);SFX.coin()},500)}save()}
const questsDone=()=>quests().list.every(it=>it.p>=qdef(it.id).goal);
function questCard(){const q=quests(),all=questsDone();
  const fold=!!(S.fold||{}).q,nd=q.list.filter(it=>it.p>=qdef(it.id).goal).length;
  return `<div class="quests ${fold?'folded':''}"><button class="fold-h" data-fold="q" aria-expanded="${!fold}"><b class="qt">Daily quests</b><small>${fold?`${nd} of 3 done${q.claimed?' · chest opened':all?' · chest ready!':''}`:'New quests tomorrow'}</small><svg class="fold-chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg></button>
   ${fold?'':q.list.map(it=>{const def=qdef(it.id),done=it.p>=def.goal;return `<div class="quest ${done?'done':''}"><span class="qi">${done?I.check:I.star}</span><div style="flex:1;min-width:0"><span>${esc(def.text)}</span><div class="xpbar"><i style="width:${it.p/def.goal*100}%"></i></div></div><small>${it.p}/${def.goal}</small></div>`}).join('')}
   ${fold?(all&&!q.claimed?`<button class="btn gold block" id="qchest">Open daily chest</button>`:''):q.claimed?'<p class="sub" style="margin:4px 0 0;font-size:13px">Daily chest opened. New quests tomorrow!</p>':`<button class="btn ${all?'gold':''} block" id="qchest" ${all?'':'disabled'}>${all?'Open daily chest':'Finish all 3 to open the daily chest'}</button>`}</div>`;
}

/* ---- Streaks with grace: rest day, freezes and repair ---- */
const weekday=dn=>((dn+4)%7+7)%7; // local day 0 (1 Jan 1970) was a Thursday; 0 = Sunday
function bumpStreak(dn){
  if(!S.days.includes(dn))S.days.push(dn);
  if(S.lastDay===dn)return false;
  if(S.lastDay==null||!S.streak)S.streak=1;
  else{let missed=0;for(let k=S.lastDay+1;k<dn;k++){if(S.restDay!=null&&weekday(k)===S.restDay)continue;missed++}
    if(!missed)S.streak++;
    else if(missed<=S.freezes){S.freezes-=missed;S.streak++;for(let k=S.lastDay+1;k<dn;k++)if(!(S.restDay!=null&&weekday(k)===S.restDay))S.graceDays.push(k);setTimeout(()=>toast(`Mercy covered you! ${missed} missed day${missed>1?'s':''} covered. Streak safe.`),700)}
    else{S.lostStreak={n:S.streak,d:dn};S.streak=1}}
  S.lastDay=dn;S.best=Math.max(S.best||0,S.streak);return true;
}

const canRepair=()=>S.lostStreak&&dayNum(now())-S.lostStreak.d<=2&&S.lostStreak.n>1;

/* ---- Streak page: calendar of streak days, opened from the flame ---- */
const STREAK_MILES=[3,7,14,30,50,100,200,365];
function streakPage(){
  const old=$('#streakov');if(old)old.remove();
  const today=dayNum(now()),td=new Date(1970,0,1+today);
  let y=td.getFullYear(),m=td.getMonth();
  const ov=document.createElement('div');ov.className='overlay';ov.id='streakov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const close=()=>{ov.remove();document.body.style.overflow='';render()};
  const act=new Set(S.days||[]),gr=new Set(S.graceDays||[]);
  const isRest=d=>S.restDay!=null&&weekday(d)===S.restDay;
  const live=d=>act.has(d)||gr.has(d);
  const isOn=d=>live(d)||(isRest(d)&&live(d-1)&&live(d+1));
  const monthDays=()=>{const a=dayNum(new Date(y,m,1).getTime()),n=new Date(y,m+1,0).getDate();let c=0;for(let k=0;k<n;k++)if(act.has(a+k))c++;return c};
  const next=STREAK_MILES.find(x=>x>S.streak)||S.streak+100,prev=[...STREAK_MILES].reverse().find(x=>x<=S.streak)||0;
  const studiedToday=act.has(today);
  const line=!S.streak?"Every streak starts with day one. Let's do a lesson together!":studiedToday?pick([`${S.streak} days! I'm so proud I could hee-haw.`,'Done for today. See you tomorrow, same time, same donkey!',"Little by little, day by day. That's how faith grows."]):`Don't lose your ${S.streak}-day streak! One short lesson keeps it going.`;
  function cal(){
    const first=new Date(y,m,1),n=new Date(y,m+1,0).getDate(),lead=first.getDay(),d0=dayNum(first.getTime());
    const isThis=y===td.getFullYear()&&m===td.getMonth();
    let cells='';for(let i=0;i<lead;i++)cells+='<div class="sc empty"></div>';
    for(let k=1;k<=n;k++){const d=d0+k-1,col=(lead+k-1)%7,on=isOn(d);
      const pOn=on&&col>0&&k>1&&isOn(d-1),nOn=on&&col<6&&k<n&&isOn(d+1);
      const cls=[on?'on':'',on&&!pOn?'s':'',on&&!nOn?'e':'',gr.has(d)?'g':'',on&&isRest(d)&&!live(d)?'r':'',on&&typeof isGolden==='function'&&isGolden(d)?'gold':'',d===today?'today':'',d>today?'fut':''].filter(Boolean).join(' ');
      const tip=gr.has(d)?'Mercy Day':typeof isGolden==='function'&&isGolden(d)?'Golden day':act.has(d)?'Studied':isRest(d)?'Rest day':'';
      cells+=`<div class="sc ${cls}" style="--i:${k}" ${tip?`title="${tip}"`:''}><span>${k}</span>${gr.has(d)?'<i class="gdot"></i>':''}</div>`}
    return `<div class="cal-head"><button class="cal-nav" id="cPrev" aria-label="Previous month">${I.back||'‹'}</button><b>${first.toLocaleDateString(undefined,{month:'long',year:'numeric'})}</b><button class="cal-nav" id="cNext" aria-label="Next month" ${isThis?'disabled':''}>›</button></div>
     <div class="cal-grid dow">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(x=>`<span>${x}</span>`).join('')}</div>
     <div class="cal-grid days">${cells}</div>
     <div class="cal-key"><span><i class="k-on"></i>Studied</span><span><i class="k-gold"></i>Golden day</span><span><i class="k-g"></i>Mercy Day</span>${S.restDay!=null?'<span><i class="k-r"></i>Rest day</span>':''}</div>`;
  }
  function draw(){
    ov.innerHTML=`<div class="lesson-top"><button class="x" id="sx" aria-label="Close">${I.x}</button><span class="label" style="flex:1">Streak</span></div>
    <div class="lesson-body streak-pg">
      <div class="cal-card" id="calCard">${cal()}</div>
      <div class="streak-hero ${S.streak?'':'cold'}">
        <div class="big-flame">${I.flame}<span class="ember e1"></span><span class="ember e2"></span><span class="ember e3"></span></div>
        <h1>${S.streak?`${S.streak}-day streak!`:'No streak yet'}</h1>
        <p class="sub">Keep your streak and get closer to God</p>
      </div>
      <div class="say-row">${barley(studiedToday?'mini-hop':'',studiedToday?'proud':S.streak?'wow':'kind')}<div class="bubble">${esc(line)}</div></div>
      <div class="panel goalbar"><div class="row" style="justify-content:space-between"><b>Next milestone: ${next} days</b><small style="color:var(--muted);font-weight:800">${next-S.streak} to go</small></div><div class="xpbar"><i style="width:${Math.round((S.streak-prev)/(next-prev)*100)}%;background:linear-gradient(90deg,#F08A24,#F3B12B)"></i></div></div>
      <div class="st-tiles">
        <div class="tile"><span class="c-flame">${I.flame}</span><div><b>${S.best||S.streak}</b><small>Longest streak</small></div></div>
        <div class="tile"><span class="c-gold">${I.star}</span><div><b>${monthDays()}</b><small>Days this month</small></div></div>
        <button class="tile gtile" id="gGo"><span class="gd-ico">${I.dove}</span><div><b>${S.freezes||0}/2</b><small>Mercy Days</small></div></button>
      </div>
      <p class="sub" style="margin:0;text-align:center;font-size:13px">A Mercy Day covers a missed day automatically. Your ${S.restDay!=null?'rest day':'weekly rest day (set one on the Me tab)'} never breaks your streak.</p>
    </div>`;
    $('#sx').onclick=close;
    $('#gGo').onclick=()=>{close();tab='profile';render();setTimeout(()=>{const b=$('#buyFreeze');if(b){b.scrollIntoView({block:'center'});b.closest('.row').classList.add('flashrow')}},60)};
    bindCal();
  }
  function bindCal(){
    $('#cPrev').onclick=()=>{if(--m<0){m=11;y--}SFX.tap();$('#calCard').innerHTML=cal();$('#calCard').classList.remove('fromL','fromR');void ov.offsetWidth;$('#calCard').classList.add('fromL');bindCal()};
    $('#cNext').onclick=()=>{if(++m>11){m=0;y++}SFX.tap();$('#calCard').innerHTML=cal();$('#calCard').classList.remove('fromL','fromR');void ov.offsetWidth;$('#calCard').classList.add('fromR');bindCal()};
  }
  draw();
  if(S.streak){SFX.thunk(2);setTimeout(()=>{const f=$('.big-flame',ov);if(!f)return;const r=f.getBoundingClientRect();confetti(['#F08A24','#F3B12B','#FFD27A','#EE5D57'],{x:r.left+r.width/2,y:r.top+r.height*.35,n:Math.min(40+S.streak*4,160),spread:9,up:11})},450)}
}

/* ---- Home extras on the Learn tab ---- */
function adventPrizeScreen(){
  setTimeout(()=>{SFX.reveal('legendary');confetti(['#F3B12B','#FFE38A','#FFFFFF','#7B5CEF'],{y:innerHeight*.3,n:240,spread:18,up:16,star:true})},400);
  return `<div class="mem-badge" style="background:linear-gradient(160deg,#7B5CEF,#F3B12B)">${I.star}</div><h1>Faithful Through Advent!</h1>
   <div class="bubble big">You finished every Advent lesson on its day. “Blessed is she who has believed that the Lord’s word to her will be fulfilled” (Luke 1:45).</div>
   <p class="sub" style="margin:0">+200 talents · Legendary Chest · badge on your profile</p>`;
}
function homeExtras(bannersOnly){
  let h='';
  if(canRepair()&&!S.lostStreak.tried)h+=`<div class="banner grace"><span class="c-flame" style="width:34px;flex:none">${I.flame}</span><div><b>Your ${S.lostStreak.n}-day streak ended</b><p>“His mercies are new every morning” (Lamentations 3:23). Earn it back within 3 days: answer 10 questions in a row with no mistakes. You get one try.</p><div class="rescue-btns"><button class="btn gold small" id="rescue">Earn it back</button></div></div></div>`;
  if(S.group&&S.group.week)h+=`<div class="banner church"><span style="width:34px;flex:none;color:var(--violet)">${I.book}</span><div><b>This week at church: ${esc(S.group.week)}</b><p>${esc(S.group.series)}</p></div><button class="btn small" id="churchV">Learn</button></div>`;
  if(!bannersOnly){h+=questCard();h+=lentCard();h+=adventCard()}
  return h;
}
function homeBind(){
  const q=$('#qchest');if(q)q.onclick=()=>{S.q.claimed=true;save();openChest('silver',()=>render())};
  const rs=$('#rescue');if(rs)rs.onclick=()=>sheet(`<div class="center" style="gap:8px">${barley('pop-in','wow')}<h2 style="margin:0">Streak rescue</h2><p class="sub" style="margin:0">Answer <b>10 questions in a row</b> with no mistakes to win back your ${S.lostStreak.n}-day streak. You get one try. Miss one and the streak starts over.</p></div>
   <div class="list" style="margin-top:14px"><button class="btn gold block" id="rsGo">I'm ready</button><button class="btn ghost block" data-close>Not now</button></div>`,s=>{$('#rsGo',s).onclick=()=>{closeSheet();startRescue()}});

  const c=$('#churchV');if(c)c.onclick=()=>addChurchVerse(S.group.week);
  $$('.cd, #advGo, .ls, #lentGo').forEach(b=>b.onclick=()=>{SFX.tap();levelSheet(+b.dataset.level)});
  const d=$('#drillBtn');if(d)d.onclick=startDrill;
}
const drillCard=()=>`<button class="drill-card" id="drillBtn"><span class="set-ico" style="background:var(--coral)">${I.bolt}</span><span style="flex:1;min-width:0"><b>Sword Drill</b><p>60-second race through Bible books and verses. Best: ${S.drillBest}</p></span></button>`;

/* ---- Sword Drill ---- */
const BOOKS=['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
function drillQ(){const r=Math.random();
  if(r<.28){let i=rand(0,65),j=rand(0,65);while(j===i)j=rand(0,65);return {q:'Which comes first in the Bible?',opts:[BOOKS[Math.min(i,j)],BOOKS[Math.max(i,j)]]}}
  if(r<.46){const i=rand(0,65);return {q:`${BOOKS[i]} is in the…`,opts:i<39?['Old Testament','New Testament']:['New Testament','Old Testament']}}
  if(r<.7){const i=rand(0,64);return {q:`Which book comes right after ${BOOKS[i]}?`,opts:[BOOKS[i+1],...shuffle(BOOKS.filter((_,k)=>k!==i&&k!==i+1)).slice(0,3)]}}
  const pool=Object.entries({...VERSES,...MEM_VERSES});const [ref,txt]=pick(pool);
  return {q:`“${snippet(txt)}” Where is this verse?`,opts:[ref,...shuffle(pool.filter(p=>p[0]!==ref)).slice(0,3).map(p=>p[0])]};
}
let DR=null;
// Small seeded random generator, so the daily challenge is the same round for everyone on the same day
function seededRng(seed){let a=seed>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const DAILY_BONUS=20, DUEL_BONUS=30;
// Opponent scores are sample data in this prototype (a real app would use their actual result)
function sampleScore(name,day){let h=day;for(const ch of name)h=(h*31+ch.charCodeAt(0))%9973;return 5+h%8}
function startDrill(mode='free',opp=null){
  DR={score:0,end:0,done:false,mode,opp,rng:mode==='daily'?seededRng(dayNum(now())*7919):null};
  const old=$('#drillov');if(old)old.remove();
  const ov=document.createElement('div');ov.className='overlay';ov.id='drillov';document.body.appendChild(ov);document.body.style.overflow='hidden';
  const today=dayNum(now()), dailyDone=S.drillDaily&&S.drillDaily.d===today;
  const h=mode==='daily'?'Daily Sword Drill':mode==='duel'?`Duel: you vs ${esc(opp)}`:'Sword Drill';
  const p=mode==='daily'?`Today's round is the same for everyone. ${dailyDone?'You already played today, so this one is just for fun.':`Finish it for +${DAILY_BONUS} talents.`}`
    :mode==='duel'?`${esc(opp)} scored <b>${sampleScore(opp,today)}</b> today. Beat that score in 60 seconds to win +${DUEL_BONUS} talents.`
    :'Answer as many as you can in 60 seconds. Wrong answers cost 3 seconds. “The word of God is… sharper than any double-edged sword” (Hebrews 4:12).';
  ov.innerHTML=`<div class="center">${barley('pop-in','cheer')}<h1>${h}</h1><div class="bubble big">${p}</div><button class="btn block" id="dgo">Start</button><button class="btn ghost block" id="dx">Not now</button></div>`;
  $('#dgo').onclick=()=>{DR.end=Date.now()+60000;DR.tick=setInterval(drillTick,100);drillNext()};$('#dx').onclick=()=>drillClose();$('#dgo').focus();
}
function drillTick(){if(!DR||DR.done)return;const left=Math.max(0,DR.end-Date.now());const b=$('#dbar');if(b)b.style.width=(left/600)+'%';const t=$('#dtime');if(t)t.textContent=Math.ceil(left/1000);if(left<=0)drillEnd()}
function drillNext(){
  let q,order;
  if(DR.rng){const real=Math.random;Math.random=DR.rng;try{q=drillQ();order=shuffle(q.opts.map((_,i)=>i))}finally{Math.random=real}}
  else{q=drillQ();order=shuffle(q.opts.map((_,i)=>i))}
  $('#drillov').innerHTML=`<div class="lesson-top"><button class="x" id="dq" aria-label="End drill">${I.x}</button><div class="bar"><i id="dbar" style="width:100%;background:var(--coral);transition:none"></i></div><span class="drill-time" id="dtime">60</span></div>
   <div class="lesson-body"><span class="kicker">Sword Drill · Score ${DR.score}</span><div class="q">${esc(q.q)}</div><div class="opts">${order.map(i=>`<button class="opt" data-i="${i}">${esc(q.opts[i])}</button>`).join('')}</div></div>`;
  drillTick(); $('#dq').onclick=drillEnd;
  $$('#drillov .opt').forEach(b=>b.onclick=()=>{if(!DR||DR.done)return;const ok=b.dataset.i==='0';$$('#drillov .opt').forEach(x=>x.disabled=true);b.classList.add(ok?'right':'wrong');
    if(ok){DR.score++;SFX.correct();const r=b.getBoundingClientRect();confetti(undefined,{x:r.left+r.width/2,y:r.top,n:20,spread:7,up:8})}
    else{$('#drillov .opt[data-i="0"]').classList.add('right');DR.end-=3000;SFX.wrong()}
    setTimeout(()=>{if(DR&&!DR.done&&DR.end>Date.now())drillNext()},ok?350:900)});
}
function drillEnd(){
  if(!DR||DR.done)return;DR.done=true;clearInterval(DR.tick);
  const sc=DR.score,best=sc>S.drillBest;if(best)S.drillBest=sc;const xp=sc*2,today=dayNum(now());
  if(xp){awardActivity(xp);questEvent('xp',xp)} if(sc>=8)questEvent('drill8');
  let title=best&&sc?'New high score!':'Time!', extra='', win=false;
  if(DR.mode==='daily'){const first=!(S.drillDaily&&S.drillDaily.d===today);S.drillDaily={d:today,score:Math.max(sc,first?0:S.drillDaily.score)};
    if(first){S.gems+=DAILY_BONUS;extra=`Daily challenge complete: +${DAILY_BONUS} talents. Come back tomorrow for a new round.`}else extra='Practice round. Your first score today still counts.'}
  if(DR.mode==='duel'){const os=sampleScore(DR.opp,today);win=sc>os;if(win)S.gems+=DUEL_BONUS;title=win?'You win the duel!':sc===os?'A tie!':`${esc(DR.opp)} wins this time`;
    extra=`You ${sc} · ${esc(DR.opp)} ${os}${win?` · +${DUEL_BONUS} talents`:''}. In this prototype, ${esc(DR.opp)}'s score is sample data.`}
  save();
  $('#drillov').innerHTML=`<div class="center">${barley('hop',sc>=8||win?'cheer':'happy')}<h1>${title}</h1>${extra?`<div class="bubble big">${extra}</div>`:''}
   <div class="res-tiles"><div class="res" style="border-color:var(--coral)"><div class="rh" style="background:var(--coral)">Score</div><b style="color:var(--coral)">${sc}</b></div><div class="res" style="border-color:var(--gold)"><div class="rh" style="background:var(--gold)">XP</div><b class="c-gold">+${xp}</b></div><div class="res" style="border-color:var(--sky)"><div class="rh" style="background:var(--sky)">Best</div><b class="c-gem">${S.drillBest}</b></div></div>
   <div class="list" style="width:100%"><button class="btn block" id="dagain">Play again</button><button class="btn ghost block" id="ddone">Done</button></div></div>`;
  if(sc){SFX.fanfare();confetti(undefined,{n:best||win?180:90,spread:15,up:14,star:best||win})}
  const mode=DR.mode,opp=DR.opp;
  $('#dagain').onclick=()=>{drillClose(true);startDrill(mode,opp)};$('#ddone').onclick=()=>drillClose();
}
function drillClose(keep){if(DR)clearInterval(DR.tick);DR=null;const o=$('#drillov');if(o)o.remove();document.body.style.overflow='';if(!keep)render()}

/* ---- Church & small-group mode (prototype: members are sample data, saved only in this browser) ---- */
const sampleStreakFor=n=>{let s=0;for(const ch of n)s=(s*31+ch.charCodeAt(0))%97;return 3+s%40};
const GROUP_SAMPLE=[['Pastor Mike','#4C8BE0'],['Grace H.','#E0794C'],['Daniel O.','#3EAA6A'],['Ruth M.','#9A5CE0'],['Caleb S.','#C29A20']];
const groupVerseOptions=()=>Object.keys({...MEM_VERSES,...VERSES,...(S.memCustom||{})});
let leagueView='league';
function sampleStatus(name,ref){let h=0;for(const ch of name+ref)h=(h*31+ch.charCodeAt(0))%997;return ['memorized','learning','learning','new','memorized'][h%5]}
function addChurchVerse(ref){
  let set=S.memSets.find(s=>s.id==='church');if(!set){set={id:'church',name:'Church verses',refs:[]};S.memSets.unshift(set)}
  if(!set.refs.includes(ref))set.refs.push(ref);
  if(!S.starSets.includes('church'))S.starSets.unshift('church');
  save();tab='verses';render();setSheet('church');
}
function renderGroup(){
  const m=$('#main');
  if(!S.group){
    m.innerHTML=`<h1 class="h-sec">My group</h1><div class="say-row" style="margin:6px 0 14px">${barley('','happy')}<div class="bubble">Learning together sticks better. Join your church or small group to share a weekly verse and goals.</div></div>
     <div class="panel list"><label class="label" for="gcode">Group code</label><input class="field" id="gcode" maxlength="12" placeholder="For the sample group, type GRACE7" autocapitalize="characters"><p class="sub" id="gErr" style="margin:0;color:var(--coral-d)" hidden></p><button class="btn block" id="gjoin">Join group</button></div>
     <button class="btn ghost block" id="gstart" style="margin-top:14px">I'm a pastor or leader: start a group</button>
     <p class="sub" style="margin-top:14px;font-size:13px">Prototype: groups and members are sample data stored in this browser. The real app would need accounts and a server.</p>`;
    $('#gjoin').onclick=()=>{const c=$('#gcode').value.trim().toUpperCase();if(c!=='GRACE7'){const e=$('#gErr');e.hidden=false;e.textContent='No group with that code. In this prototype, try GRACE7.';return}
      S.group={name:'Grace Fellowship · Tuesday Group',code:'GRACE7',series:'Anchored: Psalms for Hard Times',week:'Psalm 46:1',goal:'Psalm 23:1–3',leader:false};save();SFX.fanfare();render()};
    $('#gstart').onclick=()=>{S.group={name:'My Small Group',code:'NEW'+rand(100,999),series:'Sermon series name',week:'Romans 8:28',goal:'Psalm 23:1–3',leader:true};save();render()};
    return;
  }
  const g=S.group, mine=memStatus(g.goal), rows=GROUP_SAMPLE.map(([n,c])=>({n,c,st:sampleStatus(n,g.goal)})).concat([{n:'You',c:'var(--primary)',st:mine,me:true}]);
  const memd=rows.filter(r=>r.st==='memorized').length;
  const opts=sel=>groupVerseOptions().map(r=>`<option ${r===sel?'selected':''}>${esc(r)}</option>`).join('');
  m.innerHTML=`<h1 class="h-sec">${esc(g.name)}</h1><p class="sub">Group code <b>${esc(g.code)}</b> · ${rows.length} members</p>
   <div class="panel" style="margin-bottom:12px"><span class="label">This week · ${esc(g.series)}</span><div class="mref2" style="margin-top:4px">${esc(g.week)}</div><p style="margin:4px 0 10px;color:var(--muted)">${esc(memText(g.week))}</p><button class="btn block" id="gweek">${S.mem[g.week]?'In your verses · open':'Add to my verses'}</button></div>
   <div class="panel" style="margin-bottom:12px"><span class="label">Group goal: memorize together</span><div class="mref2" style="margin-top:4px">${esc(g.goal)}</div>
    <div class="xpbar" style="margin:8px 0"><i style="width:${memd/rows.length*100}%;background:var(--gold)"></i></div><small style="color:var(--muted);font-weight:700">${memd} of ${rows.length} have memorized it</small>
    <div class="list" style="margin-top:10px">${rows.map(r=>`<div class="lb-row ${r.me?'me':''}"><span class="lb-av" style="background:${r.c}">${r.n.split(' ').map(x=>x[0]).join('')}</span><b>${esc(r.n)}</b><span class="chip-s st-${r.st}" style="margin-left:auto">${{memorized:'Memorized',learning:'Learning',due:'Learning',new:'Not started'}[r.st]}</span></div>`).join('')}</div>
    ${mine==='new'?`<button class="btn gold block" id="ggoal" style="margin-top:10px">Start memorizing ${esc(g.goal)}</button>`:''}</div>
   ${g.leader?`<div class="panel list" style="margin-bottom:12px"><span class="label">Leader tools</span><label class="label" for="lSeries">Sermon series</label><input class="field" id="lSeries" value="${esc(g.series)}" maxlength="60"><label class="label" for="lWeek">Verse of the week</label><select class="field" id="lWeek">${opts(g.week)}</select><label class="label" for="lGoal">Group memory goal</label><select class="field" id="lGoal">${opts(g.goal)}</select><button class="btn block" id="lSave">Save for the group</button></div>`:`<button class="btn ghost block" id="gLead" style="margin-bottom:12px">Preview leader tools</button>`}
   <div class="panel" style="margin-bottom:12px"><span class="label">Share mercy</span><p style="margin:4px 0 10px;color:var(--muted)">Gift a friend a Mercy Day to protect their streak. “Carry one another’s burdens” (Galatians 6:2).</p>
    ${S.gifts&&!S.gifts.gotDemo?`<div class="gift-in"><span class="lb-av" style="background:#4C8BE0">PM</span><div style="flex:1;min-width:0"><b>Pastor Mike sent you a Mercy Day!</b><small>“Praying for you this week.”</small></div><button class="btn small" id="gClaim">Accept</button></div>`:''}
    <div class="list">${GROUP_SAMPLE.map(([n,c])=>{const sent=((S.gifts||{}).sent||{})[n]||0;return `<div class="lb-row"><span class="lb-av" style="background:${c}">${n.split(' ').map(x=>x[0]).join('')}</span><div style="flex:1;min-width:0"><b>${esc(n)}</b><small class="gift-s">${sent?`You've gifted ${sent}`:`${sampleStreakFor(n)}-day streak`}</small></div><button class="btn small gold" data-gift="${esc(n)}">Gift</button></div>`}).join('')}</div></div>
   <button class="btn block" id="gDuel2" style="margin-bottom:12px">Challenge someone to a Sword Drill duel</button>
   <button class="btn ghost block" id="gLeave">Leave group</button>
   <p class="sub" style="margin-top:12px;font-size:13px">Members other than you are sample data for this prototype.</p>`;
  $('#gweek').onclick=()=>addChurchVerse(g.week);
  $('#gDuel2').onclick=duelPicker;
  const gc=$('#gClaim');if(gc)gc.onclick=()=>{S.gifts.gotDemo=true;S.freezes=(S.freezes||0)+1;save();SFX.fanfare();confetti(['#4AAEF0','#FFFFFF','#F3B12B'],{n:90});render();toast('Mercy Day added. You have '+S.freezes+'.')};
  $$('[data-gift]').forEach(b=>b.onclick=()=>{const n=b.dataset.gift;
    sheet(`<div class="center" style="gap:8px"><span class="gd-ico" style="width:56px;display:block">${I.dove}</span><h2 style="margin:0">Gift ${esc(n)} a Mercy Day?</h2><p class="sub" style="margin:0">It costs 1,000 talents. ${esc(n.split(' ')[0])} will get a note that it came from you.</p></div>
     <div class="list" style="margin-top:14px"><button class="btn gold block" id="gYes">Gift for 1,000 talents</button><button class="btn ghost block" data-close>Not now</button></div>`,s=>{
      $('#gYes',s).onclick=()=>{if(S.gems<1000){closeSheet();return toast(`You have ${S.gems} talents. Gifts cost 1,000.`)}
        S.gems-=1000;S.gifts.sent[n]=(S.gifts.sent[n]||0)+1;save();closeSheet();SFX.fanfare();confetti(['#4AAEF0','#FFFFFF','#F3B12B'],{n:120,star:true});render();toast(`Sent! ${n} has an extra Mercy Day from you.`)}})});
  const gg=$('#ggoal');if(gg)gg.onclick=()=>addChurchVerse(g.goal);
  const ls=$('#lSave');if(ls)ls.onclick=()=>{g.series=$('#lSeries').value.trim()||g.series;g.week=$('#lWeek').value;g.goal=$('#lGoal').value;save();render();toast('Saved. Everyone in the group sees the new verse.')};
  const gl=$('#gLead');if(gl)gl.onclick=()=>{g.leader=true;save();render()};
  $('#gLeave').onclick=()=>sheet(`<h2>Leave ${esc(g.name)}?</h2><p class="sub">Your verses and progress stay. You can rejoin with the code.</p><div class="list"><button class="btn coral block" id="gl2">Leave group</button><button class="btn ghost block" data-close>Cancel</button></div>`,s=>{$('#gl2',s).onclick=()=>{S.group=null;save();closeSheet();render()}});
}
function renderLeague(){
  if(leagueView==='group')renderGroup();else renderLeagueTable();
  $('#main').insertAdjacentHTML('afterbegin',`<div class="seg" role="tablist"><button class="${leagueView==='league'?'on':''}" data-v="league" role="tab">League</button><button class="${leagueView==='group'?'on':''}" data-v="group" role="tab">My group</button></div>`);
  $$('.seg button').forEach(b=>b.onclick=()=>{leagueView=b.dataset.v;render()});
}

/* ---- Card set bonuses ---- */
const CARD_SETS=[
 {id:'begin',title:'First Fruits',name:'In the Beginning',cards:['adam','eve','noah'],bonus:.03},
 {id:'patri',title:'Child of Abraham',name:'The Patriarchs',cards:['abraham','isaac','jacob','josephg'],bonus:.03},
 {id:'matri',title:'Heir of the Promise',name:'Mothers of the Promise',cards:['sarah','rebekah','ruth','mary'],bonus:.03},
 {id:'exodus',title:'Pilgrim of the Exodus',name:'Out of Egypt',cards:['moses','aaron','miriam','joshua'],bonus:.03},
 {id:'kings',title:'Royal Steward',name:'The Kingdom',cards:['samuel','david','solomon'],bonus:.03},
 {id:'prophets',title:'Voice in the Wilderness',name:'The Prophets',cards:['elijah','isaiah','jeremiah','daniel','nehemiah'],bonus:.03},
 {id:'twelve',title:'Fisher of Men',name:'Fishers of Men',cards:['andrew','peter','matthew','thomas','japost'],bonus:.03},
 {id:'nativity',title:'Star Follower',name:'The Nativity',cards:['shep','magi','joseph','mary','gabriel'],bonus:.03},
 {id:'witness',title:'Resurrection Witness',name:'Witnesses of the Resurrection',cards:['magd','thomas','peter','japost'],bonus:.03},
 {id:'church',title:'Pillar of the Church',name:'The Early Church',cards:['paul','stephen','philip','barnabas','lydia'],bonus:.03},
 {id:'advent',title:'Advent Keeper',name:'Advent Promise (event)',cards:['simeon','elizabeth','anna','gabriel'],bonus:.05},
];
const setDone=s=>s.cards.every(id=>S.cards[id]);
function setsHTML(){return `<h3 class="label" style="margin:18px 0 8px">Card sets</h3><div class="list">${CARD_SETS.map(s=>{const have=s.cards.filter(id=>S.cards[id]).length,done=have===s.cards.length,claimed=S.setsClaimed.includes(s.id);
  return `<div class="set-row ${done?'done':''}"><div class="row" style="justify-content:space-between;flex-wrap:wrap;gap:4px"><b>${esc(s.name)}</b><small>${have}/${s.cards.length} · ${done?`+${s.bonus*100}% XP active`:`+${s.bonus*100}% XP when complete`}</small></div>
   <div class="mini-medals">${s.cards.map(id=>{const c=CHARS.find(x=>x.id===id);return `<span class="mm r-${c.r} ${S.cards[id]?'':'off'}" title="${esc(c.n)}">${portrait(id,{sil:!S.cards[id]})}</span>`}).join('')}</div>
   ${done&&!claimed?`<button class="btn gold small" data-claim="${s.id}">Claim 100 talents</button>`:''}</div>`}).join('')}</div>`}
function bindSets(){$$('[data-claim]').forEach(b=>b.onclick=()=>{if(S.setsClaimed.includes(b.dataset.claim))return;S.setsClaimed.push(b.dataset.claim);S.gems+=100;save();SFX.fanfare();confetti(undefined,{n:140,spread:15,up:14,star:true});render()})}

/* ---- Me tab extras: shop, settings, journal ---- */
function profileExtras(){
  const days=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  return `${adv().prized?`<div class="banner" style="margin-top:16px"><span class="c-gold" style="width:34px;flex:none">${I.star}</span><div><b>Faithful Through Advent 2026</b><p>Every Advent lesson finished on its day.</p></div></div>`:''}
  <h3 class="label" style="margin:22px 0 8px">Talent shop</h3><div class="panel list">
   <div class="row"><span class="c-flame" style="width:30px;flex:none">${I.flame}</span><div style="flex:1;min-width:0"><b>Mercy Day</b><small class="shop-s">Covers a missed day so your streak lives on. His mercies are new every morning (Lamentations 3:23). You have ${S.freezes}/2.</small></div><button class="btn gold small" id="buyFreeze" ${S.freezes>=2?'disabled':''}>1,000 talents</button></div>
   <div class="row"><span class="c-heart" style="width:30px;flex:none">${I.heart}</span><div style="flex:1;min-width:0"><b>Refill hearts</b><small class="shop-s">${S.hearts}/5 hearts</small></div><button class="btn gold small" id="buyHearts" ${S.hearts>=5?'disabled':''}>350 talents</button></div></div>
  <h3 class="label" style="margin:22px 0 8px">Settings</h3><div class="panel list">
   <label class="label" for="goalSel">Daily XP goal</label><select class="field" id="goalSel">${[[20,'Casual · 20 XP'],[30,'Regular · 30 XP'],[50,'Serious · 50 XP'],[80,'Intense · 80 XP']].map(([v,l])=>`<option value="${v}" ${S.goal===v?'selected':''}>${l}</option>`).join('')}</select>
   <label class="label" for="restSel">Weekly rest day</label><select class="field" id="restSel"><option value="">None</option>${days.map((d,i)=>`<option value="${i}" ${S.restDay===i?'selected':''}>${d}</option>`).join('')}</select>
   <small class="shop-s">Missing your rest day never breaks your streak. “Six days you shall labor, but on the seventh day you shall rest” (Exodus 34:21).</small></div>
  <h3 class="label" style="margin:22px 0 8px">Journal</h3>
  ${S.journal.length?`<div class="list">${S.journal.slice(0,30).map(j=>`<div class="verse-row"><div class="row"><b class="ref">${esc(j.title)}</b><small style="margin-left:auto;color:var(--muted);font-weight:700">${new Date(j.t).toLocaleDateString()}</small></div>${j.note?`<p style="color:var(--ink)">${esc(j.note)}</p>`:''}${j.act?`<p><b>This week:</b> ${esc(j.act)}</p>`:''}${j.prayed?'<p style="margin:0;color:var(--violet);font-weight:700">Took a quiet minute to pray</p>':''}</div>`).join('')}</div>`:'<p class="sub">Your reflections from the end of each lesson show up here.</p>'}`;
}
function profileBind(){
  $('#buyFreeze').onclick=()=>{if(S.gems<1000)return toast('Mercy Days cost 1,000 talents. Keep going!');S.gems-=1000;S.freezes++;save();SFX.coin();render();toast('Mercy Day ready')};
  $('#buyHearts').onclick=()=>{if(S.gems<350)return toast('Not enough talents yet.');S.gems-=350;S.hearts=5;save();SFX.coin();render()};
  $('#goalSel').onchange=e=>{S.goal=+e.target.value;save();render()};
  $('#restSel').onchange=e=>{S.restDay=e.target.value===''?null:+e.target.value;save();toast(S.restDay==null?'No rest day':`Rest day: ${e.target.selectedOptions[0].text}`)};
}

