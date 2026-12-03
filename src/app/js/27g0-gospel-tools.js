/* ============ GOSPEL BOOK SIDE QUESTS: Matthew, Mark, Luke, John ============
   Each 27g*-*.js file adds part of a book with addBookPart(book, { lessons, reads, responds, verses, verseNotes, scenes, cast }).
   27z-gospels-wire.js merges the parts into the app as one side-quest track per book. */
const BOOK_PARTS = [];
function addBookPart(book, part) { BOOK_PARTS.push({ book, ...part }) }
