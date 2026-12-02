/* ============ TESTER FEEDBACK ============
   A short form (idea / bug / love it / other, a note, an optional name) that saves to the Feedback table on Catalyst
   through the feedback function. It adds where the tester was, the device, the site and the app version on its own.
   If sending fails (offline, or a host that can't reach Catalyst), the note waits on the device and is sent next time. */
const FB_URL = (typeof onCatalyst === 'function' && onCatalyst()) ? '/server/feedback/' : 'https://barley-887588084.development.catalystserverless.com/server/feedback/';
const FB_Q = 'glean-feedback-queue', FB_NAME = 'glean-feedback-name';
const FB_KINDS = [['idea', 'Idea', I.star], ['bug', 'Something’s wrong', I.x], ['love', 'I love this', I.heart], ['other', 'Other', I.book || I.star]];
const fbGet = k => { try { return localStorage.getItem(k) } catch (e) { return null } };
const fbSet = (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} };
function fbWhere() {
  const les = $('#lesson'); if (les && typeof L !== 'undefined' && L) { const lv = L.level && levelOf(L.level), k = $('#lb .kicker');
    return [`Lesson: ${lv ? lv.title : L.review ? 'Review' : 'Lesson'}`, k ? k.textContent : '', L.items && L.items[L.idx] ? `step ${L.idx + 1} of ${L.items.length}` : ''].filter(Boolean).join(' · ') }
  const T = { learn: 'Learn', review: 'Practice', league: 'League', bible: 'Bible', collection: 'Me' }, t = typeof tab !== 'undefined' ? tab : '';
  const sub = typeof SUB !== 'undefined' && SUB[t] && t !== 'collection' ? ' · ' + SUB[t] : t === 'collection' && SUB[t] && SUB[t] !== 'me' ? ' · ' + SUB[t] : '';
  return `${T[t] || t || 'App'} tab${sub}`;
}
function fbDevice() { const u = navigator.userAgent, os = /iPhone|iPad/.test(u) ? 'iOS' : /Android/.test(u) ? 'Android' : /Mac/.test(u) ? 'Mac' : /Windows/.test(u) ? 'Windows' : 'Other';
  const br = /CriOS|Chrome/.test(u) ? 'Chrome' : /FxiOS|Firefox/.test(u) ? 'Firefox' : /Safari/.test(u) ? 'Safari' : 'Browser';
  return `${os} · ${br} · ${innerWidth}×${innerHeight}${matchMedia('(display-mode: standalone)').matches ? ' · installed' : ''}` }
async function fbPost(note) {
  const r = await fetch(FB_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: JSON.stringify(note) });
  const j = await r.json().catch(() => ({})); if (!r.ok || !j.ok) throw new Error(j.error || 'Could not send'); return j;
}
const fbQueue = () => { try { return JSON.parse(fbGet(FB_Q) || '[]') } catch (e) { return [] } };
async function fbFlush() { const q = fbQueue(); if (!q.length || !navigator.onLine) return; const left = [];
  for (const n of q) { try { await fbPost(n) } catch (e) { left.push(n) } } fbSet(FB_Q, JSON.stringify(left));
  if (left.length < q.length) toast(`Your earlier feedback was sent. Thank you!`) }
function feedbackSheet(kind) {
  const where = fbWhere(); let k = kind || 'idea';
  sheet(`<div class="fb-head">${barley('', 'happy')}<div><h2 style="margin:0">Tell us what you think</h2><p class="sub" style="margin:2px 0 0">You’re helping shape Glean. Every note gets read.</p></div></div>
    <div class="fb-kinds" role="radiogroup" aria-label="What kind of note">${FB_KINDS.map(([id, l, ic]) => `<button type="button" class="fb-k ${id === k ? 'on' : ''}" data-k="${id}" role="radio" aria-checked="${id === k}">${ic}<span>${l}</span></button>`).join('')}</div>
    <label class="label" for="fbMsg">Your note</label>
    <textarea id="fbMsg" class="field" rows="4" maxlength="4000" placeholder="What did you like, what was confusing, what would you add?"></textarea>
    <p class="fb-err" id="fbErr" hidden>Write a short note first.</p>
    <label class="label" for="fbName">Your name (optional)</label>
    <input id="fbName" class="field" maxlength="100" autocomplete="name" value="${esc(fbGet(FB_NAME) || '')}" placeholder="So we know who to thank">
    <p class="sub fb-ctx">We’ll include where you were (${esc(where)}) and your device type. Nothing else.</p>
    <div class="list"><button class="btn block" id="fbSend" type="button">Send feedback</button><button class="btn ghost block" data-close type="button">Cancel</button></div>`, s => {
    $$('.fb-k', s).forEach(b => b.onclick = () => { k = b.dataset.k; $$('.fb-k', s).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-checked', x === b) }); SFX.tap() });
    const msg = $('#fbMsg', s); msg.oninput = () => { $('#fbErr', s).hidden = true };
    $('#fbSend', s).onclick = async () => {
      const message = msg.value.trim(); if (!message) { $('#fbErr', s).hidden = false; msg.focus(); return }
      const sender = $('#fbName', s).value.trim(); fbSet(FB_NAME, sender);
      const note = { kind: k, message, sender, screen: where, device: fbDevice(), app_host: location.hostname || 'app', app_version: window.GLEAN_VERSION || '' };
      const btn = $('#fbSend', s); btn.disabled = true; btn.textContent = 'Sending…';
      try { await fbPost(note); closeSheet(); SFX.coin && SFX.coin(); toast('Thank you! Your feedback was sent.') }
      catch (e) { const q = fbQueue(); q.push(note); fbSet(FB_Q, JSON.stringify(q)); closeSheet(); toast('Saved. It will send automatically next time Glean is online.') }
    };
    setTimeout(() => msg.focus({ preventScroll: true }), 80);
  });
}
// Me tab: a "help shape Glean" panel
{ const p0 = profileExtras; profileExtras = function () { return `<div class="panel fb-panel"><div><b>Testing Glean?</b><p class="sub" style="margin:2px 0 0;font-size:14px">Ideas, bugs, things you love: send them straight to the team.</p></div><button class="btn small" data-fb type="button">Send feedback</button></div>` + p0.apply(this, arguments) } }
// lesson complete: a quick link under the buttons
{ const f0 = finish; finish = function () { const out = f0.apply(this, arguments); const b = $('#endbtns');
    if (b && !$('#lesson .fb-link')) b.insertAdjacentHTML('afterend', `<button class="fb-link" data-fb type="button">Something to share about this lesson? Send feedback</button>`); return out } }
// any element with data-fb opens the form
document.addEventListener('click', e => { const b = e.target.closest('[data-fb]'); if (b) { e.preventDefault(); feedbackSheet(b.dataset.fb || undefined) } });
setTimeout(fbFlush, 5000); addEventListener('online', fbFlush);
// Learn page: an "Idea" button at the bottom of the daily icons down the left side
const FB_BULB = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3z"/></svg>';
{ const d0 = dailyRail; dailyRail = function () { return d0.apply(this, arguments).replace(/<\/div>$/, `<button class="dr-i dr-idea" data-fb="idea" type="button" aria-label="Send an idea or feedback"><span class="dr-ic">${FB_BULB}</span><small>Idea</small></button></div>`) } }
