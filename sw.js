// Tone Studio offline support: keeps the app (and the MP3 encoder) available without a connection.
// Bump VERSION whenever index.html changes so phones pick up the update.
const VERSION = 'tone-studio-v5';
const SHELL = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png',
  'https://cdnjs.cloudflare.com/ajax/libs/lamejs/1.2.1/lame.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => Promise.all(SHELL.map(u => c.add(u).catch(() => {})))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Search results and song downloads always come fresh from the internet.
  if (url.hostname.endsWith('openverse.org') || url.hostname.includes('jamendo') || url.hostname.includes('freesound') || url.hostname.includes('wikimedia')) return;
  // The app page: network first (so updates show up), cached copy when offline.
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => {
      // only a good copy of our own page replaces the offline copy (never a 404 or a Wi-Fi login page)
      if (r.ok && r.type === 'basic') { const copy = r.clone(); e.waitUntil(caches.open(VERSION).then(c => c.put('index.html', copy))); }
      return r;
    }).catch(() => caches.match('index.html')));
    return;
  }
  // Everything else in the app shell: cache first.
  e.respondWith(caches.match(req).then(hit => hit || fetch(req)));
});
