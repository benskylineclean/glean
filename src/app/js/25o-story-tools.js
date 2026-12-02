/* ============ STORY TOOLS: add a whole lesson to a Story act ============
   addStoryLesson(act, afterId, lesson, more) puts a new lesson into an act right after lesson afterId
   (an existing lesson or one added earlier). act is the track key:
   creation · promise · rescue · kingdom · exile · jesus · church · newcreation.
   more = { read:{ref,book,why}, respond:{q,pray:[3],acts:[3]}, verses:{ref:text}, verseNotes:{ref:note} }.
   New Story lesson ids use 1101–1199 for Act 1, 1201–1299 for Act 2, … 1801–1899 for Act 8. */
const STORY_MOD = { creation: () => STORY1, promise: () => STORY2, rescue: () => STORY3, kingdom: () => STORY4, exile: () => STORY5, church: () => STORY7, newcreation: () => STORY8 };
function addStoryLesson(act, afterId, lesson, more = {}) {
  if (!lesson || LEVELS.some(l => l.id === lesson.id)) return;
  lesson.tier = lesson.tier || (levelOf(afterId) || {}).tier || '';
  if (act === 'jesus') {
    const u = UNITS.find(x => x.levels.includes(afterId)) || UNITS[UNITS.length - 1];
    const i = u.levels.indexOf(afterId); u.levels.splice(i < 0 ? u.levels.length : i + 1, 0, lesson.id);
  } else {
    const M = STORY_MOD[act] && STORY_MOD[act](); if (!M) return;
    const i = M.lessons.findIndex(l => l.id === afterId); M.lessons.splice(i < 0 ? M.lessons.length : i + 1, 0, lesson);
  }
  LEVELS.push(lesson);
  if (more.read) READS[lesson.id] = more.read;
  if (more.respond) RESPONDS[lesson.id] = more.respond;
  Object.assign(VERSES, more.verses || {}); Object.assign(VERSE_NOTES, more.verseNotes || {});
}
