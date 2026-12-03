/* ============ HEARTS: new every morning ============
   "His mercies never come to an end; they are new every morning" (Lamentations 3:22–23).
   All 5 hearts come back at the start of each new day. Reviews never cost hearts and each finished review earns one back,
   a memorized verse refills them all, and talents can refill them now. The hearts screen and the out-of-hearts screen
   list exactly these ways, with a live countdown to the morning refill. */
const HEART_MAX = 5, HEART_COST = 350;
const MERCY = { ref: 'Lamentations 3:22–23', line: 'His mercies are new every morning' };
const nextMorning = () => { const d = new Date(now()); d.setHours(4, 0, 0, 0); if (d.getTime() <= now()) d.setDate(d.getDate() + 1); return d.getTime() };
function untilMorning() {
  const ms = Math.max(0, nextMorning() - now()), h = Math.floor(ms / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3);
  return h ? `${h}h ${String(m).padStart(2, '0')}m ${String(s).padStart(2, '0')}s` : `${m}m ${String(s).padStart(2, '0')}s`;
}
// a new day refills every heart (once per day)
function morningHearts() {
  const today = dayNum(now());
  if (S.heartDay === today) return false;
  const was = S.hearts; S.heartDay = today; S.hearts = HEART_MAX; save();
  return was < HEART_MAX && S.heartDay != null;
}
let mercyToasted = false;
{ const r0 = render; render = function () { const refilled = morningHearts(); const out = r0.apply(this, arguments);
    if (refilled && !mercyToasted) { mercyToasted = true; setTimeout(() => toast(`${MERCY.line}. Your hearts are full again.`), 900) }
    return out } }

const heartRow = n => `<div class="hx-row" aria-label="${n} of ${HEART_MAX} hearts">${Array.from({ length: HEART_MAX }, (_, i) => `<span class="hx ${i < n ? 'on' : ''}">${I.heart}</span>`).join('')}</div>`;
const tick = (el, sel) => { const t = setInterval(() => { const x = el.querySelector(sel); if (!x || !document.body.contains(x)) return clearInterval(t); x.textContent = untilMorning() }, 1000) };
// every direct way to get hearts back (the same list on both screens)
function heartWays(full) {
  const due = typeof dueCount === 'function' ? dueCount() : 0;
  return `<div class="hx-ways">
   <div class="hx-way mercy"><span class="hx-ic">${I.sun || I.star}</span><div><b>${full ? 'Every morning, all 5 come back' : 'All 5 come back in <span class="hx-timer" id="hxT">' + untilMorning() + '</span>'}</b>
     <small>“${MERCY.line}.” ${MERCY.ref}</small></div></div>
   <div class="hx-way review"><span class="hx-ic">${I.heart}</span><div><b>Review to earn a heart</b>
     <small>Reviews never cost hearts. Every review you finish gives one back.${due ? ` You have ${due} card${due > 1 ? 's' : ''} ready.` : ''}</small></div></div>
   <div class="hx-way"><span class="hx-ic">${I.scroll}</span><div><b>Memorize a verse</b><small>When a memory verse reaches “memorized,” all your hearts refill.</small></div></div>
   <div class="hx-way"><span class="hx-ic">${I.gem}</span><div><b>Refill now for ${HEART_COST} talents</b><small>You have ${S.gems} talents.</small></div></div>
  </div>`;
}
heartsSheet = function () {
  const full = S.hearts >= HEART_MAX, out = S.hearts <= 0;
  sheet(`<div class="hx-head">${heartRow(S.hearts)}<h2>${out ? 'Out of hearts' : full ? 'Your hearts are full' : `${S.hearts} of ${HEART_MAX} hearts`}</h2>
    <p class="sub">${full ? 'You lose a heart for each wrong answer in a lesson. Here is how they come back.' : out ? 'Here is how to get them back.' : 'You lose a heart for each wrong answer in a lesson. Here is how they come back.'}</p></div>
    ${heartWays(full)}
    <div class="list"><button class="btn block gold" id="hReview">${I.heart} Review now · earn a heart</button>
    <button class="btn ghost block" id="hRefill" ${full ? 'disabled' : ''}>Refill now · ${I.gem.replace('<svg', '<svg width="18" height="18"')} ${HEART_COST}</button></div>`, s => {
    $('#hReview', s).onclick = () => { closeSheet(); startReview() };
    $('#hRefill', s).onclick = () => { if (S.gems < HEART_COST) return toast('Not enough talents yet. Review to earn a heart, or wait for the morning.'); S.gems -= HEART_COST; S.hearts = HEART_MAX; save(); closeSheet(); render(); toast('Hearts refilled') };
    tick(s, '#hxT');
  });
};
outOfHearts = function () {
  $('#lesson').innerHTML = `<div class="center hx-out">${barley('', 'kind')}<h1 style="color:var(--coral-d)">You're out of hearts</h1>${heartRow(0)}
    ${heartWays(false)}
    <div class="list" style="width:100%"><button class="btn block gold" id="rvq">${I.heart} Review · earn a heart</button>
    <button class="btn ghost block" id="rf">Refill now · ${HEART_COST} talents</button><button class="btn ghost block" id="qq">End lesson</button></div></div>`;
  $('#rvq').onclick = () => { endOverlay(); render(); startReview() };
  $('#rf').onclick = () => { if (S.gems < HEART_COST) return toast('Not enough talents. Review to earn a heart, or wait for the morning.'); S.gems -= HEART_COST; S.hearts = HEART_MAX; save(); next() };
  $('#qq').onclick = () => { endOverlay(); render() };
  tick($('#lesson'), '#hxT');
};
// Practice tab: make it clear that reviewing earns hearts
{ const r0 = renderReview; renderReview = function () { const out = r0.apply(this, arguments); const b = $('#rv');
    if (b && !$('.hx-earn')) b.insertAdjacentHTML('afterend', `<button class="hx-earn" id="hxEarn">${I.heart}<span><b>Every review you finish earns a heart.</b> Reviews never cost hearts.${S.hearts < HEART_MAX ? ` You have ${S.hearts} of ${HEART_MAX}.` : ''}</span></button>`);
    const e = $('#hxEarn'); if (e) e.onclick = heartsSheet; return out } }
