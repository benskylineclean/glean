/* ============ VERSE LINKS IN QUESTIONS: tap a reference to read it, with the answer hidden ============
   Any Bible reference in a lesson question ("Deuteronomy 6:4", "1 Corinthians 8:4–6") becomes a link. Tapping it opens
   the verse. Before you answer, words that would give the answer away are blanked out, so you search the Scripture
   for it instead of copying it. After you answer, the verse shows in full. */
const QREF_BOOKS = (() => { const n = BOOKS66.map(b => b[0]); return [...new Set([...n, 'Psalms', 'Song of Songs'])].sort((a, b) => b.length - a.length) })();
const QREF_RE = new RegExp(`\\b(${QREF_BOOKS.map(b => b.replace(/ /g, '\\s')).join('|')})\\s(\\d{1,3}):(\\d{1,3})(?:[\u2013-](?:(\\d{1,3}):)?(\\d{1,3}))?`, 'g');
function linkRefs(html) { return html.replace(QREF_RE, m => `<button class="qref" type="button" data-ref="${m}">${m}</button>`) }
// every question screen draws its text its own way, so links are added to the page itself after it draws
function qText(el) { return (el.textContent || '').replace(/\s+/g, ' ').trim() }
function linkQuestion(el) {
  if (el.dataset.ql) return; el.dataset.ql = '1';
  const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), nodes = []; let n; while ((n = w.nextNode())) nodes.push(n);
  let found = false;
  for (const t of nodes) { if (t.parentElement.closest('button')) continue; const s = t.nodeValue; QREF_RE.lastIndex = 0; if (!QREF_RE.test(s)) continue; QREF_RE.lastIndex = 0;
    const span = document.createElement('span'); span.innerHTML = linkRefs(esc(s)); t.replaceWith(...span.childNodes); found = true }
  QREF_RE.lastIndex = 0;
  // no reference in the question: point to the first verse its explanation cites
  const it = typeof L !== 'undefined' && L && L.items ? L.items[L.idx] : null;
  if (!found && it && it.ex && it.q && qText(el).startsWith(String(it.q).replace(/\s+/g, ' ').trim().slice(0, 20))) {
    QREF_RE.lastIndex = 0; const m = QREF_RE.exec(it.ex); QREF_RE.lastIndex = 0;
    if (m) el.insertAdjacentHTML('beforeend', `<button class="qref qref-chip" type="button" data-ref="${m[0]}">${BR_ICO.book}<span>Look it up: ${m[0]}</span></button>`);
  }
}
new MutationObserver(() => { for (const el of document.querySelectorAll('#lesson .q:not([data-ql]), #lesson .rq:not([data-ql]), .tr-qt:not([data-ql])')) try { linkQuestion(el) } catch (e) {} })
  .observe(document.body, { childList: true, subtree: true });

