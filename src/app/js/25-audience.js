/* ============ AUDIENCE: kids, adults or both ============
   Every question can carry three tags (helpers in 01-icons.js):
     aud    'kid' | 'both' | 'adult'   who it is written for. Untagged = 'both'.
     depth  1 recall a fact · 2 order or meaning · 3 explain why / theology. Untagged = guessed from the type.
     minAge optional floor for hard passages (e.g. David and Bathsheba = 10).
   The learner picks an age band in Settings. Lessons then keep only the questions that fit,
   show fewer answer choices to young children, and keep sittings short for them. */
const AGE_BANDS = {
  k4:    { label: 'Ages 4–6',  aud: ['kid', 'both'],   depth: 1, opts: 2, age: 5,  cap: 8 },
  k7:    { label: 'Ages 7–9',  aud: ['kid', 'both'],   depth: 2, opts: 3, age: 8,  cap: 10 },
  k10:   { label: 'Ages 10–12', aud: ['kid', 'both'],  depth: 3, opts: 3, age: 11, cap: 12 },
  teen:  { label: 'Teen',      aud: ['both', 'adult'], depth: 3, opts: 4, age: 14, cap: 12 },
  adult: { label: 'Adult',     aud: ['both', 'adult'], depth: 3, opts: 4, age: 18, cap: 12 },
};
// the age band belongs to the Kid / Grown-up choice already in "Who's learning"
const KID_BANDS = ['k4', 'k7', 'k10'], GROWN_BANDS = ['teen', 'adult'];
const bandKey = () => { const kid = S.learner === 'kid', ok = kid ? KID_BANDS : GROWN_BANDS;
  return ok.includes(S.ageBand) ? S.ageBand : kid ? 'k7' : 'adult' };
const ageBand = () => AGE_BANDS[bandKey()];
// questions are the items you answer; reading, reflection, scenes and cameos always stay
const QUESTION_T = ['mc', 'tf', 'order', 'blank', 'build', 'type', 'match', 'persp', 'refq', 'pairs', 'sort', 'list', 'tline', 'speak'];
const isQuestion = it => it && QUESTION_T.includes(it.t);
const itemAud = it => it.aud || (it.t === 'persp' ? 'adult' : 'both');
const itemDepth = it => it.depth || (it.t === 'persp' || it.kick ? 3 : it.t === 'order' ? 2 : 1);
// content filter: never shown to the wrong audience, even if that leaves a lesson short
const audOk = (it, b) => !isQuestion(it) && !it.aud && !it.minAge ? true : b.aud.includes(itemAud(it)) && (!it.minAge || b.age >= it.minAge);

// verse steps every sitting keeps; a question's identity for "seen" counts
const CAP_KEEP = ['blank', 'build', 'type', 'speak'];
// objection and order questions often share a prompt ("What is the strongest response?"), so their objection or first event joins the key
const qKey = it => String((it.obj ? it.obj.slice(0, 40) + '|' : '') + (it.q || it.title || (it.t + ':' + (it.ref || it.lv || ''))) + (it.t === 'order' && it.items ? '|' + it.items[0] : '')).slice(0, 120);
// a review card (a question or verse you already answered) must always be shown, or it stays due forever
const isCard = it => !!(it && (it.srsId || it.vref));
function audFilter(items, b = ageBand()) {
  let out = items.filter(it => audOk(it, b));
  // depth filter is softer: only applied if enough questions remain
  const shallow = out.filter(it => !isQuestion(it) || isCard(it) || itemDepth(it) <= b.depth);
  if (shallow.filter(isQuestion).length >= 4 || shallow.filter(isQuestion).length === out.filter(isQuestion).length) out = shallow;
  // short sittings (12 for grown-ups, fewer for children). The lesson's verse steps and warm-up reviews always stay.
  // Other questions take turns: each attempt keeps the ones seen least, so replays cycle through the whole pool.
  if (b.cap) {
    const extra = out.filter(isQuestion).length - b.cap, lv = L && L.level, seen = lv != null ? ((S.qSeen || {})[lv] || {}) : {};
    if (extra > 0) {
      const cand = shuffle(out.filter(it => isQuestion(it) && !CAP_KEEP.includes(it.t) && !it.warm && !isCard(it)));
      cand.sort((a, c) => (seen[qKey(c)] || 0) - (seen[qKey(a)] || 0));
      const drop = new Set(cand.slice(0, extra)); out = out.filter(it => !drop.has(it));
    }
    if (lv != null) { S.qSeen = S.qSeen || {}; const m = S.qSeen[lv] = S.qSeen[lv] || {};
      out.filter(it => isQuestion(it) && !it.warm).forEach(it => { const k = qKey(it); m[k] = (m[k] || 0) + 1 }); save() }
  }
  // fewer answer choices for young children: keep the right answer plus a few wrong ones
  if (b.opts < 4) out = out.map(it => it.t === 'mc' && Array.isArray(it.opts) && it.opts.length > b.opts && !it.order
    ? { ...it, order: shuffle([0, ...shuffle(it.opts.map((_, i) => i).slice(1)).slice(0, b.opts - 1)]) } : it);
  return out;
}

