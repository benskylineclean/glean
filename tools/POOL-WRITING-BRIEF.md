# Writing deep question pools for Glean (non-Story lessons)

Glean is a Bible-memory PWA (mascot Barley the donkey). Story lessons already have 20–29 questions each. Your job is to bring the OTHER lessons up to the same standard: Genesis and Exodus book side quests, the belief and evidence topics ("What We Believe", "Why It's True"), Advent and Lent. The owner asked for questions that are **well researched and not surface level**.

All paths are relative to the `site` folder.

## How lessons work
- Lessons live in `LEVELS` (objects `{id, title, sub, tier, items:[…]}`). Find yours with `grep -n "id:<n>\b\|id: *<n>," src/app/js/*.js`. Genesis is ids 201–212, Exodus 801–812, Trinity 601–604, Salvation 621–624, Age of the Earth 631–634, Resurrection 701–704, Bible reliability 721–724, Advent 101–125, Lent 301–340.
- **Read every existing item in each lesson first** (and its reading/`READS` entry if there is one), so you don't duplicate and so your questions match the passage and tone.
- A sitting shows up to 12 questions, picked from the pool by age band and rotated each replay, so a bigger, varied pool means fresh, deeper replays.
- Add questions with `addPool(id, [ … ])`. It slots them before the lesson's verse steps.

## Target per lesson
- Genesis, Exodus and belief topics: bring each pool to **22–24 questions** (about 10–13 new).
- Advent and Lent (short daily lessons): bring each to **14–16** (about 8–11 new).
- Mix in a new pool: ~40% `forKids(...)`, ~40% `forAdults(...)`, ~20% untagged (both).

## Depth (the main point)
Use `deep(n, …)`: 1 = recall a fact, 2 = order, meaning or connection, 3 = explain why, theology, application.
- **Kids** (`forKids`): ≤15 words, warm wording, 3 options. About half depth 1 (concrete facts), the rest `deep(2, …)`: why someone acted, what a word means, what happened next, how it shows God's character.
- **Adults** (`forAdults`): mostly `deep(2|3, …)`. Go beyond recall:
  - historical and cultural background (Ancient Near East customs, geography, Second Temple Judaism, Roman rule) where it truly sheds light
  - original-language insight (Hebrew/Greek words) that is well established, e.g. *hesed*, *tetelestai*
  - cross-references and how the Old Testament points to Christ (`whereJesus`)
  - theological meaning, held by historic orthodox Protestant/evangelical consensus
  - objections and answers (`objQ`), explaining to a friend (`explainQ`)
  - application questions with one clearly best answer grounded in the text
- Hard passages: tell them true but not graphic. Add `minAge(12, …)` or `minAge(16, …)` when a detail would upset a child.

## Research (required)
- Check every fact and every quote against the Bible text: `node tools/verse.mjs "Book c:v-v" </dev/null` (Berean Standard Bible). Quotes must be exact BSB wording.
- For background, language and evidence claims, use WebSearch or WebFetch and rely on solid evangelical scholarship: GotQuestions.org, The Bible Project, Ligonier, The Gospel Coalition, Crossway/ESV Study Bible notes, Blue Letter Bible lexicons, BibleHub interlinear, and for evidence topics recognised scholars (e.g. Gary Habermas and Michael Licona on the resurrection, Craig Blomberg and Peter J. Williams on reliability, Daniel Wallace on manuscripts). Don't use a claim you can't confirm in a reliable source. Note the ref (`Book c:v`) in every `ex`, and name the source in the `ex` when a non-Bible fact matters, e.g. "(Habermas)".
- Disputed matters (age of the earth, date of the Exodus, millennium views, baptism mode, gifts) are never the right answer of a quiz. For those, ask what each view holds, or what the text plainly says, and present views fairly.

## Helpers (all global; use only these)
`mc(q, opts, ex)` · `mcN(q, opts, ex, nots)` (nots = why each wrong option is wrong, same order as opts[1..]) · `tf(q, true|false, ex)` · `order(q, [earliest first…], ex)` · `objQ(objection, q, opts, ex)` · `explainQ(q, opts, ex)` · `whereJesus(q, opts, ex)` · `forKids(x)` · `forAdults(x)` · `forBoth(x)` · `deep(n, x)` · `minAge(n, x)` · `addPool(id, items)`.

## Rules
- **The correct answer is always opts[0].** Options are shuffled when shown. 3–4 options of similar length, all plausible, never "all of the above". Watch out for "longest option is right".
- Every item has `ex`: 1–3 sentences that teach something, citing at least one `Book c:v`.
- Avoid common misconceptions: no apple, no "three" wise men, no whale (a "great fish"), Mary Magdalene was not a prostitute, no innkeeper or donkey at the nativity, the Magi came to a house.
- Glean never draws Jesus. Words about Him are fine. Keep the gospel clear: salvation by grace through faith in Christ.
- Vary types: mostly mc and tf, some order, several mcN with nots, a few objQ/explainQ/whereJesus for adults.
- Style: plain, warm English like the existing content; curly quotes ’ “ ”.
- Write ONLY your own file, as a single block `{ … }` with a header comment. Don't edit any other file. Don't run npm build, test or deploy.
- Validate with `node tools/check-pool.mjs src/app/js/<your file> </dev/null` until it prints "No problems found". Always add `</dev/null` to shell commands.

## Report back
Pool counts per lesson from the checker, the sources you leaned on most, and anything you were unsure of or left out on purpose.
