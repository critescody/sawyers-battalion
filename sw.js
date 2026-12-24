// Offline support (optional: the game works without it, e.g. where service workers are blocked).
// Network first, so a new version shows up as soon as the tablet is online; the saved copy is
// used only when the network fails. On install it saves the page and every file the page
// loads (read from index.html), so this list never needs updating by hand.
const CACHE = 'sawyers-battalion';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    const res = await fetch('./', { cache: 'no-cache' });
    const html = await res.clone().text();
    await cache.put('./', res);
    const files = ['manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
    for (const m of html.matchAll(/(?:src|href)="([^"#:]+)"/g)) files.push(m[1]);
    await Promise.all([...new Set(files)].map((f) =>
      fetch(f, { cache: 'no-cache' }).then((r) => r.ok && cache.put(f, r)).catch(() => {})));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req, { cache: 'no-cache' });
      if (res.ok) cache.put(req, res.clone());
      return res;
    } catch (e) {
      const hit = await cache.match(req, { ignoreSearch: true });
      if (hit) return hit;
      throw e;
    }
  })());
});
