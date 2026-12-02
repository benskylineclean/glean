/* ============ STREAK CELEBRATION ============
   The first time the streak grows each day (a lesson, review or memory-verse session), a full screen takes over:
   a big flame, the day number flipping up, this week lighting up, and Barley with a donkey (or Balaam) joke.
   Milestone days get a badge, extra confetti and their own line. Golden days get a gold flame. */
const STREAK_JOKES = [
  n => `${n} days! Balaam’s donkey stopped three times in a row (Numbers 22). You kept going ${n} days in a row. Much better.`,
  n => `Hee-haw! That’s donkey for “well done, good and faithful learner.” Day ${n}!`,
  n => `Jesus rode a donkey into Jerusalem. You’re riding a ${n}-day streak. Both very big deals.`,
  n => `Some say donkeys are stubborn. I prefer “faithful.” Just like you, ${n} days running.`,
  n => `Saul went looking for lost donkeys and found a crown (1 Samuel 9). You came for a lesson and found a ${n}-day streak.`,
  n => `Abraham saddled his donkey early in the morning (Genesis 22:3). Early or late, you showed up. Day ${n}!`,
  n => `Ruth gleaned in the barley fields. I mostly just eat the barley. You’re gleaning God’s Word: ${n} days!`,
  n => `I’d give you a high five, but… hooves. Consider this a high hoof for day ${n}.`,
  n => `My ears are up and my tail is swishing. That’s maximum donkey joy. ${n} days!`,
  n => `Zechariah said the King would come riding on a donkey (Zechariah 9:9). Donkeys know how to show up. So do you.`,
  n => `Balaam needed an angel and a talking donkey to stop him. You just needed a lesson to keep you going.`,
  n => `${n} days! I’m so proud I could bray. Actually, I will. HEE-HAW!`,
  n => `Samson grabbed a donkey’s jawbone. You grabbed your phone and opened Glean. Much friendlier. Day ${n}!`,
  n => `A donkey carried the King. You’re carrying His Word in your heart. ${n} days strong!`,
  n => `Balaam’s donkey saw the angel before Balaam did. I saw your streak before you did: ${n} days!`,
  n => `Donkey tip: one step at a time gets you up any mountain. ${n} steps so far!`,
];
const STREAK_MILE_LINES = {
  1: 'Day one! Every great streak starts with a single step. Even mine. Especially mine.',
  3: '3 days! Even Balaam’s donkey only managed three before somebody noticed. Everybody’s noticing you.',
  7: 'A whole week! God rested on day seven. You studied anyway. I’m impressed.',
  14: 'Two weeks! That’s fourteen days of daily bread. I only eat barley, but I get it.',
  30: '30 days! That’s a habit now. Donkeys love habits. Same path, same barley, same joy.',
  50: '50 days! In the Bible, the fiftieth year was Jubilee, a year of freedom and joy. Hee-haw for your Jubilee!',
  100: '100 days! A hundredfold harvest (Matthew 13:8). The seed is growing.',
  200: '200 days! I’ve run out of donkey jokes. Just kidding. I’m a donkey. I have hundreds.',
  365: 'A whole year! 365 days with God’s Word. I’m bringing out my best bray for this one.',
};
function streakCelebrate() {
  const old = $('#stcel'); if (old) old.remove();
  const n = S.streak || 1, today = dayNum(now()), mile = STREAK_MILES.includes(n) || n === 1, gold = typeof isGolden === 'function' && isGolden(today);
  const act = new Set([...(S.days || []), ...(S.graceDays || [])]), wk = today - weekday(today);   // this week, Sunday to Saturday
  const next = STREAK_MILES.find(x => x > n), line = STREAK_MILE_LINES[n] || pick(STREAK_JOKES)(n), still = !motionOK();
  const ov = document.createElement('div'); ov.className = `stcel ${gold ? 'gold' : ''} ${mile ? 'mile' : ''}`; ov.id = 'stcel';
  ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', `${n}-day streak`);
  ov.innerHTML = `<div class="stc-embers" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 5) * .6}s;--s:${.6 + (i % 4) * .25}"></i>`).join('')}</div>
    <div class="stc-in">
      ${mile && n > 1 ? `<div class="stc-badge">Milestone</div>` : gold ? `<div class="stc-badge gold">Golden day</div>` : ''}
      <div class="stc-flame">${I.flame}<span class="stc-num" id="stcNum">${still ? n : n - 1}</span></div>
      <h1 class="stc-h">${n === 1 ? 'Your streak begins!' : `${n}-day streak!`}</h1>
      <div class="stc-week">${[0, 1, 2, 3, 4, 5, 6].map(k => { const d = wk + k, on = act.has(d) || d === today;
        return `<div class="stc-d ${on ? 'on' : ''} ${d === today ? 'today' : ''} ${d > today ? 'fut' : ''}" style="--k:${k}"><span>${'SMTWTFS'[k]}</span><i>${on ? I.flame : ''}</i></div>` }).join('')}</div>
      <div class="stc-say">${barley('pop-in', 'cheer')}<div class="bubble big">${esc(line)}</div></div>
      ${next ? `<p class="stc-next">${next - n} more day${next - n > 1 ? 's' : ''} to your ${next}-day milestone</p>` : ''}
      <button class="btn block gold" id="stcGo" type="button">Keep it going!</button>
    </div>`;
  document.body.appendChild(ov);
  const go = $('#stcGo', ov); go.onclick = () => { SFX.tap(); ov.classList.add('out'); setTimeout(() => ov.remove(), still ? 0 : 280) };
  setTimeout(() => go.focus({ preventScroll: true }), 50);
  setTimeout(() => { const num = $('#stcNum', ov); if (num) { num.textContent = n; num.classList.add('flip') }
    SFX.fanfare(); const f = $('.stc-flame', ov), r = f && f.getBoundingClientRect();
    if (!still && r) confetti(gold ? ['#F2C230', '#FFE38A', '#FFFFFF', '#F08A24'] : ['#F08A24', '#F3B12B', '#EE5D57', '#FFE38A'], { x: r.left + r.width / 2, y: r.top + r.height * .4, n: mile ? 220 : 120, spread: mile ? 18 : 13, up: mile ? 16 : 13, star: mile }) }, still ? 0 : 800);
}
// celebrate whenever the streak grows (lessons, reviews, memory verses, games)
{ const b0 = bumpStreak; bumpStreak = function () { const up = b0.apply(this, arguments); if (up) setTimeout(streakCelebrate, 80); return up } }
