/* ============ PROTOTYPE TOOLS: hidden from testers ============
   The cheat buttons (unlock every lesson, skip a day, free talents, previews, free chest) only show in developer mode.
   Turn it on with ?dev=1 in the address (it stays on for that browser), off with ?dev=0.
   Testers still see Sound, Forgive typos and Reset, under a plain "Settings" heading. */
const DEV_KEY = 'glean-dev';
{ try { const q = new URLSearchParams(location.search).get('dev'); if (q === '1') localStorage.setItem(DEV_KEY, '1'); if (q === '0') localStorage.removeItem(DEV_KEY) } catch (e) {} }
const devMode = () => { try { return localStorage.getItem(DEV_KEY) === '1' } catch (e) { return false } };
{ const rp = renderProfile; renderProfile = function () { const r = rp.apply(this, arguments);
    if (!devMode()) { ['tDay', 'tAll', 'tLent', 'tXmas', 'tChest', 'tGems'].forEach(id => { const b = $('#' + id); if (b) b.remove() });
      const h = [...$$('#main h3.label')].find(x => x.textContent === 'Prototype tools'); if (h) { h.textContent = 'Settings'; const p = h.nextElementSibling && h.nextElementSibling.querySelector('p.sub'); if (p) p.remove() } }
    return r } }
