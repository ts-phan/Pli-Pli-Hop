// Garde le jeu sur l'appareil pour qu'il marche sans réseau. VERSION change à chaque nouvelle fabrication du site.
const VERSION = '636ef27eee', CASE = 'pli-pli-hop-' + VERSION;
const FICHIERS = ['./', 'manifest.webmanifest', 'icones/icone-192.png', 'icones/icone-512.png', 'icones/icone-masque-512.png', 'icones/apple-touch-icon.png'];

self.addEventListener('install', (e) => {
  e.waitUntil((async () => {
    await (await caches.open(CASE)).addAll(FICHIERS.map((f) => new Request(f, { cache: 'reload' })));
    await self.skipWaiting(); // sans risque : la page ouverte est déjà entièrement en mémoire, la nouvelle version sert au lancement suivant
  })());
});
self.addEventListener('activate', (e) => {
  e.waitUntil((async () => {
    for (const n of await caches.keys()) if (n.startsWith('pli-pli-hop-') && n !== CASE) await caches.delete(n);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CASE), page = r.mode === 'navigate';
    const garde = await c.match(page ? './' : r, { ignoreSearch: true });
    if (garde) return garde;
    try { return await fetch(r); } catch (x) { const p = page && await c.match('./'); if (p) return p; throw x; }
  })());
});
