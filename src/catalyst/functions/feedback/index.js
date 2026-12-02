// Glean tester feedback: POST /server/feedback/ with a small JSON body (sent as text/plain so browsers skip the
// CORS preflight). Saves one row to the Feedback table. Anyone can send; nobody can read through this endpoint.
const catalyst = require('zcatalyst-sdk-node');
const KINDS = new Set(['idea', 'bug', 'love', 'other']);
const clip = (v, n) => String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').slice(0, n);
function send(res, code, obj) { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)) }
module.exports = (req, res) => {
  if (req.method === 'OPTIONS') { res.writeHead(204); return res.end() }
  if (req.method !== 'POST') return send(res, 405, { ok: false, error: 'POST only' });
  let raw = '';
  req.on('data', c => { raw += c; if (raw.length > 20000) req.destroy() });
  req.on('end', async () => {
    let b; try { b = JSON.parse(raw || '{}') } catch (e) { return send(res, 400, { ok: false, error: 'Bad JSON' }) }
    const message = clip(b.message, 4000).trim();
    if (!message) return send(res, 400, { ok: false, error: 'Message is empty' });
    const row = { kind: KINDS.has(b.kind) ? b.kind : 'other', message, sender: clip(b.sender, 100), screen: clip(b.screen, 250),
      device: clip(b.device, 250), app_host: clip(b.app_host, 100), app_version: clip(b.app_version, 50), status: 'new' };
    try { const app = catalyst.initialize(req); const r = await app.datastore().table('Feedback').insertRow(row); send(res, 200, { ok: true, id: r && r.ROWID }) }
    catch (e) { console.error('feedback insert failed', e); send(res, 500, { ok: false, error: 'Could not save' }) }
  });
};
