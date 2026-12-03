// Generates the offline service worker (sw.js) with Workbox for GitHub Pages (repo root) and Catalyst (build/catalyst/client).
// Every precached file carries a content hash, so a deploy updates phones by itself: no cache version to bump.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateSW } from 'workbox-build';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const targets = [ROOT, path.join(ROOT, 'build', 'catalyst', 'client')];

for (const dir of targets) {
  fs.copyFileSync(path.join(ROOT, 'tools', 'sw-cleanup.js'), path.join(dir, 'sw-cleanup.js'));
  const { count, size, warnings } = await generateSW({
    globDirectory: dir,
    swDest: path.join(dir, 'sw.js'),
    globPatterns: ['index.html', 'manifest.webmanifest', 'bsb.json', 'gsap/*.js', 'lib/*.js', 'sfx/*.mp4', 'icons/icon-192.png', 'icons/apple-touch-icon.png'],
    maximumFileSizeToCacheInBytes: 8 * 1024 * 1024,
    importScripts: ['sw-cleanup.js'],
    inlineWorkboxRuntime: true,
    mode: 'production',
    sourcemap: false,
    skipWaiting: true,
    clientsClaim: true,
    cleanupOutdatedCaches: true,
    runtimeCaching: [
      // the app page: always try for the newest copy, fall back to the saved one offline
      // (sign-in pages and their redirects are never touched: a saved copy would break the login)
      { urlPattern: ({ url, request }) => request.mode === 'navigate' && !/\/__catalyst\/|\/baas\/|\/accounts\/|\/server\//.test(url.pathname) && !/[?&](code|state|token)=/.test(url.search), handler: 'NetworkFirst',
        options: { cacheName: 'glean-pages', networkTimeoutSeconds: 4, precacheFallback: { fallbackURL: 'index.html' } } },
      // other same-site files (Bible data, places, etc.): serve saved, refresh in the background.
      // Never cache sign-in/sync calls, and leave audio alone (it streams with range requests).
      { urlPattern: ({ url, sameOrigin, request }) => sameOrigin && request.mode !== 'navigate' && !/\/audio\/|\/__catalyst\/|\/baas\/|\/accounts\/|\/server\//.test(url.pathname),
        handler: 'StaleWhileRevalidate', options: { cacheName: 'glean-assets' } }
    ]
  });
  warnings.forEach(w => console.warn('workbox:', w));
  console.log(`sw.js for ${path.relative(ROOT, dir) || 'GitHub Pages'}: ${count} files precached (${(size / 1e6).toFixed(1)} MB)`);
}
