// Puts the character art into the cast plan page: renderer + animals/symbols + every look spec, drawn in the browser.
import fs from 'node:fs';
const here = new URL('.', import.meta.url), plan = new URL('../cast-plan/cast-plan.html', import.meta.url);
const looks = {}; for (const f of fs.readdirSync(new URL('specs/', here)).filter(f => /^part\d\.json$/.test(f))) Object.assign(looks, JSON.parse(fs.readFileSync(new URL('specs/' + f, here), 'utf8')));
fs.writeFileSync(new URL('looks.json', here), JSON.stringify(looks, null, 1));
const R = fs.readFileSync(new URL('render.js', here), 'utf8'), K = fs.readFileSync(new URL('creatures.js', here), 'utf8');
const barley = 'data:image/png;base64,' + fs.readFileSync(new URL('../barley/donkey-with-wheat.png', here)).toString('base64');
let h = fs.readFileSync(plan, 'utf8');
const START = '<!--art-->', END = '<!--/art-->';
const block = `${START}<script>${R}\n${K}\nconst LOOKS=${JSON.stringify(looks)};const BARLEY_IMG=${JSON.stringify(barley)};
function artFor(c){if(c.n==='Barley')return '<img src="'+BARLEY_IMG+'" alt="">';const k=GleanCreatures.draw(c.n);if(k)return k;const L=LOOKS[c.n];return L?GleanCharacters.draw(L):''}</script>${END}`;
if (h.includes(START)) h = h.replace(new RegExp(START + '[\\s\\S]*?' + END), () => block); else h = h.replace('<script>\nconst CAST=', () => block + '\n<script>\nconst CAST=');
if (!h.includes('class="art"')) {
  h = h.replace(`return '<article class="card" id="'+slug(c.n)+'"><h3>'+esc(c.n)+'</h3>`, `const a=artFor(c);return '<article class="card" id="'+slug(c.n)+'">'+(a?'<div class="art">'+a+'</div>':'')+'<h3>'+esc(c.n)+'</h3>`);
  h = h.replace(`+(c.sheet?'<div class="sheet">'+esc(c.sheet)+'</div>':'')+'</article>'}`, `+(LOOKS[c.n]&&LOOKS[c.n].note?'<div class="look"><b>The look:</b> '+esc(LOOKS[c.n].note)+'</div>':'')+(c.sheet?'<div class="sheet">'+esc(c.sheet)+'</div>':'')+'</article>'}`);
  h = h.replace('.empty{', `.art{display:grid;place-items:center;background:linear-gradient(var(--art-bg),var(--art-bg2));border-radius:12px;height:170px;overflow:hidden}
.art svg{height:164px;width:auto}.art img{height:150px;width:auto}
.look{font-size:12.5px;color:var(--muted);background:var(--surface-2);border-radius:8px;padding:5px 8px}
.look b{color:var(--ink)}
.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:8px;margin-top:12px}
.gal button{border:0;background:linear-gradient(var(--art-bg),var(--art-bg2));border-radius:12px;padding:6px 4px 8px;cursor:pointer;display:grid;gap:2px;font:700 11.5px/1.2 var(--body);color:#1E3236;text-align:center}
.gal button:hover{outline:2px solid var(--primary)}
.gal svg{height:120px;width:auto;justify-self:center}.gal img{height:108px;width:auto;justify-self:center;margin-top:6px}
.empty{`);
  h = h.replace(':root{--bg:#F3F7F6;', ':root{--art-bg:#E4F4E2;--art-bg2:#D3ECD3;--bg:#F3F7F6;');
  for (const sel of ['@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){', ':root[data-theme="dark"]{']) h = h.replace(sel + '--bg:#0E1A1C;', sel + '--art-bg:#DDEFD9;--art-bg2:#C9E4C6;--bg:#0E1A1C;');
  // gallery view
  h = h.replace('<button type="button" class="vw chip" data-v="sets" aria-pressed="false">Bonds and sets</button>', '<button type="button" class="vw chip" data-v="gallery" aria-pressed="false">Gallery</button><button type="button" class="vw chip" data-v="sets" aria-pressed="false">Bonds and sets</button>');
  h = h.replace('<div id="sets" hidden></div>', '<div id="sets" hidden></div>\n<div id="gallery" hidden></div>');
  h = h.replace("document.getElementById('sets').hidden=v==='cast';", "document.getElementById('sets').hidden=v!=='sets';document.getElementById('gallery').hidden=v!=='gallery';");
  h = h.replace('setsView();draw();', `function galleryView(){let o='';for(const [k,era,name] of SECTIONS){const list=CAST.filter(c=>c.acts.length<9&&c.acts[0]===k&&artFor(c));if(!list.length)continue;o+='<section class="act"><div class="acthead"><span class="era">'+esc(era)+'</span><h2>'+esc(name)+'</h2><span class="n">'+list.length+'</span></div><div class="gal">'+list.map(c=>'<button type="button" class="pill-g" data-n="'+esc(c.n)+'">'+artFor(c)+'<span>'+esc(c.n)+'</span></button>').join('')+'</div></section>'}
const b=CAST.find(c=>c.n==='Barley');document.getElementById('gallery').innerHTML='<p class="intro">Every character in the style of the reference sheet, drawn from their place in history and Scripture. Tap one to open its card.</p>'+'<div class="gal" style="margin-top:12px"><button type="button" class="pill-g" data-n="Barley">'+artFor(b)+'<span>Barley</span></button></div>'+o}
setsView();galleryView();draw();`);
  h = h.replace("const b=e.target.closest('.lk,.pill');", "const b=e.target.closest('.lk,.pill,.pill-g');");
}
fs.writeFileSync(plan, h);
console.log('looks', Object.keys(looks).length, 'page', (h.length / 1024).toFixed(0) + ' KB');
