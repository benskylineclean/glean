/* ============ MISTAKE CAMEOS ============
   When you get one wrong, sometimes a Bible character who famously got it wrong too pops in with a funny, kind line.
   Grace instead of a scolding. Roughly every other mistake, never the same person twice in a row, never on questions
   a character is already asking. Only people the app can draw (LOOK) are used. */
const MISTAKE_CAMEOS = {
  peter: { n: 'Peter', l: [
    'I once said “I don’t know Him” three times before breakfast. You’re doing fine.',
    'I walked on water for about four steps, then sank. Wrong answers are just the sinking part. Get back up!',
    'I cut off a guy’s ear in the garden. One wrong answer? You’re practically a saint.',
    'I told Jesus He’d never wash my feet. Then I asked Him to wash my whole body. I’m great at getting it wrong first.'] },
  thomas: { n: 'Thomas', l: [
    'Doubting is my thing. You doubted the right answer for one second. Amateur.',
    'I needed to see the nail marks before I believed. You just need to see the explanation. Easy.'] },
  moses: { n: 'Moses', l: [
    'God said “speak to the rock.” I hit it. Twice. Missing an instruction happens to the best of us.',
    'I gave God five excuses at a burning bush. Five! You only missed one question.',
    'I broke the first copy of the Ten Commandments. Literally. Stone tablets. Second tries are biblical.'] },
  aaron: { n: 'Aaron', l: [
    'I made a golden calf and said it “just came out of the fire.” Your wrong answer is much easier to explain.',
    'Forty days without my brother and I built an idol. Forty seconds on this question? You’ll be fine.'] },
  sarah: { n: 'Sarah', l: [
    'I laughed at God’s promise, then said “I didn’t laugh.” He said “Yes, you did.” Own it and try again!',
    'I tried to rush God’s plan my own way. It got messy. Slow down, read it again. You’ve got this.'] },
  abraham: { n: 'Abraham', l: [
    'Twice I told kings my wife was my sister. Twice! Repeat mistakes are how we learn. Hopefully.',
    'I was 75 when I started following God. You’re right on schedule.'] },
  jacob: { n: 'Jacob', l: [
    'I wrestled God all night and walked away limping. You wrestled one question. Walk it off.',
    'I worked seven years for Rachel and got the wrong wife at the wedding. Talk about a wrong answer.'] },
  martha: { n: 'Martha', l: [
    'I was so busy in the kitchen I missed the main thing. Take a breath. Read it again.',
    'I told Jesus “Lord, he’s been dead four days, it’s going to smell.” Then Lazarus walked out. Never say never.'] },
  zacc: { n: 'Zacchaeus', l: [
    'I was short, so I climbed a tree. You came up short, so climb back in. Same energy.',
    'I cheated people for years and Jesus still came to my house for dinner. One wrong answer won’t scare Him off.'] },
  adam: { n: 'Adam', l: [
    'One rule. One tree. I still got it wrong. You’re doing better than me already.',
    'When I messed up, I hid in the bushes. Don’t hide. Read the explanation and keep going.'] },
  eve: { n: 'Eve', l: [
    'I listened to a talking snake. A snake! Your mistake is way more reasonable.',
    'Fruit looked good, turned out bad. Answers can be like that. Next one!'] },
  elijah: { n: 'Elijah', l: [
    'I called down fire from heaven, then ran and hid under a bush the next day. Ups and downs are normal.',
    'When I was discouraged, God gave me a nap and a snack. Maybe take a deep breath, then try again.'] },
  samuel: { n: 'Samuel', l: [
    'God called my name and I ran to the wrong person. Three times! It took a while to get it right.'] },
  josephg: { n: 'Joseph', l: [
    'I told my brothers they’d all bow down to me. They threw me in a pit. Some lessons you learn the hard way.'] },
  david: { n: 'David', l: [
    'I wrote half of Psalms and still made huge mistakes. Psalm 51 is my “I got it wrong” song.',
    'I beat a giant with one stone. Then I lost a lot of easier battles. Getting back up is what counts.'] },
  nico: { n: 'Nicodemus', l: [
    'Jesus said “born again” and I asked how a grown man fits back in his mother. Confused is where learning starts.'] },
  paul: { n: 'Paul', l: [
    'I was dead wrong about Jesus, and I was loud about it. Then a light knocked me off my feet. Being wrong isn’t the end.',
    'I fell asleep during… no wait, that was Eutychus. He fell out of a window during my sermon. Your mistake is fine.'] },
  matthew: { n: 'Matthew', l: [
    'I was a tax collector. Everyone thought I got everything wrong. Jesus still said “Follow me.”'] },
  andrew: { n: 'Andrew', l: [
    'Five loaves and two fish for five thousand people? I said “What good is that?” Wrong again. Happily.'] },
};
let _cameoLast = null, _cameoCount = 0;
function mistakeCameo() {
  _cameoCount++;
  if (_cameoCount % 2 === 0 && Math.random() < .7) return null;   // roughly every other mistake
  const ids = Object.keys(MISTAKE_CAMEOS).filter(id => id !== _cameoLast && typeof LOOK !== 'undefined' && LOOK[id]);
  if (!ids.length) return null;
  const id = pick(ids); _cameoLast = id;
  return { id, n: MISTAKE_CAMEOS[id].n, line: pick(MISTAKE_CAMEOS[id].l) };
}
function showCameo(c) {
  const old = $('#cameoPop'); if (old) old.remove();
  const ov = document.createElement('div'); ov.className = 'cameo-pop'; ov.id = 'cameoPop';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', `${c.n} has a word for you`);
  ov.innerHTML = `<div class="cameo-card"><div class="cp-wrong">${I.x}<span>Not quite</span></div><div class="cp-fig">${charFull(c.id, 'kind')}</div>${c.ans ? `<div class="cp-ans"><span>Correct answer</span><b>${esc(c.ans)}</b></div>` : ''}<div class="cp-tag">Been there too</div><h3>${esc(c.n)}</h3><p>${esc(c.line)}</p><button class="btn" id="cpOk" type="button">Thanks, ${esc(c.n)}!</button></div>`;
  document.body.appendChild(ov); SFX.tap && SFX.tap();
  const close = () => { if (!ov.isConnected) return; ov.classList.add('out'); setTimeout(() => ov.remove(), 200) };
  $('#cpOk', ov).onclick = e => { e.stopPropagation(); close() };
  ov.onclick = e => { if (e.target === ov) close() };
  ov.addEventListener('keydown', e => { if (e.key === 'Escape' || e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); close() } });
  setTimeout(() => $('#cpOk', ov) && $('#cpOk', ov).focus({ preventScroll: true }), 60);
}
