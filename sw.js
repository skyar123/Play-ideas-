/* Under the Ginkgo: keeps the app working without a signal.
   Pages and data: try the network first so updates show up right away, and fall back to the saved copy
   when the network is gone or slower than 3 seconds. Fonts and photos: saved copy first,
   since they never change once made. */
const V = 'gk-2026-12-20e', FONTS = 'gk-fonts2', PICS = 'gk-pics';
const CORE = ['./', 'index.html', 'recipes.js', 'home-cards.js', 'songs.js', 'media.js', 'bins.js', 'data.json', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/apple-touch-icon.png', 'fonts/nunito-latin.woff2', 'fonts/fredoka-latin.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
/* old saved copies go, including the fonts the app used to load from Google */
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V && k !== FONTS && k !== PICS).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
/* when the app asks, save every small photo listed in media.js, a little over 1 MB, for offline lists */
self.addEventListener('message', e => {
  if (e.data !== 'warm') return;
  e.waitUntil(fetch('media.js').then(r => r.text()).then(t => JSON.parse(t.slice(t.indexOf('=') + 1).trim().replace(/;$/, ''))).then(async m => {
    const c = await caches.open(PICS);
    for (const p of m.p || []) { const u = 'img/t/' + p + '.webp'; if (!(await c.match(u))) await c.add(u).catch(() => {}); }
  }).catch(() => {}));
});
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return;
  const pic = u.pathname.includes('/img/'), font = u.pathname.includes('/fonts/');
  if (pic || font) {
    e.respondWith(caches.match(r).then(hit => hit || fetch(r).then(res => {
      if (res.ok) { const copy = res.clone(); e.waitUntil(caches.open(pic ? PICS : FONTS).then(c => c.put(r, copy))); }
      return res;
    })));
    return;
  }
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
