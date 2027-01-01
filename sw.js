// Só funciona dentro do aplicativo. Não guarda o site nem a tabela:
// tudo vem sempre da internet, e sem conexão aparece a página de aviso.
const CACHE = 'uti-app-1';
const AVISO = ['/sem-internet.html', '/icone-192.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(AVISO)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('uti-app-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.mode === 'navigate') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/sem-internet.html')));
  } else if (url.origin === location.origin && url.pathname === '/icone-192.png') {
    e.respondWith(fetch(e.request).catch(() => caches.match('/icone-192.png')));
  }
});
