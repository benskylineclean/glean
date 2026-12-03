/* ============ Notifications: real phone notifications through the service worker (Web Push) ============
   Works where Glean runs on Catalyst with sign-in. On iPhone the app must be added to the Home Screen first.
   Each learner picks what they want: a daily reminder at their time, an evening streak saver, friend requests,
   encouragement and duels. The server sends them (see the social function: push_*, cron). */
(function () {
  const GSOC = window.GSOC;
  const KINDS = [
    ['remind', 'Daily reminder', 'A nudge at your time each day, only if you haven’t played yet.'],
    ['streak', 'Streak saver', 'At 9pm, if you haven’t played and your streak is about to end.'],
    ['friends', 'Friend requests', 'When someone asks to be your friend or accepts your request.'],
    ['cheer', 'Encouragement', 'When a friend prays for you, cheers you on or gives you a Mercy Day.'],
    ['duels', 'Duels', 'Sword Drill challenges and results.']];
  const st = () => { S.notify = S.notify || { on: false, kinds: ['remind', 'streak', 'friends', 'cheer', 'duels'] }; return S.notify };
  const iOS = () => /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  const supported = () => 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
  const signedIn = () => onCatalyst() && ACCT.user;
  const mins = t => { const [h, m] = String(t || '19:30').split(':').map(Number); return (h || 0) * 60 + (m || 0) };
  const b64 = s => { const p = '='.repeat((4 - s.length % 4) % 4), r = atob((s + p).replace(/-/g, '+').replace(/_/g, '/')); return Uint8Array.from([...r].map(c => c.charCodeAt(0))) };
  let busy = false;

  async function currentSub() { try { const reg = await navigator.serviceWorker.ready; return await reg.pushManager.getSubscription() } catch (e) { return null } }
  async function sync(sub) {
    sub = sub || await currentSub(); if (!sub) return false;
    await GSOC.soc('push_save', { sub: sub.toJSON(), prefs: st().kinds, remind: mins(S.remind), tz: new Date().getTimezoneOffset() });
    S.notifySync = dayNum(now()); save(); return true;
  }
  async function turnOn() {
    if (busy) return; busy = true;
    try {
      const perm = await Notification.requestPermission();
      if (perm !== 'granted') { toast(perm === 'denied' ? 'Notifications are blocked. Allow them for Glean in your phone’s Settings.' : 'Notifications weren’t turned on.'); return }
      const reg = await navigator.serviceWorker.ready, k = await GSOC.soc('push_key');
      let sub = await reg.pushManager.getSubscription();
      if (!sub) sub = await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: b64(k.key) });
      await sync(sub); st().on = true; save(); SFX.correct(); toast('Notifications are on!');
    } catch (e) { toast(e.message || 'Couldn’t turn on notifications. Try again.') }
    finally { busy = false; render() }
  }
  async function turnOff() {
    try { const sub = await currentSub(); if (sub) { await GSOC.soc('push_off', { endpoint: sub.endpoint }).catch(() => {}); await sub.unsubscribe() } } catch (e) {}
    st().on = false; save(); render(); toast('Notifications are off on this device.');
  }

  function cardHTML() {
    const s = st(), t = S.remind || '19:30';
    let body;
    if (!supported() && iOS() && !standalone()) body = `<p class="sub nt-note">On iPhone and iPad, add Glean to your Home Screen first: tap <b>Share</b>, then <b>Add to Home Screen</b>. Open Glean from there and turn notifications on here.</p>`;
    else if (!supported()) body = `<p class="sub nt-note">This browser can’t show notifications. A calendar alert below works anywhere.</p>`;
    else if (!signedIn()) body = `<p class="sub nt-note">Sign in to get notifications about your reminder, streak and friends.</p>`;
    else if (!s.on || Notification.permission !== 'granted') body = `<p class="sub nt-note">Get a reminder at your time, a heads-up before your streak ends, and news from friends.</p><button class="btn block" id="ntOn">Turn on notifications</button>`;
    else body = `<div class="nt-list">${KINDS.map(([k, n, d]) => `<button class="row lrn-row nt-row" data-nk2="${k}" role="switch" aria-checked="${s.kinds.includes(k)}"><span style="flex:1;text-align:left"><b>${n}</b><small>${d}</small></span><span class="sw ${s.kinds.includes(k) ? 'on' : ''}"><i></i></span></button>
        ${k === 'remind' && s.kinds.includes('remind') ? `<label class="nt-time"><span>Remind me at</span><input type="time" class="field" id="ntTime" value="${t}"></label>` : ''}`).join('')}</div>
      <div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><button class="btn small ghost" id="ntTest">Send a test</button><button class="btn small ghost" id="ntOff">Turn off on this device</button></div>`;
    return `<div class="panel nt-card" id="ntCard"><span class="label" style="margin:0">Notifications</span>${body}</div>`;
  }
  function bind() {
    const on = $('#ntOn'); if (on) on.onclick = turnOn;
    const off = $('#ntOff'); if (off) off.onclick = turnOff;
    $$('[data-nk2]').forEach(b => b.onclick = async () => { const s = st(), k = b.dataset.nk2;
      s.kinds = s.kinds.includes(k) ? s.kinds.filter(x => x !== k) : [...s.kinds, k]; save(); SFX.tap(); render(); sync().catch(e => toast(e.message)) });
    const tm = $('#ntTime'); if (tm) tm.onchange = () => { S.remind = tm.value || '19:30'; save(); sync().then(() => toast(`Daily reminder set for ${tm.value}.`)).catch(e => toast(e.message)) };
    const te = $('#ntTest'); if (te) te.onclick = async () => { te.disabled = true;
      try { await sync(); const r = await GSOC.soc('push_test'); toast(r.sent ? 'Sent! It should arrive in a moment.' : 'Nothing was delivered. Try turning notifications off and on.') } catch (e) { toast(e.message) } te.disabled = false };
  }
  // keep the server's copy fresh (time zone, reminder time) once a day while notifications are on
  addEventListener('load', () => setTimeout(() => { if (st().on && signedIn() && supported() && Notification.permission === 'granted' && S.notifySync !== dayNum(now())) sync().catch(() => {}) }, 8000));
  window.GNOTE = { cardHTML, bind };
})();
