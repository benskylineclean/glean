/* Barley offline support: the app shell is cached so lessons work without a connection. */
const V='barley-v25';
const CORE=['./','index.html','manifest.webmanifest','bsb.json','gsap/gsap.min.js','gsap/ScrollTrigger.min.js','gsap/DrawSVGPlugin.min.js','gsap/SplitText.min.js','gsap/CustomEase.min.js','gsap/CustomBounce.min.js','lib/qrcode.min.js','sfx/click.mp4','sfx/select.mp4','sfx/open.mp4','sfx/close.mp4','sfx/switch.mp4','sfx/drop.mp4','icons/icon-192.png','icons/apple-touch-icon.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  if(/\/__catalyst\/|\/baas\/|\/accounts\/|\/server\//.test(r.url))return;
  if(r.mode==='navigate'||r.url.endsWith('/index.html')){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(V).then(x=>x.put('index.html',c));return res}).catch(()=>caches.match('index.html')));return}
  if(/\/audio\//.test(r.url)&&r.headers.get('range'))return;
  e.respondWith(caches.match(r).then(hit=>hit||fetch(r).then(res=>{if(res.ok&&!/\/audio\//.test(r.url)){const c=res.clone();caches.open(V).then(x=>x.put(r,c))}return res})))});
