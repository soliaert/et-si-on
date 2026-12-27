// Reçoit les notifications, même app fermée. Rien d'autre : l'app n'est jamais gardée en copie ici.
addEventListener('install', () => skipWaiting());
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
const fenetres = () => clients.matchAll({ type: 'window', includeUncontrolled: true });
addEventListener('push', (e) =>
  e.waitUntil(
    (async () => {
      let d = {};
      try {
        d = e.data.json();
      } catch {}
      // L'app est sous les yeux : elle se met à jour, sans notification. Un iPhone, lui, veut toujours en montrer une.
      const la = (await fenetres()).find((f) => f.focused),
        apple = /Safari/.test(navigator.userAgent) && !/Chrom/.test(navigator.userAgent);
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
