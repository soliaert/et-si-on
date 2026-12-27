// Ce qui relie l'app à la vraie base : se connecter, lire, écrire, suivre ce que font les autres.
// L'app parle en « a » (moi) et « b » (la personne avec qui je suis à deux) ; la base parle en identifiants. La traduction se fait ici, et nulle part ailleurs.
(() => {
  const { url, cle, nom: NOM } = window.APP,
    images = (window.DEMO_IMG = {}),
    lire = (k) => {
      try {
        return JSON.parse(localStorage.getItem(NOM + k));
      } catch {
        return null;
      }
    },
    noter = (k, v) => {
      try {
        if (v === null) localStorage.removeItem(NOM + k);
        else localStorage.setItem(NOM + k, JSON.stringify(v));
      } catch {}
    };
  class Refus extends Error {}
  const reseau = async (chemin, o = {}) => {
    let r;
    try {
      r = await fetch(url + chemin, { ...o, signal: AbortSignal.timeout(o.long ? 60000 : 15000) });
    } catch {
      throw new Error('reseau');
    }
    const t = await r.text();
    let d = null;
    try {
      d = t ? JSON.parse(t) : null;
    } catch {}
    if (r.ok) return d;
    if (r.status >= 500 || r.status === 429) throw new Error(r.status === 429 ? 'trop_vite' : 'reseau');
    throw Object.assign(new Refus(d?.message || d?.msg || d?.error_description || 'refus'), { code: r.status });
  };

  // ---- La session : un jeton d'une heure, renouvelé tout seul, un seul onglet à la fois
  let session = lire('-session');
  const garderS = (d) => {
      session = { j: d.access_token, r: d.refresh_token, fin: Date.now() + d.expires_in * 1000 };
      noter('-session', session);
    },
    auth = (chemin, corps) =>
      reseau('/auth/v1/' + chemin, { method: 'POST', headers: { apikey: cle, 'Content-Type': 'application/json' }, body: JSON.stringify(corps) }),
    seul = (f) => (navigator.locks ? navigator.locks.request(NOM + '-session', f) : f());
  const jeton = () =>
    session && session.fin > Date.now() + 60000
      ? session.j
      : seul(async () => {
          session = lire('-session') || session;
          if (!session) throw new Refus('non_connecte');
          if (session.fin > Date.now() + 60000) return session.j;
          try {
            garderS(await auth('token?grant_type=refresh_token', { refresh_token: session.r }));
          } catch (e) {
            if (e instanceof Refus) oublier();
            throw e;
          }
          return session.j;
        });
  const connecter = () => (session ? null : seul(async () => (session = lire('-session')) || garderS(await auth('signup', { data: {} }))));
  const entetes = async (h) => ({ apikey: cle, Authorization: 'Bearer ' + (await jeton()), ...h }),
    rpc = async (f, args = {}, encore = true) => {
      try {
        return await reseau('/rest/v1/rpc/' + f, { method: 'POST', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify(args) });
      } catch (e) {
        // jeton refusé avant l'heure : on en prend un neuf, une fois
        if (e.code !== 401 || !encore || !session) throw e;
        session.fin = 0;
        noter('-session', session);
        return rpc(f, args, false);
      }
    };

  // ---- Ce que je peux voir, gardé aussi sur l'appareil pour ouvrir l'app d'un coup
  const S = { moi: null, espaces: [], t: null },
    base = new Map(), // « envies/x » → { e: espace, d: contenu tel qu'il est dans la base }
    ecoutes = [];
  const esp = (f) => S.espaces.find(f),
    deux = () => esp((e) => e.genre === 'deux'),
    solo = () => esp((e) => e.genre === 'solo'),
    autre = () => deux()?.membres.find((m) => m.id !== S.moi.id),
    lettre = (id) => (id === S.moi?.id ? 'a' : id && id === autre()?.id ? 'b' : id),
    personne = (l) => (l === 'a' ? S.moi.id : l === 'b' ? autre()?.id : l),
    prenom = (id) => S.espaces.flatMap((e) => e.membres).find((m) => m.id === id)?.prenom || '',
    QUI = /^(coeurs|phrases)\//;
  const cleBase = (k) => (QUI.test(k) ? k.replace(/--([^-]|[0-9a-f-]{36})$/, (_, l) => '--' + personne(l)) : k),
    cleApp = (k) => (QUI.test(k) ? k.replace(/--([0-9a-f-]{36})$/, (_, i) => '--' + lettre(i)) : k);
  const versApp = (k, { e, d }) => {
    const x = { ...d },
      E = esp((q) => q.id === e),
      g = E?.genre;
    if (k.startsWith('depenses/')) {
      x.par = lettre(x.par);
      x.pour = (x.pour || []).map(lettre);
    } else if (x.par) x.par = prenom(x.par);
    if (x.qui) x.qui = lettre(x.qui);
    if (g === 'groupe') x.avec = e;
    if (g === 'solo') x.cote = S.moi.prenom;
    // invité à ce moment-là seulement : on garde son espace, et le groupe d'où il vient si j'en suis
    if (g === 'evenement') {
      const o = E.origine && esp((q) => q.id === E.origine);
      x.evt = e;
      if (o?.genre !== 'deux') x.avec = o?.genre === 'groupe' ? o.id : 'inv';
    }
    return x;
  };
  const versBase = (k, { avec, cote, evt, ...d }) => {
    if (k.startsWith('depenses/')) {
      d.par = personne(d.par);
      d.pour = d.pour.map(personne);
    } else if (d.par) d.par = S.moi.id;
    if (d.qui) d.qui = personne(d.qui);
    return d;
  };
  // Un cœur, une dépense ou une étape vivent là où vit ce dont ils parlent
  const PARENT = { coeurs: ['envie', ['envies', 'restos', 'voyages', 'souvenirs', 'etapes']], etapes: ['voyage', ['voyages']], phrases: ['souv', ['souvenirs']], depenses: ['sur', ['voyages', 'envies', 'souvenirs', 'restos']] },
    tige = (s) => String(s || '').replace(/-retour$/, '').replace(/^idee-/, '');
  const espaceDe = (k, d) => {
    const c = k.split('/')[0],
      P = PARENT[c];
    if (!P) return ((d.evt && esp((e) => e.id === d.evt)) || (d.cote ? solo() : (d.avec && esp((e) => e.id === d.avec)) || deux())).id;
    // ce qui existe déjà reste où c'est
    const la = base.get(k);
    if (la && esp((e) => e.id === la.e)) return la.e;
    const id = tige(d[P[0]]);
    for (const q of P[1]) {
      const v = base.get(q + '/' + id);
      if (v) return v.e;
    }
    if (c === 'depenses') for (const [q, v] of base) if (v.d.sur === id && !q.startsWith('depenses/')) return v.e;
    return (esp((e) => e.genre === 'groupe' && id.includes(e.id)) || base.get(k) && { id: base.get(k).e } || esp((e) => e.id === window.APP.ici?.()) || deux()).id;
  };
  const suite = (k) => {
    const id = k.slice(k.indexOf('/') + 1);
    return [...base].filter(([q, v]) => {
      const P = PARENT[q.split('/')[0]];
      return P && tige(v.d[P[0]]) === id && (!QUI.test(q) || q.endsWith(S.moi.id));
    });
  };

  const docs = (c) => ({ docs: [...base].filter(([k]) => k.startsWith(c + '/')).map(([k, v]) => ({ id: cleApp(k).slice(c.length + 1), data: () => versApp(k, v) })) });
  let gardeT;
  const prevenir = (L) => {
    for (const [c, f] of ecoutes) if (!L || L.has(c)) f(docs(c));
    clearTimeout(gardeT);
    gardeT = setTimeout(() => S.moi && noter('-copie', { ...S, docs: [...base] }), 400);
  };

  // ---- Écrire : tout de suite à l'écran, puis dans la base. Si ça échoue, on remet comme avant et on le dit.
  let file = Promise.resolve(),
    enCours = 0,
    tours = 0;
  const appliquer = (L) => {
      const C = new Set();
      for (const { e, c, d } of L) {
        if (d) base.set(c, { e, d });
        else if (base.get(c)?.e === e) base.delete(c);
        C.add(c.split('/')[0]);
      }
      prevenir(C);
    },
    ecrire = (L, envoi = L) => {
      const avant = L.map(({ c }) => [c, base.get(c)]);
      appliquer(L);
      enCours++;
      tours++;
      const p = file.then(async () => {
        for (let i = 0; i < envoi.length; i += 150) await rpc('changer', { liste: envoi.slice(i, i + 150) });
      });
      file = p.catch(() => {});
      return p
        .catch((e) => {
          for (const [c, v] of avant) v ? base.set(c, v) : base.delete(c);
          prevenir(new Set(avant.map(([c]) => c.split('/')[0])));
          throw e;
        })
        .finally(() => enCours--);
    };
  const db = {
    doc: (q) => ({
      async set(d) {
        const k = cleBase(q),
          e = espaceDe(k, d),
          avant = base.get(k),
          L = [{ e, c: k, d: versBase(k, d) }];
        // changer de groupe : on emmène les étapes, les comptes et mes cœurs
        if (avant && avant.e !== e) {
          const avec = suite(k);
          for (const [c, v] of avec) L.push({ e, c, d: v.d });
          // la même clé quitte l'ancien espace : à l'écran, seul le nouveau compte
          return ecrire(L, [...L, { e: avant.e, c: k, d: null }, ...avec.map(([c, v]) => ({ e: v.e, c, d: null }))]);
        }
        await ecrire(L);
      },
      async delete() {
        const k = cleBase(q),
          v = base.get(k);
        if (v) await ecrire([{ e: v.e, c: k, d: null }]);
      },
    }),
    collection: (c) => ({
      onSnapshot(f) {
        ecoutes.push([c, f]);
        f(docs(c));
      },
    }),
  };

  // ---- Photos : un coffre privé. L'app demande une adresse signée, valable une semaine et réutilisée jusque-là.
  const PH = /[0-9a-f]{8}-[0-9a-f-]{27}\/[a-z0-9]{8,40}/g,
    adresses = lire('-photos') || {},
    // Rend vrai si des photos viennent de recevoir une adresse. Une photo ajoutée ici s'affiche depuis la mémoire, mais il lui en faut une aussi : la mémoire se vide au rechargement.
    signer = async () => {
      const T = JSON.stringify([...base.values()].map((v) => v.d)) + S.espaces.flatMap((e) => e.membres).map((m) => m.photo),
        L = new Set(T.match(PH)),
        bientot = Date.now() + 864e5;
      for (const k in adresses) if (!L.has(k)) delete adresses[k];
      const M = [...L].filter((k) => !(adresses[k]?.[1] > bientot) );
      for (let i = 0; i < M.length; i += 200)
        try {
          const R = await reseau('/storage/v1/object/sign/photos', { method: 'POST', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify({ expiresIn: 604800, paths: M.slice(i, i + 200) }) });
          for (const x of R) if (x.signedURL) adresses[x.path] = [url + '/storage/v1' + x.signedURL, Date.now() + 6048e5];
        } catch {}
      for (const k in adresses) images[k] ??= adresses[k][0];
      for (const k of M) if (adresses[k] && !images[k].startsWith('blob:')) images[k] = adresses[k][0];
      if (M.length) noter('-photos', adresses);
      return M.some((k) => adresses[k]);
    };
  const assets = {
    async upload(b) {
      const id = S.moi.id + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
      await reseau('/storage/v1/object/photos/' + id, { method: 'POST', headers: await entetes({ 'Content-Type': b.type || 'image/jpeg', 'cache-control': 'max-age=604800' }), body: b, long: true });
      images[id] = URL.createObjectURL(b);
      return { id };
    },
    async delete(id) {
      if (String(id).startsWith(S.moi.id + '/'))
        await reseau('/storage/v1/object/photos', { method: 'DELETE', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify({ prefixes: [id] }) }).catch(() => {});
    },
  };

  // ---- Suivre : toutes les huit secondes quand l'app est à l'écran, et tout de suite quand on y revient
  const memes = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const recevoir = async (r, tout) => {
    if (!r) {
      S.moi = null;
      return window.APP.change?.();
    }
    const gens = !memes(r.espaces, S.espaces) || !memes(r.moi, S.moi),
      ids = (l) => l.map((e) => e.id).sort().join();
    if (!tout && ids(r.espaces) !== ids(S.espaces)) return recevoir(await rpc('ouvrir'), true);
    Object.assign(S, { moi: r.moi, espaces: r.espaces, t: r.t });
    const C = new Set();
    if (tout) {
      const N = new Map(r.docs.map(([e, k, d]) => [k, { e, d }]));
      if (!memes([...N].sort(), [...base].sort())) {
        base.clear();
        for (const [k, v] of N) base.set(k, v);
        for (const [c] of ecoutes) C.add(c);
      }
    } else
      for (const [e, k, d] of r.docs) {
        const v = base.get(k);
        if (d ? v?.e === e && memes(v.d, d) : v?.e !== e) continue;
        if (d) base.set(k, { e, d });
        else base.delete(k);
        C.add(k.split('/')[0]);
      }
    const neuves = (tout || C.size || gens) && (await signer());
    if (gens) window.APP.change?.();
    if (C.size || gens || neuves) prevenir(gens || neuves ? null : C);
  };
  let enVol = null;
  const synchro = (tout) =>
    (enVol ??= (async () => {
      if (!session || enCours) return;
      const n = tours,
        plein = tout || !S.t,
        r = plein ? await rpc('ouvrir') : await rpc('depuis', { t: S.t });
      // on a écrit entre-temps : cette réponse est déjà vieille
      if (n === tours) await recevoir(r, plein);
    })().finally(() => (enVol = null)));
  const doucement = () => synchro().catch(() => {});
  setInterval(() => document.visibilityState === 'visible' && S.moi && doucement(), 8000);
  document.addEventListener('visibilitychange', () => document.visibilityState === 'visible' && S.moi && doucement());
  addEventListener('online', doucement);

  function oublier() {
    session = null;
    for (const k of ['-session', '-copie', '-photos', '-compte', '-livre', '-notifs']) noter(k, null);
  }
  // Au départ : ce qu'on avait la dernière fois, puis les nouvelles
  const copie = session && lire('-copie');
  if (copie?.moi) {
    Object.assign(S, { moi: copie.moi, espaces: copie.espaces });
    for (const [k, v] of copie.docs) base.set(k, v);
    for (const k in adresses) images[k] = adresses[k][0];
  }
  const pret = session
    ? synchro(true).then(
        () => 'ok',
        (e) => (e instanceof Refus ? 'non' : 'reseau'),
      )
    : Promise.resolve('non');

  const downloads = {
    async save({ filename, data }) {
      const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(data), download: filename });
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    },
  };
  window.claude = { use: async (n) => ({ db, user: { id: async () => 'a', isOwner: async () => true }, downloads, assets })[n] || null };

  // ---- Ce dont les écrans ont besoin
  const puis = (f) => async (...a) => {
    const r = await f(...a);
    await file;
    enVol = null;
    await synchro(true);
    return r;
  };
  Object.assign(window.APP, {
    S,
    pret,
    deux,
    solo,
    autre,
    lettre,
    connecte: () => !!session,
    invitation: async (c) => (await connecter(), rpc('voir_invitation', { c })),
    commencer: puis(async (nom, cle, invitation) => {
      await connecter();
      await rpc('commencer', { nom, cle, invitation });
    }),
    rejoindre: puis((c) => rpc('rejoindre', { c })),
    reprendre: puis(async (c) => (await connecter(), rpc('reprendre', { c }))),
    groupe: puis((titre) => rpc('creer_groupe_app', { titre })),
    quitter: puis((e) => rpc('quitter', { e })),
    // Un moment ouvert à quelques-uns
    ou: (k) => base.get(k)?.e,
    ouvrirA: puis((k, idees) => rpc('ouvrir_evenement', { k, idees: !!idees })),
    ajouterG: puis((e, gens) => rpc('ajouter_gens', { e, gens })),
    retirerG: puis((e, qui) => rpc('retirer_gens', { e, qui })),
    repondre: puis((e, r) => rpc('repondre', { e, r })),
    poser: puis((k, ajout, m) => rpc('poser_photos', { k, ajout, m })),
    renommer: puis((e, titre) => rpc('renommer_groupe', { e, titre })),
    profil: puis((nom, portrait) => rpc('profil', { nom, portrait: portrait || null })),
    inviter: (e) => rpc('inviter', { e }),
    passage: () => rpc('passage'),
    secours: puis(() => rpc('cle_secours')),
    // L'aide en ligne : comprendre une phrase, ou chercher une sortie sur le web. Seulement ce qu'on vient de taper.
    aide: async (mode, texte = '', genre) => reseau('/functions/v1/aide', { method: 'POST', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify({ mode, texte, genre, langue: document.documentElement.lang }), long: true }),
    // Les notifications : un abonnement par téléphone. Le téléphone le demande, la base le garde.
    notifs: {
      possible: 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window,
      ici: () => !!lire('-notifs') && Notification.permission === 'granted',
      etat: () => rpc('notifs_etat'),
      async allumer(doucement) {
        if ((doucement ? Notification.permission : await Notification.requestPermission()) !== 'granted') throw new Error('notifs_bloquees');
        await navigator.serviceWorker.register('sw.js');
        const r = await navigator.serviceWorker.ready,
          { pub } = await rpc('notifs_etat');
        if (!pub) throw new Error('reseau');
        const cle = Uint8Array.from(atob(pub.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0)),
          a = (await r.pushManager.getSubscription()) || (await r.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: cle })),
          { endpoint, keys } = a.toJSON();
        await rpc('abonner', { point: endpoint, p256dh: keys.p256dh, auth: keys.auth, langue: document.documentElement.lang });
        noter('-notifs', Date.now());
      },
      async eteindre() {
        noter('-notifs', null);
        const a = await (await navigator.serviceWorker.getRegistration())?.pushManager.getSubscription();
        if (!a) return;
        await rpc('desabonner', { adresse: a.endpoint }).catch(() => {});
        await a.unsubscribe();
      },
      sourdine: (e, oui) => rpc('sourdine', { e, oui }),
      essai: () => rpc('essai_notif'),
    },
    async partir() {
      await window.APP.notifs.eteindre().catch(() => {});
      await rpc('deconnecter').catch(() => {});
      oublier();
    },
    async effacer() {
      // les photos d'abord : elles sont dans un coffre à part
      for (;;) {
        const L = await reseau('/storage/v1/object/list/photos', { method: 'POST', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify({ prefix: S.moi.id, limit: 100 }) });
        if (!L?.length) break;
        const R = await reseau('/storage/v1/object/photos', { method: 'DELETE', headers: await entetes({ 'Content-Type': 'application/json' }), body: JSON.stringify({ prefixes: L.map((x) => S.moi.id + '/' + x.name) }) });
        if (!R?.length) break;
      }
      await rpc('effacer_compte');
      oublier();
    },
  });
  // L'abonnement d'un téléphone peut changer tout seul : on le redonne une fois par jour
  if (window.APP.notifs.possible) {
    pret.then((r) => r === 'ok' && window.APP.notifs.ici() && Date.now() - lire('-notifs') > 864e5 && window.APP.notifs.allumer(true).catch(() => {}));
    navigator.serviceWorker.addEventListener('message', (e) => {
      if (e.data?.neuf) doucement();
      if (e.data && 'vers' in e.data) (doucement(), window.APP.vers?.(e.data.vers));
    });
  }
  // Android propose d'installer l'app : on garde sa proposition pour le bouton de Mon compte
  addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    window.APP.installer = e;
  });
  // Deux onglets ouverts : si on se déconnecte dans l'un, l'autre suit
  addEventListener('storage', (e) => {
    if (e.key === NOM + '-session' && !e.newValue) location.reload();
    else if (e.key === NOM + '-session') session = lire('-session');
  });
})();
