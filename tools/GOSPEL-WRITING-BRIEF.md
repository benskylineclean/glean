# Writing the Gospel book side quests for Glean

Glean is a Bible-memory PWA (mascot Barley the donkey). Its main Story path has 8 Parts. Finishing Part 6 (“The King Arrives”) opens **book side quests** for Matthew, Mark, Luke and John. Each book is a short course of lessons, one per section of the book. Genesis and Exodus are already built this way. The owner wants questions that are **well researched and not surface level**.

All paths are relative to the `site` folder. Always add `</dev/null` to shell commands so nothing waits for input.

## What you write
ONE file, `src/app/js/<your file>`, holding a single block with a header comment:

```js
/* ============ MATTHEW side quest, part 1 (lessons 2001–2005) ============ */
{
  addBookPart('Matthew', {
    lessons: [
      { id: 2001, title: 'Born a King', sub: 'A family tree, a dream and a star', tier: 'The King Is Born', chapters: 'Matthew 1–2',
        verses: ['Matthew 1:21'], items: [ /* 22–24 questions, then blank(...) and build(...) */ ] },
      // …
    ],
    reads:      { 2001: { ref: 'Matthew 1:18–25', book: 'Matthew', why: 'One sentence that makes someone want to read it.' } },
    responds:   { 2001: { q: 'A reflection question', pray: ['3 short phrases'], acts: ['3 concrete actions'] } },
    verses:     { 'Matthew 1:21': 'exact BSB text' },
    verseNotes: { 'Matthew 1:21': '1–2 sentences on what the verse means in context.' },
    scenes:     { 2001: 'nativity' },
    cast:       { joseph: [2001], mary: [2001], magi: [2001] },
  });
}
```

- **lessons**: use exactly the ids, chapters and tier given in your task. Write your own short `title` (2–5 words) and `sub` (a phrase, under 50 characters). Titles must not repeat the Story lessons listed below.
- **verses**: one memory verse per lesson, ideally 30 words or fewer, the key verse of that section. A suggestion is given; you may pick a better one from the same chapters. Copy the text exactly from `node tools/verse.mjs "Matthew 1:21" </dev/null`.
- **items**: 22–24 questions, then near the end `blank(ref, [2–3 key words from the verse, in verse order, spelled as in the verse], [3 plausible wrong words])` and `build(ref)`.
- **reads**: the passage to read before the lesson, a range like `"Matthew 1:18–25"` (en dash), 10–35 verses.
- **responds**: copy the style of the Exodus ones in `src/app/js/13-learn-home-start-here-three-path-cards-e.js` (search `const responds`).
- **scenes** (background art): one of `nativity river lake storm village tomb upper courtyard egypt garden flood light hills desert redsea tabernacle prophecy star palace mount temple pentecost newcreation exile creation passover sinai tent`.
- **cast** (optional): character ids from the app who appear in each lesson: `shep andrew martha zacc simon bart joseph matthew thomas nico magi jbapt magd japost lazarus peter mary moses`. (`simon` is Simon of Cyrene, `japost` is John the apostle, `magd` is Mary Magdalene, `bart` is Bartimaeus, `nico` is Nicodemus, `zacc` is Zacchaeus.)

## Mix in each lesson (22–24 questions)
- **8–10 `forKids(...)`**: 15 words or fewer, warm wording, **exactly 3 options**. About half plain facts (depth 1, the default), the rest `deep(2, forKids(...))`: why someone acted, what a word means, what happened next, what it shows about God.
- **8–10 `forAdults(...)`**: mostly `deep(2, …)` or `deep(3, …)`. Go well beyond recall:
  - historical and cultural background where it truly sheds light (Second Temple Judaism, Pharisees and Sadducees, Roman rule, Herod’s family, tax collectors, Samaritans, synagogue, Passover, crucifixion practice, burial customs, honour and shame, first-century weddings, shepherding, fishing on Galilee)
  - well-established Greek words (e.g. *logos*, *paraklētos*, *tetelestai*, *euangelion*, *metanoia*, *sēmeion*, *ego eimi*, *lytron*, *splanchnizomai*)
  - how each Gospel tells the story **its own way**: Matthew’s fulfilment formulas (“to fulfill what was spoken”), five teaching blocks, Jesus as the new Moses and Son of David; Mark’s urgency (“immediately”), sandwich stories, the “messianic secret”, the centurion’s confession; Luke’s orderly account to Theophilus, outsiders, women, prayer, the Holy Spirit, journey to Jerusalem, “today”; John’s seven signs, seven “I am” sayings, “the hour”, belief, the Prologue, the Farewell Discourse
  - Old Testament roots and cross-references (`whereJesus` works here too, e.g. how the Old Testament pointed to this)
  - theology held by historic orthodox Protestant/evangelical consensus (deity and humanity of Christ, substitutionary atonement, justification by faith, the Trinity, the kingdom “already and not yet”)
  - objections with honest answers (`objQ`) and explaining to a friend (`explainQ`): e.g. Gospel “contradictions” and harmonisation, eyewitness testimony, the virgin birth, miracles, “Jesus never claimed to be God”, the swoon/theft/hallucination theories, the longer ending of Mark, the woman caught in adultery (John 7:53–8:11) not being in the earliest manuscripts
  - application questions with one clearly best answer grounded in the text
