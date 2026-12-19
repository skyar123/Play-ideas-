/* Under the Ginkgo: keeps the app working without a signal.
   Pages and data: try the network first so updates show up right away, and fall back to the saved copy
   when the network is gone or slower than 3 seconds. Fonts: saved copy first. */
const V = 'gk-2026-12-19', FONTS = 'gk-fonts';
const CORE = ['./', 'index.html', 'recipes.js', 'home-cards.js', 'songs.js', 'data.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== FONTS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') {
    e.respondWith(caches.open(FONTS).then(async c => {
      const hit = await c.match(r); if (hit) return hit;
      const res = await fetch(r); if (res.ok || res.type === 'opaque') c.put(r, res.clone()); return res;
    }));
    return;
  }
  if (u.origin !== location.origin) return;
  const saving = [];
  const net = fetch(r).then(res => { if (res.ok) { const copy = res.clone(); saving.push(caches.open(V).then(c => c.put(r, copy))); } return res; });
  e.waitUntil(net.then(() => Promise.all(saving)).catch(() => {}));
  e.respondWith((async () => {
    const c = await caches.open(V);
    const hit = (await c.match(r, { ignoreSearch: true })) || (r.mode === 'navigate' ? (await c.match('index.html')) || (await c.match('./')) : undefined);
    if (!hit) return net;
    return Promise.race([net.then(res => res.ok ? res : hit).catch(() => hit), new Promise(ok => setTimeout(() => ok(hit), 3000))]);
  })());
});