// a card only counts as due if review can actually show it: the question still exists at that spot
// (lessons get rewritten), is still a multiple-choice or true/false question, and suits this learner's age band
{
  const due0 = dueFactIds, vdue0 = dueVerseRefs;
  dueFactIds = function (lv) {
    const b = ageBand();
    return due0(lv).filter(id => { const [l, i] = id.split('-').map(Number), lev = levelOf(l), it = lev && lev.items && lev.items[i];
      return !!it && (it.t === 'mc' || it.t === 'tf') && audOk(it, b) });
  };
  dueVerseRefs = function (lv) { return vdue0(lv).filter(r => !!VERSES[r]) };
}

{
  const orig = startLesson;
  startLesson = function (opts) {
    orig(opts);
    if (!L || !Array.isArray(L.items)) return;
    const first = L.items[0], kept = audFilter(L.items);
    if (!kept.length) return;
    L.items = opts && opts.level && !opts.review && typeof spreadVerseSteps === 'function' ? spreadVerseSteps(kept, opts.level) : kept;
    // the first screen was already drawn from the unfiltered list: redraw it
    if (L.items[0] !== first && $('#lesson .lesson-top')) showItem();
  };
}

/* ---- Settings: an age row under Kid / Grown-up in "Who's learning" ---- */
{
  const lc0 = learnerCard, bl0 = bindLearner;
  learnerCard = function () {
    const h = lc0.apply(this, arguments), cur = bandKey(), keys = S.learner === 'kid' ? KID_BANDS : GROWN_BANDS;
    const row = `<span class="label" style="margin:10px 0 0">Age</span>
   <div class="seg age-seg" role="radiogroup" aria-label="Age" style="grid-template-columns:repeat(${keys.length},1fr)">${keys.map(k =>
      `<button class="${k === cur ? 'on' : ''}" role="radio" aria-checked="${k === cur}" data-age="${k}">${AGE_BANDS[k].label.replace('Ages ', '')}</button>`).join('')}</div>
   <small class="age-note">Lessons pick questions written for this age${S.learner === 'kid' ? '. Younger ages get shorter lessons and fewer choices.' : '.'}</small>`;
    return h.replace(/<\/div>\s*$/, row + '</div>');
  };
  bindLearner = function () {
    const r = bl0.apply(this, arguments);
    $$('[data-age]').forEach(b => b.onclick = () => { SFX.tap(); S.ageBand = b.dataset.age; save(); render(); toast(`Questions set for: ${AGE_BANDS[S.ageBand].label}`) });
    return r;
  };
}

/* ---- Story question pools: extra questions for a lesson, written in the 25p*-act*.js files ----
   addPool(lessonId, [items]) slots them in before the lesson's verse steps. Lessons show 12 per sitting
   and rotate, so a bigger pool means fresher replays. Tag kids-only with forKids(...), adults-only with
   forAdults(...), and depth with deep(2|3, ...). */
function addPool(id, items) {
  const lv = levelOf(id); if (!lv || !Array.isArray(lv.items)) return;
  let at = lv.items.findIndex(x => ['blank', 'build', 'type'].includes(x.t)); if (at < 0) at = lv.items.length;
  lv.items.splice(at, 0, ...items.filter(Boolean));
}
