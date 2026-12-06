// Glean friends: POST /server/social/ with a small JSON body { action, pid, ... } (text/plain, so no CORS preflight).
// Only signed-in users. A "pid" is one learner: the account's user id + ":" + the family profile id, so every
// family member on one account is their own player. Friends are added only by a private friend code and the other
// side must accept. Encouragements are fixed messages, never free text. Nobody can see an email or user id.
const catalyst = require('zcatalyst-sdk-node');
const webpush = require('web-push');
const crypto = require('crypto');
const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const KINDS = new Set(['pray', 'keepgoing', 'proud', 'thanks', 'mercy']);
const MAX_FRIENDS = 100;
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(obj)) };
const int = (v, max = 1e9) => Math.max(0, Math.min(max, Math.floor(+v || 0)));
const cleanName = s => String(s || '').replace(/[^\p{L}\p{M} .'’-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, 40);
const okPid = p => typeof p === 'string' && /^\d{1,30}:[A-Za-z0-9_-]{1,40}$/.test(p);
// a portrait is a small flat object of short safe values (colors, style names, flags), never markup
const safeLook = l => { if (!l || typeof l !== 'object' || Array.isArray(l)) return null; const o = {};
  for (const [k, v] of Object.entries(l).slice(0, 30)) { if (!/^[A-Za-z]{1,16}$/.test(k)) continue;
    if (typeof v === 'boolean' || (typeof v === 'number' && isFinite(v))) o[k] = v; else if (typeof v === 'string' && /^[#A-Za-z0-9_.-]{0,24}$/.test(v)) o[k] = v }
  return o };
const cleanText = (s, n) => String(s || '').replace(/[^\p{L}\p{M}\p{N} .,'’&:!?()-]/gu, '').replace(/\s+/g, ' ').trim().slice(0, n);
const okRef = r => typeof r === 'string' && r.length <= 40 && /^[1-3]?\s?[A-Za-z][A-Za-z ]{1,24} \d{1,3}:\d{1,3}([–-]\d{1,3})?$/.test(r);
const ST = new Set(['new', 'learning', 'due', 'memorized']);
const MAX_MEMBERS = 200;
// Public Leagues (phase 4) stay off until the PUBLIC_LEAGUE environment variable is set to "on" in Catalyst.
const PUB_ON = () => process.env.PUBLIC_LEAGUE === 'on';
const TIERS = 7, ROOM_MAX = 30, UP = 7, DOWN = 5;
const xpIn = (p, k) => int(p.week_key) === k ? int(p.week_xp) : int(p.prev_key) === k ? int(p.prev_xp) : 0;
const q = s => "'" + String(s).replace(/'/g, "''") + "'";
const rowsOf = (r, t) => (r || []).map(x => x[t] || x);
const pub = p => { let look = null; try { look = p.look ? JSON.parse(p.look) : null } catch (e) {}
  return { pid: p.pid, name: p.name, look, kid: p.kid === true || p.kid === 'true', week_key: int(p.week_key), week_xp: int(p.week_xp),
    streak: int(p.streak), xp: int(p.xp), verses: int(p.verses), lessons: int(p.lessons), last_day: int(p.last_day),
    prev_key: int(p.prev_key), prev_xp: int(p.prev_xp), days: /^\d{1,7}:[0-9a-f]{1,20}$/.test(p.days || '') ? p.days : '', won: int(p.won), top3: int(p.top3), faithful: int(p.faithful), champ_key: int(p.champ_key) } };

/* ---- phone notifications (Web Push). Keys live in the AppConfig table, made the first time they're needed. ---- */
const PUSH_KINDS = ['remind', 'streak', 'friends', 'cheer', 'duels'];
const hashEp = e => crypto.createHash('sha256').update(String(e)).digest('hex');
const kit = req => { const app = catalyst.initialize(req, { scope: 'admin' }), ds = app.datastore(), zcql = app.zcql();
  return { ds, Q: async (sql, t) => rowsOf(await zcql.executeZCQLQuery(sql), t) } };
async function cfg(K, key) { const r = (await K.Q(`SELECT cfg_value FROM AppConfig WHERE cfg_key = ${q(key)}`, 'AppConfig'))[0]; return r ? r.cfg_value : null }
let VAPID = null;
async function vapid(K) {
  if (VAPID) return VAPID;
  let pub = await cfg(K, 'vapid_pub'), priv = await cfg(K, 'vapid_priv');
  if (!pub || !priv) { const v = webpush.generateVAPIDKeys(); pub = v.publicKey; priv = v.privateKey;
    await K.ds.table('AppConfig').insertRow({ cfg_key: 'vapid_pub', cfg_value: pub }); await K.ds.table('AppConfig').insertRow({ cfg_key: 'vapid_priv', cfg_value: priv }) }
  webpush.setVapidDetails('https://benskylineclean.github.io/glean/', pub, priv);
  return (VAPID = { pub });
}
// send to every phone this learner turned notifications on for; drop phones that have gone away
async function pushTo(K, pid, kind, title, body, url) {
  try {
    const subs = (await K.Q(`SELECT ROWID, sub, prefs FROM PushSubs WHERE pid = ${q(pid)} LIMIT 10`, 'PushSubs')).filter(x => kind === 'test' || String(x.prefs || '').split(',').includes(kind));
    if (!subs.length) return 0; await vapid(K); let n = 0;
    await Promise.all(subs.map(async x => {
      try { await webpush.sendNotification(JSON.parse(x.sub), JSON.stringify({ title, body, url: url || './', tag: kind }), { TTL: 43200 }); n++ }
      catch (e) { if (e.statusCode === 404 || e.statusCode === 410) await K.ds.table('PushSubs').deleteRow(x.ROWID).catch(() => {}) }
    }));
    return n;
  } catch (e) { return 0 }
}
const within = (p, ms) => Promise.race([p, new Promise(r => setTimeout(r, ms))]);
const CHEER = { pray: 'is praying for you 🙏', keepgoing: 'says keep going!', proud: 'is proud of you', thanks: 'says thank you', mercy: 'gave you a Mercy Day for your streak' };

/* ---- every 15 minutes: daily reminders and the evening streak saver, in each learner's own time ---- */
async function cron(req, res, b) {
  const K = kit(req);
  if (!b.key || b.key !== await cfg(K, 'cron_key')) return send(res, 403, { ok: false });
  const subs = await K.Q(`SELECT ROWID, pid, prefs, remind, tz, last_remind, last_save FROM PushSubs LIMIT 300`, 'PushSubs');
  const pids = [...new Set(subs.map(x => x.pid))];
  const ps = pids.length ? await K.Q(`SELECT pid, name, streak, last_day FROM Players WHERE pid IN (${pids.map(q).join(',')})`, 'Players') : [];
  const by = Object.fromEntries(ps.map(p => [p.pid, p])), done = new Set(); let sent = 0;
  for (const x of subs) {
    const p = by[x.pid] || {}, prefs = String(x.prefs || '').split(','), local = Date.now() - (Number(x.tz) || 0) * 6e4;
    const day = Math.floor((local - 4 * 36e5) / 864e5), min = Math.floor((((local % 864e5) + 864e5) % 864e5) / 6e4), played = int(p.last_day) >= day, streak = int(p.streak);
    const rm = Number(x.remind);
    // record "sent today" BEFORE sending, and only send if that record saved. If the database refuses the write
    // (e.g. the free tier is used up), no reminder goes out, instead of the same one every 15 minutes.
    const mark = async upd => { try { for (const y of subs.filter(y => y.pid === x.pid)) { await K.ds.table('PushSubs').updateRow({ ROWID: y.ROWID, ...upd }); Object.assign(y, upd) } return true } catch (e) { console.log('cron mark failed', e && e.code); return false } };
    // pushTo reaches every device of a player, so each player gets each kind at most once per run
    const once = kind => { const k = x.pid + '|' + kind; if (done.has(k)) return false; done.add(k); return true };
    if (prefs.includes('remind') && rm >= 0 && min >= rm && min < rm + 120 && int(x.last_remind) !== day && !played && once('remind') && await mark({ last_remind: day })) {
      const body = streak > 1 ? `Keep your ${streak}-day streak going with a quick lesson.` : 'A few minutes in God’s Word today. Barley is waiting!';
      sent += await pushTo(K, x.pid, 'remind', 'Time for today’s lesson', body) }
    if (prefs.includes('streak') && streak > 0 && !played && min >= 21 * 60 && int(x.last_save) !== day && !(rm >= 20 * 60 && int(x.last_remind) === day) && once('streak') && await mark({ last_save: day })) {
      sent += await pushTo(K, x.pid, 'streak', `Save your ${streak}-day streak`, 'One lesson before 4am keeps it alive.') }
  }
  return send(res, 200, { ok: true, subs: subs.length, sent });
}

module.exports = (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end() }
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'POST only' });
  let raw = '';
  req.on('data', c => { raw += c; if (raw.length > 20000) req.destroy() });
  req.on('end', async () => {
    let b; try { b = JSON.parse(raw || '{}') } catch (e) { return send(res, 400, { ok: false, error: 'Bad JSON' }) }
    if (b.action === 'cron') { try { return await cron(req, res, b) } catch (e) { return send(res, 500, { ok: false, error: String(e.message || e) }) } }
    let uid;
    try { const u = await catalyst.initialize(req).userManagement().getCurrentUser(); uid = u && String(u.user_id) } catch (e) { uid = null }
    if (!uid) return send(res, 401, { ok: false, error: 'Sign in to use friends' });
    if (!okPid(b.pid) || !b.pid.startsWith(uid + ':')) return send(res, 403, { ok: false, error: 'Not your profile' });
    const app = catalyst.initialize(req, { scope: 'admin' }), ds = app.datastore(), zcql = app.zcql();
    const Q = async (sql, t) => rowsOf(await zcql.executeZCQLQuery(sql), t);
    const K = { ds, Q }, myName = async () => { const p = await player(b.pid); return p ? p.name : 'A friend' };
    const me = b.pid;
    const player = async pid => (await Q(`SELECT * FROM Players WHERE pid = ${q(pid)}`, 'Players'))[0];
    const links = async () => Q(`SELECT ROWID, a_pid, b_pid, status FROM Friends WHERE a_pid = ${q(me)} OR b_pid = ${q(me)} LIMIT 300`, 'Friends');
    const linkWith = async other => (await links()).find(l => l.a_pid === other || l.b_pid === other);
    const canReach = async other => {
      const l = await linkWith(other); if (l && l.status === 'friends') return true; if (l && l.status === 'blocked') return false;
      const g = await Q(`SELECT pid, group_id FROM GroupMembers WHERE pid = ${q(me)} OR pid = ${q(other)}`, 'GroupMembers');
      const a = g.find(x => x.pid === me), c = g.find(x => x.pid === other); return !!(a && c && a.group_id === c.group_id) };
    const DUEL_DAYS = 3, DUEL_MS = DUEL_DAYS * 864e5;
    // a round's seed is the second it started, so it doubles as the duel's clock
    const ageMs = d => Date.now() - int(d.seed, 2e9) * 1000;
    const myMember = async () => (await Q(`SELECT ROWID, group_id, role, week_st, goal_st FROM GroupMembers WHERE pid = ${q(me)}`, 'GroupMembers'))[0];
    const groupView = async gid => {
      const g = (await Q(`SELECT ROWID, code, name, kind, series, week_ref, goal_ref, leader_pid FROM Groups WHERE ROWID = ${/^\d{1,25}$/.test(gid) ? gid : 0}`, 'Groups'))[0]; if (!g) return null;
      const ms = await Q(`SELECT pid, role, week_st, goal_st FROM GroupMembers WHERE group_id = ${q(gid)} ORDER BY CREATEDTIME ASC LIMIT 300`, 'GroupMembers');
      const ps = ms.length ? await Q(`SELECT * FROM Players WHERE pid IN (${ms.map(x => q(x.pid)).join(',')})`, 'Players') : [];
      const by = Object.fromEntries(ps.map(p => [p.pid, pub(p)]));
      return { id: String(g.ROWID), code: g.code, name: g.name, kind: g.kind || 'church', series: g.series || '', week: g.week_ref || '', goal: g.goal_ref || '', leader: g.leader_pid === me,
        members: ms.filter(x => by[x.pid]).map(x => ({ ...by[x.pid], role: x.role, week_st: x.week_st || 'new', goal_st: x.goal_st || 'new', me: x.pid === me })) };
    };
    try {
      switch (b.action) {
        case 'me': {
          const name = cleanName(b.name); if (name.length < 2) return send(res, 400, { ok: false, error: 'Pick a name of 2 letters or more' });
          const s = b.stats || {}, sl = safeLook(b.look), look = sl ? JSON.stringify(sl) : '';
          const row = { name, look, kid: !!b.kid, week_key: int(s.week_key), week_xp: int(s.week_xp, 100000), streak: int(s.streak, 100000),
            xp: int(s.xp), verses: int(s.verses, 100000), lessons: int(s.lessons, 100000), last_day: int(s.last_day),
            days: /^\d{1,7}:[0-9a-f]{1,20}$/.test(s.days || '') ? s.days : '', won: int(s.won, 10000), top3: int(s.top3, 10000), faithful: int(s.faithful, 10000), champ_key: int(s.champ_key) };
          const cur = await player(me);
          // a new week: keep last week's final score so friends can see who won
          if (cur && int(cur.week_key) && row.week_key && int(cur.week_key) !== row.week_key) { row.prev_key = int(cur.week_key); row.prev_xp = int(cur.week_xp) }
          if (cur) { await ds.table('Players').updateRow({ ROWID: cur.ROWID, ...row }); return send(res, 200, { ok: true, me: { ...pub({ ...cur, ...row, look }), code: cur.code } }) }
          for (let i = 0; i < 6; i++) {
            const code = Array.from({ length: 6 }, () => CODE_ABC[Math.floor(Math.random() * CODE_ABC.length)]).join('');
            try { await ds.table('Players').insertRow({ pid: me, user_id: uid, code, ...row }); return send(res, 200, { ok: true, me: { ...pub({ pid: me, ...row, look }), code } }) }
            catch (e) { if (i === 5) throw e }   // code already taken: try another
          }
          break;
        }
        case 'add': {
          const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
          if (code.length !== 6) return send(res, 400, { ok: false, error: 'Friend codes have 6 letters and numbers' });
          const them = (await Q(`SELECT pid, name FROM Players WHERE code = ${q(code)}`, 'Players'))[0];
          if (!them) return send(res, 404, { ok: false, error: 'No one has that friend code' });
          if (them.pid === me) return send(res, 400, { ok: false, error: 'That’s your own code' });
          if (!(await player(me))) return send(res, 400, { ok: false, error: 'Set up your friend name first' });
          const all = await links(), l = all.find(x => x.a_pid === them.pid || x.b_pid === them.pid);
          if (l && l.status === 'blocked') return send(res, 404, { ok: false, error: 'No one has that friend code' });
          if (l && l.status === 'friends') return send(res, 200, { ok: true, status: 'friends', name: them.name });
          if (l && l.b_pid === me) { await ds.table('Friends').updateRow({ ROWID: l.ROWID, status: 'friends' }); await within(pushTo(K, them.pid, 'friends', 'New friend on Glean', `${await myName()} accepted your friend request.`), 4000); return send(res, 200, { ok: true, status: 'friends', name: them.name }) }
          if (l) return send(res, 200, { ok: true, status: 'sent', name: them.name });
          if (all.filter(x => x.status === 'friends').length >= MAX_FRIENDS) return send(res, 400, { ok: false, error: `You can have up to ${MAX_FRIENDS} friends` });
          await ds.table('Friends').insertRow({ a_pid: me, b_pid: them.pid, status: 'pending' });
          await within(pushTo(K, them.pid, 'friends', 'New friend request', `${await myName()} wants to be friends on Glean.`), 4000);
          return send(res, 200, { ok: true, status: 'sent', name: them.name });
        }
        case 'respond': {
          if (!okPid(b.other)) return send(res, 400, { ok: false, error: 'Bad friend' });
          const l = await linkWith(b.other); if (!l || l.status !== 'pending' || l.b_pid !== me) return send(res, 404, { ok: false, error: 'No request from them' });
          if (b.accept) await ds.table('Friends').updateRow({ ROWID: l.ROWID, status: 'friends' }); else await ds.table('Friends').deleteRow(l.ROWID);
          return send(res, 200, { ok: true });
        }
        case 'remove': {
          if (!okPid(b.other)) return send(res, 400, { ok: false, error: 'Bad friend' });
          for (const l of (await links()).filter(x => (x.a_pid === b.other || x.b_pid === b.other) && (x.status !== 'blocked' || x.a_pid === me))) await ds.table('Friends').deleteRow(l.ROWID);
          return send(res, 200, { ok: true });
        }
        case 'block': case 'report': {
          // block: end the friendship and stop them adding you again. report also tells the Glean team.
          if (!okPid(b.other)) return send(res, 400, { ok: false, error: 'Bad friend' });
          const them = await player(b.other);
          for (const l of (await links()).filter(x => x.a_pid === b.other || x.b_pid === b.other)) await ds.table('Friends').deleteRow(l.ROWID);
          await ds.table('Friends').insertRow({ a_pid: me, b_pid: b.other, status: 'blocked' });
          if (b.action === 'report') await ds.table('Feedback').insertRow({ kind: 'other', status: 'new', screen: 'Friends report', app_host: 'social',
            message: `Friend report: ${me} reported ${b.other} (${them ? them.name : 'unknown'}).${b.why ? ' Reason: ' + String(b.why).replace(/[^\w .,'’!?-]/g, '').slice(0, 400) : ''}` });
          return send(res, 200, { ok: true });
        }
        case 'list': {
          const all = await links(), other = l => l.a_pid === me ? l.b_pid : l.a_pid;
          const ids = [...new Set(all.map(other))];
          const ps = ids.length ? await Q(`SELECT * FROM Players WHERE pid IN (${ids.map(q).join(',')})`, 'Players') : [];
          const byPid = Object.fromEntries(ps.map(p => [p.pid, pub(p)]));
          const pick = f => all.filter(f).map(l => byPid[other(l)]).filter(Boolean);
          const nud = await Q(`SELECT ROWID, from_pid, kind, CREATEDTIME FROM Nudges WHERE to_pid = ${q(me)} AND seen = false ORDER BY CREATEDTIME DESC LIMIT 30`, 'Nudges');
          const fromIds = [...new Set(nud.map(n => n.from_pid).filter(p => !byPid[p]))];
          const extra = fromIds.length ? await Q(`SELECT * FROM Players WHERE pid IN (${fromIds.map(q).join(',')})`, 'Players') : [];
          for (const p of extra) byPid[p.pid] = pub(p);
          const mine = await player(me);
          return send(res, 200, { ok: true, me: mine ? { ...pub(mine), code: mine.code } : null,
            public_on: PUB_ON(), friends: pick(l => l.status === 'friends'), incoming: pick(l => l.status === 'pending' && l.b_pid === me), outgoing: pick(l => l.status === 'pending' && l.a_pid === me),
            nudges: nud.filter(n => byPid[n.from_pid]).map(n => ({ id: n.ROWID, kind: n.kind, at: n.CREATEDTIME, from: { pid: n.from_pid, name: byPid[n.from_pid].name, look: byPid[n.from_pid].look } })) });
        }
        case 'nudge': {
          if (!okPid(b.to) || !KINDS.has(b.kind)) return send(res, 400, { ok: false, error: 'Bad encouragement' });
          if (!(await canReach(b.to))) return send(res, 403, { ok: false, error: 'You can only encourage friends and your group' });
          const open = await Q(`SELECT ROWID FROM Nudges WHERE from_pid = ${q(me)} AND to_pid = ${q(b.to)} AND seen = false LIMIT 10`, 'Nudges');
          if (open.length >= 3) return send(res, 429, { ok: false, error: 'They haven’t seen your last ones yet' });
          await ds.table('Nudges').insertRow({ from_pid: me, to_pid: b.to, kind: b.kind, seen: false });
          await within(pushTo(K, b.to, 'cheer', 'Encouragement from a friend', `${await myName()} ${CHEER[b.kind] || 'cheered you on'}`), 4000);
          return send(res, 200, { ok: true });
        }
        case 'seen': {
          const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).filter(x => /^\d{1,25}$/.test(x)).slice(0, 30);
          if (!ids.length) return send(res, 200, { ok: true });
          const mineIds = new Set((await Q(`SELECT ROWID FROM Nudges WHERE to_pid = ${q(me)} AND ROWID IN (${ids.join(',')})`, 'Nudges')).map(r => String(r.ROWID)));
          if (mineIds.size) await ds.table('Nudges').updateRows([...mineIds].map(id => ({ ROWID: id, seen: true })));
          return send(res, 200, { ok: true });
        }
        /* ---- phone notifications ---- */
        case 'push_key': return send(res, 200, { ok: true, key: (await vapid(K)).pub });
        case 'push_save': {
          const sb = b.sub || {}, ep = String(sb.endpoint || '');
          if (!/^https:\/\//.test(ep) || ep.length > 1000 || !sb.keys || typeof sb.keys.p256dh !== 'string' || typeof sb.keys.auth !== 'string') return send(res, 400, { ok: false, error: 'Bad subscription' });
          const prefs = (Array.isArray(b.prefs) ? b.prefs : []).filter(k => PUSH_KINDS.includes(k)).join(',');
          const row = { pid: me, endpoint: hashEp(ep), sub: JSON.stringify({ endpoint: ep, keys: { p256dh: sb.keys.p256dh.slice(0, 200), auth: sb.keys.auth.slice(0, 100) } }), prefs,
            remind: Number.isInteger(b.remind) && b.remind >= 0 && b.remind < 1440 ? b.remind : -1, tz: Math.max(-900, Math.min(900, Math.round(+b.tz || 0))) };
          const cur = (await Q(`SELECT ROWID FROM PushSubs WHERE endpoint = ${q(row.endpoint)}`, 'PushSubs'))[0];
          if (cur) await ds.table('PushSubs').updateRow({ ROWID: cur.ROWID, ...row }); else await ds.table('PushSubs').insertRow(row);
          return send(res, 200, { ok: true });
        }
        case 'push_off': {
          const rows = await Q(`SELECT ROWID FROM PushSubs WHERE pid = ${q(me)} AND endpoint = ${q(hashEp(b.endpoint || ''))}`, 'PushSubs');
          for (const r of rows) await ds.table('PushSubs').deleteRow(r.ROWID);
          return send(res, 200, { ok: true });
        }
        case 'push_test': return send(res, 200, { ok: true, sent: await within(pushTo(K, me, 'test', 'Notifications are on', 'This is how Glean will reach you. Hee-haw!'), 6000) || 0 });
        /* ---- Sword Drill duels: same questions for both, the challenger plays first, 3 days to answer ---- */
        case 'duel_send': {
          if (!okPid(b.to) || b.to === me) return send(res, 400, { ok: false, error: 'Bad opponent' });
          if (!(await canReach(b.to))) return send(res, 403, { ok: false, error: 'You can only duel friends and your group' });
          const open = await Q(`SELECT ROWID, seed FROM Duels WHERE from_pid = ${q(me)} AND to_pid = ${q(b.to)} AND status = 'open' LIMIT 20`, 'Duels');
          if (open.filter(d => ageMs(d) < DUEL_MS).length >= 3) return send(res, 429, { ok: false, error: 'They have 3 of your challenges waiting already' });
          const seed = int(b.seed, 2e9); if (!seed || Math.abs(Date.now() / 1000 - seed) > 864e2 * 2) return send(res, 400, { ok: false, error: 'Check your device’s date and time, then try again' });
          const r = await ds.table('Duels').insertRow({ from_pid: me, to_pid: b.to, seed, from_score: int(b.score, 500), status: 'open', from_seen: false });
          await within(pushTo(K, b.to, 'duels', 'Sword Drill challenge!', `${await myName()} scored ${int(b.score, 500)}. You have 3 days to beat it.`), 4000);
          return send(res, 200, { ok: true, id: String(r.ROWID) });
        }
        case 'duel_list': {
          const inc = await Q(`SELECT ROWID, from_pid, seed, from_score, CREATEDTIME FROM Duels WHERE to_pid = ${q(me)} AND status = 'open' ORDER BY CREATEDTIME DESC LIMIT 20`, 'Duels');
          const out = await Q(`SELECT ROWID, to_pid, seed, from_score, to_score, status, from_seen FROM Duels WHERE from_pid = ${q(me)} ORDER BY CREATEDTIME DESC LIMIT 30`, 'Duels');
          const live = inc.filter(d => ageMs(d) < DUEL_MS);
          const fresh = d => d.from_seen !== true && d.from_seen !== 'true';
          const results = out.filter(d => fresh(d) && (d.status === 'done' || d.status === 'declined' || (d.status === 'open' && ageMs(d) >= DUEL_MS)));
          const waiting = out.filter(d => d.status === 'open' && ageMs(d) < DUEL_MS);
          const ids = [...new Set([...live.map(d => d.from_pid), ...results.map(d => d.to_pid), ...waiting.map(d => d.to_pid)])];
          const ps = ids.length ? await Q(`SELECT pid, name, look FROM Players WHERE pid IN (${ids.map(q).join(',')})`, 'Players') : [];
          const who = Object.fromEntries(ps.map(p => { const v = pub(p); return [p.pid, { pid: v.pid, name: v.name, look: v.look }] }));
          const left = d => Math.max(0, Math.ceil((DUEL_MS - ageMs(d)) / 36e5));
          return send(res, 200, { ok: true,
            incoming: live.filter(d => who[d.from_pid]).map(d => ({ id: String(d.ROWID), from: who[d.from_pid], seed: int(d.seed, 2e9), score: int(d.from_score), hours: left(d) })),
            waiting: waiting.filter(d => who[d.to_pid]).map(d => ({ id: String(d.ROWID), to: who[d.to_pid], score: int(d.from_score), hours: left(d) })),
            results: results.filter(d => who[d.to_pid]).map(d => ({ id: String(d.ROWID), to: who[d.to_pid], mine: int(d.from_score), theirs: d.status === 'done' ? int(d.to_score) : null, status: d.status === 'open' ? 'expired' : d.status })) });
        }
        case 'duel_answer': case 'duel_decline': {
          const id = String(b.id || ''); if (!/^\d{1,25}$/.test(id)) return send(res, 400, { ok: false, error: 'Bad duel' });
          const d = (await Q(`SELECT ROWID, from_pid, to_pid, seed, from_score, status FROM Duels WHERE ROWID = ${id}`, 'Duels'))[0];
          if (!d || d.to_pid !== me) return send(res, 404, { ok: false, error: 'That challenge isn’t yours' });
          if (d.status !== 'open' || ageMs(d) >= DUEL_MS) return send(res, 410, { ok: false, error: 'That challenge has ended' });
          if (b.action === 'duel_decline') { await ds.table('Duels').updateRow({ ROWID: id, status: 'declined' }); return send(res, 200, { ok: true }) }
          const sc = int(b.score, 500); await ds.table('Duels').updateRow({ ROWID: id, status: 'done', to_score: sc });
          { const fs = int(d.from_score); await within(pushTo(K, d.from_pid, 'duels', fs > sc ? 'You won your duel!' : fs === sc ? 'Your duel was a tie' : 'Your duel is over', `${await myName()} scored ${sc} against your ${fs}.`), 4000) }
          return send(res, 200, { ok: true, theirs: int(d.from_score), mine: sc });
        }
        case 'duel_seen': {
          const ids = (Array.isArray(b.ids) ? b.ids : []).map(String).filter(x => /^\d{1,25}$/.test(x)).slice(0, 30);
          if (!ids.length) return send(res, 200, { ok: true });
          const mine = await Q(`SELECT ROWID FROM Duels WHERE from_pid = ${q(me)} AND ROWID IN (${ids.join(',')})`, 'Duels');
          if (mine.length) await ds.table('Duels').updateRows(mine.map(r => ({ ROWID: r.ROWID, from_seen: true })));
          return send(res, 200, { ok: true });
        }
        /* ---- public Leagues: rooms of up to 30 learners at the same level, top 7 move up each week ---- */
        case 'pub_join': case 'pub_leave': case 'pub_get': case 'pub_report': {
          if (!PUB_ON()) return send(res, 200, { ok: true, on: false });
          const dn = Math.floor(Date.now() / 864e5), wkU = dn - ((dn + 4) % 7), wk = Math.abs(int(b.wk) - wkU) <= 7 ? int(b.wk) : wkU;
          let p = await player(me); if (!p) return send(res, 400, { ok: false, error: 'Pick a friend name first' });
          if (b.action === 'pub_join') { await ds.table('Players').updateRow({ ROWID: p.ROWID, pub: true }); p.pub = true }
          if (b.action === 'pub_leave') {
            await ds.table('Players').updateRow({ ROWID: p.ROWID, pub: false });
            const mine = await Q(`SELECT ROWID FROM LeagueSeats WHERE pid = ${q(me)} AND week_key = ${wk}`, 'LeagueSeats');
            for (const r of mine) await ds.table('LeagueSeats').deleteRow(r.ROWID);
            return send(res, 200, { ok: true, on: true, joined: false });
          }
          if (!(p.pub === true || p.pub === 'true')) return send(res, 200, { ok: true, on: true, joined: false });
          const seats = await Q(`SELECT ROWID, week_key, tier, room FROM LeagueSeats WHERE pid = ${q(me)} AND week_key >= ${wk - 7} LIMIT 5`, 'LeagueSeats');
          let cur = seats.find(x => int(x.week_key) === wk), moved = null, lastRank = 0;
          const roomOf = async (k, t, r) => { const ss = await Q(`SELECT ROWID, pid FROM LeagueSeats WHERE week_key = ${k} AND tier = ${t} AND room = ${r} LIMIT 60`, 'LeagueSeats');
            const ps = ss.length ? await Q(`SELECT * FROM Players WHERE pid IN (${ss.map(x => q(x.pid)).join(',')})`, 'Players') : [];
            const seat = Object.fromEntries(ss.map(x => [x.pid, String(x.ROWID)]));
            return ps.map(x => ({ p: x, rid: seat[x.pid], xp: xpIn(x, k) })).sort((a, c) => c.xp - a.xp || (a.p.pid < c.p.pid ? -1 : 1)) };
          if (!cur) {
            let tier = Math.min(TIERS - 1, int(p.tier));
            const last = seats.find(x => int(x.week_key) === wk - 7);
            if (last) {
              const rows = await roomOf(wk - 7, int(last.tier), int(last.room)), i = rows.findIndex(x => x.p.pid === me), n = rows.length;
              lastRank = i + 1; tier = int(last.tier);
              if (i >= 0 && i < UP && rows[i].xp > 0 && tier < TIERS - 1) { tier++; moved = 'up' }
              else if (n >= 10 && i >= n - DOWN && tier > 0) { tier--; moved = 'down' } else moved = 'stay';
            }
            if (tier !== int(p.tier)) await ds.table('Players').updateRow({ ROWID: p.ROWID, tier });
            const taken = await Q(`SELECT room FROM LeagueSeats WHERE week_key = ${wk} AND tier = ${tier} LIMIT 300`, 'LeagueSeats'), count = {};
            for (const x of taken) count[int(x.room)] = (count[int(x.room)] || 0) + 1;
            let room = 1; while ((count[room] || 0) >= ROOM_MAX) room++;
            const r = await ds.table('LeagueSeats').insertRow({ pid: me, week_key: wk, tier, room });
            cur = { ROWID: r.ROWID, week_key: wk, tier, room };
          }
          const rows = await roomOf(wk, int(cur.tier), int(cur.room));
          if (b.action === 'pub_report') {   // only someone in my own room this week, and it reaches the Glean team
            const t = rows.find(x => x.rid === String(b.rid || '') && x.p.pid !== me); if (!t) return send(res, 404, { ok: false, error: 'They’re not in your room' });
            await ds.table('Feedback').insertRow({ kind: 'other', status: 'new', screen: 'Everyone League report', app_host: 'social',
              message: `Everyone League report: ${me} reported ${t.p.pid} (${t.p.name}).${b.why ? ' Reason: ' + String(b.why).replace(/[^\w .,'’!?-]/g, '').slice(0, 400) : ''}` });
            return send(res, 200, { ok: true });
          }
          // strangers see only a name, a portrait and this week's XP: no codes, no ids, nothing to tap
          return send(res, 200, { ok: true, on: true, joined: true, tier: int(cur.tier), tiers: TIERS, moved, last_rank: lastRank, up: UP, down: rows.length >= 10 ? DOWN : 0,
            rows: rows.map(x => { const v = pub(x.p); return { rid: x.rid, name: v.name, look: v.look, xp: x.xp, me: x.p.pid === me } }) });
        }
        /* ---- church and family groups: one group per learner, joined by a private code ---- */
        case 'group_get': {
          const m = await myMember(); if (!m) return send(res, 200, { ok: true, group: null });
          if (b.st && typeof b.st === 'object') { const w = ST.has(b.st.week) ? b.st.week : m.week_st, gl = ST.has(b.st.goal) ? b.st.goal : m.goal_st;
            if (w !== m.week_st || gl !== m.goal_st) { await ds.table('GroupMembers').updateRow({ ROWID: m.ROWID, week_st: w, goal_st: gl }); m.week_st = w; m.goal_st = gl } }
          return send(res, 200, { ok: true, group: await groupView(m.group_id) });
        }
        case 'group_create': {
          if (!(await player(me))) return send(res, 400, { ok: false, error: 'Set up your friend name first' });
          if (await myMember()) return send(res, 400, { ok: false, error: 'Leave your current group first' });
          const name = cleanText(b.name, 100); if (name.length < 3) return send(res, 400, { ok: false, error: 'Give your group a name' });
          const row = { name, kind: b.kind === 'family' ? 'family' : 'church', series: cleanText(b.series, 150), week_ref: okRef(b.week) ? b.week : '', goal_ref: okRef(b.goal) ? b.goal : '', leader_pid: me };
          let g = null;
          for (let i = 0; i < 6 && !g; i++) { const code = Array.from({ length: 6 }, () => CODE_ABC[Math.floor(Math.random() * CODE_ABC.length)]).join('');
            try { g = await ds.table('Groups').insertRow({ ...row, code }) } catch (e) { if (i === 5) throw e } }
          await ds.table('GroupMembers').insertRow({ group_id: String(g.ROWID), pid: me, role: 'leader', week_st: 'new', goal_st: 'new' });
          return send(res, 200, { ok: true, group: await groupView(String(g.ROWID)) });
        }
        case 'group_join': {
          const code = String(b.code || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
          if (code.length !== 6) return send(res, 400, { ok: false, error: 'Group codes have 6 letters and numbers' });
          if (!(await player(me))) return send(res, 400, { ok: false, error: 'Set up your friend name first' });
          const g = (await Q(`SELECT ROWID, name FROM Groups WHERE code = ${q(code)}`, 'Groups'))[0];
          if (!g) return send(res, 404, { ok: false, error: 'No group has that code' });
          const m = await myMember();
          if (m && m.group_id === String(g.ROWID)) return send(res, 200, { ok: true, group: await groupView(m.group_id) });
          if (m) return send(res, 400, { ok: false, error: 'Leave your current group first' });
          const n = await Q(`SELECT ROWID FROM GroupMembers WHERE group_id = ${q(String(g.ROWID))} LIMIT 300`, 'GroupMembers');
          if (n.length >= MAX_MEMBERS) return send(res, 400, { ok: false, error: 'That group is full' });
          await ds.table('GroupMembers').insertRow({ group_id: String(g.ROWID), pid: me, role: 'member', week_st: 'new', goal_st: 'new' });
          return send(res, 200, { ok: true, group: await groupView(String(g.ROWID)) });
        }
        case 'group_update': {
          const m = await myMember(); if (!m || m.role !== 'leader') return send(res, 403, { ok: false, error: 'Only the leader can change this' });
          const up = { ROWID: m.group_id };
          if (b.name != null) { const n = cleanText(b.name, 100); if (n.length >= 3) up.name = n }
          if (b.series != null) up.series = cleanText(b.series, 150);
          if (b.week != null && okRef(b.week)) up.week_ref = b.week;
          if (b.goal != null && okRef(b.goal)) up.goal_ref = b.goal;
          await ds.table('Groups').updateRow(up);
          // a new verse starts everyone fresh on it
          const reset = {}; if (up.week_ref) reset.week_st = 'new'; if (up.goal_ref) reset.goal_st = 'new';
          if (Object.keys(reset).length) { const all = await Q(`SELECT ROWID FROM GroupMembers WHERE group_id = ${q(m.group_id)} LIMIT 300`, 'GroupMembers');
            for (let i = 0; i < all.length; i += 100) await ds.table('GroupMembers').updateRows(all.slice(i, i + 100).map(r => ({ ROWID: r.ROWID, ...reset }))) }
          return send(res, 200, { ok: true, group: await groupView(m.group_id) });
        }
        case 'group_leave': case 'group_remove': {
          const m = await myMember(); if (!m) return send(res, 200, { ok: true, group: null });
          let target = m;
          if (b.action === 'group_remove') {
            if (m.role !== 'leader') return send(res, 403, { ok: false, error: 'Only the leader can remove people' });
            if (!okPid(b.other) || b.other === me) return send(res, 400, { ok: false, error: 'Bad member' });
            target = (await Q(`SELECT ROWID, pid, role, group_id FROM GroupMembers WHERE pid = ${q(b.other)}`, 'GroupMembers'))[0];
            if (!target || target.group_id !== m.group_id) return send(res, 404, { ok: false, error: 'They are not in your group' });
          }
          await ds.table('GroupMembers').deleteRow(target.ROWID);
          if (target.role === 'leader') {   // the longest-standing member takes over; an empty group is removed
            const rest = await Q(`SELECT ROWID, pid FROM GroupMembers WHERE group_id = ${q(m.group_id)} ORDER BY CREATEDTIME ASC LIMIT 1`, 'GroupMembers');
            if (rest[0]) { await ds.table('GroupMembers').updateRow({ ROWID: rest[0].ROWID, role: 'leader' }); await ds.table('Groups').updateRow({ ROWID: m.group_id, leader_pid: rest[0].pid }) }
            else await ds.table('Groups').deleteRow(m.group_id);
          }
          return send(res, 200, { ok: true, group: b.action === 'group_remove' ? await groupView(m.group_id) : null });
        }
        default: return send(res, 400, { ok: false, error: 'Unknown action' });
      }
    } catch (e) { console.error('social', b.action, e); send(res, 500, { ok: false, error: 'Something went wrong. Try again.' }) }
  });
};
