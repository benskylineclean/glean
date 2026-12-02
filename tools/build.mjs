// Assembles Glean from src/ into its three published forms:
//   index.html                     GitHub Pages (repo root)
//   build/catalyst/                a ready-to-deploy Catalyst project (catalyst deploy --only client)
//   build/manna.html               the page body published to the claude.ai artifact
//   build/app.js                   the main script on its own, for linting
// The app is plain scripts sharing globals, so parts are concatenated in filename order (no module rewriting).
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(ROOT, 'src');
const BUILD = path.join(ROOT, 'build');
const read = p => fs.readFileSync(p, 'utf8');
const list = (dir, ext) => fs.readdirSync(dir).filter(f => f.endsWith(ext)).sort().map(f => path.join(dir, f));

const app = path.join(SRC, 'app');
const css = list(path.join(app, 'css'), '.css').map(read).join('');
const js = list(path.join(app, 'js'), '.js').map(read).join('');
let body = read(path.join(app, '00-head.html')) + css + read(path.join(app, '50-markup.html')) + js + read(path.join(app, '99-end.html'));
// Error reports (Sentry): added to the website heads only when src/config.json has a DSN. Never in the artifact.
// Sends no user, cookies, headers, typed text, console logs or URL query; trims the page URL to its path.
const config = JSON.parse(read(path.join(SRC, 'config.json')));
let release = 'dev';
try { release = (await import('node:child_process')).execSync('git rev-parse --short HEAD', { cwd: ROOT }).toString().trim() } catch {}
// the app knows its own version (feedback notes include it)
body = body.replace('<script>', `<script>window.GLEAN_VERSION=${JSON.stringify(release + ' ' + new Date().toISOString().slice(0, 10))};</script><script>`);
const SENTRY = config.sentryDsn ? `<script src="https://browser.sentry-cdn.com/11.10.0/bundle.min.js" integrity="sha384-O/8YQaGGVy/n9jIUzcOiaiJVm4t5+JMNiK/zOa0fWvlSld+FquXemEcwJxQ3x/Lr" crossorigin="anonymous"></script>
<script>if(window.Sentry&&!/^(localhost|127\\.0\\.0\\.1)$/.test(location.hostname))Sentry.init({dsn:${JSON.stringify(config.sentryDsn)},release:'glean@${release}',environment:/github\\.io$/.test(location.hostname)?'pages':'catalyst',sendDefaultPii:false,tracesSampleRate:0,
beforeBreadcrumb:b=>/^(ui\\.input|console)$/.test(b.category||'')?null:b,
beforeSend:e=>{delete e.user;if(e.request){delete e.request.cookies;delete e.request.headers;delete e.request.query_string;if(e.request.url)e.request.url=e.request.url.split(/[?#]/)[0]}return e}})</script>
` : '';
const page = head => read(path.join(SRC, 'heads', head)).replace('</head><body>', SENTRY + '</head><body>') + '\n' + body + '\n</body></html>\n';

fs.rmSync(BUILD, { recursive: true, force: true });
fs.mkdirSync(BUILD, { recursive: true });
fs.writeFileSync(path.join(BUILD, 'manna.html'), body);
fs.writeFileSync(path.join(BUILD, 'app.js'), js);
fs.writeFileSync(path.join(ROOT, 'index.html'), page('pages.html'));

// Catalyst: same app, its own head (Catalyst SDK), same static assets
const cat = path.join(BUILD, 'catalyst'), client = path.join(cat, 'client');
fs.mkdirSync(path.join(client, 'lib'), { recursive: true });
for (const f of ['catalyst.json', '.catalystrc']) fs.copyFileSync(path.join(SRC, 'catalyst', f), path.join(cat, f));
fs.copyFileSync(path.join(SRC, 'catalyst', 'client-package.json'), path.join(client, 'client-package.json'));
fs.copyFileSync(path.join(SRC, 'catalyst', 'lib', 'catalystWebSDK.js'), path.join(client, 'lib', 'catalystWebSDK.js'));
// server functions (tester feedback), copied with their installed dependencies
fs.rmSync(path.join(cat, 'functions'), { recursive: true, force: true });
fs.cpSync(path.join(SRC, 'catalyst', 'functions'), path.join(cat, 'functions'), { recursive: true });
for (const f of ['bsb.json', 'manifest.webmanifest']) fs.copyFileSync(path.join(ROOT, f), path.join(client, f));
for (const d of ['data', 'gsap', 'icons', 'sfx']) fs.cpSync(path.join(ROOT, d), path.join(client, d), { recursive: true });
fs.copyFileSync(path.join(ROOT, 'lib', 'qrcode.min.js'), path.join(client, 'lib', 'qrcode.min.js'));
fs.cpSync(path.join(ROOT, 'lib', 'rive'), path.join(client, 'lib', 'rive'), { recursive: true });
fs.cpSync(path.join(ROOT, 'art', 'rive'), path.join(client, 'art', 'rive'), { recursive: true });
fs.writeFileSync(path.join(client, 'index.html'), page('catalyst.html'));

console.log(`built: index.html, build/manna.html, build/catalyst (${(body.length / 1e6).toFixed(2)}M chars, ${list(path.join(app, 'js'), '.js').length} script parts, ${list(path.join(app, 'css'), '.css').length} style parts)`);
