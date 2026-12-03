/* ============ ONE-TIME FIX LINKS ============
   A link with ?grant=<code> marks one lesson finished for whoever is learning on this device, once.
   six-days: "Six Days and a Day of Rest" (1101), finished but lost to a sync that overwrote it (fixed 2 Dec 2026). */
{
  const GRANTS = { 'six-days': 1101 };
  let code = null; try { code = new URLSearchParams(location.search).get('grant') } catch (e) {}
  const id = code && GRANTS[code];
  if (id && levelOf(id)) {
    const r0 = render; let done = false;
    render = function () {
      if (!done) { done = true;
        try {
          S.grants = S.grants || {};
          if (!S.grants[code] && !S.done.includes(id)) {
            S.done.push(id);
            for (const r of levelOf(id).verses || []) if (!S.verses[r]) S.verses[r] = { s: 0, due: now() + DAY, last: dayNum(now()) };
            setTimeout(() => toast(`“${levelOf(id).title}” is marked complete.`), 600);
          }
          S.grants[code] = Date.now(); save();
          const u = new URL(location.href); u.searchParams.delete('grant'); history.replaceState(null, '', u.toString());
        } catch (e) {}
      }
      return r0.apply(this, arguments);
    };
  }
}
