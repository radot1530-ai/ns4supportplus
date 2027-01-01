const CACHE = 'ns4-v11';
const LOCAL = ['./', 'index.html', 'home.html', 'home.js', 'login.html', 'inscription.html',
  'quiz.html', 'quiz.js', 'questions.js', 'exam.html', 'defi.html', 'defi.js', 'fòmil.html',
  'vocab.html', 'paramèt.html', 'paramet.js', 'pwofil.html', 'pwofil.js', 'ranking.html', 'ranking.js',
  'milti.html', 'milti.js', 'avi.html', 'gid.js', 'ads.js', 'nav.js', 'notifications.js', 'stats.js',
  'ns4-content.js', 'ns4-correction.js', 'ns4-math.js', 'tyle.css', 'version.json'];
const FB = 'https://www.gstatic.com/firebasejs/8.10.1/firebase-';
const RAW = 'https://raw.githubusercontent.com/radot1530-ai/ns4supportplus/main/questions/';
const EXTERNAL = [FB + 'app.js', FB + 'auth.js', FB + 'database.js',
  'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-svg.js', RAW + 'quiz.json', RAW + 'defi.json'];
const HOSTS = ['www.gstatic.com', 'cdn.jsdelivr.net', 'raw.githubusercontent.com',
  'fonts.googleapis.com', 'fonts.gstatic.com'];
const ALL = LOCAL.map(f => new URL(f, self.location).href).concat(EXTERNAL);

// Telechaje sèlman sa ki manke; yon fichye ki echwe pa bloke lòt yo
async function precache() {
  const c = await caches.open(CACHE);
  const missing = [];
  for (const u of ALL) if (!(await c.match(u))) missing.push(u);
  if (!missing.length) return;
  const tell = async (type, done) => (await self.clients.matchAll({ includeUncontrolled: true }))
    .forEach(w => w.postMessage({ type, done, total: missing.length }));
  let done = 0;
  await tell('dl-start', 0);
  await Promise.all(missing.map(async u => {
    try {
      const r = await fetch(u, { cache: 'reload' });
      if (r.ok) await c.put(u, r);
    } catch (e) { console.warn('SW', u, e); }
    await tell('dl-progress', ++done);
  }));
  await tell('dl-complete', done);
}

self.addEventListener('install', e => e.waitUntil(precache().then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k !== CACHE) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('message', e => {
  if (e.data && e.data.type === 'check-update') e.waitUntil(precache());
});

// Bay kopi ki sove a touswit, epi mete l ajou dèyè si gen entènèt
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  if (url.origin !== self.location.origin && !HOSTS.includes(url.hostname)) return;
  const work = (async () => {
    const c = await caches.open(CACHE);
    const old = await c.match(req, { ignoreSearch: url.origin === self.location.origin, ignoreVary: true });
    const fresh = fetch(req).then(async r => {
      if (r.ok || r.type === 'opaque') await c.put(req, r.clone());
      return r;
    }).catch(() => null);
    return { old, fresh };
  })();
  e.respondWith(work.then(async ({ old, fresh }) => old || (await fresh) ||
    (req.mode === 'navigate' && await caches.match(new URL('index.html', self.location).href)) ||
    Response.error()));
  e.waitUntil(work.then(w => w.fresh));
});