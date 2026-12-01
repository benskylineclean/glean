/* Loaded by the Workbox service worker: clear out the hand-versioned caches (barley-v1 … barley-v59) from before Workbox. */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^barley-v\d+$/.test(k)).map(k => caches.delete(k)))));
});
