// Önce internetten al, yoksa önbellekten aç (güncellemeler gecikmesin)
const CACHE = 'yilbasi-evi-2';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'icon.svg', 'foto1.jpg', 'foto2.jpg'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))));
self.addEventListener('fetch', e => {
  e.respondWith(
    fetch(e.request)
      .then(r => { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, {ignoreSearch: true}))
  );
});
