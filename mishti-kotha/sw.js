// Keeps Mishti Kotha working without internet once it has been opened.
// Pages, styles and code: the network first, so changes arrive; the saved copy when offline.
// Pictures, textures and fonts: the saved copy first, saved the first time they are seen.
const V = 'mk-k7', CODE = `${V}-code`, PICS = `${V}-pics`, VOICE = 'mk-voice'; // the voice clips stay when the code changes: each has its own number
const PAGES = ['index', 'letters', 'numbers', 'words', 'rhymes', 'lesson', 'today', 'games', 'maker', 'parents', '404'].map((p) => `${p}.html`);
const CSS = ['style', 'pages', 'kids', 'today', 'app'].map((c) => `css/${c}.css?v=k7`);
const JS = ['core', 'voice', 'voices', 'lines', 'know', 'kid', 'data', 'kinds', 'skin', 'sweet', 'stage', 'teacher', 'trace', 'home', 'letters', 'numbers', 'words', 'rhymes', 'lesson', 'games', 'today', 'shelf', 'maker', 'parents', 'lost'].map((j) => `js/${j}.js?v=k7`);
const SHELL = ['./', ...PAGES, ...CSS, ...JS, 'vendor/three.min.js', 'manifest.json', 'img/ball.webp', 'img/pot.webp', 'img/golla.webp'];

self.addEventListener('install', (e) => { e.waitUntil(caches.open(CODE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => !k.startsWith(V) && k !== VOICE).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });

const fresh = async (req) => {
  const c = await caches.open(CODE);
  try { const r = await fetch(req); if (r.ok) c.put(req, r.clone()); return r; }
  catch { return (await c.match(req)) || (await c.match(req, { ignoreSearch: true })) || (req.mode === 'navigate' ? (await c.match('index.html')) : Response.error()); }
};
const kept = async (req, box = PICS) => {
  const c = await caches.open(box), hit = await c.match(req); if (hit) return hit;
  const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r;
};

self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url);
  if (u.origin === location.origin) {
    if (u.pathname.includes('/voice/')) e.respondWith(kept(req, VOICE));
    else if (req.mode === 'navigate' || /\.(html|css|js|json)$/.test(u.pathname) || u.pathname.endsWith('/')) e.respondWith(fresh(req));
    else e.respondWith(kept(req));
  } else if (u.hostname === 'fonts.googleapis.com' || u.hostname === 'fonts.gstatic.com') e.respondWith(kept(req));
});
