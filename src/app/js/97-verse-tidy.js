/* ============ MEMORY VERSES READ AS WHOLE SENTENCES ============
   Some verses start or stop mid-sentence in the Bible ("and that night…", "…the gift of God,"). A memory verse should
   stand on its own, so on load: a leading "and" is dropped, the first letter is a capital, a trailing comma, colon or
   dash becomes a full stop, and a quote mark with no partner is removed. The words themselves are never changed. */
{
  const tidy = t => {
    let s = String(t).trim().replace(/^and\s+/, '');
    s = s.charAt(0).toUpperCase() + s.slice(1);
    s = s.replace(/[,;:\u2014\u2013]\s*([\u201D\u2019]?)$/, '$1.').replace(/\.\.$/, '.');
    if (/[A-Za-z]$/.test(s)) s += '.';
    const n = (re) => (s.match(re) || []).length;
    if (n(/\u201C/g) > n(/\u201D/g)) s = n(/\u201C/g) === 1 && s.startsWith('\u201C') ? s.slice(1) : s.replace(/\u201C(?![^\u201C]*\u201D)([^\u201C]*)$/, '$1');
    if (n(/\u201D/g) > n(/\u201C/g)) s = s.replace(/\u201D([^\u201D]*)$/, '$1');
    if (n(/\u2018/g) > n(/\u2019\B|\u2019$/g) && /^\u2018/.test(s)) s = s.slice(1);
    return s;
  };
  for (const r of Object.keys(VERSES)) VERSES[r] = tidy(VERSES[r]);
}
