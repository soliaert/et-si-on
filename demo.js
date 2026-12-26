// Démo : les données vivent dans le navigateur de chaque visiteur. Rien n'est envoyé, chacun a sa propre copie.
// Ce fichier remplace la vraie base de données ; les exemples sont dans donnees.js (français) et donnees.en.js (anglais).
(() => {
  const { cle: CLE, coffre: PHOTOS, anciennes, depart: DEPART, images: FIXES } = window.DEMO;
  window.DEMO_IMG = { ...FIXES };
  // Ouvert depuis un lien partagé : on montre d'abord ce qui a été envoyé
  const recu = location.hash.startsWith('#p=');

  let lues = null;
  try {
    anciennes.forEach((k) => localStorage.removeItem(k));
    lues = JSON.parse(localStorage.getItem(CLE));
  } catch {}

  // Les dates partent du jour de la première visite : « @12 » devient « dans 12 jours »
  const jour = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
  };
  const neuves = () => JSON.parse(JSON.stringify(DEPART).replace(/"@(-?\d+)"/g, (m, n) => '"' + jour(+n) + '"'));

  // ---- Base de données : une table en mémoire, copiée dans le navigateur
  const base = new Map(lues || neuves());
  const ecoutes = [];
  const garder = () => {
    try {
      localStorage.setItem(CLE, JSON.stringify([...base]));
    } catch {}
  };
  const docs = (c) => ({
    docs: [...base].filter(([k]) => k.startsWith(c + '/')).map(([k, d]) => ({ id: k.slice(c.length + 1), data: () => ({ ...d }) })),
  });
  const prevenir = (k) => {
    const c = k.split('/')[0];
    garder();
    ecoutes.filter((e) => e[0] === c).forEach(([, f]) => f(docs(c)));
  };
  const db = {
    doc: (k) => ({
      set: async (d) => {
        base.set(k, JSON.parse(JSON.stringify(d)));
        prevenir(k);
      },
      delete: async () => {
        base.delete(k);
        prevenir(k);
      },
    }),
    collection: (c) => ({
      onSnapshot(f) {
        ecoutes.push([c, f]);
        f(docs(c));
      },
    }),
  };

  // ---- Photos ajoutées par le visiteur : elles restent dans son navigateur (IndexedDB)
  const coffre = new Promise((ok) => {
    try {
      const r = indexedDB.open(PHOTOS, 1);
      r.onupgradeneeded = () => r.result.createObjectStore('p');
      r.onsuccess = () => ok(r.result);
      r.onerror = r.onblocked = () => ok(null);
    } catch {
      ok(null);
    }
  });
  const ranger = async (mode, f) => {
    const b = await coffre;
    if (!b) return;
    return new Promise((ok, non) => {
      const t = b.transaction('p', mode);
      f(t.objectStore('p'));
      t.oncomplete = () => ok();
      t.onerror = t.onabort = () => non(t.error);
    });
  };
  const montrer = (id, b) => {
    window.DEMO_IMG[id] ??= URL.createObjectURL(b);
  };
  const relire = () =>
    ranger('readonly', (o) => {
      o.openCursor().onsuccess = (e) => {
        const c = e.target.result;
        if (!c) return;
        montrer(c.key, c.value);
        c.continue();
      };
    }).catch(() => {});
  const relues = relire();
  const assets = {
    async upload(b) {
      const id = 'v' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
      await ranger('readwrite', (o) => o.put(b, id)).catch(() => {});
      montrer(id, b);
      return { id };
    },
    async delete(id) {
      if (!FIXES[id]) await ranger('readwrite', (o) => o.delete(id)).catch(() => {});
    },
  };

  // La démo ouverte dans deux onglets : chacun reçoit les changements de l'autre
  addEventListener('storage', async (e) => {
    if (e.key !== CLE) return;
    if (!e.newValue) return location.reload();
    base.clear();
    for (const [k, d] of JSON.parse(e.newValue)) base.set(k, d);
    await relire();
    ecoutes.forEach(([c, f]) => f(docs(c)));
  });

  const user = { id: async () => 'a', isOwner: async () => true };
  const downloads = {
    async save({ filename, data }) {
      const a = document.createElement('a');
      a.href = URL.createObjectURL(data);
      a.download = filename;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    },
  };
  window.claude = {
    use: async (n) => {
      if (n === 'assets') await relues;
      return { db, user, downloads, assets }[n] || null;
    },
  };

  // ---- Écran d'accueil
  const recommencer = async () => {
    try {
      localStorage.removeItem(CLE);
      localStorage.removeItem(window.DEMO.livre);
    } catch {}
    await ranger('readwrite', (o) => o.clear()).catch(() => {});
    location.reload();
  };
  addEventListener('DOMContentLoaded', () => {
    const $ = (id) => document.getElementById(id);
    const d = $('accueil');
    let vu = false;
    try {
      vu = !!localStorage.getItem(CLE + '-vu');
    } catch {}
    $('aGo').onclick = () => d.close();
    $('aZero').onclick = recommencer;
    $('aRevoir').onclick = () => d.showModal();
    d.onclose = () => {
      try {
        localStorage.setItem(CLE + '-vu', '1');
      } catch {}
    };
    if (!vu && !recu) d.showModal();
  });
})();
