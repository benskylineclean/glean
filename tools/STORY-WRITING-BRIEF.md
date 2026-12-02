# Writing Story lessons and question pools for Glean

Glean is a Bible-memory PWA (mascot Barley the donkey). The main Story path has 8 acts. Research found about 77 "can't miss" beats (marked ★) across the acts, but the app has only ~45 Story lessons. Your job, for ONE act:

1. **Map the beats.** Read your act's part of section 1 (main Story) in `../reports/Glean story and side quest map.md` and of `../research_notes/Glean story and side quest map/main_story.md` (paths relative to the `site` folder). List the ★ beats. Read the act's existing lessons (titles, subs, items) in the file named in your task and decide which ★ beats each lesson already covers.
2. **Add lessons for uncovered ★ beats** with `addStoryLesson(act, afterId, lesson, more)` (defined in `src/app/js/25o-story-tools.js`). Place each in story order (afterId = the lesson it follows, which may be one you just added). Use the id range in your task. Each new lesson:
   - `{ id, title, sub, verses:[ref], items:[…] }`. One memory verse, ideally 30 words or fewer.
   - items: 14–16 questions plus the verse steps `blank(ref, [2–3 key words from the verse, in verse order, exactly as spelled there], [3 plausible distractor words])` and `build(ref)` near the end.
   - `more.read = { ref:'Book c:v–v', book:'Book', why:'one sentence' }`. The ref MUST be a range like `"Exodus 3:1–15"` (en dash or hyphen).
   - `more.respond = { q:'reflection question', pray:[3 short phrases], acts:[3 concrete actions] }` (copy the style of the existing `responds` objects).
   - `more.verses = { [ref]: 'exact BSB text' }` from `node tools/verse.mjs "Ref" </dev/null`.
   - Tags in a new lesson: about half untagged (both), ~5 `forKids(...)`, ~5 `forAdults(...)`.
3. **Fill every lesson's pool.** For EVERY lesson in the act (existing and new) the total question pool should be 22–24. For existing lessons call `addPool(id, [ … ])` with about 10 new questions:
   - ~5 `forKids(...)`: concrete facts or simple meaning, 15 words or fewer, kind wording, 3 options. At least 3 of them plain facts (depth 1, the default). Use `deep(2, forKids(...))` for "why" or order questions.
   - ~4–5 `forAdults(...)` with `deep(2, …)` or `deep(3, …)`: context, cross-references, theology, "where is Jesus in this?" (`whereJesus`), objections (`objQ`) or explaining to a friend (`explainQ`). Hard passages are told "true but vague"; add `minAge(12, ...)` or `minAge(16, ...)` when a detail would upset a child.
   - 0–2 untagged (both).
4. **Validate** with `node tools/check-pool.mjs src/app/js/<your file> </dev/null` until it prints "No problems found". Always add `</dev/null` to shell commands so nothing waits for input.

## Helpers (all global; use only these)
`mc(q, opts, ex)` · `mcN(q, opts, ex, nots)` (nots = why each wrong option is wrong, in the same order as opts[1..]) · `tf(q, true|false, ex)` · `order(q, [events earliest first], ex)` · `objQ(objection, q, opts, ex)` · `explainQ(q, opts, ex)` · `whereJesus(q, opts, ex)` · `forKids(x)` · `forAdults(x)` · `forBoth(x)` · `deep(n, x)` · `minAge(n, x)` · `blank` · `build` · `addPool(id, items)` · `addStoryLesson(...)`.

## Rules
- **The correct answer is always opts[0].** Options are shuffled when shown. 3–4 options, similar length, all plausible, never "all of the above".
- **Every item has `ex`** citing at least one reference (`Book c:v`). Quotes must be exact Berean Standard Bible wording: check every quote and fact with `node tools/verse.mjs "Book c:v-v" </dev/null`.
- Facts come from the Bible text. Avoid common misconceptions: no apple, no "three" wise men, no whale (a "great fish"), Mary Magdalene was not a prostitute, no innkeeper or donkey at the nativity, the Magi came to a house. Disputed matters (date of creation or the Exodus, millennium views, rapture) are never quiz answers.
- Glean never draws Jesus; words about Him are fine. Keep the gospel clear: salvation by grace through faith in Christ.
- Don't duplicate questions already in the lesson. Vary types: mostly mc/tf, some order, a few mcN with nots.
- Style: plain, warm English like the existing content; curly quotes ’ “ ”.
- Write ONLY your own file, wrapped in a block `{ … }` with a header comment. Don't edit any other file and don't run npm build, test or deploy.

## Report back
New lessons (id, title, placed after which id, memory verse), the ★ beats each existing lesson covers, pool counts per lesson from the checker, and anything you were unsure about.
