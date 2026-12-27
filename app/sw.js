// Garde l'app sur le téléphone : elle s'ouvre d'un coup, même sans réseau. Reçoit aussi les notifications.
const APPLI = 'appli-1',
  DESSINS = 'dessins-5ae43e70',
  PHOTOS = 'photos-1',
  MAXPH = 600;
addEventListener('install', (e) => e.waitUntil(Promise.allSettled(['./', 'en.html'].map(garder)).then(() => skipWaiting())));
addEventListener('activate', (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((L) => Promise.all(L.filter((k) => /^(appli|dessins|photos)-/.test(k) && ![APPLI, DESSINS, PHOTOS].includes(k)).map((k) => caches.delete(k))))
      .then(() => clients.claim()),
  ),
);
const cle = (u) => {
    const x = new URL(u, registration.scope);
    return x.origin + x.pathname.replace(/index\.html$/, '');
  },
  versions = (h) => [...h.matchAll(/(?:src|href)="([\w.-]+\.(?:js|css)\?v=\w+)"/g)].map((m) => new URL(m[1], registration.scope).href);
// Une page n'est rangée qu'avec tous ses fichiers : jamais un mélange d'ancien et de nouveau. Rend vrai si elle a changé.
async function garder(u) {
  const c = await caches.open(APPLI),
    k = cle(u),
    r = await fetch(k, { cache: 'no-store' });
  if (!r.ok) throw Error(r.status);
  const h = await r.clone().text(),
    avant = await c.match(k);
  if (avant && (await avant.text()) === h) return false;
  await Promise.all(versions(h).map(async (f) => (await c.match(f)) || c.add(f)));
  await c.put(k, r);
  // les fichiers d'avant ne servent plus à personne
  const P = await Promise.all(['./', 'en.html'].map(async (p) => (await c.match(cle(p)))?.text() || '')),
    utiles = new Set(P.flatMap(versions));
  for (const q of await c.keys()) if (/\?v=/.test(q.url) && !utiles.has(q.url)) setTimeout(() => c.delete(q), 6e4);
  return !!avant;
}
const fenetres = () => clients.matchAll({ type: 'window', includeUncontrolled: true });
async function page(e) {
  const r = await (await caches.open(APPLI)).match(cle(e.request.url));
  if (!r) return fetch(e.request);
  e.waitUntil(
    garder(e.request.url)
      .then(async (neuve) => neuve && (await fenetres()).forEach((f) => f.postMessage({ version: true })))
      .catch(() => {}),
  );
  return r;
}
const dabord = async (nom, k, aller) => {
  const c = await caches.open(nom),
    r = await c.match(k);
  if (r) return r;
  const n = await aller();
  if (n.ok) c.put(k, n.clone()).catch(() => {});
  return n;
};
addEventListener('fetch', (e) => {
  const q = e.request,
    u = new URL(q.url);
  if (q.method !== 'GET') return;
  const ici = u.href.startsWith(registration.scope);
  if (q.mode === 'navigate') {
    if (ici && /\/(index\.html|en\.html)?$/.test(u.pathname)) e.respondWith(page(e));
  } else if (ici && u.search.startsWith('?v=')) e.respondWith(dabord(APPLI, q.url, () => fetch(q)));
  else if (u.origin === location.origin && /\/img\/|\/icone-/.test(u.pathname)) e.respondWith(dabord(DESSINS, u.origin + u.pathname, () => fetch(q)));
  else if (/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)) e.respondWith(dabord(DESSINS, q.url, () => fetch(q.url, { credentials: 'omit' })).catch(() => fetch(q)));
  // Une photo déjà vue ne se retélécharge pas : son adresse change chaque semaine, pas son contenu
  else if (/\/storage\/v1\/object\/sign\/photos\//.test(u.pathname))
    e.respondWith(
      dabord(PHOTOS, u.origin + u.pathname, () => fetch(q.url, { credentials: 'omit' })).then(async (r) => {
        if (Math.random() < 0.02) e.waitUntil(alleger());
        return r;
      }),
    );
});
const alleger = async () => {
  const c = await caches.open(PHOTOS),
    L = await c.keys();
  for (const k of L.slice(0, Math.max(0, L.length - MAXPH))) await c.delete(k);
};
addEventListener('push', (e) =>
  e.waitUntil(
    (async () => {
      let d = {};
      try {
        d = e.data.json();
      } catch {}
      // L'app est sous les yeux : elle se met à jour, sans notification. Apple, lui, veut toujours en montrer une, sinon il coupe les notifications. L'app installée sur iPhone ne dit pas « Safari » : on reconnaît son moteur.
      const la = (await fenetres()).find((f) => f.focused),
        apple = /AppleWebKit/.test(navigator.userAgent) && !/Chrom/.test(navigator.userAgent);
      if (la) la.postMessage({ neuf: true });
      if (la && !apple && !/-essai$/.test(d.tag || '')) return;
      await registration.showNotification(d.titre || 'Et si on…', { body: d.texte || '', tag: d.tag, renotify: !!d.tag && !d.nuit, silent: !!d.nuit, icon: '../icone-192.png', badge: 'badge.png', data: { vers: d.vers || '', page: d.page || '' } });
    })(),
  ),
);
addEventListener('notificationclick', (e) => {
  e.notification.close();
  const { vers, page } = e.notification.data || {};
  e.waitUntil(
    (async () => {
      const f = (await fenetres())[0];
      if (!f) return clients.openWindow('./' + (page || '') + '#v=' + (vers || ''));
      f.postMessage({ vers });
      return f.focus().catch(() => {});
    })(),
  );
});
