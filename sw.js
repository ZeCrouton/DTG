// DTG : jeu disponible hors ligne une fois installé.
// Fichiers du jeu : réseau d'abord (toujours la dernière version), copie locale si pas de réseau ou trop lent.
// Bibliothèques et polices : leur adresse ne change jamais de contenu, la copie locale suffit.
const CACHE = 'dtg', LIBS = 'dtg-libs';
const PERSOS = ['joueur', 'marcel', 'solange', 'dede', 'mina', 'zoltan', 'aldo', 'colette', 'nadia', 'pipette', 'josette'].map((n) => 'persos/' + n + '.json');
const ICONES = ['manifest.webmanifest', 'icone-192.png', 'icone-512.png', 'icone-180.png'];
const DEHORS = ['https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.min.js', 'https://cdn.jsdelivr.net/npm/peerjs@1.5.4/dist/peerjs.min.js',
  'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;800&family=Big+Shoulders+Display:wght@800;900&display=swap'];
const HOTES = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

async function lib(url) {
  const c = await caches.open(LIBS), la = await c.match(url); if (la) return la;
  const r = await fetch(url, { mode: 'cors', credentials: 'omit' }); if (r.ok) await c.put(url, r.clone()); return r;
}
self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil((async () => {
    const c = await caches.open(CACHE); await c.addAll(['./', ...ICONES]);
    // le reste ne bloque pas l'installation : ce qui manque sera rangé à la première utilisation
    const n = navigator.connection, lent = n?.saveData || /2g|3g/.test(n?.effectiveType || '');
    await Promise.allSettled([...(lent ? [] : [...PERSOS, 'sons-1.mp3']).map((f) => c.add(f)), ...DEHORS.map(lib)]);
    try { const css = await (await lib(DEHORS[2])).text(); await Promise.allSettled([...css.matchAll(/\/\* latin \*\/[^}]*?url\((https:[^)]+)\)/g)].map((m) => lib(m[1]))); } catch { /* police de secours */ }
  })());
});
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
const date = (r) => Date.parse(r?.headers.get('last-modified')) || 0;

self.addEventListener('fetch', (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (HOTES.includes(u.hostname)) { e.respondWith(lib(u.href)); return; }
  if (u.origin !== location.origin || u.searchParams.has('maj')) return;   // ?maj= : la page cherche une nouvelle version, toujours en direct
  const cle = e.request.mode === 'navigate' ? './' : e.request;
  const reseau = fetch(u.href, { cache: 'no-cache' }).then(async (r) => {
    if (!r.ok) return r;
    // Juste après une mise en ligne, l'hébergeur peut encore servir l'ancienne version : elle ne remplace jamais une copie plus récente.
    const c = await caches.open(CACHE), la = await c.match(cle, { ignoreSearch: true });
    if (la && date(la) > date(r)) return la;
    await c.put(cle, r.clone()); return r;
  });
  e.waitUntil(reseau.catch(() => {}));
  e.respondWith((async () => {
    const local = await caches.match(cle, { ignoreSearch: true });
    if (!local) return reseau;
    const lent = new Promise((ok) => setTimeout(() => ok(local), 4000));
    return Promise.race([reseau.catch(() => local), lent]);
  })());
});