// the verse text: memory verses and lesson passages are built in; anything else comes from the full Bible (bsb.json)
async function refVerses(ref) {
  const m = ref.match(/^(.+?) (\d+):(\d+)(?:[\u2013-](?:(\d+):)?(\d+))?$/); if (!m) return null;
  if (typeof VERSES !== 'undefined' && VERSES[ref]) return [{ c: +m[2], v: +m[3], t: VERSES[ref], whole: true }];
  if (typeof PASSAGES !== 'undefined' && PASSAGES[ref]) return PASSAGES[ref].map(([c, v, t]) => ({ c, v, t }));
  const B = await loadBible(), name = m[1] === 'Psalms' ? 'Psalm' : m[1] === 'Song of Songs' ? 'Song of Solomon' : m[1];
  const bk = B.books.find(b => b[0] === name || b[0] === appName(name)); if (!bk) return null;
  const c1 = +m[2], v1 = +m[3], c2 = m[4] ? +m[4] : c1, v2 = m[5] ? +m[5] : v1, out = [];
  for (let c = c1; c <= c2; c++) { const vs = bk[1][c - 1] || []; for (let v = c === c1 ? v1 : 1; v <= (c === c2 ? v2 : vs.length); v++) if (vs[v - 1]) out.push({ c, v, t: vs[v - 1] }) }
  return out.length ? out : null;
}
// words that would give the answer away: the right option, or (when the verse words it differently) the words that only
// the right option uses. Children see the whole verse: for them the link is a helping hand, not a test.
const QV_STOP = new Set('that this with from them they their there what when where which while will would could should have been were your into unto upon only also than then very just over under about after before because every other some more most such those these said says shall them him his her hers its our ours you who whom whose why how not nor but and the for are was all any can did does done one two three'.split(' '));
const qvWords = s => String(s || '').toLowerCase().replace(/[\u201C\u201D"\u2018\u2019'.,;:!?()]/g, ' ').split(/\s+/).filter(w => w.length >= 4 && !QV_STOP.has(w));
const qvStem = w => w.replace(/(ing|ed|es|s)$/, '');
function hideAnswer(text, it) {
  if (!it || !Array.isArray(it.opts) || !it.opts[0]) return { text, hid: false };
  if (typeof S !== 'undefined' && S.learner === 'kid') return { text, hid: false };
  const ans = it.opts[0].replace(/[\u201C\u201D"\u2018\u2019]/g, '').replace(/[.!?]+$/, '').trim(); if (ans.length < 3) return { text, hid: false };
  const rx = s => new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+'), 'gi');
  let out = text, hid = false;
  const tries = [ans, ans.replace(/^(The|A|An|To|He|She|They|It)\s+/i, '')];
  for (const t of tries) if (t.length >= 3 && rx(t).test(out)) { out = out.replace(rx(t), '_____'); hid = true; break }
  if (hid || ans.split(/\s+/).length > 10) return { text: out, hid };
  // key words: in the right answer, not in the question and not in any wrong option
  const seen = new Set([...qvWords(it.q || ''), ...it.opts.slice(1).flatMap(qvWords)].map(qvStem));
  const keys = [...new Set(qvWords(ans).map(qvStem))].filter(w => w.length >= 3 && !seen.has(w));
  for (const k of keys) { const r = new RegExp(`\\b${k}(s|es|ed|ing|d)?\\b`, 'gi'); if (r.test(out)) { out = out.replace(r, '_____'); hid = true } }
  return { text: out, hid };
}
function verseLinkSheet(ref) {
  const it = typeof L !== 'undefined' && L && L.items ? L.items[L.idx] : null, answered = !!$('#cont');
  sheet(`<div class="qv"><span class="label">Search the Scriptures</span><h2 style="margin:2px 0 8px">${esc(ref)}</h2><div class="qv-text" id="qvT"><p class="sub" style="margin:0">Opening the verse…</p></div>
    <p class="sub qv-note" id="qvN" hidden></p><div class="list" style="margin-top:12px"><button class="btn block" data-close type="button">Back to the question</button></div></div>`, async s => {
    let vs = null; try { vs = await refVerses(ref) } catch (e) {}
    const box = $('#qvT', s); if (!box || !s.isConnected) return;
    if (!vs) { box.innerHTML = `<p class="sub" style="margin:0">Couldn\u2019t load this verse here. Look up ${esc(ref)} in your Bible.</p>`; return }
    let hid = false;
    box.innerHTML = vs.map(v => { const r = answered ? { text: v.t, hid: false } : hideAnswer(v.t, it); hid = hid || r.hid;
      return `<p>${vs.length > 1 && !v.whole ? `<sup>${v.v}</sup>` : ''}${esc(r.text).replace(/_____/g, '<span class="qv-gap" aria-label="hidden answer">_____</span>')}</p>` }).join('');
    const n = $('#qvN', s); if (hid && n) { n.hidden = false; n.textContent = 'The answer is hidden. Read the verse and work it out.' }
  });
}
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('.qref'); if (!b) return; e.preventDefault(); e.stopPropagation(); SFX.tap(); verseLinkSheet(b.dataset.ref) }, true);
