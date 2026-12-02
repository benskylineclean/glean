/* ============ ONE-TIME RE-LOCK ============
   The "Unlock every lesson" prototype tool was switched on by accident. Turn it off once on every copy (phone,
   browser, cloud), so the lesson path goes back to real progress. Finished lessons are untouched. */
{ const r0 = render; render = function () { if (S.unlockAll && !S.relock1) { S.unlockAll = false; S.relock1 = true; save() } return r0.apply(this, arguments) } }