- **4–6 untagged (both)**.
- Types: mostly `mc` and `tf`, 1–2 `order` per lesson, 2–3 `mcN` with `nots`, and for adults a few `objQ`, `explainQ`, `whereJesus`. Optionally one `mapQ(q, place, ex)` where the place matters; places are `cphilippi bethsaida capernaum sea cana nazareth sychar jericho jordan jerusalem bethlehem`.
- **True/false: about half false.** Good false statements are common misconceptions (e.g. “Luke says the angels sang”, “three wise men”, “Jesus was born in a stable with an innkeeper”, “Mary Magdalene was a prostitute”, “Peter denied Jesus once”, “the thief on the cross was baptized first”).
- Hard passages (crucifixion, Herod killing babies, John beheaded, demons, Judas’s death, hell): true but not graphic, and add `minAge(12, …)` or `minAge(16, …)` when a detail would upset a child.

## Signposts: where Christians disagree
Your task lists “signpost” topics for some lessons. Write 2–3 adult questions on each. Where Christians genuinely disagree (marked **D**), never make one view the right answer: ask what each view holds, what the text plainly says, or what all sides agree on. E.g. for Matthew 16:18 ask what Roman Catholics and Protestants each take “this rock” to mean; for Matthew 24 ask what preterist and futurist readers think “this generation” refers to.

## Research (required)
- Check every fact and every quote against the Bible: `node tools/verse.mjs "Matthew 5:1-12" </dev/null` (Berean Standard Bible). **Quotes in curly quotes must be exact BSB wording**, or clearly marked as a paraphrase without quote marks.
- For background, language and evidence claims, use WebSearch / WebFetch and rely on solid evangelical scholarship: GotQuestions.org, The Bible Project, Ligonier, The Gospel Coalition, Crossway/ESV Study Bible notes, Blue Letter Bible or BibleHub lexicons, and recognised scholars (Craig Blomberg, D. A. Carson, Darrell Bock, R. T. France, Richard Bauckham on eyewitnesses, Peter J. Williams, Craig Keener for background, Gary Habermas and Michael Licona on the resurrection, Daniel Wallace on manuscripts). Don’t use a claim you can’t confirm. Name the source in the `ex` when a non-Bible fact matters, e.g. “(Bauckham)”.
- Avoid misconceptions: no apple, no “three” wise men, no innkeeper or donkey at the nativity, the Magi came to a house, Mary Magdalene was not a prostitute, angels “said” (Luke 2:13), Jonah’s “great fish”.

## Rules
- **The correct answer is always opts[0].** Options are shuffled when shown. 3–4 options of **similar length**, all plausible, never “all of the above”. The checker flags any question where the right answer is clearly the longest: fix every one.
- Every question has `ex`: 1–3 sentences that teach something extra, citing at least one `Book c:v`.
- Glean never draws Jesus. Words about Him are fine. Keep the gospel clear: salvation by grace through faith in Christ.
- Don’t write questions that repeat the existing Story lessons word for word. The Story already has: 1 The Birth of Jesus · 2 Baptism and Temptation · 3 Calling the Twelve · 4 The Sermon on the Mount · 5 Miracles and Signs · 6 Parables and the Lost · 7 “I Am”: Who Is Jesus? · 8 The Last Supper · 9 The Cross · 10 Risen! · 1601 The Word Became Flesh · 1602 Born Again · 1603 “You Are the Christ” · 1604 The King Rides In · 1605 Gethsemane · 1606 Taken Up. The book side quests should go **deeper and more book-specific** than those: what this Gospel alone tells, how it tells it, and why.
- Style: plain, warm English like the existing content (read a few Exodus lessons in `src/app/js/13-learn-home-start-here-three-path-cards-e.js` and the Genesis pool in `src/app/js/25q1-genesis.js`); curly quotes ’ “ ”.
- Helpers (all global; use only these): `mc(q, opts, ex)` · `mcN(q, opts, ex, nots)` (nots = why each wrong option is wrong, same order as opts[1..]) · `tf(q, true|false, ex)` · `order(q, [earliest first…], ex)` · `objQ(objection, q, opts, ex)` · `explainQ(q, opts, ex)` · `whereJesus(q, opts, ex)` · `mapQ(q, place, ex)` · `blank` · `build` · `forKids(x)` · `forAdults(x)` · `forBoth(x)` · `deep(n, x)` · `minAge(n, x)` · `addBookPart(book, part)`.
- Write ONLY your own file. Don’t edit any other file. Don’t run npm build, test or deploy.

## Validate
1. `node tools/check-book.mjs src/app/js/<your file> </dev/null` until it prints “No problems found”.
2. `node tools/check-quotes.mjs src/app/js/<your file> </dev/null` and fix every hit that is meant to be a Bible quote (wrong-answer options and paraphrased scholars can stay).

## Report back
For each lesson: id, title, memory verse, and the checker’s line. Then the sources you leaned on most, and anything you were unsure of or left out on purpose.
