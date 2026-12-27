{
  const $ = (i) => document.getElementById(i),
    el = (t, p = {}, ...k) => {
      const e = Object.assign(document.createElement(t), p);
      e.append(...k);
      return e;
    };
  const NOMS = ['', ''],
    IMG = (id) => window.DEMO_IMG?.[id] || '';
  const HUM = { tranquille: 'Tranquille', sortie: 'Sortie', aventure: 'Aventure' };
  const COL = ['groupes', 'depenses', 'pourvous', 'phrases', 'restos', 'envies', 'coeurs', 'voyages', 'etapes', 'souvenirs'],
    D = {},
    TOUS = {},
    pret = {},
    BASE = { a: '' },
    BANDE = { ...BASE };
  let QUI = 'deux';
  // Les groupes : un nom, une couleur, des membres. « deux » est le groupe par défaut de tout ce qui n'a pas d'étiquette.
  const GRB = { deux: { nom: 'À deux', c: '#c62f4e', m: ['a'] } },
    GR = { ...GRB };
  const cleG = (x) => (Object.hasOwn(GR, x?.avec || '') ? x.avec : 'deux'),
    grp = (x) => !!x?.evt || cleG(x) !== 'deux',
    estG = () => QUI !== 'deux' && QUI !== 'tout',
    membres = (x) => evtDe(x)?.membres.map((m) => A.lettre(m.id)) || GR[cleG(x)].m,
    triQui = (c) =>
      (TOUS[c] || []).filter(
        (x) =>
          !['envies', 'restos', 'voyages', 'souvenirs', 'pourvous'].includes(c) || (QUI === 'tout' && c !== 'pourvous') || cleG(x) === QUI,
      ),
    etq = (x) =>
      evtDe(x)
        ? etqE(x)
        : QUI === 'tout'
          ? [el('i', { className: 'etq', style: '--g:' + GR[cleG(x)].c, textContent: GR[cleG(x)].nom })]
          : [],
    liste = (l) => (l.length > 1 ? l.slice(0, -1).join(', ') + ' et ' + l.at(-1) : l.join('')),
    ens = () => ({ deux: ' à deux', amis: ' entre amis', famille: ' en famille', tout: '' })[QUI] ?? ' avec ' + GR[QUI].nom,
    noms = () => (QUI === 'tout' ? 'Tout le monde' : liste(GR[QUI].m.map((k) => BANDE[k]))),
    oui = (x, c) => (grp(x) ? c.size > membres(x).length / 2 : c.size > 1),
    chauds = (x, c, f) =>
      c.size
        ? `${c.size} sur ${membres(x).length} ${f ? (c.size > 1 ? 'y retourneraient' : 'y retournerait') : c.size > 1 ? 'sont chauds' : 'est chaud'}`
        : '',
    choixQui = () => Object.fromEntries(Object.entries(GR).map(([k, g]) => [k === 'deux' ? '' : k, g.nom]));
  COL.forEach((c) => (D[c] = []));
  let voyOuv = null,
    prepOuv = false,
    pFiltre = 'tout',
    sousEnvie = 'envies',
    album = null,
    sFiltre = 'tout',
    sCle = '',
    proprio = false,
    monNom = '',
    autre = "L'autre",
    rEtat = 'envie',
    rId = null;
  let db = null,
    assets = null,
    moi = null,
    peut = true,
    vue = 'avenir',
    humeur = 'sortie',
    filtre = 'tout',
    idee = null,
    forme = null;
  try {
    humeur = localStorage.humeur in HUM ? localStorage.humeur : humeur;
  } catch {}
  const jour = (s) => {
    const [a, m, j] = String(s || '')
      .split('-')
      .map(Number);
    return a && m && j ? new Date(a, m - 1, j) : null;
  };
  const dit = (s) => jour(s)?.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }).replace(/^1 /, '1er ') || '';
  const auj = () => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };
  const reste = (s) => (jour(s) ? Math.round((jour(s) - jour(auj())) / 864e5) : null);
  const neuf = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  let idxC = null,
    srcC = null;
  const RIEN = new Set();
  const coeurs = (id) => {
    if (srcC !== D.coeurs) {
      srcC = D.coeurs;
      idxC = new Map();
      for (const c of srcC) {
        if (!idxC.has(c.envie)) idxC.set(c.envie, new Set());
        idxC.get(c.envie).add(c.qui);
      }
    }
    return idxC.get(id) || RIEN;
  };
  const DESSIN =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.6 2.8 12.4 2.8 8.9A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 2.3c0 3.5-2.2 6.7-9.2 11.6Z"/></svg>';
  let minuteur;
  const TOASTZ = $('toast');
  function toast(t, annuler) {
    const z = TOASTZ,
      b = z.lastElementChild;
    z.firstElementChild.textContent = t;
    b.hidden = !annuler;
    b.onclick = () => {
      z.hidden = true;
      annuler();
    };
    z.style.paddingRight = annuler ? '' : '18px';
    z.hidden = false;
    poseT();
    clearTimeout(minuteur);
    minuteur = setTimeout(() => (z.hidden = true), 6000);
  }
  async function ecrire(f) {
    if (!db) {
      toast('Pas de connexion. Réessaie dans un instant.');
      return false;
    }
    try {
      await f();
      return true;
    } catch (e) {
      toast('Pas enregistré. Vérifie ta connexion, puis réessaie.');
      return false;
    }
  }
  const sauver = (c, id, d) => ecrire(() => db.doc(c + '/' + id).set(d));
  const sans = ({ id, ...d }) => d;

  // Une envie datée vit dans « À venir ». Si la date passe sans avoir été confirmée, elle revient dans Envies.
  // Qui en a envie : une pastille avec les initiales, jamais une phrase perdue dans les détails

  const avisDe = (x, c, f) =>
    grp(x)
      ? chauds(x, c, f)
      : c.size > 1
        ? f
          ? 'Vous deux, à refaire'
          : 'Vous deux'
        : c.size && !c.has(moi)
          ? autre + (f ? ' y retournerait' : ' en a envie')
          : '';
  const pastille = (x, c, f) => {
    const t = avisDe(x, c, f);
    return t
      ? [
          el(
            'span',
            { className: 'past' },
            el(
              'span',
              { className: 'rds', ariaHidden: 'true' },
              ...Object.keys(BANDE)
                .filter((k) => c.has(k))
                .slice(0, 6)
                .map(rond),
            ),
            t,
          ),
        ]
      : [];
  };
  const datee = (e) => !!jour(e.date) && (reste(e.date) >= 0 || !!e.reserve),
    libre = (e) => !e.faite && !datee(e);
  const libres = () =>
    D.envies.filter((e) => libre(e) && (filtre === 'tout' || (filtre === 'deux' ? oui(e, coeurs(e.id)) : e.humeur === filtre)));
  const IMP = {
    faisait: 'faire',
    allait: 'aller',
    partait: 'partir',
    repartait: 'repartir',
    voyait: 'voir',
    prenait: 'prendre',
    apprenait: 'apprendre',
    buvait: 'boire',
    dormait: 'dormir',
    sortait: 'sortir',
    découvrait: 'découvrir',
    lisait: 'lire',
    mettait: 'mettre',
    venait: 'venir',
    revenait: 'revenir',
    courait: 'courir',
    écrivait: 'écrire',
    suivait: 'suivre',
  };
  const infinitif = (t) =>
    t.replace(
      /^(se |s'|y |en )?(\S+?ait)(?=\s|$)/i,
      (m, p, v) => (p || '') + (IMP[v.toLowerCase()] || v.slice(0, -3).replace(/ge$/, 'g').replace(/ç$/, 'c') + 'er'),
    );
  const nomE = (e) => e.court || maj(infinitif(e.titre || ''));

  const dans = (n) => (n === 0 ? "Aujourd'hui" : n === 1 ? 'Demain' : `Dans ${n} jours`);
  // ---- Quoi de neuf depuis la dernière fois

  const dater = (e) => ouvrir('sorties', e, { court: nomE(e), date: '' });
  // Partage : infos pratiques seulement, jamais vos avis, vos cœurs ni le lien de l'app
  const msg = (l) => [...l.map((t) => String(t || '').trim()).filter(Boolean), 'Ça te dit ?'].join('\n'),
    wa = (t) => 'https://wa.me/?text=' + encodeURIComponent(t);
  const jourWa = (d, h) =>
    jour(d)
      ? maj(
          jour(d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).replace(/ 1 /, ' 1er '),
        ) + (h ? ' à ' + h : '')
      : '';
  const https = (u) => (/^https:\/\//.test(u || '') ? u : '');
  const carteSortie = (e) => ({
    t: 's',
    o: e,
    haut: HUM[e.humeur] || 'Sortie',
    nom: nomE(e),
    quand: jourWa(e.date, e.heure),
    ou: '',
    infos: e.detail,
    d: SCENES[genreDe([nomE(e), e.detail].join(' ')) || 'ville'],
    msg: msg([nomE(e), jourWa(e.date, e.heure), e.detail, https(e.lien)]),
  });
  const carteLieu = (e) => {
    const q = e.etat !== 'fait' ? jourWa(e.date) : '';
    return {
      t: 'r',
      o: e,
      haut: e.cuisine || TYPE[typeL(e)][0],
      nom: e.nom,
      quand: q,
      ou: e.lieu,
      infos: e.infos,
      d: SCENES[sceneL(e)],
      msg: msg([e.nom, q, e.cuisine, e.lieu, e.infos, https(e.lien)]),
    };
  };
  const carteVoyage = (v) => {
    const q = jour(v.depart)
      ? jour(v.retour) && v.retour > v.depart
        ? 'Du ' + dit(v.depart) + ' au ' + dit(v.retour)
        : jourWa(v.depart)
      : '';
    return {
      t: 'v',
      o: v,
      haut: 'Voyage',
      nom: v.nom,
      quand: q,
      ou: v.lieu,
      infos: v.infos,
      d: paysage(v.nom).innerHTML,
      msg: msg([v.nom, q, v.lieu, v.infos, https(v.lien)]),
    };
  };
  const partB = (f) => el('button', { textContent: 'Partager', onclick: () => partager(f()) });
  // Billets : une capture ou un lien, rangés dans la sortie
  const lesBillets = (o) => (Array.isArray(o?.billets) ? o.billets : []).filter((p) => /^[\w/-]+$/.test(p)),
    aBillet = (o) => !!(lesBillets(o).length || https(o?.billetLien));
  // Une soirée commencée la veille reste « En ce moment » jusqu'au matin
  const encore = (o) => !!o.reserve && reste(o.date) === -1 && new Date().getHours() < 10;
  let bId = null,
    bLien = false;
  function ouvrirBillets(o) {
    bId = o.id;
    bLien = false;
    $('bInfo').textContent = '';
    billets();
    $('billet').showModal();
    $('billet').scrollTop = 0;
  }
  const majSortie = (id, f) => {
    const o = D.envies.find((q) => q.id === id);
    return o ? sauver('envies', id, { ...sans(o), ...f(o) }) : false;
  };
  function billets() {
    const o = D.envies.find((q) => q.id === bId);
    if (!o) return;
    const L = lesBillets(o),
      l = https(o.billetLien),
      A = [];
    $('bHaut').textContent = jourLong({ d: o.date, heure: o.heure });
    $('bNom').textContent = L.length || l ? 'Nos billets' : 'Ajouter nos billets';
    const z = $('bCorps'),
      cle = [bId, L.join(), bLien].join('|');
    if (z.dataset.cle !== cle) {
      z.dataset.cle = cle;
      z.replaceChildren(
        ...(L.length
          ? [el('div', { className: 'bImgs' }, ...L.map((p, k) => el('img', { src: IMG(p), alt: `Billet ${k + 1} sur ${L.length}` })))]
          : []),
        ...(L.length > 1
          ? [el('p', { className: 'doux', style: 'text-align:center', textContent: `${L.length} billets, fais glisser` })]
          : []),
        ...(!L.length && !l && !bLien
          ? [
              el('p', { textContent: nomE(o) }),
              el('p', {
                className: 'doux',
                textContent:
                  'Une capture du QR code, ou le lien vers vos billets. ' +
                  (grp(o) ? 'Tout le groupe les verra ici.' : 'Vous les verrez tous les deux ici.'),
              }),
            ]
          : []),
        ...(bLien ? [el('input', { id: 'bUrl', type: 'url', placeholder: 'https://', value: l, ariaLabel: 'Lien vers les billets' })] : []),
      );
    }
    if (bLien)
      A.push(
        el('button', {
          className: 'fort',
          textContent: 'Enregistrer le lien',
          async onclick() {
            const u = $('bUrl').value.trim();
            if (u && !https(u)) {
              $('bInfo').textContent = 'Le lien doit commencer par https://';
              return;
            }
            if (await majSortie(bId, () => ({ billetLien: u }))) {
              bLien = false;
              $('bInfo').textContent = '';
              billets();
            }
          },
        }),
      );
    else {
      if (l)
        A.push(
          el('a', {
            className: L.length ? '' : 'fort',
            textContent: /shotgun/.test(l) ? 'Ouvrir dans Shotgun' : /\bra\.co/.test(l) ? 'Ouvrir sur RA' : 'Ouvrir les billets',
            href: l,
            target: '_blank',
            rel: 'noopener',
          }),
        );
      if (assets)
        A.push(
          el('button', {
            className: L.length || l ? '' : 'fort',
            id: 'bAjout',
            textContent: L.length ? 'Ajouter une autre capture' : 'Ajouter une capture',
            onclick: () => $('bFile').click(),
          }),
        );
      A.push(
        el('button', {
          textContent: l ? 'Changer le lien' : 'Coller un lien',
          onclick() {
            bLien = true;
            billets();
            $('bUrl').focus();
          },
        }),
      );
      if (L.length)
        A.push(
          el('button', {
            textContent: L.length > 1 ? 'Supprimer ce billet' : 'Supprimer le billet',
            async onclick() {
              const b = document.querySelector('.bImgs'),
                p = L[Math.min(L.length - 1, Math.round(b.scrollLeft / (b.clientWidth || 1)))];
              if (this.dataset.sur !== '1') {
                this.dataset.sur = '1';
                this.textContent = 'Confirmer la suppression';
                return;
              }
              if (await majSortie(bId, (q) => ({ billets: lesBillets(q).filter((x) => x !== p) }))) {
                assets?.delete(p).catch(() => {});
                billets();
              }
            },
          }),
        );
    }
    $('bActs').replaceChildren(...A);
  }
  $('bFile').onchange = async function () {
    const id = bId,
      f = [...this.files];
    this.value = '';
    const ids = [];
    for (const [k, x] of f.entries()) {
      $('bInfo').textContent = f.length > 1 ? `Envoi ${k + 1} sur ${f.length}…` : 'Envoi…';
      try {
        ids.push((await assets.upload(await reduire(x, 2000))).id);
      } catch {}
    }
    const ok = ids.length && (await majSortie(id, (o) => ({ billets: [...lesBillets(o), ...ids] })));
    $('bInfo').textContent =
      ok && ids.length === f.length
        ? 'Vérifie que le QR code est bien net.'
        : f.length
          ? "Une image n'est pas passée. Réessaie avec une capture d'écran."
          : '';
    billets();
  };
  $('bFin').onclick = () => $('billet').close();
  $('billet').addEventListener('click', (e) => {
    if (e.target === $('billet')) $('billet').close();
  });
  function agendaCommun() {
    const L = [];
    for (const o of D.envies)
      if (!o.faite && jour(o.date) && (reste(o.date) >= 0 || encore(o)))
        L.push({ t: 's', o, d: o.date, nom: nomE(o), heure: o.heure, sub: o.detail, ok: !!o.reserve });
    for (const o of D.voyages)
      if (!o.cote && jour(o.depart) && (reste(o.depart) >= 0 || (reste(o.retour) >= 0 && jour(o.retour))))
        L.push({
          t: 'v',
          o,
          d: o.depart,
          nom: o.nom,
          sub: [jour(o.retour) ? "Jusqu'au " + dit(o.retour) : '', o.lieu || ''].filter(Boolean).join(' · ') || o.mot,
          ok: true,
        });
    for (const o of D.restos)
      if (o.etat !== 'fait' && jour(o.date) && reste(o.date) >= 0)
        L.push({ t: 'r', o, d: o.date, nom: o.nom, sub: [o.cuisine, o.lieu].filter(Boolean).join(' · '), ok: true });
    return L.sort((a, b) => (a.d < b.d ? -1 : a.d > b.d ? 1 : 0));
  }
  const jourLong = (x) =>
    maj(jour(x.d).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })) + (x.heure ? ' à ' + x.heure : '');
  const quandDans = (x) => (reste(x.d) < 0 ? 'En ce moment' : dans(reste(x.d)));
  const ouvrirX = (x) =>
    x.t === 'v' ? voirVoyage(x.o.id) : x.t === 'r' ? ouvrir('restos', x.o) : ouvrir('sorties', x.o, { ...x.o, court: x.nom });
  function fiche(haut, nom, corps, acts, modif, sup) {
    $('iGens')?.remove();
    if (sup && estInvite(sup[1])) modif = null;
    $('iHaut').textContent = haut || '';
    $('iNom').textContent = nom;
    $('iCorps').replaceChildren(...corps.filter(Boolean).map((t, i) => el('p', { textContent: t, className: i ? 'doux' : '' })));
    $('fiche').append($('iModif'));
    $('iActs').replaceChildren(...acts);
    if (sup && (sup[0] === 'sorties' || sup[0] === 'envies')) {
      const g = ligneG(...sup);
      if (g) $('iCorps').after(g);
    }
    $('iModif').hidden = !modif;
    if (modif) $('iActs').append($('iModif'));
    $('iModif').onclick = modif || null;
    if (sup?.[1]?.id) $('iActs').append(supB(...sup, () => $('fiche').close()));
    $('fiche').showModal();
    $('fiche').scrollTop = 0;
  }
  $('fiche').addEventListener('click', (e) => {
    if (e.target === $('fiche') || e.target.closest('a,button')) $('fiche').close();
  });
  {
    const f = $('fiche');
    let y0 = null,
      dy = 0;
    f.addEventListener(
      'touchstart',
      (e) => {
        y0 = f.scrollTop <= 0 ? e.touches[0].clientY : null;
        dy = 0;
      },
      { passive: true },
    );
    f.addEventListener(
      'touchmove',
      (e) => {
        if (y0 === null) return;
        dy = Math.max(0, e.touches[0].clientY - y0);
        if (dy > 6) f.style.transform = `translateY(${dy}px)`;
      },
      { passive: true },
    );
    const fin = () => {
      f.style.transform = '';
      if (y0 !== null && dy > 110) f.close();
      y0 = null;
    };
    f.addEventListener('touchend', fin);
    f.addEventListener('touchcancel', () => {
      dy = 0;
      fin();
    });
  }
  const ficheDate = (x) =>
    x.t === 'v'
      ? voirVoyage(x.o.id)
      : x.t === 'r'
        ? ficheResto(x.o)
        : fiche(jourLong(x) + ', ' + quandDans(x).toLowerCase(), x.nom, [x.sub], actions(x), () => ouvrirX(x), ['sorties', x.o]);
  function ficheEnvie(e) {
    const A = [el('button', { className: 'fort', textContent: 'Choisir une date', onclick: () => dater(e) })];
    if (https(e.lien)) A.push(el('a', { textContent: 'Voir le lien', target: '_blank', rel: 'noopener', href: e.lien }));
    A.push(el('button', { textContent: "On l'a fait", onclick: () => fait(e) }));
    fiche(HUM[e.humeur], nomE(e), [e.detail], A, () => ouvrir('envies', e), ['envies', e]);
  }
  function actions(x) {
    const A =
        x.t === 's' && x.ok
          ? [
              el('button', {
                className: aBillet(x.o) ? 'fort' : '',
                textContent: aBillet(x.o) ? 'Nos billets' : 'Ajouter nos billets',
                onclick: () => ouvrirBillets(x.o),
              }),
            ]
          : [],
      lien = (t, h) => A.push(el('a', { className: 'lien', textContent: t, href: h, target: '_blank', rel: 'noopener' }));
    if (x.t === 's' && !x.ok)
      A.push(
        el('button', {
          className: 'fort',
          textContent: 'On y va',
          async onclick() {
            if (await sauver('envies', x.o.id, { ...sans(x.o), reserve: true }))
              toast("C'est prévu !", () => sauver('envies', x.o.id, sans(x.o)));
          },
        }),
      );
    if (x.t === 'v') A.push(el('button', { style: 'background:var(--bg)', textContent: 'Préparer', onclick: () => aller('voyages') }));
    if (x.t === 'r')
      lien(
        'Voir sur Google Maps',
        'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([x.o.nom, x.o.lieu].filter(Boolean).join(' ')),
      );
    if (x.t === 's' && /^https:\/\//.test(x.o.lien || '')) lien('Voir les places', x.o.lien);
    if (x.t === 's' && x.ok) lien('Google Agenda', agenda(x.o));
    if (x.t === 's' && grp(x.o)) A.push(el('button', { textContent: 'Les comptes', onclick: () => ouvrirCpt(x.o) }));
    if (x.t === 'r') A.push(partB(() => carteLieu(x.o)));
    return A;
  }
  function carteDate(x) {
    const j = jour(x.d),
      c = x.t === 's' ? coeurs(x.o.id) : null,
      avis = x.ok && x.t === 's' && aBillet(x.o) ? 'Billets prêts' : '';
    const h = c && el('button', { className: 'coeur' + (c.has(moi) ? ' moi' : ''), innerHTML: DESSIN, onclick: () => aimer(x.o.id) });
    if (h) {
      h.setAttribute('aria-pressed', c.has(moi));
      h.setAttribute('aria-label', (c.has(moi) ? 'Retirer mon cœur : ' : 'Mettre un cœur : ') + x.nom);
    }
    return el(
      'div',
      { style: QUI === 'tout' ? '--g:' + GR[cleG(x.o)].c : '', className: 'date' + (x.ok ? (x.t === 'v' ? ' voy' : '') : ' dec') },
      el(
        'div',
        { className: 'jour' },
        j.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', ''),
        el('b', { textContent: j.getDate() }),
        j.toLocaleDateString('fr-FR', { month: 'short' }).replace('.', ''),
      ),
      el(
        'button',
        { className: 'txt', onclick: () => ficheDate(x) },
        ...etq(x.o),
        el('strong', { textContent: x.nom }),
        el('span', { textContent: [x.heure, quandDans(x)].filter(Boolean).join(' · ') }),
        ...(avis ? [el('span', { textContent: avis, style: 'font-weight:600' })] : []),
        ...(x.sub ? [el('span', { className: 'doux court', textContent: x.sub })] : []),
        ...(c && !x.ok ? pastille(x.o, c) : []),
      ),
      h || el('span'),
      ...(c && !x.ok && oui(x.o, c) ? [el('div', { className: 'rang' }, actions(x)[0])] : []),
    );
  }
  function avenir() {
    const L = agendaCommun(),
      ok = L.filter((x) => x.ok),
      dec = L.filter((x) => !x.ok),
      x = ok[0];
    grandeImage(x);
    const sec = (t, p, l) =>
      l.length
        ? [
            el('div', { className: 'sec' }, el('h3', { textContent: t }), ...(p ? [el('p', { className: 'doux', textContent: p })] : [])),
            ...l,
          ]
        : [];
    $('suite').replaceChildren(
      ...(x
        ? [
            el('p', {
              className: 'doux',
              textContent: { s: 'Prochaine sortie', v: 'Prochain voyage', r: typeL(x.o) === 'resto' ? 'Prochain resto' : 'Prochain lieu' }[
                x.t
              ],
            }),
            ...etq(x.o),
            el('h1', { textContent: x.nom }),
            el('p', { className: 'quand', textContent: jourLong(x) }),
            ...(x.sub ? [el('p', { className: 'doux', textContent: x.sub })] : []),
            el('p', { className: 'dans', textContent: quandDans(x) }),
            el(
              'div',
              { className: 'rang' },
              ...(x.t === 's' && aBillet(x.o)
                ? [el('button', { className: 'fort', textContent: 'Nos billets', onclick: () => ouvrirBillets(x.o) })]
                : []),
              el('button', { className: x.t === 's' && aBillet(x.o) ? '' : 'fort', textContent: 'Voir', onclick: () => ficheDate(x) }),
              ...(grp(x.o) && x.t !== 'r' ? [el('button', { textContent: 'Les comptes', onclick: () => ouvrirCpt(x.o) })] : []),
            ),
          ]
        : pret.envies
          ? [
              el('h1', { textContent: 'Rien de décidé pour le moment' }),
              el('p', {
                className: 'doux',
                textContent: dec.length ? 'Mettez un cœur sur ce qui vous tente.' : 'Ajoutez une sortie, ou piochez dans vos envies.',
              }),
            ]
          : [el('p', { className: 'doux', id: 'attente', textContent: 'Chargement.' })]),
    );
    const pas = [
      ...D.envies
        .filter((e) => !e.faite && e.reserve && jour(e.date) && reste(e.date) < 0 && !encore(e))
        .map((e) => [nomE(e), () => fait(e)]),
      ...D.voyages
        .filter((v) => !v.cote && !v.fini && jour(v.depart) && reste(jour(v.retour) ? v.retour : v.depart) < 0)
        .map((v) => [
          v.nom,
          () =>
            ouvrir('souvenirs', {
              avec: v.avec || '',
              evt: v.evt || '',
              sur: v.id,
              titre: v.nom,
              date: v.depart,
              fin: v.retour || '',
              lieu: v.lieu || '',
              lien: https(v.lien),
              tente: true,
              _voyage: v.id,
            }),
        ]),
      ...D.restos
        .filter((e) => e.etat !== 'fait' && jour(e.date) && reste(e.date) < 0)
        .map((e) => [e.nom, () => ouvrir('restos', e, { ...e, etat: 'fait' })]),
    ];
    $('passe').replaceChildren(
      ...pas.map(([n, f]) => el('button', { textContent: n + " : c'était comment ? Gardez-en un souvenir.", onclick: f })),
    );
    $('aPrevu').replaceChildren(...sec(x ? 'Et ensuite' : "C'est prévu", '', ok.slice(1).map(carteDate)));
    $('aDecider').replaceChildren(...sec('À décider ensemble', 'Touchez une idée pour la choisir.', dec.map(carteDate)));
  }
  const maj = (t) => t.charAt(0).toUpperCase() + t.slice(1);

  // ---- Miniatures : les listes chargent une petite image, la visionneuse la grande
  const mini = (x, p) => {
    const m = x.minis?.[p];
    return typeof m === 'string' && /^[\w/-]+$/.test(m) ? (GRANDES.set(IMG(m), p), m) : p;
  };
  async function envoyer(f) {
    const g = await reduire(f, 2560, 0.88),
      id = (await assets.upload(g)).id;
    let m = null;
    try {
      m = (await assets.upload(await reduire(g, 800, 0.82))).id;
    } catch {}
    return [id, m];
  }
  // Une miniature trop petite pour sa place laisse la sienne à la grande photo
  const GRANDES = new Map();
  addEventListener(
    'load',
    (e) => {
      const i = e.target;
      if (i.tagName !== 'IMG' || i.closest('#vis')) return;
      const g = GRANDES.get(i.src);
      if (g && i.naturalWidth < i.clientWidth * Math.min(3, devicePixelRatio) * 0.5) i.src = IMG(g);
    },
    true,
  );

  // ---- Trouver du neuf

  async function aimer(id) {
    if (!moi) return;
    const k = 'coeurs/' + id + '--' + moi;
    await ecrire(() => (coeurs(id).has(moi) ? db.doc(k).delete() : db.doc(k).set({ envie: id, qui: moi, quand: Date.now() })));
  }
  function fait(e) {
    ouvrir('souvenirs', {
      avec: e.avec || '',
      evt: e.evt || '',
      sur: e.sur || e.id,
      infos: e.detail || '',
      lien: https(e.lien),
      titre: nomE(e),
      date: jour(e.date) && reste(e.date) < 0 ? e.date : auj(),
      _envie: e.id,
    });
  }

  // ---- Listes
  function agenda(e) {
    const j = e.date.replace(/-/g, ''),
      m = /^(\d{1,2})\s*[h:]\s*(\d{2})?/.exec(e.heure || ''),
      z = (n) => String(n).padStart(2, '0');
    let dates;
    if (m) {
      const a = jour(e.date);
      a.setHours(+m[1], +(m[2] || 0));
      const b = new Date(+a + 72e5),
        f = (x) => `${x.getFullYear()}${z(x.getMonth() + 1)}${z(x.getDate())}T${z(x.getHours())}${z(x.getMinutes())}00`;
      dates = f(a) + '/' + f(b);
    } else {
      const b = jour(e.date);
      b.setDate(b.getDate() + 1);
      dates = j + '/' + b.getFullYear() + z(b.getMonth() + 1) + z(b.getDate());
    }
    return (
      'https://calendar.google.com/calendar/render?action=TEMPLATE&ctz=Europe/Paris&dates=' +
      dates +
      '&text=' +
      encodeURIComponent(nomE(e)) +
      '&details=' +
      encodeURIComponent([e.detail, e.lien].filter(Boolean).join('\n'))
    );
  }
  function envies() {
    boutonSort();
    const F = { tout: 'Toutes', deux: estG() ? 'Les plus demandées' : 'Tous les deux', ...HUM };
    if (!(filtre in F)) filtre = 'tout';
    document.querySelector('#v-envies .filtres').replaceChildren(
      ...Object.entries(F).map(([k, t]) => {
        const b = el('button', {
          textContent: t,
          onclick() {
            filtre = k;
            idee = null;
            if (k in HUM) {
              humeur = k;
              try {
                localStorage.humeur = k;
              } catch {}
            }
            envies();
          },
        });
        b.setAttribute('aria-pressed', filtre === k);
        return b;
      }),
    );
    const l = libres().sort(
      (a, b) => (b.id === idee) - (a.id === idee) || coeurs(b.id).size - coeurs(a.id).size || (b.cree || 0) - (a.cree || 0),
    );
    $('lEnvies').replaceChildren(
      ...l.map((e) => {
        const c = coeurs(e.id),
          n = nomE(e),
          h = el('button', { className: 'coeur' + (c.has(moi) ? ' moi' : ''), innerHTML: DESSIN, onclick: () => aimer(e.id) });
        h.setAttribute('aria-label', (c.has(moi) ? 'Retirer mon cœur : ' : 'Mettre un cœur : ') + n);
        h.setAttribute('aria-pressed', c.has(moi));
        return el(
          'div',
          { className: 'envie resto' + (oui(e, c) ? ' deux' : '') },
          el(
            'div',
            { className: 'haut' },
            el(
              'button',
              { className: 'txt', onclick: () => ficheEnvie(e) },
              ...etq(e),
              el('strong', { textContent: n }),
              el('span', {
                className: 'doux court',
                textContent: [jour(e.date) ? 'la date proposée est passée' : '', e.detail].filter(Boolean).join(' · '),
              }),
              ...pastille(e, c),
            ),
            h,
          ),
        );
      }),
    );
    if (!l.length)
      $('lEnvies').append(
        el('p', {
          className: 'doux',
          textContent:
            filtre === 'deux' && estG()
              ? "Quand plus de la moitié du groupe met un cœur, l'envie arrive ici."
              : filtre === 'deux'
                ? "Quand vous mettez un cœur tous les deux, l'envie arrive ici."
                : pret.envies
                  ? 'Rien ici pour le moment.'
                  : 'Chargement.',
        }),
      );
  }
  // Un cœur « à tester » et un cœur « on y retourne » sont deux choix différents
  const cleR = (x) => x.id + (x.etat === 'fait' ? '-retour' : '');
  // Remplit les cases vides à partir du nom. Seuls le nom et le lieu partent dans la recherche, jamais vos avis.
  const typeL = (x) => (Object.hasOwn(TYPE, x?.type || '') ? x.type : 'resto');
  // « Paris 11e » plutôt qu'une adresse coupée
  const zone = (l) => {
    const t = String(l || ''),
      p = /\b75[01](\d\d)\b/.exec(t);
    if (p && +p[1] > 0 && +p[1] < 21) return 'Paris ' + +p[1] + (+p[1] === 1 ? 'er' : 'e');
    const v = /\b\d{5}\s+([^,(]+)/.exec(t);
    return v ? v[1].trim() : t;
  };
  const txt = (v, n) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

  // Les restos ajoutés par quelqu'un qui n'a pas la recherche se complètent à l'ouverture chez celui qui l'a. Un seul essai par resto.
  const GENRE = { film: 'Film ou série', livre: 'Livre', musique: 'Musique', autre: 'Autre' };

  // Captures Insta et TikTok : Claude lit les noms visibles, puis la recherche complète. L'image n'est pas gardée.

  function ficheResto(e) {
    const f = e.etat === 'fait',
      A = [
        el('a', {
          textContent: 'Voir sur Google Maps',
          target: '_blank',
          rel: 'noopener',
          href: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([e.nom, e.lieu].filter(Boolean).join(' ')),
        }),
      ];
    if (!f)
      A.unshift(
        el('button', {
          className: 'fort',
          textContent: 'On y est allés',
          onclick: () => ouvrir('restos', e, { ...e, etat: 'fait', date: e.date || auj() }),
        }),
      );
    if (https(e.lien)) A.push(el('a', { textContent: 'Voir la page', target: '_blank', rel: 'noopener', href: e.lien }));

    A.push(
      ...boutonL(e),
      partB(() => carteLieu(e)),
    );
    fiche(
      [e.cuisine || TYPE[typeL(e)][0], dit(e.date)].filter(Boolean).join(' · '),
      e.nom,
      [e.mot, e.lieu, e.infos],
      A,
      () => ouvrir('restos', e),
      ['restos', e],
    );
  }
  // Rubriques automatiques : seulement s'il y a plusieurs types de lieux, et jamais une rubrique vide
  const RUB = {
      resto: 'Restos',
      bar: 'Bars',
      cafe: 'Cafés',
      club: 'Clubs',
      detente: 'Spas et bien-être',
      culture: 'Musées et spectacles',
      nature: 'Parcs et nature',
      autre: 'Autres',
    },
    deplie = new Set();
  function ranger(l, carte) {
    const g = Object.keys(RUB)
        .map((k) => [k, l.filter((e) => typeL(e) === k)])
        .filter(([, a]) => a.length),
      seul = g.length < 2;
    return g.flatMap(([k, a]) => {
      const tout = deplie.has(rEtat + k) || a.length < 6,
        v = tout ? a : a.slice(0, 4);
      return [
        ...(seul ? [] : [el('h3', { className: 'rub', textContent: RUB[k] })]),
        ...v.map(carte),
        ...(tout
          ? []
          : [
              el('button', {
                className: 'encore',
                textContent: `Voir les ${a.length - 4} autres`,
                onclick() {
                  deplie.add(rEtat + k);
                  restos();
                },
              }),
            ]),
      ];
    });
  }
  function restos() {
    $('rEtat').replaceChildren(
      ...[
        ['envie', 'À tester'],
        ['fait', 'Déjà faits'],
        ['fav', 'Favoris'],
      ].map(([k, t]) => {
        const b = el('button', {
          textContent: t,
          onclick() {
            rEtat = k;
            rId = null;
            restos();
          },
        });
        b.setAttribute('aria-pressed', rEtat === k);
        return b;
      }),
    );
    const l = unirL(
        D.restos
          .filter((x) => (rEtat === 'fav' ? x.etat === 'fait' && coeurs(cleR(x)).size > 0 : x.etat === rEtat))
          .sort(
            (a, b) =>
              coeurs(cleR(b)).size - coeurs(cleR(a)).size ||
              (rEtat !== 'envie' ? ((a.date || '') < (b.date || '') ? 1 : -1) : (b.cree || 0) - (a.cree || 0)),
          ),
      ),
      x = l.find((q) => q.id === rId);

    plan(l);
    $('lRestos').replaceChildren(
      ...ranger(l, (e) => {
        const k = cleR(e),
          c = coeurs(k),
          f = e.etat === 'fait',
          h = el('button', { className: 'coeur' + (c.has(moi) ? ' moi' : ''), innerHTML: DESSIN, onclick: () => aimer(k) });
        h.setAttribute('aria-pressed', c.has(moi));
        h.setAttribute('aria-label', (f ? "J'y retournerais : " : "J'ai envie d'y aller : ") + e.nom);
        return el(
          'div',
          { className: 'envie resto' + (oui(e, c) ? ' deux' : '') },
          el(
            'div',
            { className: 'haut' },
            el(
              'button',
              { className: 'txt lieuT', onclick: () => ficheResto(e) },
              vignL(e),
              el(
                'span',
                {},
                ...(MEMES.get(e.id)?.length > 1 ? MEMES.get(e.id).map((g) => etq(g === 'deux' ? {} : { avec: g })[0]) : etq(e)),
                el('strong', { textContent: e.nom }),
                el('span', {
                  className: 'doux court',
                  textContent: [
                    e.cuisine,
                    zone(e.lieu),
                    f && jour(e.date) && jour(e.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }),
                  ]
                    .filter(Boolean)
                    .join(' · '),
                }),
                ...(e.mot && f ? [el('span', { textContent: e.mot, style: 'display:block;margin-top:4px' })] : []),
                ...pastille(e, c, f),
              ),
            ),
            h,
          ),
        );
      }),
    );
    if (!l.length)
      $('lRestos').append(
        el('p', {
          className: 'doux',
          textContent: pret.restos
            ? rEtat === 'fav'
              ? 'Mettez un cœur sur un lieu déjà fait : il arrive ici.'
              : rEtat === 'fait'
                ? 'Ajoutez les endroits où vous êtes déjà allés.'
                : 'Ajoutez les endroits qui vous font envie.'
            : 'Chargement.',
        }),
      );
  }

  // Petits paysages dessinés, choisis d'après le nom du voyage
  const R = (c, y = 0, h = 150) => `<rect y="${y}" width="400" height="${h}" fill="${c}"/>`,
    P = (d, c) => `<path d="${d}" fill="${c}"/>`,
    O = (x, y, q, c) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${c}"/>`;

  const SCENES = Object.fromEntries(
    'atelier club scene expo nature detente table pizza ramen burger tajine bar cafe ville fete jeu ile montagne lac glace phare tram cite valise gourmet bistrot sushi partage brunch vin cuisiner bougies parfum peindre couture fleurs karaoke petanque pingpong arcade flechettes bateau balade hammam magie photomaton jazz opera concert plateau creer enigme danse platine guinguette'
      .split(' ')
      .map((n) => [n, `<image href="../img/${n}.svg" width="400" height="300"/>`]),
  );
  // Ce qui revient souvent a trois versions : d'autres gens, une autre lumière. Chaque adresse garde la sienne.
  const VARIE = new Set('table pizza tajine bar cafe danse gourmet bistrot sushi partage brunch vin plateau creer'.split(' ')),
    desG = (d, id) => {
      const n = VARIE.has(d) ? [...String(id || '')].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) % 3 : 0;
      return n ? d + '-' + (n + 1) : d;
    },
    sceneV = (d, id) => (SCENES[d] || '').replace(d + '.svg', desG(d, id) + '.svg');
  // Le même objet en petit, avec un trait plus épais : pour les listes
  const icone = (n) => {
    const v = el('div');
    v.innerHTML = `<svg class="vue" viewBox="0 0 100 100" aria-hidden="true"><image href="../img/i-${n}.svg" width="100" height="100"/></svg>`;
    return v.firstChild;
  };
  const PAYS = [
    [/tenerife|canar|volcan|teide|corse|sicil|grece|greece|\bile\b/i, SCENES.ile],
    [/annecy|thoune|montreux|\blac\b|\blake\b/i, SCENES.lac],
    [/suisse|alpes|annecy|thoune|montreux|\blac\b|\bski\b|chamonix|pyrenees|patagon|argentin|boliv/i, SCENES.montagne],
    [/norv|fjord|island|aurore/i, SCENES.glace],
    [/finland|laponie|lapland|suede|sweden/i, SCENES.glace],
    [/bretagne|brittany|normandie|ocean|plage|beach/i, SCENES.phare],
    [/lisbon|porto\b|portugal/i, SCENES.tram],
    [/berlin|barcelon|paris|london|londres|\brome|madrid|new york|tokyo|copenhag|amsterdam|bruxelles/i, SCENES.cite],
    [/./, SCENES.valise],
  ];
  const paysage = (n) => {
    const x = el('div');
    x.innerHTML =
      '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      (PAYS.find(([q]) => q.test(n || ' ')) || PAYS.at(-1))[1] +
      '</svg>';
    return x.firstChild;
  };
  const quandV = (v) =>
    !jour(v.depart) ? 'Un jour' : jour(v.retour) && v.retour > v.depart ? maj(periode({ date: v.depart, fin: v.retour })) : dit(v.depart);
  // ---- Pour vous : trois idées par semaine, trouvées sur le web d'après vos goûts
  // Dessin d'un souvenir sans photo, choisi d'après son titre et ses infos
  const GENRES = [
    ['karaoke', /karaok/],
    ['petanque', /petanque/],
    ['pingpong', /ping.?pong/],
    ['arcade', /arcade|jeux? video|video games?/],
    ['flechettes', /flechette|\bdarts\b/],
    ['bateau', /bateau|\bboat\b|peniche/],
    ['hammam', /hammam/],
    ['magie', /\bmagie\b|magicien|\bmagic\b/],
    ['photomaton', /photomaton|photo booth/],
    ['jazz', /\bjazz\b/],
    ['opera', /opera|ballet/],
    ['parfum', /parfum|perfume/],
    ['bougies', /bougie|candle/],
    ['couture', /couture|broder|tufting|sewing/],
    ['peindre', /\bpeindre\b|\bpeinture\b|painting/],
    ['fleurs', /\bfleurs?\b|bouquet/],
    ['cuisiner', /cours de cuisine|cooking class/],
    ['vin', /degustation|wine tasting|bar a vins?/],
    ['brunch', /brunch/],
    ['sushi', /sushi/],
    ['plateau', /jeux? de societe|soirees? jeux/],
    ['enigme', /escape/],
    ['concert', /concert|guitare/],
    ['balade', /\bbalade\b|se promen|\bpromenade\b/],
    ['atelier', /ceramique|pottery|poterie|\bcours de\b|\bclass\b/],
    ['jeu', /bowling|billard/],
    ['plateau', /board game/],
    ['fete', /anniversaire|birthday|\bans de\b|gateau/],
    ['scene', /marionnet|puppet|musique|\bmusic/],
    ['jeu', /games night/],
    ['table', /cuisin|gratin|recette|recipe|cooked|cook a/],
    ['nature', /rafting|riviere/],
    ['table', /noel|reveillon|famille/],
    ['club', /techno|\bclub|rave|\bdj|clubbing|house/],
    ['scene', /opera|theatre|concert|spectacle|ballet|cabaret|cirque|tango|festival|piece/],
    ['expo', /expo|musee|louvre|galerie|atelier des lumieres|peinture|\bart\b|poterie/],
    ['detente', /\bspa\b|hammam|piscine|massage|thermes|sauna|yoga/],
    ['nature', /rando|foret|cheval|parc|balade|marche|kayak|parapente|montagne|campagne|jardin/],
    ['table', /resto|restaurant|diner|dejeuner|brunch|gastro|cafe|\bbar\b|cuisine/],
    ['club', /soiree|fete|danse|anniversaire/],
  ];
  const simple = (t) =>
    String(t || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  const genreDe = (t) => GENRES.find(([, q]) => q.test(simple(t)))?.[0] || '';
  function dessinSouv(x) {
    const de = genreDe,
      pays = PAYS.slice(0, -1).find(([q]) => q.test(x.titre || '')),
      k = de(x.titre) || (pays ? '' : de([x.lieu, x.infos].join(' ')));
    const v = el('div');
    v.innerHTML =
      '<svg class="vue" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      (k ? sceneV(k, x.id) : pays ? pays[1] : /paris/.test(simple([x.titre, x.lieu].join(' '))) ? SCENES.ville : PAYS.at(-1)[1]) +
      '</svg>';
    return v.firstChild;
  }
  // Types de lieux : libellé et dessin. Sans type, c'est un resto.
  const TYPE = {
    resto: ['Resto', 'table'],
    bar: ['Bar', 'bar'],
    cafe: ['Café', 'cafe'],
    club: ['Club', 'club'],
    detente: ['Spa, bien-être', 'detente'],
    culture: ['Expo, musée, spectacle', 'expo'],
    nature: ['Parc, nature', 'nature'],
    autre: ['Autre', 'ville'],
  };
  // Un resto a l'objet de sa cuisine ; une photo ajoutée prend toujours sa place
  const sceneL = (x) => {
    const t = typeL(x);
    if (t !== 'resto') return TYPE[t][1];
    const c = simple([x.cuisine, x.nom].join(' '));
    return /ramen|japon|sushi|nouille|noodle|coree|korean|chinois|chinese|vietnam|thai/.test(c)
      ? /ramen|soba|udon|nouille|noodle|pho|coree|korean|chinois|chinese|vietnam|thai/.test(c)
        ? 'ramen'
        : 'sushi'
      : /pizz/.test(c)
        ? 'pizza'
        : /burger|americain|american|smash/.test(c)
          ? 'burger'
          : /persan|persian|maroc|moroc|liban|leban|orient|tajine|tagine|couscous|indien|indian|turc/.test(c)
            ? 'tajine'
            : /brunch|crepe|pancake/.test(c)
              ? 'brunch'
              : /patisserie|brioche/.test(c)
                ? 'cafe'
                : /bistro|brasserie|francais|french|steak/.test(c)
                  ? 'bistrot'
                  : /tapas|partager|sharing|mezze|epicerie|charcuterie/.test(c)
                    ? 'partage'
                    : /gastro|etoile|michelin|potager/.test(c)
                      ? 'gourmet'
                      : 'table';
  };
  const vignL = (x) => {
    if (photos(x).length) return el('img', { className: 'vue', src: IMG(mini(x, couv(x))), alt: '' });
    const v = icone(sceneL(x));
    v.setAttribute('class', 'vue');
    return v;
  };

  const sansAn = (d) => jour(d).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' });

  async function garder(w, k) {
    if (!moi) return;
    const i = w.idees[k],
      re = i.genre === 'resto',
      id = `pv-${w.id}-${k}`,
      c = re ? 'restos' : 'envies',
      base = { avec: w.avec || '', lien: https(i.lien), cree: Date.now(), par: monNom };
    const x = re
      ? {
          ...base,
          nom: i.nom,
          cuisine: i.cuisine || '',
          lieu: i.lieu || '',
          infos: i.detail || '',
          type: 'resto',
          etat: 'envie',
          date: '',
          mot: '',
          tente: true,
        }
      : {
          ...base,
          titre: i.titre || 'découvrait ' + i.nom,
          court: i.nom,
          humeur: 'sortie',
          date: i.date || '',
          heure: i.heure || '',
          detail:
            [i.lieu, jour(i.date) || !jour(i.fin) ? '' : "Jusqu'au " + sansAn(i.fin), i.detail]
              .filter(Boolean)
              .map((t) => t.replace(/\.$/, ''))
              .join('. ') + '.',
          reserve: '',
        };
    if (!(await sauver(c, id, x))) return;
    const marque = (v) => {
        const a = D.pourvous.find((q) => q.id === w.id) || w;
        return sauver('pourvous', w.id, { ...sans(a), idees: a.idees.map((q, n) => (n === k ? { ...q, pris: v } : q)) });
      },
      co = 'coeurs/' + id + '--' + moi;
    await ecrire(() => db.doc(co).set({ envie: id, qui: moi, quand: Date.now() }));
    await marque(true);
    toast(re ? 'Ajouté à vos lieux à tester.' : x.date ? 'À décider ensemble, dans À venir.' : 'Ajouté à vos envies.', async () => {
      await ecrire(() => db.doc(c + '/' + id).delete());
      await ecrire(() => db.doc(co).delete());
      await marque(false);
    });
  }
  function pourVous() {
    if (QUI === 'tout') $('pv').hidden = true;
    else pourVousG();
  }

  // Hauteur de la liste avant d'ouvrir une fiche : « Retour » ramène au même endroit
  let hautL = 0;
  function voirVoyage(id) {
    hautL = vue === 'voyages' ? scrollY : 0;
    aller('voyages');
    voyOuv = id;
    prepOuv = false;
    voyages();
    scrollTo(0, 0);
    ouvertD();
  }
  function voyages() {
    const l = D.voyages
        .filter((q) => !q.fini)
        .sort(
          (a, b) =>
            (a.cote ? 1 : 0) - (b.cote ? 1 : 0) ||
            (a.depart ? 0 : 1) - (b.depart ? 0 : 1) ||
            (a.depart < b.depart ? -1 : a.depart > b.depart ? 1 : 0) ||
            (a.ordre || 99) - (b.ordre || 99),
        ),
      v = l.find((q) => q.id === voyOuv);
    $('vTete').hidden = !!v;
    if (v) return $('lVoyages').replaceChildren(pageVoyage(v));
    const vus = l.filter((q) => !q.cote),
      cotes = l.filter((q) => q.cote),
      une = vus[0],
      qd = (q) => (jour(q.depart) ? quandV(q) + (reste(q.depart) > 0 ? ', ' + dans(reste(q.depart)).toLowerCase() : '') : '');
    const carte = (q, g) =>
      el(
        'button',
        { className: 'vc' + (g ? ' une' : ''), onclick: () => voirVoyage(q.id) },
        paysage(q.nom),
        el('span', {}, ...etq(q), el('strong', { textContent: q.nom }), qd(q) || (g ? 'Un jour' : '')),
      );
    const grille = (t, p, a) =>
      a.length
        ? [
            el('div', { className: 'sec' }, el('h3', { textContent: t }), ...(p ? [el('p', { className: 'doux', textContent: p })] : [])),
            el('div', { className: 'duo' }, ...a.map((q) => carte(q))),
          ]
        : [];
    $('lVoyages').replaceChildren(
      ...(une ? [carte(une, true)] : []),
      ...(vus.length > 1 || cotes.length
        ? [
            el(
              'div',
              { className: 'feuille rose' },
              ...grille('Et aussi', '', vus.slice(1)),
              ...grille('De côté', autre + " ne les voit pas dans l'app.", cotes),
            ),
          ]
        : []),
    );
    if (!l.length)
      $('lVoyages').append(
        el('p', {
          className: 'doux',
          style: 'margin-top:18px',
          textContent: pret.voyages ? 'Aucun voyage prévu. Ajoutez le premier.' : 'Chargement.',
        }),
      );
  }
  function carteIdee(v, x) {
    const k = 'idee-' + x.id,
      c = coeurs(k),
      h = el('button', { className: 'coeur' + (c.has(moi) ? ' moi' : ''), innerHTML: DESSIN, onclick: () => aimer(k) });
    h.setAttribute('aria-pressed', c.has(moi));
    h.setAttribute('aria-label', (c.has(moi) ? 'Retirer mon cœur : ' : 'Mettre un cœur : ') + x.texte);
    return el(
      'div',
      { className: 'idee' + (oui(v, c) ? ' deux' : '') },
      el(
        'button',
        { className: 'txt', onclick: () => ouvrir('etapes', x) },
        el('strong', { textContent: x.texte }),
        ...(x.detail ? [el('span', { className: 'doux', textContent: x.detail })] : []),
        ...pastille(v, c),
      ),
      h,
    );
  }
  function pageVoyage(v) {
    const et = D.etapes.filter((x) => x.voyage === v.id).sort((a, b) => (a.ordre || 99) - (b.ordre || 99)),
      de = (t) => et.filter((x) => x.type === t),
      A = [];
    if (https(v.lien)) A.push(el('a', { textContent: 'Voir le site', href: v.lien, target: '_blank', rel: 'noopener' }));

    if (monNom && !grp(v))
      A.push(
        el('button', {
          className: v.cote ? 'fort' : '',
          textContent: v.cote ? 'Montrer à ' + autre : 'Mettre de côté',
          async onclick() {
            if (
              await sauver('voyages', v.id, {
                ...sans(v),
                cote: v.cote ? '' : monNom,
                ...(v.cote ? { montre: Date.now(), par: monNom } : {}),
              })
            )
              toast(v.cote ? autre + ' peut maintenant voir ce voyage.' : "Mis de côté. Toi seul le vois dans l'app.", () =>
                sauver('voyages', v.id, sans(v)),
              );
          },
        }),
      );
    const coche = (x) => {
      const i = el('input', {
        type: 'checkbox',
        checked: !!x.ok,
        async onchange() {
          if (!(await sauver('etapes', x.id, { ...sans(x), ok: this.checked }))) this.checked = !this.checked;
        },
      });
      i.setAttribute('aria-label', x.texte);
      return el(
        'div',
        { className: 'pas' + (x.ok ? ' ok' : '') },
        i,
        el(
          'button',
          { onclick: () => ouvrir('etapes', x) },
          x.texte,
          ...(x.detail ? [el('span', { className: 'doux', textContent: x.detail })] : []),
        ),
      );
    };
    const plus = (t, q) => el('button', { className: 'petit', textContent: t, onclick: () => ouvrir('etapes', { voyage: v.id, type: q }) }),
      prep = el(
        'details',
        {
          open: prepOuv,
          ontoggle() {
            prepOuv = this.open;
          },
        },
        el('summary', { textContent: 'Préparatifs' }),
        el('h4', { textContent: 'À réserver' }),
        ...de('resa').map(coche),
        plus('Ajouter', 'resa'),
        el('h4', { textContent: 'Dans la valise' }),
        ...de('valise').map(coche),
        plus('Ajouter', 'valise'),
      );
    return el(
      'div',
      { className: 'vp' },
      el(
        'div',
        { className: 'rang entre' },
        el('button', { textContent: 'Retour', onclick: retourD }),
        ...(estInvite(v) ? [] : [el('button', { textContent: 'Modifier', onclick: () => ouvrir('voyages', v) })]),
      ),
      paysage(v.nom),
      el('h2', { textContent: v.nom }),
      el('p', {
        style: 'margin-top:6px;font-weight:600',
        textContent: jour(v.depart) ? quandV(v) + (reste(v.depart) > 0 ? ', ' + dans(reste(v.depart)).toLowerCase() : '') : 'Un jour',
      }),
      ligneG('voyages', v),
      ...[v.lieu, v.mot, v.infos]
        .filter(Boolean)
        .map((t) => el('p', { className: t === v.mot ? '' : 'doux', textContent: t, style: 'margin-top:8px;white-space:pre-wrap' })),
      ...(jour(v.depart)
        ? []
        : [
            el(
              'div',
              { className: 'rang', style: 'margin-top:14px' },
              el('button', { className: 'fort', textContent: 'Choisir une date', onclick: () => ouvrir('voyages', v) }),
            ),
          ]),
      ...(grp(v) ? [carteComptes(v)] : []),
      el(
        'div',
        { className: 'feuille rose' },
        el('h3', { textContent: 'Nos idées là-bas' }),
        ...de('faire').map((x) => carteIdee(v, x)),
        el('button', { textContent: 'Ajouter une idée', onclick: () => ouvrir('etapes', { voyage: v.id, type: 'faire' }) }),
        prep,
        el('div', { className: 'acts' }, ...A),
      ),
      supB('voyages', v, () => voyOuv && fermerD()),
    );
  }
  const photos = (s) => (Array.isArray(s.photos) ? s.photos : s.photo ? [s.photo] : []).filter((p) => /^[\w/-]+$/.test(p));
  const bande = () => document.querySelector('#vis .bande');
  let vSouv = null,
    vPh = [];
  const vPos = () => Math.max(0, Math.min(vPh.length - 1, Math.round(bande().scrollLeft / (bande().clientWidth || 1))));
  function vEtat() {
    const k = vPos();
    netteV(k);
    const x = D.souvenirs.find((q) => q.id === vSouv);
    $('vCompte').textContent = `${k + 1} sur ${vPh.length}`;
    const c = !!x && couv(x) === vPh[k];
    $('vCouv').textContent = c ? 'Photo de couverture' : 'Mettre en couverture';
    $('vCouv').disabled = c;
    const inv = estInvite(x);
    $('vCouv').hidden = inv;
    $('vSup').hidden = inv && !String(vPh[k]).startsWith(A.S.moi.id + '/');
  }
  bande().onscroll = () => vEtat();
  $('vCouv').onclick = async () => {
    const x = D.souvenirs.find((q) => q.id === vSouv);
    if (x && (await sauver('souvenirs', x.id, { ...sans(x), couv: vPh[vPos()] }))) $('vCouv').textContent = 'Photo de couverture';
  };
  function netteV(k) {
    const x = D.souvenirs.find((q) => q.id === vSouv) || {};
    [...bande().children].forEach((i, n) => {
      const p = vPh[n],
        m = mini(x, p);
      if (m === p) return;
      if (Math.abs(n - k) < 2) {
        if (i.hd) return;
        i.hd = true;
        const h = new Image();
        h.src = IMG(p);
        h.decode()
          .then(() => {
            if (i.hd) i.src = h.src;
          })
          .catch(() => {
            i.hd = false;
          });
      } else if (i.hd && Math.abs(n - k) > 3) {
        i.hd = false;
        i.src = IMG(m);
      }
    });
  }
  function voir(ph, k, id) {
    vSouv = id;
    vPh = ph;
    const xV = D.souvenirs.find((q) => q.id === id) || {};
    bande().replaceChildren(...ph.map((p, i) => el('img', { src: IMG(mini(xV, p)), alt: `Photo ${i + 1} sur ${ph.length}` })));
    $('vPrec').hidden = $('vSuiv').hidden = ph.length < 2;
    $('vis').showModal();
    bande().scrollLeft = k * bande().clientWidth;
    vEtat();
  }
  const glisse = (n) =>
    bande().scrollBy({
      left: n * bande().clientWidth,
      behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth',
    });
  $('vPrec').onclick = () => glisse(-1);
  $('vSuiv').onclick = () => glisse(1);
  $('vFin').onclick = () => $('vis').close();
  $('vis').onkeydown = (e) => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) {
      e.preventDefault();
      glisse(n);
    }
  };
  function gerer() {
    const z = $('gere');
    if (!z) return;
    z.replaceChildren(
      ...photos(forme.d).map((p, k) => {
        const b = el(
          'button',
          {
            type: 'button',
            onclick() {
              forme.d = { ...forme.d, photos: photos(forme.d).filter((x) => x !== p) };
              gerer();
            },
          },
          el('img', { src: IMG(mini(forme.d, p)), alt: '' }),
          el('span', { textContent: 'Retirer' }),
        );
        b.setAttribute('aria-label', 'Retirer la photo ' + (k + 1));
        return b;
      }),
    );
  }
  const couv = (x) => {
    const p = photos(x);
    return p.includes(x.couv) ? x.couv : p[0];
  };
  const periode = (x) => {
    const a = jour(x.date),
      b = jour(x.fin);
    if (!a || !b || +b <= +a) return dit(x.date);
    const m = a.getMonth() === b.getMonth() && a.getFullYear() === b.getFullYear();
    return a.toLocaleDateString('fr-FR', m ? { day: 'numeric' } : { day: 'numeric', month: 'long' }) + ' au ' + dit(x.fin);
  };
  const nb = (n, t) => `${n} ${t}${n > 1 ? 's' : ''}`;
  const vignette = (p, alt, f) => el('button', { onclick: f }, el('img', { src: IMG(p), alt, loading: 'lazy' }));
  function souvenirs() {
    const faits = D.restos.filter((x) => x.etat === 'fait'),
      lus = [];
    // On ne redessine que si quelque chose a changé, pour que les photos ne clignotent pas
    const cle = JSON.stringify([D.souvenirs, D.phrases, faits, lus, album, sFiltre, autre, moi, !!assets, pret.souvenirs, QUI, D.depenses]);
    if (cle === sCle) return;
    sCle = cle;
    cartesRecap();
    carteLivre();
    const x = album && D.souvenirs.find((q) => q.id === album);
    if (album && !x && pret.souvenirs) album = null;
    $('album').hidden = !x;
    $('sListe').hidden = !!x;
    if (x) return pageAlbum(x);
    const tot = D.souvenirs.reduce((n, q) => n + photos(q).length, 0);
    $('sBilan').textContent = [
      D.souvenirs.length && nb(D.souvenirs.length, 'souvenir'),
      tot && nb(tot, 'photo'),
      faits.length && faits.length + (faits.length > 1 ? ' lieux' : ' lieu'),
    ]
      .filter(Boolean)
      .join(', ');
    $('sFiltres').replaceChildren(
      ...[
        ['tout', 'Tout'],
        ['photos', 'Photos'],
        ['restos', 'Lieux'],
      ].map(([k, t]) => {
        const b = el('button', {
          textContent: t,
          onclick() {
            sFiltre = k;
            souvenirs();
          },
        });
        b.setAttribute('aria-pressed', sFiltre === k);
        return b;
      }),
    );
    const L = [];
    if (sFiltre === 'tout' || sFiltre === 'photos')
      for (const q of D.souvenirs) if (sFiltre === 'tout' || photos(q).length) L.push({ d: q.date || '', q });
    if (sFiltre === 'tout' || sFiltre === 'restos') for (const q of faits) L.push({ d: q.date || '', resto: q });
    if (sFiltre === 'mots')
      for (const m of lus) {
        const c = new Date(m.cree || 0);
        L.push({ d: `${c.getFullYear()}-${String(c.getMonth() + 1).padStart(2, '0')}-${String(c.getDate()).padStart(2, '0')}`, m });
      }
    L.sort((a, b) => (a.d < b.d ? 1 : a.d > b.d ? -1 : 0));
    let mois = null;
    $('lSouvenirs').replaceChildren(
      ...L.flatMap(({ d, q, resto, m }) => {
        const j = jour(d),
          t = j ? maj(j.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })) : 'Sans date',
          h = t !== mois ? [el('h3', { className: 'mois', textContent: t })] : [];
        mois = t;
        if (m)
          return [
            ...h,
            el(
              'div',
              { className: 'phrase' },
              el('b', {
                textContent:
                  (m.de === moi ? 'De toi' : 'De ' + autre) + ', le ' + j.toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }),
              }),
              m.texte,
            ),
          ];
        if (resto)
          return [
            ...h,
            el(
              'button',
              {
                className: 'souv',
                onclick() {
                  rEtat = 'fait';
                  restos();
                  aller('restos');
                },
              },
              vignL(resto),
              el(
                'span',
                {},
                ...etq(resto),
                el('strong', { textContent: resto.nom }),
                el('span', { className: 'doux', textContent: [dit(d), resto.cuisine].filter(Boolean).join(' · ') }),
                ...(resto.mot ? [el('span', { className: 'deb', textContent: resto.mot })] : []),
              ),
            ),
          ];
        const p = photos(q);
        if (sFiltre === 'photos')
          return [
            ...h,
            ...etq(q),
            el('p', { className: 'doux', textContent: q.titre + ', ' + nb(p.length, 'photo'), style: 'margin:0 0 8px' }),
            el(
              'div',
              { className: 'grille', style: 'margin-bottom:16px' },
              ...p.map((f, k) => vignette(mini(q, f), `${q.titre}, photo ${k + 1}`, () => voir(p, k, q.id))),
            ),
          ];
        const n = D.phrases.filter((f) => f.souv === q.id).length;
        return [
          ...h,
          el(
            'button',
            {
              className: 'souv',
              onclick() {
                hautL = scrollY;
                album = q.id;
                souvenirs();
                scrollTo(0, 0);
                ouvertD();
              },
            },
            p.length ? el('img', { src: IMG(mini(q, couv(q))), alt: '', loading: 'lazy', decoding: 'async' }) : dessinSouv(q),
            el(
              'span',
              {},
              ...etq(q),
              el('strong', { textContent: q.titre }),
              el('span', { className: 'doux', textContent: periode(q) }),
              el('span', {
                className: 'doux',
                textContent: [p.length && nb(p.length, 'photo'), n && nb(n, 'phrase')].filter(Boolean).join(', '),
              }),
              ...(q.mot ? [el('span', { className: 'deb', textContent: q.mot })] : []),
            ),
          ),
        ];
      }),
    );
    if (sFiltre === 'photos' && assets && pret.souvenirs)
      $('lSouvenirs').prepend(
        el('button', { className: 'ajph', id: 'gPlus', textContent: 'Ajouter des photos', onclick: () => $('aPhotos').click() }),
      );
    if (!L.length)
      $('lSouvenirs').append(
        el('p', {
          className: 'doux',
          style: 'margin-top:18px',
          textContent: !pret.souvenirs
            ? 'Chargement.'
            : {
                tout: 'Vos sorties passées arriveront ici.',
                photos: 'Pas encore de photo.',
                restos: 'Vos lieux déjà faits arriveront ici.',
                mots: 'Vos petits mots arriveront ici une fois lus.',
              }[sFiltre],
        }),
      );
  }
  // ---- Récap du mois et de l'année : rien à remplir, tout vient des souvenirs et des restos déjà faits
  const DEST =
    `berlin|Allemagne|Europe|52.52|13.4;tenerife|Espagne|Europe|28.29|-16.63;canaries|Espagne|Europe|28.1|-15.4;suisse|Suisse|Europe|46.95|7.45;thoune|Suisse|Europe|46.76|7.63;montreux|Suisse|Europe|46.43|6.91;geneve|Suisse|Europe|46.2|6.14;zurich|Suisse|Europe|47.37|8.54;norvege|Norvège|Europe|59.91|10.75;oslo|Norvège|Europe|59.91|10.75;bergen|Norvège|Europe|60.39|5.32;tromso|Norvège|Europe|69.65|18.96;lofoten|Norvège|Europe|68.2|14.4;finlande|Finlande|Europe|60.17|24.94;helsinki|Finlande|Europe|60.17|24.94;laponie|Finlande|Europe|66.5|25.73;argentine|Argentine|Amérique du Sud|-34.6|-58.38;buenos aires|Argentine|Amérique du Sud|-34.6|-58.38;patagonie|Argentine|Amérique du Sud|-50.34|-72.26;bolivie|Bolivie|Amérique du Sud|-16.5|-68.15;lyon|France|Europe|45.76|4.84;marseille|France|Europe|43.3|5.37;bordeaux|France|Europe|44.84|-.58;nice|France|Europe|43.7|7.27;lille|France|Europe|50.63|3.06;nantes|France|Europe|47.22|-1.55;strasbourg|France|Europe|48.57|7.75;toulouse|France|Europe|43.6|1.44;biarritz|France|Europe|43.48|-1.56;annecy|France|Europe|45.9|6.13;chamonix|France|Europe|45.92|6.87;bretagne|France|Europe|48.12|-1.68;normandie|France|Europe|49.18|-.37;deauville|France|Europe|49.36|.07;etretat|France|Europe|49.71|.2;corse|France|Europe|41.93|8.74;londres|Royaume-Uni|Europe|51.51|-.13;edimbourg|Royaume-Uni|Europe|55.95|-3.19;ecosse|Royaume-Uni|Europe|55.95|-3.19;dublin|Irlande|Europe|53.35|-6.26;irlande|Irlande|Europe|53.35|-6.26;islande|Islande|Europe|64.15|-21.94;lisbonne|Portugal|Europe|38.72|-9.14;porto|Portugal|Europe|41.15|-8.61;madrid|Espagne|Europe|40.42|-3.7;barcelone|Espagne|Europe|41.39|2.17;seville|Espagne|Europe|37.39|-5.98;rome|Italie|Europe|41.9|12.5;milan|Italie|Europe|45.46|9.19;venise|Italie|Europe|45.44|12.32;florence|Italie|Europe|43.77|11.26;naples|Italie|Europe|40.85|14.27;sicile|Italie|Europe|38.12|13.36;amsterdam|Pays-Bas|Europe|52.37|4.9;bruxelles|Belgique|Europe|50.85|4.35;bruges|Belgique|Europe|51.21|3.22;copenhague|Danemark|Europe|55.68|12.57;stockholm|Suède|Europe|59.33|18.07;vienne|Autriche|Europe|48.21|16.37;prague|Tchéquie|Europe|50.08|14.44;budapest|Hongrie|Europe|47.5|19.04;athenes|Grèce|Europe|37.98|23.73;grece|Grèce|Europe|37.98|23.73;essen|Allemagne|Europe|51.49|7.04;hambourg|Allemagne|Europe|53.55|9.99;munich|Allemagne|Europe|48.14|11.58;istanbul|Turquie|Europe|41.01|28.98;marrakech|Maroc|Afrique|31.63|-7.99;maroc|Maroc|Afrique|31.63|-7.99;tokyo|Japon|Asie|35.68|139.69;japon|Japon|Asie|35.68|139.69;kyoto|Japon|Asie|35.01|135.77;new york|États-Unis|Amérique du Nord|40.71|-74.01;montreal|Canada|Amérique du Nord|45.5|-73.57;canada|Canada|Amérique du Nord|45.5|-73.57;mexique|Mexique|Amérique du Nord|19.43|-99.13;thailande|Thaïlande|Asie|13.76|100.5;bali|Indonésie|Asie|-8.41|115.19`
      .split(';')
      .map((l) => {
        const [n, p, c, a, o] = l.split('|');
        return { q: new RegExp('\\b' + n + '\\b'), pays: p, cont: c, lat: +a, lon: +o };
      });
  const dure = (q) => (jour(q.fin) && q.fin > q.date ? Math.round((jour(q.fin) - jour(q.date)) / 864e5) + 1 : 1);
  // Un voyage : une destination connue dans le titre, sauf si c'est un spectacle, une expo ou une soirée d'un jour
  function ailleurs(q) {
    const t = simple(q.titre),
      d = DEST.filter((x) => x.q.test(t));
    if (d.length && (dure(q) > 1 || ['', 'nature', 'detente'].includes(genreDe(q.titre)))) return d;
    const g = q.geo;
    return g && g.pays && Number.isFinite(g.lat) && Number.isFinite(g.lon) ? [g] : null;
  }
  const kmParis = (p) => {
    const r = Math.PI / 180,
      a = Math.sin(((p.lat - 48.857) * r) / 2) ** 2 + Math.cos(48.857 * r) * Math.cos(p.lat * r) * Math.sin(((p.lon - 2.352) * r) / 2) ** 2;
    return 12742 * Math.asin(Math.sqrt(a));
  };
  const dansP = (p) => (x) => !!jour(x.date) && x.date.startsWith(p) && reste(x.date) <= 0,
    parDate = (a, b) => (a.date < b.date ? -1 : 1);
  const bilan = (p) => ({
    S: D.souvenirs.filter(dansP(p)).sort(parDate),
    R: D.restos.filter((x) => x.etat === 'fait' && dansP(p)(x)).sort(parDate),
  });
  const TEINTES = {
    nuit: ['#271020', '#fdeae5'],
    mer: ['#1f767b', '#ffffff'],
    rose: ['#fde6e1', '#3a1230'],
    prune: ['#6a2350', '#fdeae5'],
    jaune: ['#ffc83a', '#3a1230'],
  };
  const teinte = (e, k) => {
    e.style.setProperty('--f', TEINTES[k][0]);
    e.style.setProperty('--e', TEINTES[k][1]);
    return e;
  };
  const image = (d, c) => {
    const v = el('div', { className: c || '' });
    v.innerHTML = '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + d + '</svg>';
    return v;
  };
  const nomP = (p) =>
    p.length === 4 ? p : maj(new Date(+p.slice(0, 4), +p.slice(5) - 1, 1).toLocaleDateString('fr-FR', { month: 'long' }));
  function cartesRecap() {
    const dates = [...D.souvenirs, ...D.restos.filter((x) => x.etat === 'fait')]
        .filter((x) => jour(x.date) && reste(x.date) <= 0)
        .map((x) => x.date),
      compte = (n) => {
        const m = {};
        for (const d of dates) {
          const k = d.slice(0, n);
          m[k] = (m[k] || 0) + 1;
        }
        return m;
      },
      an = compte(4),
      mo = compte(7);
    const L = [
        ...Object.keys(an)
          .filter((k) => an[k] > 2)
          .sort()
          .reverse()
          .slice(0, 2),
        ...Object.keys(mo)
          .filter((k) => mo[k] > 1)
          .sort()
          .reverse()
          .slice(0, 12),
      ],
      T = ['prune', 'rose', 'jaune', 'mer'];
    let i = 0;
    $('recaps').replaceChildren(
      ...L.map((p) => {
        const a = p.length === 4,
          b = bilan(p),
          q = [...b.S].reverse().find((x) => ailleurs(x)) || b.S.at(-1),
          n = b.S.length + b.R.length,
          c = teinte(el('button', { className: 'rc' + (a ? ' an' : ''), onclick: () => ouvrirRecap(p) }), a ? 'mer' : T[i++ % 4]);
        const im = a ? image(PAYS[0][1]).firstChild : q ? dessinSouv(q) : image(SCENES.table).firstChild;
        c.append(
          el('span', {}, el('strong', { textContent: nomP(p) }), a ? `Votre année${ens()}, ${nb(n, 'moment')}` : nb(n, 'moment')),
          im,
        );
        c.setAttribute('aria-label', 'Récap ' + nomP(p));
        return c;
      }),
    );
  }
  let rcL = [],
    rcI = 0,
    rcRaf = 0;
  function pagesRecap(p) {
    const { S, R } = bilan(p),
      V = S.map((q) => ({ q, d: ailleurs(q) })).filter((x) => x.d),
      reste1 = S.filter((q) => !V.some((v) => v.q === q)),
      g = (q) => genreDe(q.titre) || genreDe([q.lieu, q.infos].join(' ')),
      de = (...k) => reste1.filter((q) => k.includes(g(q)));
    const clubs = R.filter((q) => typeL(q) === 'club'),
      danse = [...de('club'), ...clubs.map((q) => ({ titre: q.nom }))],
      tables = R.filter((q) => ['resto', 'bar', 'cafe'].includes(typeL(q))),
      vu = [...de('scene', 'expo'), ...R.filter((q) => !tables.includes(q) && !clubs.includes(q)).map((q) => ({ titre: q.nom }))],
      air = de('nature', 'detente'),
      ph = S.flatMap(photos),
      km = Math.round(V.reduce((n, x) => n + 2 * Math.max(...x.d.map(kmParis)), 0) / 10) * 10,
      pays = [...new Set(V.flatMap((x) => x.d.map((y) => y.pays)))],
      cont = [...new Set(V.flatMap((x) => x.d.map((y) => y.cont)))],
      jv = V.reduce((n, x) => n + dure(x.q), 0),
      N = S.length + R.length;
    const noms1 = (l) => l.slice(0, 4).join(', ') + (l.length > 4 ? ` et ${nb(l.length - 4, 'autre')}` : ''),
      pl = (n, a, b) => (n > 1 ? b : a),
      L = [],
      an = p.length === 4,
      som = [];
    const page = (f, n, t, l, d) => {
      L.push({ f, n, t, l, d });
    };
    L.push({ f: 'nuit', titre: an ? p : nomP(p), t: (an ? 'Votre année' : 'Votre mois') + ens(), d: PAYS[0][1] });
    page('mer', N, pl(N, 'moment', 'moments') + ens(), noms1([...S.map((q) => q.titre), ...R.map((q) => q.nom)]), SCENES.detente);
    if (tables.length) {
      page(
        'rose',
        tables.length,
        pl(tables.length, 'nouvelle table', 'nouvelles tables'),
        noms1(tables.map((q) => q.nom)),
        SCENES.table.replace(/<g transform.*?<\/g>/g, ''),
      );
      som.push([tables.length, pl(tables.length, 'resto', 'restos')]);
    }
    if (danse.length) {
      page('prune', danse.length, pl(danse.length, 'nuit à danser', 'nuits à danser'), noms1(danse.map((q) => q.titre)), SCENES.club);
      som.push([danse.length, pl(danse.length, 'nuit à danser', 'nuits à danser')]);
    }
    if (vu.length) {
      page(
        'jaune',
        vu.length,
        pl(vu.length, 'découverte', 'découvertes'),
        noms1(vu.map((q) => q.titre)),
        g(vu.at(-1)) === 'scene' ? SCENES.scene : SCENES.expo,
      );
      som.push([vu.length, pl(vu.length, 'découverte', 'découvertes')]);
    }
    if (air.length) {
      page(
        'rose',
        air.length,
        pl(air.length, 'échappée pour souffler', 'échappées pour souffler'),
        noms1(air.map((q) => q.titre)),
        g(air.at(-1)) === 'nature' ? SCENES.nature : SCENES.detente,
      );
      som.push([air.length, pl(air.length, 'échappée', 'échappées')]);
    }
    if (V.length) {
      const loin = [...V].sort((a, b) => Math.max(...b.d.map(kmParis)) - Math.max(...a.d.map(kmParis)))[0].q;
      page(
        'mer',
        km,
        "km aller-retour, à vol d'oiseau",
        [
          noms1(V.map((x) => x.q.titre)),
          [nb(pays.length, 'pays').replace('payss', 'pays'), nb(cont.length, 'continent'), nb(jv, 'jour') + ' ailleurs'].join(', '),
        ].join('\n'),
        (PAYS.find(([q]) => q.test(loin.titre)) || PAYS.at(-1))[1],
      );
      som.push([km.toLocaleString('fr-FR'), 'km, ' + (pays.length > 1 ? pays.length + ' pays' : pays[0])]);
    }
    if (ph.length) {
      L.push({ f: 'nuit', n: ph.length, t: pl(ph.length, 'photo gardée', 'photos gardées'), ph });
      som.push([ph.length, pl(ph.length, 'photo', 'photos')]);
    }
    L.push({
      f: 'prune',
      fin: true,
      t: (an ? 'Votre ' + p : nomP(p)) + ens(),
      som: [[N, pl(N, 'moment', 'moments') + ens()], ...som],
      p,
      photos: [
        ...new Set([
          ...S.filter((q) => photos(q).length)
            .reverse()
            .map(couv),
          ...ph,
        ]),
      ].slice(0, 8),
      d: V.length ? (PAYS.find(([q]) => q.test(V.at(-1).q.titre)) || PAYS[0])[1] : S.length ? dessinSouv(S.at(-1)).innerHTML : SCENES.table,
    });
    return L;
  }
  // Carte à partager : une image au format story, dessinée dans le téléphone. Rien n'est envoyé tant que tu ne partages pas.
  let telech = null,
    cartePh = -1;
  const IMGS = {},
    precharge = (d) =>
      Promise.all(
        [...String(d || '').matchAll(/href="([^"]+)"/g)].map(async ([, u]) => {
          if (IMGS[u]) return;
          const i = new Image();
          i.src = u;
          try {
            await i.decode();
            IMGS[u] = i;
          } catch {}
        }),
      );
  function peindre(c, noeud) {
    for (const n of noeud.children) {
      const g = (k) => n.getAttribute(k),
        t = n.localName;
      c.save();
      if (t === 'image') {
        const i = IMGS[g('href')];
        if (i) c.drawImage(i, +g('x'), +g('y'), +g('width'), +g('height'));
        c.restore();
        continue;
      }
      if (t === 'g') {
        const m = /translate\((-?[\d.]+)/.exec(g('transform') || '');
        if (m) c.translate(+m[1], 0);
        peindre(c, n);
        c.restore();
        continue;
      }
      const p = new Path2D();
      if (t === 'rect') p.rect(+(g('x') || 0), +(g('y') || 0), +g('width'), +g('height'));
      else if (t === 'circle') p.arc(+g('cx'), +g('cy'), +g('r'), 0, 7);
      else if (t === 'path') p.addPath(new Path2D(g('d')));
      const f = g('fill');
      if (f && f !== 'none') {
        c.fillStyle = f;
        c.fill(p);
      }
      if (g('stroke')) {
        c.strokeStyle = g('stroke');
        c.lineWidth = +g('stroke-width') || 1;
        c.stroke(p);
      }
      c.restore();
    }
  }
  async function dessinerCarte(x, photo) {
    await precharge(x.d);
    const L = 1080,
      H = 1920,
      HH = 800,
      v = el('canvas', { width: L, height: H }),
      c = v.getContext('2d');
    await Promise.all(
      ['700 200px Gabarito', '600 40px Gabarito', '500 40px Figtree'].map((f) => document.fonts.load(f, '2026 é').catch(() => {})),
    );
    c.fillStyle = '#271020';
    c.fillRect(0, 0, L, H);
    c.save();
    c.beginPath();
    c.roundRect(0, -100, L, HH + 100, 90);
    c.clip();
    let ok = false;
    if (photo)
      try {
        const i = new Image();
        i.crossOrigin = 'anonymous';
        i.src = IMG(photo);
        await i.decode();
        const k = Math.max(L / i.naturalWidth, HH / i.naturalHeight),
          w = i.naturalWidth * k,
          h = i.naturalHeight * k;
        c.drawImage(i, (L - w) / 2, (HH - h) * 0.35, w, h);
        ok = true;
      } catch {}
    if (!ok) {
      const k = Math.max(HH / 300, L / 400);
      c.translate((L - 400 * k) / 2, (HH - 300 * k) / 2);
      c.scale(k, k);
      peindre(c, image(x.d).firstChild);
    }
    c.restore();
    const T = (t, px, py, f, col, al) => {
        c.font = f;
        c.fillStyle = col;
        c.textAlign = al || 'left';
        c.fillText(t, px, py);
      },
      tient = (t, max, px, poids, fam) => {
        do {
          c.font = `${poids} ${px}px ${fam}`;
          px -= 2;
        } while (c.measureText(t).width > max && px > 24);
        return c.font;
      };
    c.textBaseline = 'alphabetic';
    const G = 'Gabarito, sans-serif',
      B = 'Figtree, sans-serif',
      gr = x.p.length === 4 ? x.p : nomP(x.p);
    T(gr, 72, 1010, tient(gr, 936, x.p.length === 4 ? 230 : 170, 700, G), '#fdeae5');
    T((x.p.length === 4 ? 'Notre année' : 'Notre mois') + ens(), 78, 1082, `600 50px ${G}`, '#f3a9b4');
    const S = x.som.slice(0, 6),
      li = Math.ceil(S.length / 2),
      pas = li > 2 ? 212 : 250;
    let y = 1240 + (li < 3 ? 30 : 0);
    S.forEach(([n, t], k) => {
      const px = k % 2 ? 566 : 78,
        py = y + Math.floor(k / 2) * pas;
      T(String(n), px - 4, py, tient(String(n), 430, 128, 700, G), '#ffc83a');
      T(t, px, py + 54, tient(t, 430, 38, 500, B), '#fdeae5');
    });
    T(noms(), 78, 1846, `600 ${QUI !== 'deux' ? 34 : 40}px ${G}`, '#fdeae5');
    T('Et si on…', L - 78, 1846, `600 40px ${G}`, '#d3a9bf', 'right');
    return v;
  }
  // Carte d'une sortie, d'un lieu ou d'un voyage, à envoyer. Elle aussi est dessinée dans le téléphone.
  const PIED = location.host + location.pathname.replace(/index\.html$/, '').replace(/\/$/, ''),
    texteEnvoi = (o) => [o.msg, lienDe(o)].join('\n\n');
  async function dessinerEnvoi(o) {
    await precharge(o.d);
    const L = 1080,
      M = 72,
      HH = o.lignes ? 0 : 680,
      c0 = el('canvas').getContext('2d'),
      G = 'Gabarito, sans-serif',
      B = 'Figtree, sans-serif',
      O = [];
    let y = HH + (o.lignes ? 0 : 96);
    await Promise.all(
      ['700 90px Gabarito', '600 40px Gabarito', '500 40px Figtree', '600 40px Figtree'].map((f) =>
        document.fonts.load(f, '2026 é').catch(() => {}),
      ),
    );
    const couper = (t, f, max, n) => {
        c0.font = f;
        const l = [];
        let a = '';
        for (const m of String(t).split(/\s+/)) {
          const b = a ? a + ' ' + m : m;
          if (a && c0.measureText(b).width > max) {
            l.push(a);
            a = m;
          } else a = b;
        }
        l.push(a);
        if (l.length > n) {
          l.length = n;
          l[n - 1] += '…';
        }
        return l.map((x) => {
          while (x.length > 2 && c0.measureText(x).width > max) x = x.slice(0, -2) + '…';
          return x;
        });
      },
      bloc = (t, f, col, pas, n, max = L - 2 * M) => {
        for (const l of couper(t, f, max, n)) {
          const py = y;
          O.push((c) => {
            c.font = f;
            c.fillStyle = col;
            c.fillText(l, M, py);
          });
          y += pas;
        }
      };
    if (o.lignes) {
      y = 110;
      bloc(o.haut, `500 40px ${B}`, '#5a3010', 50, 1);
      y += 40;
      bloc(o.nom, `700 84px ${G}`, '#3a1230', 90, 2);
      if (o.quand) bloc(o.quand, `500 40px ${B}`, '#3a1230', 50, 1);
      const bas = y + 10;
      O.unshift((c) => {
        c.fillStyle = '#ffc83a';
        c.beginPath();
        c.roundRect(0, -100, L, bas + 100, 80);
        c.fill();
      });
      y = bas + 50;
      const l = o.lignes.slice(0, 8),
        h = 132,
        d = y;
      O.push((c) => {
        c.fillStyle = '#fbece7';
        c.beginPath();
        c.roundRect(M - 24, d, L - 2 * M + 48, l.length * h, 44);
        c.fill();
      });
      l.forEach((x, k) => {
        const cy = d + k * h + h / 2;
        O.push((c) => {
          if (k) {
            c.fillStyle = '#f0ddd7';
            c.fillRect(M, d + k * h, L - 2 * M, 2);
          }
          [x.vers, x.de].forEach((q, n) => {
            const cx = M + 36 + (n ? 0 : 52);
            c.fillStyle = '#fbece7';
            c.beginPath();
            c.arc(cx, cy, 42, 0, 7);
            c.fill();
            c.fillStyle = q.b;
            c.beginPath();
            c.arc(cx, cy, 36, 0, 7);
            c.fill();
            c.fillStyle = q.c;
            c.textAlign = 'center';
            c.font = `700 38px ${G}`;
            c.fillText([...q.nom][0].toUpperCase(), cx, cy + 13);
            c.textAlign = 'left';
          });
          c.font = `700 46px ${G}`;
          c.textAlign = 'right';
          c.fillStyle = '#2d0f26';
          c.fillText(x.m, L - M, cy + 15);
          const w = c.measureText(x.m).width;
          c.textAlign = 'left';
          c.font = `600 40px ${B}`;
          let t = x.t;
          const mx = L - 2 * M - 190 - w;
          while (t.length > 2 && c.measureText(t).width > mx) t = t.slice(0, -2) + '…';
          c.fillText(t, M + 152, cy + 14);
        });
      });
      y = d + l.length * h + 20;
    } else {
      if (o.haut) bloc(o.haut, `500 40px ${B}`, '#6f5165', 46, 1);
      y += 44;
      const long = String(o.nom).length;
      bloc(o.nom, `700 ${long > 34 ? 70 : 88}px ${G}`, '#2d0f26', long > 34 ? 78 : 94, 3);
      if (o.quand) {
        const f = `600 40px ${B}`,
          t = couper(o.quand, f, L - 2 * M - 72, 1)[0],
          py = y - 40,
          w = c0.measureText(t).width;
        O.push((c) => {
          c.fillStyle = '#3a1230';
          c.beginPath();
          c.roundRect(M, py, w + 72, 84, 42);
          c.fill();
          c.fillStyle = '#fff';
          c.font = f;
          c.fillText(t, M + 36, py + 56);
        });
        y += 104;
      }
      if (o.ou) {
        bloc(o.ou, `600 40px ${B}`, '#2d0f26', 54, 2);
        y += 6;
      }
      if (o.infos) bloc(o.infos, `500 38px ${B}`, '#6f5165', 52, 3);
    }
    const H = Math.round(Math.max(y + 110, o.lignes ? 0 : 1000)),
      v = el('canvas', { width: L, height: H }),
      c = v.getContext('2d');
    c.fillStyle = '#fff9f6';
    c.fillRect(0, 0, L, H);
    if (HH) {
      c.save();
      c.beginPath();
      c.roundRect(0, -100, L, HH + 100, 80);
      c.clip();
      const k = Math.max(HH / 300, L / 400);
      c.translate((L - 400 * k) / 2, (HH - 300 * k) / 2);
      c.scale(k, k);
      peindre(c, image(o.d).firstChild);
      c.restore();
    }
    O.forEach((f) => f(c));
    c.fillStyle = '#3a1230';
    c.font = `700 42px ${G}`;
    c.fillText('Et si on…', M, H - 58);
    if (PIED) {
      c.font = `500 32px ${B}`;
      c.fillStyle = '#6f5165';
      c.textAlign = 'right';
      c.fillText(PIED, L - M, H - 58);
    }
    return v;
  }
  let tourE = 0;
  async function partager(o) {
    const n = ++tourE,
      t = texteEnvoi(o),
      nom = 'et-si-on.png',
      im = el('img', { className: 'envI', alt: [o.haut, o.nom, o.quand, o.ou].filter(Boolean).join(', ') }),
      info = $('eInfo');
    info.textContent = '';
    const part = el('button', { className: 'fort', textContent: 'Envoyer la carte', disabled: true }),
      txte = el('a', { textContent: 'Envoyer le texte sur WhatsApp', href: wa(t), target: '_blank', rel: 'noopener' }),
      enr = el('button', { textContent: "Enregistrer l'image", hidden: !telech, disabled: true });
    $('eCorps').replaceChildren(im);
    $('eActs').replaceChildren(part, txte, enr);
    $('envoi').showModal();
    $('envoi').scrollTop = 0;
    const v = await dessinerEnvoi(o);
    if (n !== tourE) return;
    im.onerror = () => {
      v.className = 'envI';
      im.replaceWith(v);
    };
    im.src = v.toDataURL('image/png');
    const blob = await new Promise((q) => v.toBlob(q, 'image/png')),
      f = new File([blob], nom, { type: 'image/png' });
    let peut = false;
    try {
      peut = !!navigator.canShare?.({ files: [f], text: t });
    } catch {}
    part.disabled = enr.disabled = false;
    part.hidden = !peut;
    if (!peut) txte.className = 'fort';
    part.onclick = async () => {
      try {
        await navigator.share({ files: [f], text: t });
      } catch (e) {
        if (e?.name === 'AbortError') return;
        part.hidden = true;
        txte.className = 'fort';
        info.textContent = "L'envoi direct est bloqué ici. Envoie le texte, ou enregistre l'image.";
      }
    };
    enr.onclick = async () => {
      try {
        await telech.save({ filename: nom, data: blob });
        info.textContent = "Image enregistrée. Tu peux l'envoyer depuis ta galerie.";
      } catch {
        info.textContent = "Pas enregistrée. Appuie longuement sur l'image pour la garder.";
      }
    };
  }
  $('eFin').onclick = () => $('envoi').close();
  $('envoi').addEventListener('click', (e) => {
    if (e.target === $('envoi')) $('envoi').close();
  });
  function pageCarte(x, z) {
    const ph = x.photos || [],
      im = el('img', { className: 'carteI', alt: `${x.t} : ${x.som.map(([n, t]) => n + ' ' + t).join(', ')}` }),
      info = el('p', { className: 'rcInfo' }),
      nom = 'et-si-on-' + x.p + '.png';
    let blob = null,
      tour = 0;
    const part = el('button', { className: 'fort', textContent: 'Partager', hidden: true }),
      enr = el('button', { textContent: "Enregistrer l'image", hidden: true }),
      mode = el('button', { hidden: !ph.length });
    const refaire = async () => {
      const n = ++tour;
      mode.textContent = cartePh < 0 ? 'Avec photo' : cartePh + 1 < ph.length ? 'Autre photo' : 'Dessin';
      const v = await dessinerCarte(x, cartePh < 0 ? null : ph[cartePh]);
      if (n !== tour) return;
      im.onerror = () => {
        v.className = 'carteI';
        im.replaceWith(v);
      };
      im.src = v.toDataURL('image/png');
      blob = await new Promise((o) => v.toBlob(o, 'image/png'));
      const f = new File([blob], nom, { type: 'image/png' });
      let peut = false;
      try {
        peut = !!navigator.canShare?.({ files: [f] });
      } catch {}
      part.hidden = !peut;
      enr.hidden = !telech;
      enr.className = peut ? '' : 'fort';
      info.textContent = peut || telech ? '' : "Appuie longuement sur l'image pour l'enregistrer ou la partager.";
    };
    const garder = async () => {
      try {
        await telech.save({ filename: nom, data: blob });
        info.textContent = "Image enregistrée. Tu peux l'envoyer depuis ta galerie.";
      } catch {
        info.textContent = "Pas enregistrée. Appuie longuement sur l'image pour la garder.";
      }
    };
    const liv = el('button', {
      textContent: 'En faire un livre',
      hidden: !livres().some((l) => l.cle === x.p),
      onclick: () => ouvrirLivre(x.p),
    });
    part.onclick = async () => {
      try {
        await navigator.share({ files: [new File([blob], nom, { type: 'image/png' })] });
      } catch (e) {
        if (e?.name === 'AbortError') return;
        part.hidden = true;
        enr.className = 'fort';
        info.textContent = telech
          ? "Le partage direct est bloqué ici. Enregistre l'image, puis envoie-la."
          : "Appuie longuement sur l'image pour la partager.";
      }
    };
    enr.onclick = garder;
    mode.onclick = () => {
      cartePh = cartePh + 1 < ph.length ? cartePh + 1 : -1;
      refaire();
    };
    z.replaceChildren(
      im,
      info,
      el(
        'div',
        { className: 'rcB carteB' },
        part,
        enr,
        liv,
        el(
          'div',
          { className: 'deuxB' },
          mode,
          el('button', {
            textContent: 'Revoir',
            onclick() {
              rcI = 0;
              pageRecap();
            },
          }),
        ),
      ),
    );
    refaire();
  }
  function ouvrirRecap(p) {
    cartePh = -1;
    rcL = pagesRecap(p);
    rcI = 0;
    $('recap').showModal();
    pageRecap();
  }
  function pageRecap() {
    const x = rcL[rcI],
      z = $('rcCorps');
    cancelAnimationFrame(rcRaf);
    teinte($('recap'), x.f);
    document.querySelector('#recap .barres').replaceChildren(...rcL.map((_, k) => el('i', { className: k <= rcI ? 'on' : '' })));
    $('rcPrec').hidden = !rcI;
    $('rcSuiv').hidden = !!x.fin;
    if (x.fin) {
      pageCarte(x, z);
      return;
    }
    if (x.titre) {
      z.replaceChildren(
        el('p', { className: 'rcT titre', textContent: x.titre }),
        el('p', { className: 'rcT', textContent: x.t }),
        image(x.d, 'rcI'),
      );
      return;
    }
    const n = el('p', { className: 'rcN' + (x.n > 999 ? ' long' : ''), textContent: x.n.toLocaleString('fr-FR') });
    z.replaceChildren(
      n,
      el('p', { className: 'rcT', textContent: x.t }),
      ...(x.l ? [el('p', { className: 'rcL', style: 'white-space:pre-line', textContent: x.l })] : []),
      x.ph ? el('div', { className: 'rcP' }, ...x.ph.slice(0, 4).map((f) => el('img', { src: IMG(f), alt: '' }))) : image(x.d, 'rcI'),
    );
    if (x.n > 9 && !matchMedia('(prefers-reduced-motion:reduce)').matches) {
      const t0 = performance.now(),
        f = (t) => {
          const k = Math.min(1, (t - t0) / 900),
            v = Math.round(x.n * (1 - (1 - k) ** 3));
          n.textContent = v.toLocaleString('fr-FR');
          if (k < 1) rcRaf = requestAnimationFrame(f);
        };
      rcRaf = requestAnimationFrame(f);
    }
  }
  const tourne = (n) => {
    const k = rcI + n;
    if (k >= 0 && k < rcL.length) {
      rcI = k;
      pageRecap();
    }
  };
  $('rcPrec').onclick = () => tourne(-1);
  $('rcSuiv').onclick = () => tourne(1);
  $('rcFin').onclick = () => $('recap').close();
  $('recap').onclose = () => cancelAnimationFrame(rcRaf);
  $('recap').onkeydown = (e) => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) {
      e.preventDefault();
      tourne(n);
    }
  };
  {
    let x0 = 0;
    $('recap').addEventListener(
      'touchstart',
      (e) => {
        x0 = e.touches[0].clientX;
      },
      { passive: true },
    );
    $('recap').addEventListener('touchend', (e) => {
      const d = e.changedTouches[0].clientX - x0;
      if (Math.abs(d) > 60) {
        e.preventDefault();
        tourne(d < 0 ? 1 : -1);
      }
    });
  }
  // Un séjour dont on ne connaît pas la destination est situé une fois, sans recherche web

  function pageAlbum(x) {
    const p = photos(x),
      a = D.phrases.filter((f) => f.souv === x.id),
      mienne = a.find((f) => f.qui === moi),
      l = [...D.souvenirs].sort((a, b) => ((a.date || '') < (b.date || '') ? -1 : 1)),
      k = l.findIndex((q) => q.id === x.id),
      va = (q, t) =>
        q
          ? [
              el('button', {
                textContent: t + q.titre,
                onclick() {
                  album = q.id;
                  souvenirs();
                  scrollTo(0, 0);
                },
              }),
            ]
          : [];
    $('album').replaceChildren(
      el(
        'div',
        { className: 'rang entre' },
        el('button', { textContent: 'Retour', onclick: retourD }),
        ...(estInvite(x) ? [] : [el('button', { textContent: 'Modifier', onclick: () => ouvrir('souvenirs', x) })]),
      ),
      ...(p.length ? [] : [dessinSouv(x)]),
      el('h2', { textContent: x.titre }),
      el('p', { className: 'doux', textContent: [periode(x), x.lieu].filter(Boolean).join(' · ') }),
      ligneG('souvenirs', x),
      ...(x.mot ? [el('p', { textContent: x.mot, style: 'margin-top:10px;white-space:pre-wrap;overflow-wrap:anywhere' })] : []),
      ...(x.infos
        ? [el('p', { className: 'doux', textContent: x.infos, style: 'margin-top:10px;white-space:pre-wrap;overflow-wrap:anywhere' })]
        : []),
      ...(https(x.lien)
        ? [
            el(
              'div',
              { className: 'rang', style: 'margin-top:14px' },
              el('a', {
                className: 'lien',
                style: 'background:var(--carte)',
                textContent: 'Voir la page',
                href: x.lien,
                target: '_blank',
                rel: 'noopener',
              }),
            ),
          ]
        : []),
      el('h3', { textContent: p.length ? nb(p.length, 'photo') : 'Photos' }),
      el(
        'div',
        { className: 'grille' },
        ...p.map((f, k) => vignette(mini(x, f), `${x.titre}, photo ${k + 1}`, () => voir(p, k, x.id))),
        ...(assets && p.length < MAXPH
          ? [el('button', { className: 'plus', id: 'aPlus', textContent: 'Ajouter des photos', onclick: () => $('aPhotos').click() })]
          : []),
      ),
      ...(grp(x) && (depensesDe(x).length || reste(x.date) > -60) ? [carteComptes(x)] : []),
      ...(livres().some((l) => l.cle === x.id)
        ? [
            el('button', {
              className: 'fort',
              style: 'margin-top:16px;width:100%;min-height:50px;border-radius:16px',
              textContent: 'En faire un livre',
              onclick: () => ouvrirLivre(x.id),
            }),
          ]
        : []),
      el(
        'div',
        { className: 'feuille rose' },
        el('h3', { textContent: "Ce qu'on en garde" }),
        ...a
          .filter((f) => f.qui !== moi)
          .map((f) => el('div', { className: 'phrase' }, el('b', { textContent: BANDE[f.qui] || autre }), f.texte)),
        ...(mienne
          ? [el('button', { className: 'phrase', onclick: () => ouvrir('phrases', mienne) }, el('b', { textContent: 'Toi' }), mienne.texte)]
          : moi
            ? [el('button', { textContent: 'Écrire ce que tu en gardes', onclick: () => ouvrir('phrases', { souv: x.id }) })]
            : []),
        el('div', { className: 'rang entre', style: 'margin-top:30px' }, ...va(l[k - 1], 'Avant : '), ...va(l[k + 1], 'Après : ')),
      ),
      supB('souvenirs', x, () => album && fermerD()),
    );
  }
  // Depuis un souvenir, les photos y vont tout de suite. Depuis la galerie, on demande lequel après les avoir choisies.
  const MAXPH = 30;
  async function deposer(id, f) {
    const place = Math.max(0, MAXPH - photos(D.souvenirs.find((q) => q.id === id) || {}).length),
      trop = f.length > place;
    f = f.slice(0, place);
    if (!f.length) return toast('Ce souvenir est plein : 30 photos au maximum.');
    const ids = [],
      minis = {},
      btn = () => $(album ? 'aPlus' : 'gPlus');
    let rate = 0;
    for (const [k, x] of f.entries()) {
      const b = btn();
      if (b) {
        b.disabled = true;
        b.textContent = f.length > 1 ? `Envoi ${k + 1} sur ${f.length}` : 'Envoi…';
      }
      try {
        const [q, m] = await envoyer(x);
        ids.push(q);
        if (m) minis[q] = m;
      } catch {
        rate++;
      }
    }
    const x = D.souvenirs.find((q) => q.id === id);
    let ok = true;
    if (x && ids.length) {
      const n = { ...sans(x), photos: [...photos(x), ...ids], minis: { ...x.minis, ...minis } };
      delete n.photo;
      ok = await A.poser('souvenirs/' + id, ids, minis).then(
        () => true,
        (e) => {
          toast(direE(e));
          return false;
        },
      );
    }
    const b = btn();
    if (b) {
      b.disabled = false;
      b.textContent = 'Ajouter des photos';
    }
    if (ok)
      toast(
        trop && !rate
          ? "30 photos au maximum : les dernières n'ont pas été ajoutées."
          : rate
            ? `${nb(ids.length, 'photo')} sur ${f.length}. Les autres ne sont pas passées, essaie en JPEG.`
            : nb(ids.length, 'photo') + (ids.length > 1 ? ' ajoutées' : ' ajoutée') + (album ? '.' : ` à « ${x?.titre} ».`),
      );
  }
  function versQuel(f) {
    const l = [...D.souvenirs].sort((a, b) => ((a.date || '') < (b.date || '') ? 1 : -1));
    fiche(
      nb(f.length, 'photo'),
      'Dans quel souvenir ?',
      [],
      [
        ...l.map((q) =>
          el(
            'button',
            {
              onclick() {
                $('fiche').close();
                deposer(q.id, f);
              },
            },
            el('span', { style: 'flex:1;min-width:0', textContent: q.titre }),
            el('span', {
              className: 'doux',
              style: 'white-space:nowrap;flex:none;padding-left:14px',
              textContent: jour(q.date)
                ? jour(q.date).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short', year: 'numeric' })
                : '',
            }),
          ),
        ),
        el('button', {
          className: 'fort',
          textContent: 'Un nouveau souvenir',
          onclick() {
            $('fiche').close();
            ouvrir('souvenirs', {});
            const t = new DataTransfer();
            f.forEach((x) => t.items.add(x));
            $('f-photo').files = t.files;
          },
        }),
      ],
    );
  }
  $('aPhotos').onchange = function () {
    const f = [...this.files];
    this.value = '';
    if (f.length) album ? deposer(album, f) : versQuel(f);
  };

  // ---- Formulaires
  const hum = { n: 'humeur', t: 'Plutôt', o: HUM };
  const F = {
    phrases: ['ce que tu en gardes', [{ n: 'texte', t: 'Ton souvenir à toi', y: 'zone', r: 1, p: 'Un détail, un fou rire, un endroit' }]],
    sorties: [
      'une sortie',
      [
        { n: 'court', t: 'Quoi ?', p: 'Concert, balade, expo', r: 1 },
        { n: 'date', t: 'Date', y: 'date' },
        { n: 'heure', t: 'Heure', p: '19 h 30' },
        { n: 'reserve', t: "C'est décidé ?", o: { '': 'Pas encore, à décider ensemble', 1: "Oui, c'est prévu" } },
        { n: 'avec', t: 'Avec qui ?', o: {} },
        { n: 'detail', t: 'Un détail (facultatif)', p: 'Où, prix, avec qui' },
        { n: 'lien', t: 'Lien (facultatif)', y: 'url', p: 'https://' },
      ],
    ],
    envies: [
      'une envie',
      [
        { n: 'titre', t: 'Et si on…', p: 'allait voir la mer', r: 1 },
        hum,
        { n: 'avec', t: 'Avec qui ?', o: {} },
        { n: 'detail', t: 'Un détail (facultatif)', p: 'Où, avec qui' },
        { n: 'lien', t: 'Lien (facultatif)', y: 'url', p: 'https://' },
      ],
    ],
    restos: [
      'un lieu',
      [
        { n: 'nom', t: 'Nom', r: 1, p: 'Le nom suffit' },
        { n: 'photo', t: 'Une photo (facultatif)', y: 'file' },
        { n: 'lieu', t: 'Ville ou quartier (si le nom est courant)', p: 'Paris 8e' },
        { n: 'etat', t: 'On y est déjà allés ?', o: { envie: 'Pas encore, à tester', fait: 'Oui' } },
        { n: 'date', t: 'Date (faite ou prévue)', y: 'date' },
        { n: 'avec', t: 'Avec qui ?', o: {} },
        { n: 'mot', t: 'Votre avis (facultatif)', y: 'zone', p: "Ce qu'on a pris, ce qu'on a aimé" },
        {
          n: 'type',
          t: "C'est",
          o: {
            '': "L'app trouve",
            resto: 'Resto',
            bar: 'Bar',
            cafe: 'Café',
            club: 'Club',
            detente: 'Spa, bien-être',
            culture: 'Expo, musée, spectacle',
            nature: 'Parc, nature',
            autre: 'Autre',
          },
          x: 1,
        },
        { n: 'cuisine', t: 'Cuisine ou genre', x: 1 },
        { n: 'infos', t: 'Infos pratiques', y: 'zone', x: 1 },
        { n: 'lien', t: 'Lien', y: 'url', p: 'https://', x: 1 },
      ],
    ],
    voyages: [
      'un voyage',
      [
        { n: 'nom', t: 'Où, ou quel festival ?', r: 1, p: 'Le nom suffit' },
        { n: 'depart', t: 'Départ', y: 'date' },
        { n: 'retour', t: 'Retour', y: 'date' },
        { n: 'avec', t: 'Avec qui ?', o: {} },
        { n: 'mot', t: 'Un mot (facultatif)', y: 'zone' },
        { n: 'lieu', t: 'Lieu', x: 1 },
        { n: 'infos', t: 'Infos pratiques', y: 'zone', x: 1 },
        { n: 'lien', t: 'Lien', y: 'url', p: 'https://', x: 1 },
      ],
    ],
    etapes: [
      'une ligne',
      [
        { n: 'texte', t: 'Quoi ?', r: 1 },
        { n: 'detail', t: 'Un détail (facultatif)', y: 'zone' },
      ],
    ],
    souvenirs: [
      'un souvenir',
      [
        { n: 'titre', t: 'Titre', r: 1 },
        { n: 'date', t: 'Date', y: 'date' },
        { n: 'fin', t: "Jusqu'au (si plusieurs jours)", y: 'date' },
        { n: 'photo', t: 'Photos (tu peux en choisir plusieurs)', y: 'file' },
        { n: 'avec', t: 'Avec qui ?', o: {} },
        { n: 'mot', t: 'Une phrase', y: 'zone' },
        { n: 'lieu', t: 'Lieu', x: 1 },
        { n: 'infos', t: 'Infos', y: 'zone', x: 1 },
        { n: 'lien', t: 'Lien', y: 'url', p: 'https://', x: 1 },
      ],
    ],
  };
  function ouvrir(c, d = {}, valeurs) {
    forme = { c, d };
    $('fTitre').textContent = c === 'phrases' ? 'Ce que tu en gardes' : (d.id ? 'Modifier ' : 'Ajouter ') + F[c][0];
    $('fErr').textContent = '';
    $('fSuppr').hidden = !d.id;
    $('fSuppr').textContent = 'Supprimer';
    delete $('fSuppr').dataset.sur;
    if (d.id) boutonS($('fSuppr'), c, d, () => $('dlg').close());
    $('champs').replaceChildren(
      ...F[c][1].map((f) => {
        let i;
        const v = valeurs?.[f.n] ?? d[f.n];
        if (f.o)
          i = el(
            'select',
            {},
            ...Object.entries(f.n === 'avec' ? choixQui() : f.o).map(([k, t]) => el('option', { value: k, textContent: t })),
          );
        else i = f.y === 'zone' ? el('textarea', { rows: 3 }) : el('input', { type: f.y || 'text' });
        i.id = 'f-' + f.n;
        if (f.p) i.placeholder = f.p;
        if (f.y === 'file') {
          i.accept = 'image/jpeg,image/png,image/webp';
          i.multiple = true;
          i.disabled = !assets;
        } else
          i.value =
            f.n === 'reserve'
              ? v
                ? '1'
                : ''
              : (v ??
                (f.n === 'genre'
                  ? pFiltre in GENRE
                    ? pFiltre
                    : 'film'
                  : f.n === 'note'
                    ? 'adore'
                    : f.n === 'avec'
                      ? estG()
                        ? QUI
                        : ''
                      : f.n === 'humeur'
                        ? humeur
                        : f.n === 'etat'
                          ? rEtat === 'envie'
                            ? 'envie'
                            : 'fait'
                          : ''));
        return el('label', {}, f.t, i);
      }),
    );
    if (d.evt && $('f-avec')) $('f-avec').parentElement.hidden = true;
    if (c === 'voyages') calendrier('depart', 'retour', true);
    if (c === 'souvenirs') calendrier('date', 'fin');
    if (c === 'souvenirs' || c === 'restos') {
      $('f-photo').parentElement.after(el('div', { id: 'gere', className: 'gere' }));
      gerer();
    }
    const plus = F[c][1].filter((f) => f.x).map((f) => $('f-' + f.n).parentElement);
    if (plus.length) {
      $('champs').append(
        el(
          'details',
          { open: !!d.id, style: 'margin-top:16px' },
          el('summary', {
            textContent: c === 'voyages' || c === 'souvenirs' ? 'Lieu, infos, lien' : 'Type, infos, lien',
            style: 'cursor:pointer;font-weight:600;padding:8px 0',
          }),
          ...plus,
        ),
      );
    }
    if (c in GENRED) dire();
    if (c === 'restos' && !d.id && !d.nom && !valeurs) rangeeL();
    if (!$('dlg').open) $('dlg').showModal();
    $('dlg').scrollTop = 0;
    if (d.id || c === 'sorties') {
      $('fTitre').tabIndex = -1;
      $('fTitre').focus();
    }
  }
  // ---- Dis-le ou écris-le. La phrase remplit les cases ici, sur le téléphone. Si l'aide en ligne est branchée, elle prend le relais pour ce qui n'est pas clair.
  const MIC =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11.5" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/></svg>';
  const SRD = window.SpeechRecognition || window.webkitSpeechRecognition;
  // Un mot entier : les lettres accentuées comptent, donc pas de \b
  const motD = (p) => new RegExp('([\\s,.;:!?(])(?:' + p + ')(?=[\\s,.;:!?)])', 'iu');
  const JOURSD = [
      'dimanche|sunday',
      'lundi|monday',
      'mardi|tuesday',
      'mercredi|wednesday',
      'jeudi|thursday',
      'vendredi|friday',
      'samedi|saturday',
    ],
    MOISD = [
      'janvier|january|jan',
      'f[ée]vrier|february|feb',
      'mars|march',
      'avril|april',
      'mai|may',
      'juin|june',
      'juillet|july',
      'ao[uû]t|august',
      'septembre|september|sept',
      'octobre|october|oct',
      'novembre|november|nov',
      'd[ée]cembre|december|dec',
    ];
  const COMMUNSD = new Set([
    'maison',
    'blanc',
    'occasion',
    'table',
    'paris',
    'mantra',
    'toit',
    'plage',
    'cinema',
    'musee',
    'parc',
    'expo',
    'concert',
    'diner',
    'soir',
    'miel',
    'bonheur',
    'peche',
    'fugue',
    'pierre',
    'rouge',
    'jour',
    'otto',
    'yen',
  ]);
  function comprendreD(s, { libre, passe } = {}) {
    let t = ' ' + s.replace(/[’]/g, "'").replace(/\s+/g, ' ').trim() + ' ';
    const r = {},
      an = new Date().getFullYear(),
      auj = isoV(new Date());
    const ote = (p, f) => {
        const m = motD(p).exec(t);
        if (!m) return false;
        if (f(m) === false) return false;
        t = t.slice(0, m.index + 1) + ' ' + t.slice(m.index + m[0].length);
        return true;
      },
      iso = (a, m, j) => {
        const d = new Date(a, m, j, 12);
        return d.getDate() === j ? isoV(d) : '';
      },
      futur = (m, j, a) => {
        if (a) return iso(a, m, j);
        const d = iso(an, m, j);
        return passe ? (d > auj ? iso(an - 1, m, j) : d) : d && d < auj ? iso(an + 1, m, j) : d;
      };
    // la date
    const M = MOISD.join('|'),
      num = (x) => MOISD.findIndex((p) => new RegExp('^(?:' + p + ')$', 'iu').test(x)),
      J = '(?:(?:' + JOURSD.join('|') + ') )?';
    // une période : « du 10 au 13 octobre »
    const per = (m1, j1, m2, j2, a) => {
      const f = futur(m2, j2, a);
      if (!f) return false;
      let d = iso(+f.slice(0, 4), m1, j1);
      if (d > f) d = iso(+f.slice(0, 4) - 1, m1, j1);
      if (!d) return false;
      r.date = d;
      r.fin = f;
    };
    ote('(?:du |le |from )?(\\d{1,2}|1er)(?: (' + M + "))? ?(?:au|to|-|–|jusqu'au) ?(\\d{1,2}|1er) (" + M + ')(?: (20\\d\\d))?', (m) =>
      per(num(m[3] || m[5]), parseInt(m[2]), num(m[5]), parseInt(m[4]), +m[6] || 0),
    ) ||
      ote('(?:from )?(' + M + ') (\\d{1,2}) ?(?:to|-|–) ?(\\d{1,2})(?:,? (20\\d\\d))?', (m) =>
        per(num(m[2]), +m[3], num(m[2]), +m[4], +m[5] || 0),
      ) ||
      ote('(?:du |from )?(\\d{1,2})/(\\d{1,2}) ?(?:au|to|-|–) ?(\\d{1,2})/(\\d{1,2})(?:/(20\\d\\d))?', (m) =>
        +m[3] > 12 || +m[5] > 12 ? false : per(+m[3] - 1, +m[2], +m[5] - 1, +m[4], +m[6] || 0),
      ) ||
      ote('(?:le |au |the )?week-?end (?:du |of )(?:' + J + ')(\\d{1,2}|1er) (' + M + ')(?: (20\\d\\d))?', (m) => {
        const d = futur(num(m[3]), parseInt(m[2]), +m[4] || 0);
        if (!d) return false;
        const f = jour(d);
        f.setDate(f.getDate() + 1);
        r.date = d;
        r.fin = isoV(f);
      }) ||
      ote('avant-? ?hier(?: soir)?', () => {
        r.date = isoV(plusV(-2));
      }) ||
      ote('hier(?: soir| matin| midi)?|yesterday|last night', () => {
        r.date = isoV(plusV(-1));
      }) ||
      ote('(?:le )?week-?end (?:dernier|pass[ée])|last weekend', () => {
        const j = new Date().getDay(),
          k = j === 0 ? 8 : j === 6 ? 7 : j + 1;
        r.date = isoV(plusV(-k));
        r.fin = isoV(plusV(1 - k));
      }) ||
      JOURSD.some((p, j) =>
        ote(
          '(?:le )?(?:' +
            p +
            ') (?:dernier|pass[ée])|last (?:' +
            p +
            ')' +
            (passe ? '|(?:le )?(?:' + p + ')(?: (?:soir|matin|midi|night))?' : ''),
          () => {
            r.date = isoV(plusV(-(((new Date().getDay() - j + 6) % 7) + 1)));
          },
        ),
      ) ||
      ote('(?:le |on )?' + J + '(?:le )?(\\d{1,2}|1er)(?:st|nd|rd|th)?(?: of)? (' + M + ')(?: (20\\d\\d))?', (m) => {
        const d = futur(num(m[3]), parseInt(m[2]), +m[4] || 0);
        if (!d) return false;
        r.date = d;
      }) ||
      ote('(?:on )?' + J + '(' + M + ') (\\d{1,2})(?:st|nd|rd|th)?(?: (20\\d\\d))?', (m) => {
        const d = futur(num(m[2]), +m[3], +m[4] || 0);
        if (!d) return false;
        r.date = d;
      }) ||
      ote('(?:le |on )?(\\d{1,2})/(\\d{1,2})(?:/(20\\d\\d|\\d\\d))?', (m) => {
        const d = +m[3] > 12 ? '' : futur(+m[3] - 1, +m[2], m[4] ? (+m[4] % 100) + 2000 : 0);
        if (!d) return false;
        r.date = d;
      }) ||
      ote('apr[èe]s-? ?demain|(?:the )?day after tomorrow', () => {
        r.date = isoV(plusV(2));
      }) ||
      ote('demain(?: soir| matin| midi)?|tomorrow(?: night| evening| morning)?', () => {
        r.date = isoV(plusV(1));
      }) ||
      ote("aujourd'hui|ce soir|cet apr[èe]s-midi|ce midi|today|tonight|this (?:evening|afternoon)", () => {
        r.date = auj;
      }) ||
      ote('(?:dans|in) (\\d{1,2}) (?:jours|days)', (m) => {
        r.date = isoV(plusV(+m[2]));
      }) ||
      ote('(?:dans|in) (?:une|a|1) (?:semaine|week)', () => {
        r.date = isoV(plusV(7));
      }) ||
      ote('(?:le |ce |this |at the |the )?(?:week-?end|week end)(?: prochain)?', () => {
        const j = new Date().getDay();
        const k = passe ? (j === 6 ? 0 : -j - 1) : (6 - j + 7) % 7;
        r.date = isoV(plusV(k));
        r.fin = isoV(plusV(k + 1));
      }) ||
      JOURSD.some((p, j) =>
        ote(
          '(?:le |ce |on |this |next )?(?:' + p + ')(?: prochain)?(?: (?:soir|matin|apr[èe]s-midi|midi|night|evening|morning|afternoon))?',
          () => {
            r.date = isoV(plusV(((j - new Date().getDay() + 6) % 7) + 1));
          },
        ),
      ) ||
      ote('le (\\d{1,2})', (m) => {
        const j = +m[2],
          d = new Date(),
          x = iso(an, d.getMonth(), j);
        if (!j || j > 31) return false;
        r.date = x && x >= auj ? x : iso(an, d.getMonth() + 1, j);
      });
    // un mois ou une saison, sans jour précis : on le garde en mots, jamais dans le nom
    let vague = '';
    if (libre && !r.date) {
      const S = 'printemps|[ée]t[ée]|automne|hiver|spring|summer|autumn|fall|winter|no[ëe]l|christmas|p[âa]ques|easter|nouvel an|new year';
      ote(
        '((?:(?:en|d[ée]but|fin|mi-?|courant|in|early|late|last|next) ?(?:' +
          M +
          ")|(?:au|en|[àa]|cet|cette|cet |l'|l’|pour|in|this|last|next)(?: the)? ?(?:" +
          S +
          '))(?: (?:20\\d\\d|dernier|prochain|derni[èe]re|prochaine))?)',
        (m) => {
          vague = m[2];
        },
      );
    }
    // l'heure
    const H = (h, m) => {
        h = +h;
        m = +(m || 0);
        if (h > 23 || m > 59) return false;
        r.h = String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
      },
      deb = '(?:[àa] |vers |d[èe]s |at |around |from )?';
    ote(deb + '(\\d{1,2})(?::(\\d\\d))? ?(am|pm|a\\.m|p\\.m)', (m) => H((+m[2] % 12) + (/^p/i.test(m[4]) ? 12 : 0), m[3])) ||
      ote(deb + '(\\d{1,2}) ?(?:h|heures?) du soir', (m) => H(+m[2] < 12 ? +m[2] + 12 : m[2])) ||
      ote(deb + '(\\d{1,2}) ?(?:h|heures?|:) ?(\\d\\d)?', (m) => (m[0].includes(':') && !m[3] ? false : H(m[2], m[3]))) ||
      ote(deb + 'midi|at noon', () => H(12)) ||
      ote(deb + 'minuit|at midnight', () => H(0));
    // les billets, le prix, avec qui
    if (
      ote(
        "(?:et |and )?(?:j'ai |on a |nous avons |i've |we've |i |we )?(?:d[ée]j[àa] |already )?(?:tout )?(?:r[ée]serv[ée]e?s?|pris (?:les |nos |des |mes |deux )?(?:places|billets)|achet[ée] (?:les |nos |des |mes |deux )?(?:places|billets)|booked(?: it)?|got (?:the |our )?tickets|have (?:the |our )?tickets)",
        () => {
          r.reserve = '1';
        },
      ) ||
      ote("c'est (?:r[ée]serv[ée]|pr[ée]vu|d[ée]cid[ée])|it's booked", () => {
        r.reserve = '1';
      })
    );
    let prix = '',
      avec = '';
    ote('(?:for )?€ ?(\\d{1,3})(?:[.,]\\d\\d)?', (m) => {
      prix = '€' + m[2];
    }) ||
      ote(
        "(?:pour |[àa] |for )?(\\d{1,3})(?:[.,]\\d\\d)? ?(?:€|euros?)(?: la place| l'entr[ée]e| par personne| chacun| each| per person)?",
        (m) => {
          prix = m[2] + ' €';
        },
      );
    {
      const m = /[ ,](?:avec|with) ([^,.;!?]{2,40}?)(?= (?:en|au|aux|pour|dans|chez|in|at|for|on) |[,.;!?]| *$)/iu.exec(t);
      if (m) {
        avec = (H24 ? 'avec ' : 'with ') + m[1].trim();
        t = t.slice(0, m.index) + ' ' + t.slice(m.index + m[0].length);
      }
    }
    // un lieu ou un spectacle qu'on connaît déjà
    const n =
        ' ' +
        simple(t)
          .replace(/['’]/g, ' ')
          .replace(/[^a-z0-9]+/g, ' ')
          .trim() +
        ' ',
      mots = n.trim().split(' ').length;
    let x = null,
      cx = '';
    if (!libre)
      for (const y of VR.L) {
        const c = nuV(y.nom);
        if (c.length < 4 || c.length <= cx.length || !n.includes(' ' + c + ' ')) continue;
        if (
          !c.includes(' ') &&
          mots > 2 &&
          (COMMUNSD.has(c) || y.src !== 'sel' || !t.includes(' ' + y.nom.split(' ').at(-1))) &&
          !new RegExp(' (chez|resto|restaurant|bar|au|at|cafe|club) (le |la |l |the )?' + c + ' ').test(n)
        )
          continue;
        x = y;
        cx = c;
      }
    // ce qui reste, c'est la sortie elle-même
    t = t
      .replace(/\s+/g, ' ')
      .replace(/(\s*[,;.!?]\s*)+/g, ', ')
      .replace(/^[\s,]+|[\s,]+$/g, '');
    for (let a = ''; a !== t;) {
      a = t;
      t = t
        .replace(
          /^(?:et si on|what if we|si on|on va|on irait|on pourrait|on ira|on|we could|we're|we|i'm|i|je vais|je|j'ai|il y a|y a|there's|there is|let's|faut|voyage (?:à|a|au|en)|partir (?:à|a|au|en)|partait (?:à|a|au|en)|trip to|fait une?|faire une?|fait du|faire du|[àa] (?:deux|2|trois|3|quatre|4)|allait|aller|allez|va|irait|voir|voyait|regarder|going to|go to|go|going|see|saw|went to|et|and)(?: |$)/iu,
          '',
        )
        .replace(/(?:,? (?:[àa]|le|la|les|au|aux|de|du|et|avec|pour|at|the|on|and|for|to|with|vers))$/iu, '')
        .replace(/^[\s,]+|[\s,]+$/g, '');
      if (libre)
        t = t.replace(
          /^(?:(?:veux|veut|voudrais|voudrait|aimerais|aimerait|part|pars|partons|partir|parti|partis|passer|pass[ée]|want to|would like to|leaving for|flying to|off to|r[êe]ve d'?|envie d')(?: (?:[àa]|au|aux|en|pour|de|dans))?)(?: |$)/iu,
          '',
        );
      if (libre) t = t.replace(/^(?:[àa]|au|aux) (?=\p{L})/iu, '');
      if (libre && !passe)
        t = t.replace(
          /^(?:(?:un |une |a |petit |long |quelques |few |\d+ )*(?:voyage|week-?end|semaines?|jours?|vacances|trip|s[ée]jour|holidays?|weeks?|days?)(?: (?:[àa]|au|aux|en|dans|in|to))) /iu,
          '',
        );
    }
    let lieu = '';
    if (!x && !libre) {
      const m = /^(.{3,}?),? (?:c'est |it's )?(?:(au|aux|chez|at the|at) |([àa] la |[àa] l'))(.{3,})$/iu.exec(t);
      if (m) {
        t = m[1];
        lieu =
          (/chez/i.test(m[2] || '') ? 'Chez ' : / la /.test(m[3] || '') && /^\p{Lu}/u.test(m[4]) ? 'La ' : '') + m[4].replace(/, .*$/, '');
      }
    }
    const maj = (s) => s && s[0].toUpperCase() + s.slice(1);
    r.x = x;
    r.court = x ? x.nom : maj(t).slice(0, 80);
    r.detail = [x ? [x.salle, x.lieu].filter(Boolean).join(', ') : maj(lieu), prix, avec].filter(Boolean).join(', ').slice(0, 200);
    r.lien = x?.url || '';
    r.ou = !!(x || lieu);
    r.avec = [vague, avec].filter(Boolean).join(', ');
    if (x?.date && !r.date) {
      r.date = x.date;
      r.h ||= x.h;
    }
    r.heure = r.h ? heureV(r.h) : '';
    return r;
  }
  // Chercher : nos adresses, puis les agendas ouverts de Paris. Gratuit, et sans compte.
  async function chercherD(q) {
    const s = q.replace(/["\\]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80),
      n = nuV(s),
      vus = new Set(),
      R = [];
    if (n.length < 2) return R;
    const met = (x) => {
        const k = nuV(x.nom);
        if (!x.nom || vus.has(k)) return;
        vus.add(k);
        R.push(x);
      },
      auj = isoV(new Date());
    const nous = (ici) => {
      for (const x of VR.L)
        if (
          (x.src === 'sel') === ici &&
          (nuV(x.nom).includes(n) || (n.length > 5 && nuV(x.nom).length > 4 && (' ' + n + ' ').includes(' ' + nuV(x.nom) + ' ')))
        )
          met({
            nom: x.nom,
            ou: [x.salle, x.lieu].filter(Boolean).join(', '),
            url: x.url,
            D: x.date ? [[x.date, x.h]] : [],
            d: x.d,
            type: x.type,
            cuisine: x.cuisine,
          });
    };
    nous(true);
    const D = (L) => {
        const o = [];
        for (const t of L.sort()) {
          const d = t.slice(0, 10),
            h = t.slice(11, 16);
          if (d >= auj && !o.some((y) => y[0] === d && y[1] === h)) o.push([d, h === '00:00' ? '' : h]);
        }
        return o.slice(0, 6);
      },
      P = (w) =>
        litV('opendata.paris.fr', 'que-faire-a-paris-', {
          select: 'title,occurrences,date_end,address_name,address_street,address_zipcode,url,qfap_tags',
          where: `date_end>=now() and ${w}`,
          order_by: 'date_end',
          limit: 8,
        }),
      A = (w) =>
        litV('public.opendatasoft.com', 'evenements-publics-openagenda', {
          select: 'title_fr,timings,location_name,location_address,canonicalurl',
          where: `location_city="Paris" and lastdate_end>=now() and ${w}`,
          order_by: 'lastdate_end',
          limit: 8,
        });
    const [a, b] = await Promise.all([P(`search(title,"${s}")`), A(`search(title_fr,"${s}")`)]);
    for (const r of a)
      met({
        nom: nomV(r.title, 80),
        ou: [nomV(r.address_name, 60), courtV(r.address_street, 60), r.address_zipcode].filter(Boolean).join(', '),
        url: https(r.url),
        D: D(
          String(r.occurrences || '')
            .split(';')
            .map((o) => o.split('_')[0])
            .filter(Boolean),
        ),
        fin: String(r.date_end || '').slice(0, 10),
        d: /expo/i.test(r.qfap_tags) ? 'expo' : 'scene',
      });
    for (const r of b) {
      let T = [];
      try {
        T = JSON.parse(r.timings).map((t) => String(t.begin));
      } catch {}
      met({
        nom: nomV(r.title_fr, 80),
        ou: [nomV(r.location_name, 60), courtV(r.location_address, 90)].filter(Boolean).join(', '),
        url: https(r.canonicalurl),
        D: D(T),
        d: 'scene',
      });
    }
    nous(false);
    return R.slice(0, 5);
  }
  let aideD = null;
  // Ce qu'on sait remplir, selon ce qu'on ajoute : le nom des cases, ce qu'on propose d'écrire, et si l'app complète toute seule
  const GENRED = {
    sorties: {
      nom: 'court',
      ph: 'Vendredi 20 h, concert de jazz au New Morning, 25 €',
      dit: 'Je range tout dans les bonnes cases.',
      b: 'Trouver la date et le lieu',
      seul: 1,
    },
    restos: {
      nom: 'nom',
      ph: "Le nom d'un resto, d'un bar, d'un musée",
      dit: "Je trouve l'adresse pour toi.",
      b: "Trouver l'adresse",
      seul: 1,
    },
    voyages: {
      nom: 'nom',
      ph: "Lisbonne du 10 au 13 mai, ou le nom d'un festival",
      dit: 'Je trouve le lieu, les dates et les infos.',
      b: 'Trouver les infos',
      seul: 1,
      libre: 1,
    },
    envies: {
      nom: 'titre',
      ph: '',
      dit: 'Un spectacle, une expo, un lieu ? Je trouve où et combien.',
      b: 'Trouver les infos',
      seul: 1,
      libre: 1,
      sans: 1,
    },
    souvenirs: {
      nom: 'titre',
      ph: 'Week-end à Rome du 3 au 5 mai',
      dit: 'Je range tout dans les bonnes cases.',
      b: 'Trouver les infos',
      libre: 1,
      passe: 1,
    },
  };
  const dateD = (s) => (/^20\d\d-\d\d-\d\d$/.test(s || '') ? s : ''),
    hD = (s) => (/^\d\d:\d\d$/.test(s || '') ? heureV(s) : '');
  // Ce que l'aide a trouvé, rangé sous le nom des cases de l'app
  const casesD = (c, r) => {
    r.prix = String(r.prix || '').replace(/ ?[(,;].*$/, '');
    if (r.adresse && /, ?Paris$/i.test(r.lieu || '') && /Paris/i.test(r.adresse)) r.lieu = r.lieu.replace(/, ?Paris$/i, '');
    const ou = [r.lieu, r.adresse].filter(Boolean).join(', ').slice(0, 200),
      l = https(r.lien);
    return c === 'sorties' || c === 'envies'
      ? { detail: [ou, r.prix].filter(Boolean).join(', ').slice(0, 200), lien: l }
      : c === 'restos'
        ? { lieu: r.adresse || r.lieu || '', type: r.type || '', cuisine: r.cuisine || '', infos: r.infos || '', lien: l }
        : c === 'voyages'
          ? { depart: dateD(r.debut), retour: dateD(r.fin), lieu: ou, infos: r.infos || '', lien: l }
          : { date: dateD(r.debut), fin: dateD(r.fin), lieu: ou, infos: r.infos || '', lien: l };
  };
  function dire() {
    chargerV();
    const fm = forme,
      c = fm.c,
      Z = GENRED[c],
      R = c === 'restos',
      neuf = !fm.d.id;
    A.aide('etat')
      .then((r) => {
        aideD = !!r?.actif;
        note();
      })
      .catch(() => {});
    const ici = () => forme === fm && $('dlg').open,
      touche = new Set(),
      z = el('textarea', { rows: 2, id: 'dT', maxLength: 300, placeholder: Z.ph }),
      info = el('p', { id: 'dI', className: 'doux', role: 'status' }),
      suite = el('div', { id: 'dS' }),
      choix = el('div', { className: 'rang', id: 'dC' }),
      nom = () => $('f-' + Z.nom).value.trim(),
      FIN = "C'est rempli. Vérifie, puis enregistre.";
    let rec = null,
      ecoute = false,
      ouDit = false,
      tour = 0,
      deja = '',
      dernier = '',
      T1,
      T2,
      T3;
    const note = () => {
      if (ici() && !z.value && !suite.childElementCount)
        info.textContent = ecoute ? "Je t'écoute…" : neuf ? Z.dit : 'Je complète seulement ce qui est vide.';
    };
    const mets = (n, v) => {
      const i = $('f-' + n);
      if (
        !i ||
        touche.has(n) ||
        v == null ||
        i.value === v ||
        (v === '' && (!i.dataset.auto || i.dataset.aide)) ||
        (!neuf && i.value && !i.dataset.auto)
      )
        return;
      if (n === 'type' && !i.querySelector(`[value="${CSS.escape(v)}"]`)) return;
      i.value = v;
      i.dataset.auto = '1';
      delete i.dataset.aide;
      i.dispatchEvent(new Event('maj'));
      const l = i.parentElement,
        D2 = l.closest('details');
      if (v && D2) D2.open = true;
      l.classList.remove('neuf');
      void l.offsetWidth;
      if (v) l.classList.add('neuf');
    };
    const verser = (r) => {
      if (c === 'sorties') for (const n of ['court', 'date', 'heure', 'detail', 'lien', 'reserve']) mets(n, r[n] || '');
      else if (R) {
        mets('nom', r.court);
        mets('lieu', r.x ? r.x.lieu : r.lieu || r.detail);
        mets('lien', r.lien);
        if (r.x) {
          mets('type', r.x.type);
          mets('cuisine', r.x.cuisine || '');
        }
        if (r.date) mets('date', r.date);
      } else {
        mets(Z.nom, r.court);
        mets(c === 'voyages' ? 'depart' : 'date', r.date || '');
        mets(c === 'voyages' ? 'retour' : 'fin', r.fin || '');
        if (r.avec) mets('mot', r.avec[0].toUpperCase() + r.avec.slice(1));
      }
    };
    // Ce que l'aide avait trouvé pour le nom d'avant s'en va quand le nom change
    const efface = () => {
        for (const i of $('champs').querySelectorAll('[data-aide]')) {
          i.value = '';
          delete i.dataset.aide;
          delete i.dataset.auto;
          i.dispatchEvent(new Event('maj'));
        }
      },
      aide = (n, v) => {
        const i = $('f-' + n);
        if (!i || !v || i.value) return;
        mets(n, v);
        if (i.value === v) i.dataset.aide = '1';
      };
    let AT;
    const attend = (t) => {
      clearTimeout(AT);
      $('dire').classList.toggle('va', !!t);
      if (t) {
        info.textContent = t;
        AT = setTimeout(() => {
          if (ici()) info.textContent = 'Je cherche sur le web. Encore quelques secondes…';
        }, 3500);
      }
    };
    const vide = () => suite.replaceChildren(),
      dates = (L) =>
        L.map(([d, h]) =>
          el('button', {
            type: 'button',
            textContent:
              jour(d).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }) + (h ? ', ' + heureV(h) : ''),
            onclick() {
              touche.delete('date');
              touche.delete('heure');
              mets('date', d);
              if (h) mets('heure', heureV(h));
              vide();
              info.textContent = FIN;
            },
          }),
        );
    const prendre = (x) => {
      for (const n of ['court', 'nom', 'detail', 'lieu', 'lien']) touche.delete(n);
      dernier = x.nom;
      verser({
        court: x.nom,
        detail: x.ou,
        lieu: x.ou,
        lien: x.url,
        x: R ? { type: x.type || 'autre', cuisine: x.cuisine || '', lieu: x.ou } : null,
        date: x.D.length === 1 ? x.D[0][0] : $('f-date').value,
        heure: x.D.length === 1 && x.D[0][1] ? heureV(x.D[0][1]) : $('f-heure')?.value || '',
        reserve: $('f-reserve')?.value || '',
      });
      vide();
      if (!R && x.D.length > 1) {
        info.textContent = 'Quelle date ?';
        suite.replaceChildren(el('div', { className: 'rang' }, ...dates(x.D)));
      } else info.textContent = FIN;
    };
    const ligneR = (x) =>
      el(
        'button',
        { type: 'button', className: 'dR', onclick: () => prendre(x) },
        imG('i-' + (x.d || 'scene')),
        el(
          'span',
          {},
          el('strong', { textContent: x.nom }),
          el('span', {
            className: 'doux',
            textContent: [
              x.D.length ? jour(x.D[0][0]).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' }) : '',
              x.ou,
            ]
              .filter(Boolean)
              .join(', '),
          }),
        ),
      );
    const google = (q) =>
      lienV('Regarder sur Google', 'https://www.google.com/search?q=' + encodeURIComponent(q + (Z.libre ? '' : ' Paris')), 'dG');
    // Compléter à partir du nom. « dit » : la personne l'a demandé, alors on répond même si on n'a rien trouvé
    async function remplirD(q, dit, phrase) {
      const n = ++tour;
      if (q !== dernier) efface();
      dernier = q;
      if (dit) vide();
      attend(dit ? 'Je cherche…' : 'Je complète…');
      let r;
      try {
        const quand = phrase ? '' : $('f-depart')?.value || $('f-date')?.value || '';
        r = await A.aide('fiche', q + (quand ? ' (' + quand + ')' : ''), c === 'envies' ? 'sorties' : c);
      } catch (e) {
        r = { erreur: e.message };
      }
      if (!ici()) return finirD(c, q, r);
      if (n !== tour) return;
      attend('');
      // la phrase, relue par l'aide : le nom sans le reste, et ce que nos règles n'ont pas compris
      const P = phrase && r?.dit;
      if (P) {
        if (P.nom) mets(Z.nom, P.nom);
        const [a, b] = c === 'voyages' ? ['depart', 'retour'] : ['date', 'fin'];
        if (!$('f-' + a)?.value && dateD(P.date)) {
          mets(a, P.date);
          if (dateD(P.fin)) mets(b, P.fin);
        }
        if (P.mot && $('f-mot') && c !== 'restos') mets('mot', P.mot);
        dernier = nom();
      }
      if (!r?.trouve) {
        if (!dit) {
          info.textContent = z.value.trim() ? FIN : Z.dit;
          return;
        }
        info.textContent =
          r?.erreur === 'trop_vite'
            ? "Tu as beaucoup cherché aujourd'hui. Réessaie demain."
            : r?.erreur
              ? "La recherche n'a pas répondu. Réessaie dans un instant."
              : "Je n'ai rien trouvé de sûr.";
        suite.replaceChildren(google(nom() || q));
        return;
      }
      const F = casesD(c, r),
        S = (r.seances || [])
          .filter((s) => dateD(s.date))
          .map((s) => [s.date, /^\d\d:\d\d$/.test(s.heure) ? s.heure : ''])
          .slice(0, 6);
      if (dit && !phrase && r.nom && c !== 'envies') mets(Z.nom, r.nom);
      if ($('f-depart')?.value || (c === 'souvenirs' && $('f-date').value))
        for (const k of ['depart', 'retour', 'date', 'fin']) delete F[k];
      const dt = $('f-detail');
      if (c === 'sorties' && F.detail && dt.value && dt.dataset.auto && !ouDit && !touche.has('detail')) {
        const av = dt.value;
        mets('detail', (av.includes('€') ? [r.lieu, r.adresse].filter(Boolean).join(', ') : F.detail) + ', ' + av);
      }
      for (const k in F) aide(k, F[k]);
      if (dit) dernier = nom();
      vide();
      info.textContent = FIN;
      if (c === 'sorties' && S.length && !$('f-date').value) {
        if (S.length === 1) dates(S)[0].click();
        else {
          info.textContent = 'Quelle date ?';
          suite.append(el('div', { className: 'rang' }, ...dates(S)));
        }
      }
      if (F.lien) suite.append(lienV('Vu sur ' + new URL(F.lien).hostname.replace(/^www\./, ''), F.lien, 'dG'));
    }
    async function chercher() {
      clearTimeout(T1);
      clearTimeout(T2);
      clearTimeout(T3);
      const s = z.value.trim(),
        q = nom() || s;
      if (q.length < 2) {
        info.textContent = Z.libre || R ? "Écris d'abord un nom." : "Écris d'abord ce que tu cherches.";
        z.focus();
        return;
      }
      if (Z.libre || !neuf) {
        if (aideD) return neuf && s.includes(' ') && !touche.has(Z.nom) ? remplirD(s, true, true) : remplirD(q, true);
        info.textContent = "La recherche n'est pas disponible.";
        suite.replaceChildren(google(q));
        return;
      }
      const n = ++tour;
      vide();
      info.textContent = 'Je cherche…';
      const L = await chercherD(q);
      if (n !== tour || !ici()) return;
      if (!L.length && aideD) return R && s.includes(' ') && !touche.has('nom') ? remplirD(s, true, true) : remplirD(q, true);
      info.textContent = L.length ? 'Touche le bon.' : 'Rien dans les agendas de Paris.';
      suite.replaceChildren(
        ...L.map(ligneR),
        el(
          'div',
          { className: 'rang' },
          ...(aideD
            ? [el('button', { type: 'button', textContent: 'Chercher sur tout le web', onclick: () => remplirD(q, true) })]
            : [google(q)]),
        ),
      );
    }
    const lire = (s) => comprendreD(s, Z);
    // À chaque pause, on relit la phrase ; puis l'app complète toute seule ce qui manque
    function relire(fini) {
      const s = z.value.trim();
      if (!s) {
        tour++;
        attend('');
        efface();
        dernier = '';
        note();
        vide();
        verser({});
        return;
      }
      const r = lire(s);
      ouDit = r.ou;
      if (s !== deja && s !== dernier) {
        efface();
        dernier = '';
      }
      verser(r);
      tour++;
      attend('');
      vide();
      const m = R
        ? [!r.x && "l'adresse"].filter(Boolean)
        : Z.libre
          ? []
          : [!r.date && 'la date', !r.x && !r.detail && 'le lieu'].filter(Boolean);
      info.textContent = !nom()
        ? 'Il me manque le nom.'
        : m.length && r.court
          ? aideD
            ? 'Je complète…'
            : 'Il me manque ' + liste(m) + '.'
          : FIN;
      if (fini) precise();
    }
    function precise() {
      const s = z.value.trim(),
        r = lire(s);
      if (!aideD || s === deja || r.x) return;
      deja = s;
      if (c === 'sorties') return s.split(' ').length > 4 ? affiner(s) : auto();
      if (c === 'souvenirs') return;
      if (s.includes(' ') && !touche.has(Z.nom)) return remplirD(s, false, true);
      auto();
    }
    function auto() {
      const q = nom();
      if (!aideD || !Z.seul || !neuf || q.length < 3 || q === dernier || comprendreD(q, Z).x) return;
      if (c === 'sorties' && $('f-date').value && (ouDit || touche.has('detail'))) return;
      remplirD(q);
    }
    async function affiner(s) {
      const n = ++tour;
      attend('Je complète…');
      try {
        const r = await A.aide('remplir', s);
        if (n !== tour || !ici() || z.value.trim() !== s) return;
        attend('');
        if (!r) return;
        const g = lire(s);
        verser({
          court: String(r.court || g.court).slice(0, 80),
          date: dateD(r.date) || g.date,
          heure: hD(r.heure) || g.heure,
          detail: String(r.detail || g.detail).slice(0, 200),
          lien: g.lien,
          reserve: r.reserve ? '1' : g.reserve,
        });
        info.textContent = FIN;
        ouDit = ouDit || r.ou === true;
        auto();
      } catch {
        if (n === tour && ici()) {
          attend('');
          info.textContent = FIN;
        }
      }
    }
    $('champs').addEventListener('input', (e) => {
      if ((!e.isTrusted && e.detail !== 'calendrier') || !e.target.id?.startsWith('f-')) return;
      const n = e.target.id.slice(2);
      delete e.target.dataset.aide;
      if (e.target.value) touche.add(n);
      else touche.delete(n);
      if (n === Z.nom && neuf) {
        tour++;
        attend('');
        clearTimeout(T3);
        T3 = setTimeout(() => {
          if (!ici()) return;
          if (nom() !== dernier) {
            efface();
            vide();
          }
          const x = !Z.libre && comprendreD(nom(), Z).x;
          if (x) {
            dernier = nom();
            verser({
              ...comprendreD(nom(), Z),
              date: $('f-date')?.value || x.date || '',
              heure: $('f-heure')?.value || '',
              reserve: $('f-reserve')?.value || '',
            });
            info.textContent = FIN;
          } else auto();
        }, 1300);
      }
    });
    z.oninput = () => {
      clearTimeout(T1);
      clearTimeout(T2);
      T1 = setTimeout(() => ici() && relire(), 350);
      T2 = setTimeout(() => ici() && precise(), 1600);
    };
    const mic =
      neuf &&
      !Z.sans &&
      SRD &&
      Object.assign(
        el('button', {
          type: 'button',
          id: 'dM',
          ariaLabel: 'Parler',
          onclick() {
            if (ecoute) return rec.stop();
            rec = new SRD();
            rec.lang = H24 ? 'fr-FR' : 'en-GB';
            rec.interimResults = true;
            const avant = z.value.trim();
            rec.onresult = (e) => {
              z.value =
                (avant ? avant + ', ' : '') +
                [...e.results]
                  .map((r) => r[0].transcript)
                  .join(' ')
                  .replace(/\s+/g, ' ')
                  .trim();
              z.scrollTop = z.scrollHeight;
              if (ici()) relire();
            };
            rec.onerror = (e) => {
              const m = {
                'not-allowed': 'Le micro est bloqué. Celui de ton clavier marche aussi.',
                'service-not-allowed': 'Le micro ne marche pas ici. Utilise celui de ton clavier.',
                'audio-capture': 'Je ne trouve pas de micro.',
                'no-speech': "Je n'ai rien entendu. Réessaie.",
                network: "Pas de connexion pour t'écouter.",
              }[e.error];
              if (m)
                setTimeout(() => {
                  info.textContent = m;
                });
            };
            rec.onend = () => {
              ecoute = false;
              mic.classList.remove('on');
              mic.ariaLabel = 'Parler';
              if (ici() && z.value.trim()) relire(true);
            };
            try {
              rec.start();
              ecoute = true;
              mic.classList.add('on');
              mic.ariaLabel = 'Arrêter';
              info.textContent = "Je t'écoute…";
            } catch {
              info.textContent = 'Le micro ne marche pas ici. Utilise celui de ton clavier.';
            }
          },
        }),
        { innerHTML: MIC },
      );
    $('dlg').addEventListener(
      'close',
      () => {
        clearTimeout(T1);
        clearTimeout(T2);
        clearTimeout(T3);
        clearTimeout(AT);
        try {
          rec?.abort();
        } catch {}
      },
      { once: true },
    );
    choix.append(
      ...(mic ? [mic] : []),
      el('button', { type: 'button', className: 'dB', textContent: neuf ? Z.b : 'Compléter', onclick: chercher }),
    );
    $('champs').prepend(
      el(
        'div',
        { id: 'dire' },
        ...(neuf && !Z.sans ? [el('label', {}, mic ? 'Dis-le ou écris-le' : "Écris-le d'un trait", z)] : []),
        choix,
        info,
        suite,
      ),
    );
    note();
  }
  // Enregistré avant la réponse : on complète la fiche juste après, sans toucher à ce qui est déjà écrit
  async function finirD(c, q, r) {
    if (!r?.trouve || c === 'souvenirs' || c === 'sorties' || c === 'envies') return;
    const x = (D[c] || []).find(
      (y) => (y.nom === q || (r.dit?.nom && y.nom === r.dit.nom) || q.includes(y.nom)) && Date.now() - (y.cree || 0) < 9e4,
    );
    if (!x) return;
    const F = casesD(c, r),
      n = { ...sans(x) };
    let k = 0;
    for (const a in F)
      if (F[a] && !n[a]) {
        n[a] = F[a];
        k++;
      }
    if (k && (await sauver(c, x.id, n))) toast(`« ${q} » est complété.`);
  }
  // ---- fin de Dis-le
  async function reduire(f, max = 1600, qualite = 0.86) {
    const b = await createImageBitmap(f),
      k = Math.min(1, max / Math.max(b.width, b.height)),
      c = el('canvas', { width: Math.round(b.width * k), height: Math.round(b.height * k) });
    const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high';
    g.drawImage(b, 0, 0, c.width, c.height);
    b.close();
    let r = null;
    for (const q of [qualite, 0.76, 0.62]) {
      r = await new Promise((ok, non) => c.toBlob((x) => (x ? ok(x) : non()), 'image/jpeg', q));
      if (r.size < 29e5) break;
    }
    c.width = c.height = 0;
    return r;
  }
  $('form').onsubmit = async (ev) => {
    ev.preventDefault();
    const fm = forme,
      { c, d } = fm,
      n = { ...sans(d) };
    let fichiers = [];
    for (const f of F[c][1]) {
      const i = $('f-' + f.n);
      if (f.y === 'file') {
        fichiers = [...i.files];
        continue;
      }
      n[f.n] = i.value.trim();
      if (f.r && !n[f.n]) {
        $('fErr').textContent = 'Il manque : ' + f.t;
        i.focus();
        return;
      }
    }
    if (n.lien && !/^https:\/\//.test(n.lien)) {
      $('fErr').textContent = 'Le lien doit commencer par https://';
      return;
    }
    if (c === 'souvenirs' && n.fin && n.date && n.fin < n.date) {
      $('fErr').textContent = 'La fin est avant le début.';
      return;
    }
    if (c === 'sorties') {
      if (!n.date && !d.id) {
        $('fErr').textContent = 'Choisis une date. Sans date, ajoute-la plutôt dans Envies.';
        return;
      }
      n.humeur = n.humeur || 'sortie';
      if (!n.date) n.reserve = '';
    }
    if (photos(d).length + fichiers.length > MAXPH) {
      $('fErr').textContent = '30 photos au maximum. Choisis-en un peu moins.';
      return;
    }
    if (c === 'voyages' && n.depart && n.retour && n.retour < n.depart) {
      $('fErr').textContent = 'Le retour est avant le départ.';
      return;
    }
    $('fOk').disabled = true;
    const envie = n._envie,
      voyage = n._voyage;
    delete n._envie;
    delete n._voyage;
    try {
      if (c === 'souvenirs' || c === 'restos') {
        let rate = 0;
        const ids = photos(d),
          minis = { ...d.minis };
        for (const [k, f] of fichiers.entries()) {
          $('fErr').textContent = fichiers.length > 1 ? `Envoi de la photo ${k + 1} sur ${fichiers.length}…` : 'Envoi de la photo…';
          try {
            const [id, m] = await envoyer(f);
            ids.push(id);
            if (m) minis[id] = m;
          } catch {
            rate++;
          }
          if (forme !== fm) return;
        }
        fm.d = { ...d, photos: ids, minis };
        n.minis = minis;
        $('f-photo').value = '';
        gerer();
        n.photos = ids;
        delete n.photo;
        if (rate) {
          $('fErr').textContent =
            `${rate} photo${rate > 1 ? 's ne sont pas passées' : " n'est pas passée"}. Réessaie en JPEG, ou enregistre sans.`;
          return;
        }
      }
      if (!d.id) {
        n.cree = Date.now();
        if (monNom) n.par = monNom;
      }
      if (c === 'restos' || (c === 'voyages' && !n.infos)) n.tente = false;
      if (c === 'souvenirs' && d.id && d.titre !== n.titre) n.tente = false;
      if (c === 'phrases') n.qui = moi;
      const id = d.id || (c === 'phrases' ? n.souv + '--' + moi : neuf());
      if (await sauver(col(c), id, n)) {
        const e = envie && D.envies.find((x) => x.id === envie);
        if (e) await sauver('envies', e.id, { ...sans(e), faite: true });
        const vf = voyage && D.voyages.find((x) => x.id === voyage);
        if (vf) await sauver('voyages', vf.id, { ...sans(vf), fini: true });
        if (c === 'restos') {
          if (rEtat === 'fav' && n.etat === 'fait') {
            if (!d.id && moi)
              await ecrire(() => db.doc('coeurs/' + id + '-retour--' + moi).set({ envie: id + '-retour', qui: moi, quand: Date.now() }));
          } else rEtat = n.etat;
          restos();
        }
        $('dlg').close();
        toast(
          QUI !== 'tout' && 'avec' in n && cleG(n) !== QUI
            ? `Rangé dans ${GR[cleG(n)].nom}.`
            : e || vf
              ? 'Ajouté à vos souvenirs.'
              : 'Enregistré.',
        );
      } else $('fErr').textContent = "Pas enregistré. Rien n'est perdu, réessaie.";
    } finally {
      $('fOk').disabled = false;
    }
  };
  const col = (c) => (c === 'sorties' ? 'envies' : c);
  $('fAnnul').onclick = () => $('dlg').close();
  $('dlg').onclose = () => {
    forme = null;
  };
  // ---- Navigation
  const SEG = { envies: 'À faire', restos: 'Lieux' };
  const V = { avenir: 'À venir', envies: 'Envies', restos: 'Lieux', voyages: 'Voyages', souvenirs: 'Souvenirs' };
  function aller(v) {
    libereD();
    if (album) {
      album = null;
      souvenirs();
    }
    if (!(v in V)) v = 'avenir';
    if (voyOuv) {
      voyOuv = null;
      voyages();
    }
    vue = v;
    document.body.dataset.vue = v;
    if (v in SEG) sousEnvie = v;
    for (const k in V) $('v-' + k).hidden = k !== v;
    document
      .querySelectorAll('nav button')
      .forEach((b) =>
        b.dataset.v === (v in SEG ? 'envies' : v) ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current'),
      );
    peindreVue();
    scrollTo(0, 0);
  }
  document.querySelectorAll('.seg').forEach((z) =>
    z.append(
      ...Object.entries(SEG).map(([k, t]) => {
        const b = el('button', { textContent: t, onclick: () => aller(k) });
        b.setAttribute('aria-pressed', z.parentElement.id === 'v-' + k);
        return b;
      }),
    ),
  );
  const ICO = {
    avenir: '<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 2.8v4M16 2.8v4"/>',
    envies: '<path d="M12 20.5C5 15.6 2.8 12.4 2.8 8.9A4.9 4.9 0 0 1 12 6.6a4.9 4.9 0 0 1 9.2 2.3c0 3.5-2.2 6.7-9.2 11.6Z"/>',
    voyages: '<path d="M2.5 19.5L9.5 6l4.2 8 2.3-3.6 5.5 9.1Z"/><circle cx="17.6" cy="5.4" r="1.9"/>',
    souvenirs:
      '<rect x="3" y="4.5" width="18" height="15" rx="3.5"/><path d="M3.5 16.5l5-5 4.2 4.2 2.6-2.6 5.2 5"/><circle cx="15.8" cy="9" r="1.3"/>',
  };
  {
    const g = matchMedia('(min-width:760px)'),
      f = () => void 0;
    f();
    g.addEventListener('change', f);
  }
  document.querySelector('nav').append(
    ...Object.entries(V)
      .filter(([k]) => k === 'envies' || !(k in SEG))
      .map(([k, t]) => {
        const b = el(
          'button',
          {
            innerHTML: '<svg viewBox="0 0 24 24" aria-hidden="true">' + ICO[k] + '</svg>',
            onclick: () => aller(k === 'envies' ? sousEnvie : k),
          },
          el('span', { textContent: t }),
        );
        b.dataset.v = k;
        return b;
      }),
  );
  document.querySelectorAll('[data-ajout]').forEach((b) => (b.onclick = () => ouvrir(b.dataset.ajout)));

  let prevu = 0;
  function tout() {
    if (prevu) return;
    prevu = setTimeout(() => {
      prevu = 0;
      dessiner();
    }, 30);
  }
  const ECRANS = {
      avenir() {
        avenir();
      },
      envies() {
        pourVous();
        envies();
      },
      restos,
      voyages,
      souvenirs,
    },
    aFaire = new Set(Object.keys(ECRANS));
  // L'app est restée ouverte jusqu'au lendemain : les « dans 3 jours » se remettent à jour
  let jourVu = auj();
  document.addEventListener('visibilitychange', () => {
    if (document.hidden || jourVu === auj()) return;
    jourVu = auj();
    sCle = '';
    dessiner();
  });
  // ---- Le livre : une maquette A5 (148 × 210 mm) composée toute seule à partir des souvenirs. Toutes les mesures sont en millimètres (--u).
  const LV = { cle: null, pages: [], retir: {}, chang: {}, couvs: {}, total: 0 },
    MESURES = new Map(),
    clef = () => (QUI === 'deux' ? '' : QUI + ':') + LV.cle;
  try {
    const m = JSON.parse(localStorage.getItem(window.DEMO.livre) || 'null');
    if (m) {
      LV.retir = m.r || {};
      LV.chang = m.c || {};
      LV.couvs = m.v || {};
    }
  } catch {}
  const garderLV = () => {
    try {
      localStorage.setItem(window.DEMO.livre, JSON.stringify({ r: LV.retir, c: LV.chang, v: LV.couvs }));
    } catch {}
  };
  const CX = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg>',
    CH = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  document.body.append(
    Object.assign(el('dialog', { id: 'livre', ariaLabel: 'Votre livre' }), {
      innerHTML: `<div class="lvT"><div class="lvC" role="group" aria-label="Choisir le livre"></div><button class="croix" id="lvFin" aria-label="Fermer">${CX}</button></div>
<div class="lvZ"><button id="lvP" class="lvF" aria-label="Page précédente">${CH('M15 5l-7 7 7 7')}</button><div id="lvB" tabindex="0" role="group" aria-label="Pages du livre"></div><button id="lvS" class="lvF" aria-label="Page suivante">${CH('M9 5l7 7-7 7')}</button></div>
<p id="lvN" role="status"></p><div class="lvR" role="group" aria-label="Aller à"></div><p id="lvI"></p><div class="lvA"><button class="fort" id="lvPdf">Enregistrer en PDF</button><button id="lvCouv">Autre couverture</button><button id="lvCom">Commander</button></div>`,
    }),
    Object.assign(el('dialog', { id: 'lvPh', className: 'rose bas', ariaLabel: 'Changer la photo' }), {
      innerHTML: `<div class="prise" aria-hidden="true"></div><button class="croix" aria-label="Fermer">${CX}</button><h2>Changer la photo</h2><p class="doux" style="margin-top:6px"></p><div class="grille" style="margin-top:16px"></div><div class="acts"><button id="lvOte">Retirer du livre</button></div>`,
    }),
  );

  // Le tri des photos se fait sur l'appareil : netteté, lumière, et une empreinte pour repérer les doublons
  function mesurer(s, id) {
    if (!MESURES.has(id))
      MESURES.set(
        id,
        (async () => {
          const r = { ratio: 1.5, net: 1, lum: 128, emp: null };
          try {
            const i = new Image();
            i.crossOrigin = 'anonymous';
            i.src = IMG(mini(s, id));
            await Promise.race([i.decode(), new Promise((_, non) => setTimeout(non, 8000))]);
            r.ratio = i.naturalWidth / i.naturalHeight;
            const lire = (w, h) => {
              const c = el('canvas', { width: w, height: h }).getContext('2d', { willReadFrequently: true });
              c.drawImage(i, 0, 0, w, h);
              const d = c.getImageData(0, 0, w, h).data,
                g = new Float32Array(w * h);
              for (let k = 0; k < g.length; k++) g[k] = d[k * 4] * 0.3 + d[k * 4 + 1] * 0.59 + d[k * 4 + 2] * 0.11;
              return g;
            };
            const w = 160,
              h = Math.max(8, Math.round(160 / r.ratio)),
              g = lire(w, h);
            let a = 0,
              b = 0,
              n = 0,
              l = 0;
            for (let y = 1; y < h - 1; y++)
              for (let x = 1; x < w - 1; x++) {
                const k = y * w + x,
                  v = 4 * g[k] - g[k - 1] - g[k + 1] - g[k - w] - g[k + w];
                a += v;
                b += v * v;
                l += g[k];
                n++;
              }
            r.net = b / n - (a / n) ** 2;
            r.lum = l / n;
            const e = lire(9, 8);
            r.emp = [];
            for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) r.emp.push(e[y * 9 + x] > e[y * 9 + x + 1]);
          } catch {}
          return r;
        })(),
      );
    return MESURES.get(id);
  }
  async function meilleures(s, max) {
    const hors = new Set(LV.retir[clef()] || []),
      cv = couv(s);
    let l = await Promise.all(
      photos(s)
        .filter((id) => !hors.has(id))
        .map(async (id) => ({ id, s, jour: s.quand?.[id] || '', ...(await mesurer(s, id)) })),
    );
    const med = [...l].sort((a, b) => a.net - b.net)[l.length >> 1]?.net || 1,
      note = (p) => (p.id === cv ? 1e3 : 0) + Math.log(p.net + 1) - (p.lum < 12 || p.lum > 243 ? 4 : 0);
    if (l.length > 3) l = l.filter((p) => p.id === cv || p.net > med * 0.06);
    l = l.filter(
      (p, i) =>
        !l.some(
          (q, j) =>
            j !== i &&
            p.emp &&
            q.emp &&
            p.emp.filter((v, k) => v !== q.emp[k]).length < 11 &&
            (note(q) > note(p) || (note(q) === note(p) && j < i)),
        ),
    );
    // Trop de photos : on garde la meilleure de chaque tranche, pour raconter tout le moment et pas seulement son début
    if (l.length > max) {
      const g = [];
      for (let k = 0; k < max; k++) {
        const t = l.slice(Math.round((k * l.length) / max), Math.round(((k + 1) * l.length) / max));
        g.push(t.sort((a, b) => note(b) - note(a))[0]);
      }
      l = g;
    }
    const ch = LV.chang[clef()] || {};
    return Promise.all(
      l.map(async (p) =>
        ch[p.id] && photos(s).includes(ch[p.id]) ? { ...p, id: ch[p.id], dorig: p.id, ...(await mesurer(s, ch[p.id])) } : p,
      ),
    );
  }
  // Une photo en hauteur prend la page. Deux photos en largeur l'une sur l'autre remplissent exactement un A5.
  function enPages(l, cible) {
    const u = l.map((p) => [p]),
      large = (p) => p.ratio > 1.1;
    for (let i = u.length - 1; i > 0 && u.length > cible; i--) {
      if (!u[i] || u[i].length > 1 || !large(u[i][0])) continue;
      let j = i - 1;
      while (j >= 0 && (u[j].length > 1 || !large(u[j][0]))) j--;
      if (j < 0) continue;
      u[j].push(u[i][0]);
      u.splice(i, 1);
    }
    let n = 0;
    return u.map((g) => ({
      k: g.length > 1 ? 'duo' : large(g[0]) ? 'seule' : 'pleine',
      ph: g,
      v: g.length > 1 || !large(g[0]) ? 0 : n++ % 2,
    }));
  }

  const cleD = (h) => (/img\/([a-z]+)\.svg/.exec(h) || [])[1],
    VOYAGES = 'ile montagne lac glace phare tram cite'.split(' ');
  const couvAn = (a) => {
    const { S, R } = bilan(a),
      u = (l) => [...new Set(l.filter(Boolean))],
      t = S.map((s) => cleD(vueS(s))),
      V = u([...t.filter((k) => VOYAGES.includes(k)), 'montagne', 'ile']),
      M = u([...t.filter((k) => !VOYAGES.includes(k) && k !== 'valise'), ...R.map(sceneL), 'table', 'club', 'nature', 'expo']);
    const im = (k, x, y, l) =>
      `<ellipse cx="${x + l / 2}" cy="${y + l * 0.93}" rx="${l * 0.42}" ry="${l * 0.06}" fill="#5a1236" opacity=".22"/><image href="../img/o-${k}.svg" x="${x}" y="${y}" width="${l}" height="${l}"/>`;
    return (
      '<svg viewBox="0 0 296 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><image href="../img/couverture.svg" width="296" height="420"/>' +
      im(V[0], 6, 126, 78) +
      im(V[1], 214, 128, 76) +
      im(M[1], 214, 238, 68) +
      im(M[0], 14, 238, 88) +
      im(M[2], 214, 328, 76) +
      '<image href="../img/nous.svg" x="88" y="306" width="104" height="112.700"/></svg>'
    );
  };
  const illAn = (a) => Object.assign(el('div', { className: 'ill' }), { innerHTML: couvAn(a) });
  const dessAn = (a) => {
    const s = estG() && bilan(a).S.find((q) => dure(q) > 1 && ailleurs(q));
    return s ? vueS(s) : PAYS[0][1];
  };
  const livres = () =>
    [...new Set(D.souvenirs.filter((q) => jour(q.date) && reste(q.date) <= 0).map((q) => q.date.slice(0, 4)))]
      .sort()
      .reverse()
      .filter((a) => bilan(a).S.length > 2)
      .map((a) => ({ cle: a, nom: a }))
      .concat(
        D.souvenirs
          .filter((q) => dure(q) > 1 && photos(q).length > 9)
          .sort((a, b) => (a.date < b.date ? 1 : -1))
          .map((q) => ({ cle: q.id, nom: q.titre, s: q })),
      );
  const vueS = (s) => {
      const v = dessinSouv(s);
      return v.innerHTML;
    },
    km1 = (s) => {
      const d = ailleurs(s);
      return d ? Math.round((2 * Math.max(...d.map(kmParis))) / 10) * 10 : 0;
    };
  async function composer(cle) {
    const L = livres().find((x) => x.cle === cle);
    if (!L) return null;
    const P = [],
      an = !L.s,
      ajout = (...p) => P.push(...p),
      gauche = (q) => {
        if (P.length % 2 === 0) ajout(q);
      };
    let dispo = 0;
    const faitDe = (s) => [km1(s) && km1(s).toLocaleString('fr-FR') + ' km aller-retour', nb(dure(s), 'jour')].filter(Boolean).join(', ');
    for (const s of an ? bilan(cle).S : [L.s]) for (const id of photos(s)) mesurer(s, id); // toutes les photos se chargent ensemble
    if (an) {
      const { S, R } = bilan(cle),
        V = S.filter((q) => dure(q) > 1 && ailleurs(q)),
        O = S.filter((q) => !V.includes(q)),
        fin = pagesRecap(cle).at(-1);
      dispo = S.reduce((n, q) => n + photos(q).length, 0);
      ajout(
        { k: 'titre', t: cle, s: 'Notre année' + ens(), ch: 'Début' },
        { k: 'chiffres', t: "L'année en chiffres", som: fin.som },
        { k: 'sommaire' },
      );
      for (const s of V) {
        const l = await meilleures(s, 5);
        gauche({ k: 'couleur', f: 'mer', d: vueS(s) });
        ajout(
          {
            k: 'ouverture',
            f: 'mer',
            e: 'Voyage',
            s,
            t: s.titre,
            a: periode(s),
            b: faitDe(s),
            m: s.mot,
            d: vueS(s),
            ch: s.titre,
            gr: 'Nos voyages',
          },
          ...enPages(l, 3),
        );
      }
      let i = 0;
      for (const s of O) {
        const l = await meilleures(s, 3),
          t = l.findIndex((p) => p.ratio > 1.1),
          tete = t >= 0 ? l.splice(t, 1)[0] : null;
        gauche({ k: 'couleur', f: 'prune', d: vueS(s) });
        ajout(
          {
            k: 'moment',
            s,
            t: s.titre,
            a: [periode(s), s.lieu].filter(Boolean).join(', '),
            m: s.mot,
            b: s.infos,
            ph: tete ? [tete] : [],
            d: vueS(s),
            ch: i++ ? '' : 'Sorties',
            gr: 'Nos sorties',
          },
          ...(l.length ? enPages(l, 1) : [{ k: 'couleur', f: ['prune', 'rose', 'jaune'][i % 3], d: vueS(s) }]),
        );
      }
      if (R.length) {
        gauche({ k: 'coller' });
        ajout({
          k: 'ouverture',
          f: 'jaune',
          e: cle,
          t: 'Nos adresses',
          a: nb(R.length, 'lieu').replace('lieus', 'lieux') + ens(),
          d: SCENES.table,
          ch: 'Adresses',
          gr: 'Et aussi',
        });
        for (let k = 0; k < R.length; k += 5) ajout({ k: 'adresses', l: R.slice(k, k + 5) });
      }
      const F = D.phrases.filter((f) => S.some((s) => s.id === f.souv));
      if (F.length) ajout({ k: 'phrases', l: F.slice(0, 3), t: "Ce qu'on en garde", ch: "Ce qu'on en garde", gr: 'Et aussi' });
      const env = D.envies
          .filter((e) => e.titre && (!jour(e.date) || reste(e.date) >= 0))
          .sort((a, b) => coeurs(b.id).size - coeurs(a.id).size)
          .slice(0, 5),
        voy = D.voyages.filter((v) => !v.fini);
      if (env.length || voy.length) ajout({ k: 'suite', env, voy, ch: 'La suite', t: 'La suite', gr: 'Et aussi' });
    } else {
      const s = L.s,
        l = await meilleures(s, 40),
        R = bilan(s.date.slice(0, 4)).R.filter((r) => r.date >= s.date && r.date <= s.fin),
        J = [...new Set(l.map((p) => p.jour).filter(Boolean))].sort();
      dispo = photos(s).length;
      ajout(
        { k: 'titre', t: s.titre, s: periode(s), ch: 'Début' },
        {
          k: 'chiffres',
          t: 'Le voyage en chiffres',
          som: [
            [dure(s), 'jours'],
            ...(km1(s) ? [[km1(s).toLocaleString('fr-FR'), 'km aller-retour']] : []),
            [dispo, 'photos'],
            ...(R.length ? [[R.length, 'adresses']] : []),
          ],
        },
        { k: 'ouverture', f: 'mer', e: 'Voyage', t: s.titre, a: periode(s), b: faitDe(s), d: vueS(s) },
      );
      if (J.length)
        J.forEach((j, i) => {
          const q = l.filter((p) => p.jour === j);
          ajout(
            {
              k: 'jour',
              n: i + 1,
              a: maj(jour(j).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })),
              f: ['prune', 'jaune', 'mer', 'rose'][i % 4],
              ch: 'Jour ' + (i + 1),
            },
            ...enPages(q, l.length > 30 ? Math.ceil(q.length / 2) : q.length),
          );
        });
      const reste1 = l.filter((p) => !p.jour);
      if (reste1.length) ajout(...enPages(reste1, l.length > 24 ? Math.ceil(reste1.length / 2) : reste1.length));
      if (s.mot) ajout({ k: 'mot', m: s.mot });
      for (let k = 0; k < R.length; k += 5) ajout({ k: 'adresses', l: R.slice(k, k + 5) });
      const F = D.phrases.filter((f) => f.souv === s.id);
      if (F.length) ajout({ k: 'phrases', l: F.slice(0, 3), t: "Ce qu'on en garde", ch: "Ce qu'on en garde" });
    }
    // Un livre a un nombre pair de pages, et au moins 24 : celles qui restent sont à remplir à la main
    let libre = 0;
    while (P.length < 23 || P.length % 2 === 0)
      ajout({ k: 'coller', v: libre++ % 2, ch: libre === 1 ? 'À vous' : '', t: 'À remplir ensemble', gr: 'Et aussi' });
    ajout({ k: 'fin' });
    P.forEach((p, i) => (p.n0 = i + 1));
    const cv = LV.couvs[clef()],
      ph = L.s
        ? photos(L.s).slice(0, 12)
        : bilan(cle)
            .S.filter((q) => photos(q).length)
            .map(couv),
      scv = L.s || bilan(cle).S.find((q) => photos(q).includes(cv));
    const pho = new Set(P.flatMap((p) => (p.ph || []).map((q) => q.id)));
    LV.choisies = pho.size;
    LV.dispo = dispo;
    LV.couvPh = ph;
    const c = {
      k: 'couv',
      t: L.nom,
      s: an ? 'Notre année' + ens() : periode(L.s),
      f: an ? (estG() ? 'jaune' : 'prune') : 'mer',
      img: ph.includes(cv) ? cv : null,
      scv,
      d: an ? dessAn(cle) : vueS(L.s),
      belle: an && cle,
      ch: 'Couverture',
    };
    return [c, ...P, { k: 'dos', f: c.f }];
  }

  // Le dessin de chaque page
  const T = (c, t, b = 'p') => el(b, { className: c, textContent: t }),
    dess = (d) => {
      const v = el('div', { className: 'ill' });
      v.innerHTML =
        '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
        d
          .replace(/#1f7a7e|#1f8a94/g, '#1f767b')
          .replace(/cx="(300|286)"/, 'cx="256"')
          .replace('cy="72"', 'cy="42"') +
        '</svg>';
      return v;
    },
    // Un titre long rétrécit pour que son plus long mot tienne sur la ligne
    gros = (t, max = 30) => {
      const m = Math.max(...t.split(/[\s-]+/).map((x) => x.length)),
        e = T('t1', t, 'h2');
      e.style.fontSize = `calc(${Math.min(max, 112 / (m * 0.6), t.length > 26 ? 17 : t.length > 16 ? 21 : max).toFixed(1)}*var(--u))`;
      return e;
    };
  const pho = (p, c) =>
    el(
      'button',
      { className: 'ph ' + c, ariaLabel: 'Changer cette photo de ' + p.s.titre, onclick: () => changer(p) },
      el('img', { src: IMG(p.id), alt: '', loading: 'lazy', decoding: 'async', crossOrigin: 'anonymous' }),
    );
  function page(p, P) {
    const x = el('div', { className: 'pg k-' + p.k + (p.v ? ' v1' : '') });
    if (p.f) {
      teinte(x, p.f);
      x.classList.add('co');
    }
    const nue = p.belle && !p.img;
    if (nue) x.classList.add('belle');
    const F = {
      couv: () => [
        nue
          ? illAn(p.belle)
          : p.img
            ? el('div', { className: 'ill' }, el('img', { src: IMG(p.img), alt: '', crossOrigin: 'anonymous' }))
            : dess(p.d),
        el('div', { className: 'tx' }, gros(p.t), T('t3', p.s)),
        T('sig', noms()),
      ],
      titre: () => [gros(p.t), T('t3', p.s), T('sig', noms())],
      chiffres: () => [
        T('t2', p.t, 'h3'),
        el(
          'div',
          { className: 'chi' },
          ...p.som.slice(0, 8).map(([n, t]) => el('div', {}, T('gn', typeof n === 'number' ? n.toLocaleString('fr-FR') : n), T('', t))),
        ),
      ],
      sommaire: () => {
        let g = '';
        const vus = new Set();
        return [
          T('t2', 'Sommaire', 'h3'),
          el(
            'div',
            { className: 'som' },
            ...P.filter((q) => q.gr && q.t && !vus.has(q.t) && vus.add(q.t)).flatMap((q) => {
              const h = q.gr !== g ? [T('sg', q.gr)] : [];
              g = q.gr;
              return [...h, el('p', { className: 'sl' }, el('span', { textContent: q.t }), el('b', { textContent: q.n0 }))];
            }),
          ),
        ];
      },
      ouverture: () => [
        dess(p.d),
        el(
          'div',
          { className: 'tx' },
          T('et', p.e),
          T('t2 gd', p.t, 'h3'),
          T('fo', p.a),
          ...(p.b ? [T('', p.b)] : []),
          ...(p.m ? [T('mo', p.m)] : []),
        ),
      ],
      moment: () => [
        p.ph.length ? pho(p.ph[0], 'haut') : dess(p.d),
        el(
          'div',
          { className: 'tx' },
          T('et', 'Sortie'),
          T('t2', p.t, 'h3'),
          T('fo', p.a),
          ...(p.m ? [T('mo', p.m)] : p.b ? [T('', p.b)] : []),
        ),
      ],
      couleur: () => [dess(p.d)],
      pleine: () => [pho(p.ph[0], 'tout')],
      duo: () => p.ph.map((q, i) => pho(q, i ? 'bas' : 'haut')),
      seule: () => [
        pho(p.ph[0], p.v ? 'cadre' : 'grand'),
        el(
          'p',
          { className: 'leg' },
          el('b', { textContent: p.ph[0].s.titre }),
          p.ph[0].jour
            ? maj(jour(p.ph[0].jour).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }))
            : periode(p.ph[0].s),
        ),
      ],
      jour: () => [T('nj', p.n), el('div', { className: 'tx' }, T('t2', 'Jour ' + p.n, 'h3'), T('fo', p.a))],
      adresses: () =>
        p.l.map((r) =>
          el(
            'div',
            { className: 'ad' },
            T('t4', r.nom, 'h4'),
            T('do', [r.cuisine, dit(r.date)].filter(Boolean).join(', ')),
            ...(r.lieu ? [T('do', r.lieu)] : []),
            ...(r.mot ? [T('mo', r.mot)] : []),
          ),
        ),
      phrases: () => [
        T('et', "Ce qu'on en garde"),
        ...p.l.map((f) =>
          el(
            'div',
            { className: 'ci' },
            T('cit', f.texte),
            T('do', (BANDE[f.qui] || autre) + ', ' + (D.souvenirs.find((s) => s.id === f.souv)?.titre || '')),
          ),
        ),
      ],
      mot: () => [T('cit', p.m)],
      suite: () => [
        T('t1 pt', 'Et si on…', 'h3'),
        ...p.env.map((e) => T('li', e.titre.replace(/ ?\?+$/, '') + ' ?')),
        ...(p.voy.length ? [T('et', 'Et un jour, partir'), T('li', p.voy.map((v) => v.nom).join(', '))] : []),
      ],
      coller: () =>
        p.v
          ? [T('do', 'Quelques lignes à écrire ensemble'), ...Array.from({ length: 14 }, () => el('i', { className: 'lg' }))]
          : [el('div', { className: 'cad' }, T('do', 'Un billet, une photo, un ticket de caisse : cette place est à vous.'))],
      fin: () => [
        el('div', { className: 'tx' }, T('t4', 'Et si on…', 'h4'), T('do', `Le livre de ${noms()}, composé à partir de leurs souvenirs.`)),
      ],
      dos: () => [T('t4', 'Et si on…', 'h4')],
    };
    x.append(...F[p.k]());
    if (p.n0 && !['pleine', 'duo', 'titre', 'fin', 'couleur'].includes(p.k)) x.append(T('fol ' + (p.n0 % 2 ? 'dr' : 'ga'), p.n0));
    return x;
  }

  const B = () => $('lvB'),
    feuilles = () => [...B().querySelectorAll('.pg')],
    large = () => innerWidth >= 820,
    TAILLE = () => {
      const w = innerWidth,
        h = innerHeight,
        u = large() ? Math.min((w - 150) / 296, (h - 296) / 210) : Math.min((w - 72) / 148, (h - 372) / 210);
      $('livre').style.setProperty('--u', Math.max(1.1, u) + 'px');
    };
  function ou() {
    const b = B(),
      m = b.getBoundingClientRect(),
      c = m.left + m.width / 2,
      l = feuilles();
    let k = 0,
      d = 1e9;
    l.forEach((e, i) => {
      const r = e.getBoundingClientRect(),
        q = Math.abs(r.left + r.width / 2 - c);
      if (q < d - 2) {
        d = q;
        k = i;
      }
    });
    return k;
  }
  function etatLV() {
    const k = ou(),
      n = LV.pages.length - 2,
      p = LV.pages[k];
    if (!p) return;
    const pl = large() && k > 1 && k <= n && LV.pages[k + 1]?.n0 ? `Pages ${k - (k % 2)} et ${k - (k % 2) + 1} sur ${n}` : null;
    $('lvN').textContent = !k ? 'Couverture' : p.k === 'dos' ? 'Dos du livre' : pl || `Page ${k} sur ${n}`;
    let c = 0;
    LV.pages.forEach((q, i) => {
      if (q.ch && i <= (large() && k ? k + 1 : k)) c = i;
    });
    for (const b of document.querySelectorAll('.lvR button')) {
      const on = +b.dataset.p === c;
      if (on && b.ariaPressed !== 'true') b.parentNode.scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' });
      b.setAttribute('aria-pressed', on);
    }
    $('lvP').disabled = !k;
    $('lvS').disabled = p.k === 'dos';
  }
  function allerP(k, doux = true) {
    const e = feuilles()[k];
    if (!e) return;
    const z = large() ? e.closest('.pl') : e,
      b = B(),
      r = z.getBoundingClientRect(),
      m = b.getBoundingClientRect();
    b.scrollBy({
      left: r.left + r.width / 2 - m.left - m.width / 2,
      behavior: doux && !matchMedia('(prefers-reduced-motion:reduce)').matches ? 'smooth' : 'instant',
    });
  }
  async function montrerLivre(cle, garde) {
    const k = garde ? ou() : 0;
    LV.cle = cle;
    TAILLE();
    const P = await composer(cle);
    if (!P || LV.cle !== cle) return;
    LV.pages = P;
    const e = P.map((p) => page(p, P));
    // Planches : la couverture seule, la page 1 à droite, puis deux par deux, comme un vrai livre
    const pl = [[e[0]], [el('div', { className: 'vide' }), e[1]]];
    for (let i = 2; i < e.length - 1; i += 2) pl.push([e[i], e[i + 1]].filter((_, j) => i + j < e.length - 1));
    if (pl.at(-1).length < 2) pl.at(-1).push(el('div', { className: 'vide' }));
    pl.push([e.at(-1)]);
    // L'aimantation est coupée le temps de se placer, sinon le navigateur saute à la page suivante
    B().style.scrollSnapType = 'none';
    B().replaceChildren(...pl.map((q) => el('div', { className: 'pl' }, ...q)));
    document.querySelector('.lvC').replaceChildren(
      ...livres().map((l) => {
        const b = el('button', { textContent: l.nom, onclick: () => montrerLivre(l.cle) });
        b.setAttribute('aria-pressed', l.cle === cle);
        return b;
      }),
    );
    document.querySelector('.lvR').replaceChildren(
      ...P.flatMap((p, i) => {
        if (!p.ch) return [];
        const b = el('button', { textContent: p.ch, onclick: () => allerP(i) });
        b.dataset.p = i;
        return [b];
      }),
    );
    $('lvI').textContent = `A5, ${P.length - 2} pages. ${LV.choisies} photos choisies sur ${LV.dispo}. Touche une photo pour la changer.`;
    requestAnimationFrame(() => {
      allerP(k, false);
      etatLV();
      requestAnimationFrame(() => {
        B().style.scrollSnapType = '';
        etatLV();
      });
    });
  }
  function ouvrirLivre(cle) {
    $('recap').close();
    if (!$('livre').open) $('livre').showModal();
    B().replaceChildren();
    $('lvN').textContent = 'Choix des photos…';
    montrerLivre(cle || livres()[0]?.cle);
  }
  let tLV = 0;
  B().addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(tLV);
      tLV = requestAnimationFrame(etatLV);
    },
    { passive: true },
  );
  const pasLV = (n) => {
    const k = ou();
    allerP(Math.max(0, Math.min(LV.pages.length - 1, large() ? (n > 0 ? (k ? k - (k % 2) + 2 : 1) : k < 2 ? 0 : k - (k % 2) - 1) : k + n)));
  };
  $('lvP').onclick = () => pasLV(-1);
  $('lvS').onclick = () => pasLV(1);
  $('lvFin').onclick = () => $('livre').close();
  $('livre').addEventListener('keydown', (e) => {
    const n = { ArrowLeft: -1, ArrowRight: 1 }[e.key];
    if (n) {
      e.preventDefault();
      pasLV(n);
    }
  });
  addEventListener('resize', () => {
    if ($('livre').open) {
      const k = ou();
      TAILLE();
      allerP(k, false);
      etatLV();
    }
  });
  $('lvCouv').onclick = () => {
    const l = [null, ...LV.couvPh],
      k = l.indexOf(LV.couvs[clef()] ?? null);
    LV.couvs[clef()] = l[(k + 1) % l.length];
    garderLV();
    montrerLivre(LV.cle).then(() => allerP(0, false));
  };
  $('lvCom').onclick = () =>
    fiche(
      'Bientôt',
      'Votre livre, en vrai',
      [
        "Un vrai livre A5, imprimé et livré chez vous. La commande n'est pas encore ouverte.",
        "La version imprimée n'est pas encore ouverte. En attendant, tu peux garder le livre en PDF.",
      ],
      [el('button', { className: 'fort', textContent: "D'accord", onclick: () => $('fiche').close() })],
    );
  // Changer ou retirer une photo
  function changer(p) {
    const z = $('lvPh'),
      dans = new Set(LV.pages.flatMap((q) => (q.ph || []).map((r) => r.id))),
      src = p.dorig || p.id,
      l = photos(p.s).filter((i) => !dans.has(i)),
      refaire = () => {
        garderLV();
        z.close();
        montrerLivre(LV.cle, true);
      };
    z.querySelector('p').textContent = l.length
      ? 'Les autres photos de « ' + p.s.titre + ' ».'
      : 'Toutes les photos de « ' + p.s.titre + ' » sont déjà dans le livre.';
    z.querySelector('.grille').replaceChildren(
      ...l.map((i, k) =>
        vignette(mini(p.s, i), 'Choisir la photo ' + (k + 1), () => {
          (LV.chang[clef()] ??= {})[src] = i;
          refaire();
        }),
      ),
    );
    $('lvOte').onclick = () => {
      (LV.retir[clef()] ??= []).push(src);
      refaire();
      toast('Photo retirée du livre. Elle reste dans vos souvenirs.', () => {
        LV.retir[clef()] = LV.retir[clef()].filter((i) => i !== src);
        garderLV();
        montrerLivre(LV.cle, true);
      });
    };
    z.showModal();
  }
  $('lvPh').querySelector('.croix').onclick = () => $('lvPh').close();
  // Le PDF : les pages dans l'ordre, au vrai format, par l'impression du navigateur
  $('lvPdf').onclick = async () => {
    const b = $('lvPdf');
    b.disabled = true;
    b.textContent = 'Préparation…';
    document.getElementById('impression')?.remove();
    const z = el('div', { id: 'impression' }, ...LV.pages.map((p) => page(p, LV.pages)));
    z.querySelectorAll('img').forEach((i) => (i.loading = 'eager'));
    const st = el('style', { textContent: '@page{size:560px 793px;margin:0}' });
    document.head.append(st);
    document.body.append(z);
    await Promise.all([...z.querySelectorAll('img')].map((i) => i.decode().catch(() => {})));
    const titre = document.title;
    document.title = 'Et si on - ' + (livres().find((l) => l.cle === LV.cle)?.nom || 'livre');
    b.disabled = false;
    b.textContent = 'Enregistrer en PDF';
    addEventListener(
      'afterprint',
      () => {
        document.title = titre;
        st.remove();
        z.remove();
      },
      { once: true },
    );
    window.print();
  };
  // Les entrées : une carte dans Souvenirs, un bouton à la fin du récap et dans la page d'un voyage
  function carteLivre() {
    const l = livres(),
      z = $('lvCarte');
    z.hidden = !l.length;
    if (!l.length || z.dataset.c === QUI + l[0].cle) return;
    z.dataset.c = QUI + l[0].cle;
    const d = el('span', { className: 'lvMini belle' }, illAn(l[0].cle), el('b', { textContent: l[0].nom }));
    z.replaceChildren(
      d,
      el(
        'span',
        {},
        el('strong', { textContent: l[0].cle.length === 4 ? `Votre livre ${l[0].nom}` : 'Votre livre' }),
        'Vos plus belles photos, déjà mises en page.',
      ),
    );
  }
  $('recaps').after(el('button', { id: 'lvCarte', hidden: true, onclick: () => ouvrirLivre() }));
  // ---- La vraie app : entrer, inviter, et Mon compte
  const A = window.APP,
    CC = A.nom + '-compte';
  let compte = {};
  try {
    compte = JSON.parse(localStorage.getItem(CC)) || {};
  } catch {}
  const garderC = () => {
    try {
      localStorage.setItem(CC, JSON.stringify(compte));
    } catch {}
  };
  A.ici = () => QUI;
  // Le nom et la photo viennent de la base ; les goûts, l'âge et le budget restent sur ce téléphone
  function appliquerC() {
    const m = A.S.moi;
    compte.la = !!m;
    if (m) Object.assign(compte, { prenom: m.prenom, photo: m.photo || '' });
    monNom = NOMS[0] = BASE.a = BANDE.a = compte.prenom || '';
    $('moiB')?.replaceChildren(avatar());
  }
  const SVG = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`,
    SY = {
      loupe: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
      bas: '<path d="M6 9l6 6 6-6"/>',
      resto: '<path d="M7 3v7a2.5 2.500 0 0 0 5 0V3M9.500 12v9M17 21V3c-2.500 1-3.500 4-3.500 7 0 2 1 3 3.500 3"/>',
      bar: '<path d="M4 4h16l-8 9zM12 13v7M8 20h8"/>',
      cafe: '<path d="M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5zM16 9h2a2.500 2.500 0 0 1 0 5h-2"/>',
      club: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
      detente: '<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>',
      culture: '<path d="M3 9l9-5 9 5M5 9v9M10 9v9M14 9v9M19 9v9M3 20h18"/>',
      nature: '<path d="M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4"/>',
      autre: '<circle cx="12" cy="12" r="3"/>',
      coeur: '<path d="M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11.500z"/>',
      gens: '<circle cx="9" cy="8" r="3.5"/><path d="M2.500 20c0-4 3-6.500 6.500-6.500s6.500 2.500 6.500 6.500M16 5a3.500 3.500 0 0 1 0 6.500M17.500 14c2.500.8 4 3 4 6"/>',
      photo: '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 16l5-5 4 4 3-2 6 5"/>',
    };
  const avatar = (c = '') => {
    const ph = compte.photo && IMG(compte.photo);
    return el('span', {
      className: 'ava ' + c,
      style: ph ? `background-image:url("${ph}")` : '',
      textContent: ph ? '' : [...(compte.prenom || '?')][0].toUpperCase(),
    });
  };
  const bouton = (t, f, c = '') => el('button', { type: 'button', className: c, textContent: t, onclick: f });
  const croix = (id, t) =>
    `<div class="prise" aria-hidden="true"></div><button class="croix" id="${id}" aria-label="Fermer">${SVG('<path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/>')}</button>${t}`;
  const feuilleD = (id, label, html) => {
    const d = Object.assign(el('dialog', { id, className: 'rose bas', ariaLabel: label }), { innerHTML: html });
    document.body.append(d);
    d.addEventListener('click', (e) => {
      if (e.target === d) d.close();
    });
    return d;
  };
  // ---- Le haut de l'écran : avec qui, et mon compte. La recherche vit à côté des onglets.
  function fermerMenu() {
    document.body.classList.remove('menuQ');
    $('quiB').setAttribute('aria-expanded', 'false');
  }
  document.body.prepend(
    el(
      'div',
      { id: 'haut' },
      Object.assign(
        el('button', {
          id: 'quiB',
          ariaLabel: 'Avec qui ?',
          onclick(e) {
            e.stopPropagation();
            this.setAttribute('aria-expanded', document.body.classList.toggle('menuQ'));
          },
        }),
        { innerHTML: '<span id="quiN"></span>' + SVG(SY.bas) },
      ),
      el('button', { id: 'moiB', ariaLabel: 'Mon compte', onclick: () => monCompte() }, avatar()),
    ),
  );
  document.addEventListener('click', (e) => {
    if (document.body.classList.contains('menuQ') && !e.target.closest('#qui')) fermerMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') fermerMenu();
  });
  {
    const n = document.querySelector('nav'),
      z = el('div', { id: 'barre' });
    n.after(z);
    z.append(
      n,
      Object.assign(el('button', { id: 'chB', ariaLabel: 'Chercher', onclick: () => chercherTout() }), { innerHTML: SVG(SY.loupe) }),
    );
  }
  // ---- La prochaine sortie en grand. Sans rien de prévu, les deux personnages regardent le soleil.
  function grandeImage(x) {
    const z = $('scene'),
      d = !x
        ? null
        : x.t === 'v'
          ? (PAYS.find(([q]) => q.test(simple(x.nom)) || q.test(x.nom)) || PAYS.at(-1))[1]
          : x.t === 'r'
            ? sceneV(sceneL(x.o), x.o.id)
            : SCENES[genreDe([x.nom, x.o.detail].join(' ')) || 'ville'];
    const src = d ? /href="([^"]+)"/.exec(d)[1] : '../img/banc.svg';
    if (z.dataset.s === src) return;
    z.dataset.s = src;
    z.replaceChildren(el('img', { src, alt: '' }));
  }
  // ---- La carte des lieux : un point par adresse à Paris, placé dans son arrondissement
  const ARR = [
    0,
    [2.3364, 48.8626],
    [2.3441, 48.8683],
    [2.36, 48.8629],
    [2.3576, 48.8544],
    [2.3507, 48.8444],
    [2.3329, 48.8491],
    [2.3122, 48.8562],
    [2.3125, 48.8727],
    [2.3375, 48.8771],
    [2.3607, 48.8761],
    [2.3801, 48.8591],
    [2.3959, 48.84],
    [2.3623, 48.8283],
    [2.3265, 48.8331],
    [2.2928, 48.8401],
    [2.27, 48.86],
    [2.3068, 48.8874],
    [2.3482, 48.8926],
    [2.3848, 48.8871],
    [2.4012, 48.8635],
  ];
  const pxP = ([a, b]) => [((a - 2.243) / 0.184) * 400, ((48.9045 - b) / 0.658 / 0.184) * 400];
  const TEINTE = {
    resto: '#ff8068',
    bar: '#ffc93f',
    cafe: '#f7a452',
    club: '#5cc4bb',
    detente: '#ffd9c4',
    culture: '#ffc93f',
    nature: '#5cc4bb',
    autre: '#ffd9c4',
  };
  function plan(l) {
    const z = $('plan'),
      P = l
        .map((x) => {
          const m = /\b75[01](\d\d)\b/.exec(x.lieu || '') || /Paris (\d{1,2})\s*(?:er|e\b|st|nd|rd|th)/i.exec(x.lieu || ''),
            n = m ? +m[1] : 0;
          return n > 0 && n < 21 ? { x, n } : null;
        })
        .filter(Boolean);
    z.hidden = !P.length;
    if (!P.length) return;
    const vu = {},
      hors = l.length - P.length;
    z.replaceChildren(
      el('img', { className: 'fondP', src: '../img/plan.svg', alt: '' }),
      ...P.map(({ x, n }) => {
        const [a, b] = pxP(ARR[n]),
          k = (vu[n] = (vu[n] ?? -1) + 1),
          an = k * 2.4,
          r = k ? 15 + k * 3 : 0,
          t = typeL(x),
          p = el('button', {
            className: 'epg',
            style: `left:${(a + r * Math.cos(an)) / 4}%;top:${(b + r * Math.sin(an) - 18) / 2.62}%;--t:${TEINTE[t]}`,
            innerHTML: SVG(SY[t]),
            ariaLabel: x.nom,
            onclick: () => ficheResto(x),
          });
        return p;
      }),
      ...(hors ? [el('span', { className: 'hors', textContent: nb(hors, 'lieu').replace('lieus', 'lieux') + ' hors de Paris' })] : []),
    );
  }
  // ---- Chercher partout
  const chD = feuilleD(
    'cherch',
    'Chercher',
    croix(
      'chFin',
      '<h2>Chercher</h2><input id="chQ" type="search" placeholder="Un lieu, une envie, un souvenir" autocomplete="off" aria-label="Chercher"><div id="chL" aria-live="polite"></div>',
    ),
  );
  $('chFin').onclick = () => chD.close();
  function chercherTout() {
    $('chQ').value = '';
    trouver();
    chD.showModal();
    $('chQ').focus();
  }
  function trouver() {
    const q = simple($('chQ').value).trim(),
      ok = (...t) => q.split(/\s+/).every((m) => simple(t.join(' ')).includes(m)),
      vers = (v, f) => () => {
        chD.close();
        aller(v);
        f?.();
      },
      V = icone;
    const L =
      q.length < 2
        ? []
        : [
            ...D.envies
              .filter((e) => !e.faite && ok(nomE(e), e.detail || ''))
              .map((e) => [
                V(genreDe([nomE(e), e.detail].join(' ')) || 'ville'),
                nomE(e),
                datee(e) ? jourWa(e.date, e.heure) : 'À faire',
                datee(e) ? vers('avenir') : vers('envies', () => ficheEnvie(e)),
              ]),
            ...D.restos
              .filter((e) => ok(e.nom, e.cuisine || '', e.lieu || ''))
              .map((e) => [
                vignL(e),
                e.nom,
                [e.cuisine, zone(e.lieu)].filter(Boolean).join(' · '),
                vers('restos', () => {
                  rEtat = e.etat;
                  restos();
                  ficheResto(e);
                }),
              ]),
            ...D.voyages
              .filter((x) => ok(x.nom, x.lieu || '', x.mot || ''))
              .map((x) => [paysageV(x.nom), x.nom, 'Voyage', vers('voyages', () => voirVoyage(x.id))]),
            ...D.souvenirs
              .filter((x) => ok(x.titre, x.lieu || '', x.mot || ''))
              .map((x) => [
                photos(x).length ? el('img', { className: 'vue', src: IMG(mini(x, couv(x))), alt: '' }) : dessinSouv(x),
                x.titre,
                periode(x),
                vers('souvenirs', () => {
                  album = x.id;
                  souvenirs();
                  ouvertD();
                }),
              ]),
          ].slice(0, 20);
    $('chL').replaceChildren(
      ...(L.length
        ? [
            el(
              'div',
              { className: 'grp' },
              ...L.map(([i, n, s, f]) =>
                el(
                  'button',
                  { className: 'res', onclick: f },
                  i,
                  el('span', {}, el('strong', { textContent: n }), el('span', { className: 'doux', textContent: s })),
                ),
              ),
            ),
          ]
        : q.length < 2
          ? []
          : [el('p', { className: 'doux vide', textContent: 'Rien trouvé.' })]),
    );
  }
  const paysageV = (n) => icone(cleD((PAYS.find(([q]) => q.test(simple(n)) || q.test(n)) || PAYS.at(-1))[1]));
  $('chQ').oninput = trouver;
  A.change = () => {
    appliquerC();
    lireGroupes();
    garderC();
    sCle = '';
    dessiner();
    if (!compte.la && !bv.open) bienvenue();
    else if (mc.open && mOu !== pageTel && !mc.contains(document.activeElement?.closest?.('input'))) peindreC();
  };
  const DIRE = {
      reseau: 'Pas de connexion. Réessaie dans un instant.',
      trop_vite: "Trop d'essais d'un coup. Attends une minute.",
      cle_entree: 'Cette clé ne marche pas, ou elle a déjà trop servi.',
      invitation_perimee: 'Cette invitation a expiré. Demande-en une nouvelle.',
      deja_deux: "Vous êtes déjà deux ici. Il faut d'abord quitter cet espace.",
      complet: "Il n'y a plus de place ici.",
      code_inconnu: 'Ce code ne marche pas. Vérifie-le, ou prends-en un neuf.',
      notifs_bloquees: "Ton téléphone bloque les notifications de l'app. Autorise-les dans ses réglages, puis réessaie.",
      introuvable: "Ce moment n'existe plus.",
      trop_de_photos: '30 photos au maximum par souvenir.',
      trop_de_groupes: "Tu as déjà beaucoup de groupes. Quittes-en un d'abord.",
    },
    direE = (e) => DIRE[e.message] || "Ça n'a pas marché. Réessaie.";
  // Un bouton qui attend la réponse, et qui dit ce qui ne va pas
  const agir = (b, err, f) => async (e) => {
    e?.preventDefault?.();
    b.disabled = true;
    err.textContent = '';
    try {
      await f();
    } catch (x) {
      err.textContent = direE(x);
    }
    b.disabled = false;
  };
  // ---- Entrer. Un prénom suffit : ni mot de passe, ni e-mail
  const bv = el('dialog', { id: 'bienvenue', ariaLabel: 'Bienvenue' });
  document.body.append(bv);
  bv.addEventListener('cancel', (e) => e.preventDefault());
  const persos = (n = 'parapente') => el('img', { src: `../img/${n}.svg`, alt: '', className: 'persos' }),
    retourB = (f) =>
      Object.assign(el('button', { type: 'button', className: 'ret', ariaLabel: 'Retour', onclick: f }), {
        innerHTML: SVG('<path d="M15 5l-7 7 7 7"/>'),
      });
  // La langue : deux boutons, à l'accueil et dans Mon compte. Le choix est gardé sur le téléphone.
  const LG = document.documentElement.lang,
    langueC = (l) => {
      if (l === LG) return;
      try {
        localStorage.setItem(A.nom + '-langue', l);
        if (A.notifs.ici()) localStorage.setItem(A.nom + '-notifs', '1');
      } catch {}
      location.href = (l === 'en' ? 'en.html' : './') + location.search;
    };
  const segL = (court) => {
    const d = el(
      'div',
      { className: 'lang' + (court ? ' court' : ''), ariaLabel: 'Langue' },
      ...[
        ['fr', 'Français'],
        ['en', 'English'],
      ].map(([k, t]) => {
        const b = el('button', {
          type: 'button',
          textContent: court ? k.toUpperCase() : t,
          ariaLabel: t,
          lang: k,
          onclick: () => langueC(k),
        });
        b.setAttribute('aria-pressed', k === LG);
        return b;
      }),
    );
    d.setAttribute('role', 'group');
    return d;
  };
  // Tant qu'on ne l'a pas renommé, « À deux » suit la langue de l'app
  const nomEsp = (e) => (e.genre === 'deux' && /^. deux$/.test(e.nom) ? 'À deux' : e.nom);
  const montreB = (...k) => {
    if (!compte.la) k[0]?.append(segL(true));
    bv.replaceChildren(...k);
    bv.tabIndex = -1;
    if (!bv.open) bv.showModal();
    bv.scrollTop = 0;
  };
  let recu = {};
  {
    const m = /^#(i|c)=([a-z0-9]{4,20})$/i.exec(location.hash);
    try {
      recu = JSON.parse(sessionStorage.getItem('recu')) || {};
    } catch {}
    if (m) {
      recu[m[1].toLowerCase()] = m[2];
      history.replaceState(null, '', location.pathname + location.search);
      try {
        sessionStorage.setItem('recu', JSON.stringify(recu));
      } catch {}
    }
  }
  addEventListener('hashchange', () => {
    if (/^#[ic]=/i.test(location.hash)) location.reload();
  });
  const fini = (k) => {
    delete recu[k];
    try {
      sessionStorage.setItem('recu', JSON.stringify(recu));
    } catch {}
  };
  const REGLES = () =>
    Object.assign(el('p', { className: 'doux' }), {
      innerHTML:
        '<span>L\'app est ouverte à partir de 15 ans.</span> <a class="lg2" href="confidentialite.html">Ce qu\'on garde, et ce qu\'on ne garde pas</a>',
    });
  function bienvenue() {
    if (recu.i) return invite();
    const ligne = (s, t, d) =>
      el(
        'div',
        { className: 'arg' },
        Object.assign(el('i'), { innerHTML: SVG(SY[s]) }),
        el('span', {}, el('strong', { textContent: t }), d),
      );
    montreB(
      el(
        'div',
        { className: 'bv' },
        persos(),
        el('h1', { textContent: 'Vos envies deviennent des souvenirs' }),
        ligne('coeur', 'Choisissez ensemble', 'Un cœur chacun, et la sortie est trouvée.'),
        ligne('gens', 'À deux ou à plusieurs', 'Un groupe pour chaque bande.'),
        ligne('photo', 'Gardez le meilleur', 'Vos sorties deviennent un album.'),
        el(
          'div',
          { className: 'bas2' },
          bouton('Commencer', () => etapeNom(), 'fort'),
          bouton("J'ai déjà un compte", etapeCode),
          REGLES(),
        ),
      ),
    );
    bv.focus();
  }
  const champN = () => el('input', { id: 'bNomC', autocomplete: 'given-name', maxLength: 20, placeholder: 'Prénom' });
  function etapeNom() {
    const i = champN(),
      k = el('input', { id: 'bCle', autocomplete: 'off', autocapitalize: 'none', maxLength: 20 }),
      err = el('p', { className: 'rouge', role: 'alert' }),
      b = el('button', { className: 'fort', textContent: 'Continuer' });
    montreB(
      el(
        'form',
        {
          className: 'bv et',
          noValidate: true,
          onsubmit: agir(b, err, async () => {
            const n = i.value.trim();
            if (!n) {
              err.textContent = 'Il me faut au moins ton prénom.';
              i.focus();
              return;
            }
            await A.commencer(n, recu.c || k.value.trim(), null);
            fini('c');
            etapeFin();
          }),
        },
        retourB(bienvenue),
        el('h1', { textContent: "Comment tu t'appelles ?" }),
        el('p', { className: 'doux', textContent: "C'est ce que verront les gens avec qui tu sors." }),
        el('label', {}, 'Prénom', i),
        ...(recu.c
          ? []
          : [
              el('label', {}, "Ta clé d'entrée", k),
              el('p', { className: 'doux pt', textContent: "L'app est en test. Demande la clé à la personne qui t'en a parlé." }),
            ]),
        err,
        el('div', { className: 'bas2' }, b),
      ),
    );
    i.focus();
  }
  function etapeCode() {
    const i = el('input', { id: 'bCode', autocomplete: 'off', autocapitalize: 'none', maxLength: 30 }),
      err = el('p', { className: 'rouge', role: 'alert' }),
      b = el('button', { className: 'fort', textContent: 'Retrouver mon compte' });
    montreB(
      el(
        'form',
        {
          className: 'bv et',
          noValidate: true,
          onsubmit: agir(b, err, async () => {
            await A.reprendre(i.value);
            entre();
          }),
        },
        retourB(bienvenue),
        el('h1', { textContent: 'Content de te revoir' }),
        el('p', {
          className: 'doux',
          textContent:
            'Sur ton autre téléphone, ouvre Mon compte puis « Un autre téléphone », et recopie le code ici. Ta clé de secours marche aussi.',
        }),
        el('label', {}, 'Ton code', i),
        err,
        el('div', { className: 'bas2' }, b),
      ),
    );
    i.focus();
  }
  function etapeFin() {
    entre(true);
    montreB(
      el(
        'div',
        { className: 'bv et fin' },
        persos('banc'),
        el('h1', { textContent: `C'est prêt, ${compte.prenom} !` }),
        el('p', {
          className: 'doux',
          textContent: "À deux, c'est mieux : invite la personne avec qui tu sors. Tu peux aussi le faire plus tard.",
        }),
        el(
          'div',
          { className: 'bas2' },
          bouton(
            "Inviter quelqu'un",
            () => {
              bv.close();
              inviterG(A.deux());
            },
            'fort',
          ),
          bouton('Pas maintenant', () => bv.close()),
        ),
      ),
    );
  }
  function entre(reste) {
    A.change();
    if (!reste && bv.open) bv.close();
  }
  // Quelqu'un m'invite : on dit qui, et ce qu'on va partager, avant d'accepter
  async function invite() {
    montreB(el('div', { className: 'bv et fin' }, persos('banc'), el('p', { className: 'doux', textContent: 'On ouvre ton invitation…' })));
    let v;
    try {
      v = await A.invitation(recu.i);
    } catch (e) {
      return montreB(
        el(
          'div',
          { className: 'bv et fin' },
          persos('banc'),
          el('h1', { textContent: 'Pas de connexion' }),
          el('p', { className: 'doux', textContent: direE(e) }),
          el('div', { className: 'bas2' }, bouton('Réessayer', invite, 'fort')),
        ),
      );
    }
    const non = () => {
      fini('i');
      compte.la ? bv.close() : bienvenue();
    };
    if (v?.dedans) {
      fini('i');
      bv.close();
      if (v.sujet) ouvreSujet(v.sujet.c, v.sujet.id);
      return;
    }
    if (!v || v.pleine)
      return montreB(
        el(
          'div',
          { className: 'bv et fin' },
          persos('banc'),
          el('h1', { textContent: 'Cette invitation ne marche plus' }),
          el('p', {
            className: 'doux',
            textContent: v ? 'La place est déjà prise.' : "Une invitation dure sept jours. Demande qu'on t'en renvoie une.",
          }),
          el('div', { className: 'bas2' }, bouton('Continuer', non, 'fort')),
        ),
      );
    if (v.genre === 'evenement') return inviteE(v, non);
    const la = compte.la,
      i = champN(),
      err = el('p', { className: 'rouge', role: 'alert' }),
      b = el('button', { className: 'fort', textContent: v.genre === 'deux' ? `Rejoindre ${v.de}` : 'Rejoindre le groupe' });
    montreB(
      el(
        'form',
        {
          className: 'bv et',
          noValidate: true,
          onsubmit: agir(b, err, async () => {
            const n = i.value.trim();
            if (!la && !n) {
              err.textContent = 'Il me faut au moins ton prénom.';
              i.focus();
              return;
            }
            if (!la) await A.commencer(n, null, recu.i);
            const e = await A.rejoindre(recu.i);
            fini('i');
            entre();
            if (v.genre !== 'deux') changerQui(e);
            toast(v.genre === 'deux' ? `Tu es avec ${v.de}. Tout ce que vous ajoutez se partage.` : `Tu es dans « ${v.nom} ».`);
          }),
        },
        persos('banc'),
        el('h1', { textContent: v.genre === 'deux' ? `${v.de} t'invite` : `${v.de} t'invite dans « ${v.nom} »` }),
        el('p', {
          className: 'doux',
          textContent:
            v.genre === 'deux'
              ? 'Vous aurez les mêmes envies, les mêmes voyages et les mêmes souvenirs. Ce que tu as déjà noté « À deux » viendra avec toi.'
              : 'Le groupe verra ce que tu y ajoutes. Le reste de ton app ne se partage pas.',
        }),
        ...(la ? [] : [el('label', {}, 'Ton prénom', i)]),
        err,
        el('div', { className: 'bas2' }, b, bouton('Non merci', non), ...(la ? [] : [REGLES()])),
      ),
    );
    if (!la) i.focus();
  }
  // ---- Inviter : un lien à envoyer, valable sept jours
  const iv = feuilleD('inviter', 'Inviter', croix('ivFin', '<div id="ivC"></div>'));
  $('ivFin').onclick = () => iv.close();
  async function inviterG(e) {
    const D = e.genre === 'deux',
      z = $('ivC'),
      err = el('p', { className: 'rouge', role: 'alert' }),
      B = el('div', { className: 'acts' });
    z.replaceChildren(
      imG(D ? 'banc' : 'fete', 'gIm'),
      h2G(D ? 'Invite ta moitié' : `Inviter dans « ${e.nom} »`),
      el('p', {
        className: 'gSous',
        textContent: D
          ? 'Envoie-lui ce lien. Il sert une seule fois, et vous partagerez tout ce qui est « À deux ».'
          : 'Envoie ce lien au groupe. Il marche pendant sept jours.',
      }),
      err,
      B,
    );
    if (!iv.open) iv.showModal();
    iv.scrollTop = 0;
    let c;
    try {
      c = await A.inviter(e.id);
    } catch (x) {
      err.textContent = direE(x);
      return;
    }
    const l = location.origin + location.pathname + '#i=' + c,
      t = D ? 'Et si on… choisissait nos sorties ensemble ? Rejoins-moi :' : `Et si on… Rejoins « ${e.nom} » :`;
    B.replaceChildren(...boutonsLien(t, l, err));
  }
  // ---- Un groupe : son nom, ses gens, inviter, partir
  const listeP = (e) => {
    const L = e.membres.filter((m) => m.id !== A.S.moi.id).map((m) => m.prenom);
    return L.length ? liste(['Toi', ...L]) : "Toi seul pour l'instant";
  };
  let quiLu = false;
  function lireGroupes() {
    const S = A.S;
    for (const o of [BASE, BANDE]) for (const k in o) if (k !== 'a') delete o[k];
    const x = A.autre();
    if (x) BASE.b = BANDE.b = x.prenom;
    autre = NOMS[1] = x?.prenom || "L'autre";
    GRB.deux.m = x ? ['a', 'b'] : ['a'];
    {
      const d = A.deux();
      if (d) GR.deux.nom = nomEsp(d);
    }
    for (const k in GR) if (k !== 'deux') delete GR[k];
    S.espaces
      .filter((e) => e.genre === 'groupe')
      .forEach((e, n) => {
        GR[e.id] = {
          nom: e.nom,
          c: TEINTESG[n % TEINTESG.length],
          m: e.membres.map((p) => {
            const k = A.lettre(p.id);
            BANDE[k] ??= p.prenom;
            return k;
          }),
        };
      });
    for (const e of S.espaces) if (e.genre === 'evenement') for (const p of e.membres) BANDE[A.lettre(p.id)] ??= p.prenom;
    for (const e of S.espaces) for (const p of e.membres) BANDE[A.lettre(p.id)] ??= p.prenom;
    // quelqu'un est parti, mais ses dépenses comptent encore
    for (const d of TOUS.depenses || []) for (const k of [d.par, ...d.pour]) BANDE[k] ??= 'Ancien membre';
    // On rouvre là où on était : le dernier groupe choisi sur ce téléphone
    carteN();
    if (!quiLu && S.moi) {
      quiLu = true;
      const q = compte.qui;
      if (q && q !== QUI && (q === 'tout' || GR[q])) {
        QUI = q;
        for (const c of COL) D[c] = triQui(c);
        sCle = '';
      }
    }
    if (QUI !== 'tout' && !GR[QUI]) {
      QUI = 'deux';
      for (const c of COL) D[c] = triQui(c);
      sCle = '';
    }
    boutonsQui();
  }
  function ouvrirGr() {
    peindreGr();
    $('gr').showModal();
  }
  function peindreGr() {
    const nom = el('input', { id: 'gNom', placeholder: 'Le foot, les collègues', maxLength: 14 }),
      err = el('p', { className: 'rouge', role: 'alert' }),
      b = el('button', { className: 'fort', textContent: 'Créer le groupe' });
    $('gCorps').replaceChildren(
      el(
        'form',
        {
          noValidate: true,
          onsubmit: agir(b, err, async () => {
            const n = nom.value.trim();
            if (!n) {
              err.textContent = 'Donne-lui un nom.';
              nom.focus();
              return;
            }
            const id = await A.groupe(n);
            $('gr').close();
            A.change();
            changerQui(id);
            inviterG(A.S.espaces.find((e) => e.id === id));
          }),
        },
        el('label', {}, 'Nom du groupe', nom),
        el('p', { className: 'doux pt', textContent: 'Tu pourras inviter tout le monde juste après, avec un lien.' }),
        err,
        el('div', { className: 'acts' }, b),
      ),
    );
  }
  // ---- Mon compte : l'essentiel sur une page, le reste derrière quatre lignes
  const mc = feuilleD('moncompte', 'Mon compte', croix('mFin', '<div id="mCorps2"></div>'));
  let mOu = null;
  $('mFin').onclick = () => mc.close();
  mc.addEventListener('close', () => {
    mOu = null;
    sCle = '';
    dessiner();
    if (QUI !== 'tout') pourVousG();
  });
  function monCompte() {
    mOu = null;
    peindreC();
    if (!mc.open) mc.showModal();
    mc.scrollTop = 0;
  }
  const ligneC = (t, s, f, c = '') =>
      el(
        'button',
        { type: 'button', className: 'lg lg3 ' + c, onclick: f },
        el('span', {}, el('strong', { textContent: t }), ...(s ? [el('span', { className: 'doux', textContent: s })] : [])),
      ),
    allerC = (f) => () => {
      mOu = f;
      peindreC();
      mc.scrollTop = 0;
    };
  // La page d'un groupe, depuis le menu du haut
  function gererG(id) {
    mOu = () => pageE(id);
    peindreC();
    if (!mc.open) mc.showModal();
    mc.scrollTop = 0;
  }
  function peindreC() {
    $('mCorps2').replaceChildren(
      ...(mOu
        ? [
            retourB(() => {
              mOu = null;
              peindreC();
              mc.scrollTop = 0;
            }),
            ...mOu(),
          ]
        : accueilC()),
    );
  }
  function accueilC() {
    const ph = el('input', {
        type: 'file',
        accept: 'image/jpeg,image/png,image/webp',
        async onchange() {
          if (!this.files[0]) return;
          try {
            const { id } = await assets.upload(await carre(this.files[0]));
            await A.profil(compte.prenom, id);
            A.change();
            peindreC();
          } catch {
            toast('Photo illisible. Essaie en JPEG.');
          }
        },
      }),
      G2 = A.S.espaces.filter((e) => e.genre !== 'solo' && e.genre !== 'evenement'),
      seul = !A.autre();
    return [
      el(
        'div',
        { className: 'tete2' },
        el(
          'label',
          { className: 'phL' },
          avatar('xl'),
          el('span', { textContent: compte.photo ? 'Changer la photo' : 'Ajouter une photo' }),
          ph,
        ),
        el('h2', { textContent: compte.prenom }),
      ),
      ...(seul
        ? [
            carteB(SY.gens, 'Inviter ma moitié', 'Un lien, et vous partagez vos envies et vos souvenirs.', 'gB invD', () => {
              mc.close();
              inviterG(A.deux());
            }),
          ]
        : []),
      carteB(
        '<path d="M12 20C5 15 3 12 3 8.500a4.500 4.500 0 0 1 9-1 4.500 4.500 0 0 1 9 1c0 3.500-2 6.500-9 11.500z"/>',
        'Tes goûts',
        'Ton portrait, ta carte, et où aller.',
        'gB',
        () => {
          mc.close();
          ouvrirGouts();
        },
      ),
      el('h3', { textContent: 'Avec qui tu sors' }),
      el(
        'div',
        { className: 'grp' },
        ...G2.filter((e) => e.genre !== 'deux' || !seul).map((e) =>
          ligneC(
            nomEsp(e),
            listeP(e),
            allerC(() => pageE(e.id)),
          ),
        ),
        ligneC('Nouveau groupe', '', () => {
          mc.close();
          ouvrirGr();
        }),
      ),
      el('h3', { textContent: 'Réglages' }),
      el(
        'div',
        { className: 'grp' },
        ...(installeeC()
          ? []
          : [
              ligneC("Installer l'app", "Son icône sur ton écran d'accueil", async () => {
                const p = A.installer;
                if (!p) return allerC(pageInst)();
                A.installer = null;
                p.prompt();
                const r = await p.userChoice.catch(() => null);
                if (r?.outcome === 'accepted') toast("C'est installé.");
                peindreC();
              }),
            ]),
        el('div', { className: 'lg' }, el('span', { textContent: 'Langue' }), segL()),
        ligneC('Mes infos', 'Prénom, âge, budget', allerC(pageInfos)),
        ligneC(
          'Mes idées',
          "Ce qu'on te propose, et pourquoi",
          allerC(() => [h2G('Mes idées'), ...reglagesG().slice(1)]),
        ),
        ligneC('Un autre téléphone', A.S.moi.secours ? 'Et ta clé de secours' : 'Pense à prendre une clé de secours', allerC(pageTel)),
        ligneC(
          'Notifications',
          A.notifs.possible && A.notifs.ici() ? 'Allumées sur ce téléphone' : 'Pour ne rien rater',
          allerC(pageNotifs),
        ),
        ligneC('Confidentialité', 'Tes données, et comment partir', allerC(pageConf)),
      ),
    ];
  }
  function pageE(id) {
    const e = A.S.espaces.find((x) => x.id === id);
    if (!e) {
      mOu = null;
      return accueilC();
    }
    const D = e.genre === 'deux',
      err = el('p', { className: 'rouge', role: 'alert' }),
      pl = D && e.membres.length > 1;
    const part = bouton(
        D ? 'Quitter cet espace' : 'Quitter le groupe',
        () => {
          part.replaceWith(
            el(
              'div',
              { className: 'grp perdu' },
              el('p', {
                className: 'lg',
                textContent: D
                  ? `Tu repartiras d'un espace vide. ${A.autre()?.prenom || ''} gardera ce que vous avez partagé.`
                  : "Tu ne verras plus ce qu'il contient. Les autres le gardent.",
              }),
            ),
            oui,
          );
        },
        'nu',
      ),
      oui = bouton('Oui, quitter', '', 'danger');
    oui.onclick = agir(oui, err, async () => {
      await A.quitter(id);
      mOu = null;
      A.change();
      peindreC();
      toast("C'est fait.");
    });
    // le titre se touche pour changer le nom : la personne qui a créé le groupe, ou l'un des deux
    const nom =
      D || e.mien
        ? el('input', {
            id: 'eNom',
            ariaLabel: 'Renommer',
            value: nomEsp(e),
            maxLength: 14,
            autocomplete: 'off',
            enterKeyHint: 'done',
            onkeydown(x) {
              if (x.key === 'Enter') this.blur();
            },
            async onchange() {
              const v = this.value.trim();
              if (!v || v === nomEsp(e)) {
                this.value = nomEsp(e);
                return;
              }
              this.disabled = true;
              try {
                await A.renommer(id, v);
                A.change();
                peindreC();
                toast('Le groupe a changé de nom.');
              } catch (x) {
                this.disabled = false;
                this.value = nomEsp(e);
                err.textContent = direE(x);
              }
            },
          })
        : null;
    return [
      nom
        ? el(
            'label',
            { className: 'titG' },
            nom,
            Object.assign(el('i', { ariaHidden: 'true' }), {
              innerHTML: SVG('<path d="M4 20l1-4.500L16 4.500a2 2 0 0 1 2.800 0l.7.700a2 2 0 0 1 0 2.800L8.500 19z"/>'),
            }),
          )
        : h2G(nomEsp(e)),
      el(
        'div',
        { className: 'grp', style: 'margin-top:16px' },
        ...e.membres.map((m) =>
          el(
            'div',
            { className: 'lg' },
            rond(A.lettre(m.id)),
            el('span', { textContent: m.id === A.S.moi.id ? 'Toi' : m.prenom, style: 'flex:1;margin-left:12px' }),
          ),
        ),
      ),
      ...(pl
        ? []
        : [
            el(
              'div',
              { className: 'acts' },
              bouton(
                'Inviter',
                () => {
                  mc.close();
                  inviterG(e);
                },
                'fort',
              ),
            ),
          ]),
      err,
      el('div', { style: 'margin-top:26px' }, part),
    ];
  }
  // ---- Les notifications : peu, et chacun choisit ses groupes
  const inter = (t, s, on, f) => {
    const b = el(
      'button',
      {
        type: 'button',
        className: 'lg lg3 inter',
        onclick: async () => {
          b.disabled = true;
          const v = b.getAttribute('aria-checked') !== 'true';
          b.setAttribute('aria-checked', v);
          try {
            await f(v);
          } catch (e) {
            b.setAttribute('aria-checked', !v);
            toast(direE(e));
          }
          b.disabled = false;
        },
      },
      el('span', {}, el('strong', { textContent: t }), ...(s ? [el('span', { className: 'doux', textContent: s })] : [])),
      el('i', { ariaHidden: 'true' }),
    );
    b.setAttribute('role', 'switch');
    b.setAttribute('aria-checked', !!on);
    return b;
  };
  const iosC = () =>
    /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  function pageNotifs() {
    const N = A.notifs,
      z = el('div'),
      dit = el('p', {
        className: 'doux',
        style: 'margin-top:8px',
        textContent: "Un ajout, une envie partagée, une arrivée dans un groupe, et la veille d'une sortie. Rien d'autre.",
      });
    if (!N.possible)
      return [
        h2G('Notifications'),
        dit,
        ...(iosC() && !installeeC()
          ? [
              el('p', {
                style: 'margin-top:14px',
                textContent: "Sur iPhone, il faut d'abord installer l'app sur ton écran d'accueil, puis l'ouvrir depuis son icône.",
              }),
              el('div', { className: 'acts' }, bouton("Installer l'app", allerC(pageInst), 'fort')),
            ]
          : [
              el('p', {
                style: 'margin-top:14px',
                textContent: 'Ce navigateur ne sait pas les recevoir. Essaie avec Chrome, Firefox ou Safari.',
              }),
            ]),
      ];
    const suite = async () => {
      if (!N.ici()) return z.replaceChildren();
      let m = [];
      try {
        m = (await N.etat()).muets;
      } catch {}
      const G = A.S.espaces.filter((e) => e.genre !== 'solo' && e.genre !== 'evenement' && (e.genre === 'groupe' || e.membres.length > 1));
      z.replaceChildren(
        ...(G.length
          ? [
              el('h3', { textContent: 'Pour quels groupes ?' }),
              el('div', { className: 'grp' }, ...G.map((e) => inter(nomEsp(e), '', !m.includes(e.id), (v) => N.sourdine(e.id, !v)))),
            ]
          : []),
        el(
          'div',
          { className: 'acts' },
          bouton("M'envoyer un essai", async function () {
            this.disabled = true;
            try {
              await N.essai();
              toast("C'est parti. Elle arrive dans quelques secondes.");
            } catch (e) {
              toast(direE(e));
            }
            this.disabled = false;
          }),
        ),
      );
    };
    suite();
    return [
      h2G('Notifications'),
      dit,
      el(
        'div',
        { className: 'grp', style: 'margin-top:16px' },
        inter('Sur ce téléphone', '', N.ici(), async (v) => {
          await (v ? N.allumer() : N.eteindre());
          carteN();
          await suite();
        }),
      ),
      z,
    ];
  }
  // Une seule proposition, dans « À venir », dès qu'on est au moins deux quelque part
  const cN = el(
    'div',
    { id: 'cN', hidden: true },
    el('strong', { textContent: 'Être prévenu ?' }),
    el('p', { className: 'doux', textContent: "Quand quelqu'un ajoute une sortie, et la veille du jour J." }),
    el(
      'div',
      { className: 'acts' },
      bouton(
        'Oui',
        async function () {
          this.disabled = true;
          try {
            await A.notifs.allumer();
            toast("C'est noté. Tu choisis tes groupes dans Mon compte.");
          } catch (e) {
            toast(direE(e));
          }
          this.disabled = false;
          compte.notifV = 1;
          garderC();
          carteN();
        },
        'fort',
      ),
      bouton('Non merci', () => {
        compte.notifV = 1;
        garderC();
        carteN();
      }),
    ),
  );
  $('aPrevu').before(cN);
  function carteN() {
    cN.hidden =
      !!compte.notifV ||
      !A.notifs.possible ||
      A.notifs.ici() ||
      Notification.permission === 'denied' ||
      !A.S.espaces.some((e) => e.membres.length > 1);
  }
  // Une notification touchée ouvre le bon groupe, au bon endroit
  A.vers = (v) => {
    const [q, p, id] = String(v || '').split(',');
    for (const d of document.querySelectorAll('dialog[open]')) if (d !== bv) d.close();
    if (q === 'tout' || GR[q]) changerQui(q);
    if (id) ouvreSujet(p, id);
    else if (p) aller(p);
  };
  function pageInfos() {
    const rang = (t, i) => el('label', { className: 'lg' }, el('span', { textContent: t }), i),
      pre = el('input', {
        value: compte.prenom,
        maxLength: 20,
        autocomplete: 'given-name',
        async onchange() {
          const v = this.value.trim();
          if (!v) {
            this.value = compte.prenom;
            return;
          }
          try {
            await A.profil(v, compte.photo);
            A.change();
            toast("C'est noté.");
          } catch (e) {
            this.value = compte.prenom;
            toast(direE(e));
          }
        },
      }),
      an = el('input', {
        type: 'date',
        value: compte.anniv || '',
        onchange() {
          if (this.value && ageDe(this.value) < 15) {
            toast("L'app est ouverte à partir de 15 ans.");
            this.value = compte.anniv || '';
            return;
          }
          compte.anniv = this.value;
          garderC();
          toast("C'est noté.");
        },
      });
    return [
      h2G('Mes infos'),
      el('div', { className: 'grp', style: 'margin-top:16px' }, rang('Prénom', pre), rang('Anniversaire', an), infosG().at(-1)),
      nota("L'âge ouvre les lieux pour adultes, le budget évite les adresses trop chères. Ces deux-là restent sur ton téléphone."),
    ];
  }
  function pageTel() {
    const err = el('p', { className: 'rouge', role: 'alert' }),
      z = el('div'),
      code = (t, c, n) =>
        z.replaceChildren(
          el(
            'div',
            { className: 'codeC' },
            el('strong', { textContent: c.match(/.{1,5}/g).join(' ') }),
            el('span', { className: 'doux', textContent: n }),
          ),
          el(
            'div',
            { className: 'acts' },
            bouton(
              'Copier',
              async function () {
                try {
                  await navigator.clipboard.writeText(c);
                  this.textContent = 'Copié';
                } catch {}
              },
              '',
            ),
            ...(navigator.share ? [bouton("M'envoyer la clé", () => navigator.share({ text: t + ' ' + c }).catch(() => {}))] : []),
          ),
        );
    const a = bouton('Ouvrir sur un autre téléphone', '', 'fort'),
      b = bouton(A.S.moi.secours ? 'Nouvelle clé de secours' : 'Prendre ma clé de secours');
    a.onclick = agir(a, err, async () => {
      code('Mon code Et si on… :', await A.passage(), "Valable quinze minutes. Sur l'autre téléphone : « J'ai déjà un compte ».");
    });
    b.onclick = agir(b, err, async () => {
      code(
        'Ma clé Et si on… :',
        await A.secours(),
        'Garde-la en lieu sûr. Elle ouvre ton compte si tu perds ton téléphone, et on ne pourra pas te la redonner.',
      );
    });
    return [
      h2G('Un autre téléphone'),
      el('p', {
        className: 'gSous',
        textContent: 'Pas de mot de passe ici : un code court pour changer de téléphone, et une clé de secours si tu le perds.',
      }),
      el('div', { className: 'acts' }, a, b),
      err,
      z,
    ];
  }
  const installeeC = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  function pageInst() {
    const u = navigator.userAgent,
      ios = /iPhone|iPad|iPod/.test(u) || (/Macintosh/.test(u) && navigator.maxTouchPoints > 1),
      and = /Android/.test(u),
      E = ios
        ? [
            "Ouvre l'app dans Safari.",
            'Touche le bouton Partager, le carré avec une flèche.',
            "Choisis « Sur l'écran d'accueil », puis « Ajouter ».",
          ]
        : and
          ? [
              "Ouvre l'app dans Chrome.",
              'Touche les trois points, en haut à droite.',
              "Choisis « Ajouter à l'écran d'accueil », puis « Installer ».",
            ]
          : [
              "Ouvre l'app sur ton téléphone : c'est là qu'elle est le mieux.",
              "Sur ordinateur, Chrome et Edge ont un bouton pour l'installer, au bout de la barre d'adresse.",
            ];
    return [
      h2G("Installer l'app"),
      el('p', { className: 'gSous', textContent: "Elle s'ouvre en plein écran, comme les autres." }),
      el('ol', { className: 'etapesI' }, ...E.map((t) => el('li', { textContent: t }))),
      ...(ios
        ? [
            nota(
              "Sur iPhone, l'app installée ne reconnaît pas ton compte la première fois. Prends d'abord un code dans « Un autre téléphone », puis touche « J'ai déjà un compte ».",
            ),
            el('div', { className: 'acts' }, bouton('Prendre un code', allerC(pageTel), 'fort')),
          ]
        : []),
    ];
  }
  // Reprendre ses données depuis un fichier : ce qui est déjà là n'est jamais écrasé
  const COLI = ['envies', 'restos', 'voyages', 'souvenirs', 'etapes', 'coeurs'];
  async function importerC(f, dit) {
    let T;
    try {
      T = JSON.parse(await f.text());
    } catch {
      throw new Error('fichier');
    }
    if (!T || !COLI.some((c) => Array.isArray(T[c]))) throw new Error('fichier');
    const la = ([c, x]) => (TOUS[c] || []).some((y) => (c === 'coeurs' ? y.envie === x.envie && y.qui === 'a' : y.id === x.id)),
      idOk = (i) => typeof i === 'string' && /^[\w-]{1,120}$/.test(i),
      L = COLI.flatMap((c) => (Array.isArray(T[c]) ? T[c] : []).filter((x) => x && idOk(x.id) && !la([c, x])).map((x) => [c, x]));
    let n = 0;
    const P = {};
    for (const [c, x0] of L) {
      const { id, ...x } = x0;
      if ((typeof x.avec === 'string' && x.avec && !GR[x.avec]) || x.avec === 'inv') delete x.avec;
      delete x.evt;
      if (photos(x).length) {
        const ids = [],
          minis = {};
        for (const p of photos(x)) {
          const u = P[p] ?? T.photos?.[p];
          if (!u) continue;
          if (Array.isArray(u)) {
            ids.push(u[0]);
            minis[u[0]] = u[1];
            continue;
          }
          const m = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/.exec(u);
          if (!m) continue;
          dit(`Photo ${Object.keys(P).length + 1} sur ${Object.keys(T.photos).length}…`);
          const o = atob(m[2]),
            b = new Uint8Array(o.length);
          for (let i = 0; i < o.length; i++) b[i] = o.charCodeAt(i);
          const r = await envoyer(new Blob([b], { type: m[1] }));
          P[p] = r;
          ids.push(r[0]);
          if (r[1]) minis[r[0]] = r[1];
        }
        delete x.photo;
        x.photos = ids;
        x.minis = minis;
      }
      if (c === 'coeurs') x.qui = 'a';
      if (c === 'voyages' && x.cote) x.cote = compte.prenom;
      dit(`${++n} sur ${L.length}…`);
      await db.doc(c + '/' + (c === 'coeurs' ? x.envie + '--a' : id)).set(x);
    }
    return n;
  }
  function pageImp() {
    const err = el('p', { className: 'doux', role: 'status' }),
      i = el('input', {
        type: 'file',
        accept: 'application/json,.json',
        async onchange() {
          const f = this.files[0];
          if (!f) return;
          this.disabled = true;
          try {
            const n = await importerC(f, (t) => {
              err.textContent = t;
            });
            err.textContent = n ? "C'est rangé. Tout est dans « À deux »." : 'Tout était déjà là.';
          } catch (e) {
            err.textContent =
              e.message === 'fichier'
                ? "Ce fichier ne vient pas de l'app."
                : "Ça s'est arrêté en route. Reprends le même fichier, la suite s'ajoutera.";
          }
          this.disabled = false;
          this.value = '';
        },
      });
    return [
      h2G('Importer mes données'),
      el('p', { className: 'gSous', textContent: "Choisis le fichier d'une autre app « Et si on… ». Ce que tu as déjà ici ne bouge pas." }),
      el('label', { className: 'fichI' }, 'Ton fichier', i),
      err,
    ];
  }
  function pageConf() {
    return [
      h2G('Confidentialité'),
      el('p', {
        className: 'gSous',
        textContent:
          "Ce que tu ajoutes n'est visible que par les gens de cet espace. Ce que tu mets de côté n'est visible que par toi. Pas de publicité, et rien n'est vendu.",
      }),
      el(
        'div',
        { className: 'grp', style: 'margin-top:18px' },
        Object.assign(el('div'), {
          innerHTML: '<a class="lg lg2" href="confidentialite.html"><span>Ce qu\'on garde, et ce qu\'on ne garde pas</span></a>',
        }).firstChild,
        ligneC('Télécharger mes données', '', exporterC),
        ligneC('Importer mes données', 'Depuis un fichier', allerC(pageImp)),
        ligneC(
          'Me déconnecter de ce téléphone',
          A.S.moi.secours ? '' : "Prends d'abord ta clé de secours, sinon tu ne pourras pas revenir",
          async () => {
            if (!A.S.moi.secours && A.S.moi) {
              return allerC(pageTel)();
            }
            await A.partir();
            location.reload();
          },
        ),
        ligneC('Supprimer mon compte', '', supprimerC, 'rouge'),
      ),
    ];
  }
  async function exporterC() {
    const b = new Blob(
      [
        JSON.stringify(
          {
            prenom: compte.prenom,
            ...Object.fromEntries(
              ['envies', 'restos', 'voyages', 'etapes', 'souvenirs', 'phrases', 'depenses', 'coeurs'].map((k) => [k, TOUS[k] || []]),
            ),
          },
          null,
          1,
        ),
      ],
      { type: 'application/json' },
    );
    try {
      await telech.save({ filename: 'et-si-on-mes-donnees.json', data: b });
      toast('Tes données sont dans tes téléchargements.');
    } catch {
      toast('Le téléchargement est bloqué ici.');
    }
  }
  const sd = feuilleD('suppr', 'Supprimer mon compte', croix('sFin', '<div id="sCorps"></div>'));
  $('sFin').onclick = () => sd.close();
  function supprimerC() {
    const MOT = 'SUPPRIMER',
      err = el('p', { className: 'rouge', role: 'alert' }),
      ok = el('button', { type: 'button', className: 'danger', textContent: 'Supprimer définitivement', disabled: true }),
      i = el('input', {
        id: 'sMot',
        autocomplete: 'off',
        autocapitalize: 'characters',
        oninput() {
          ok.disabled = this.value.trim().toUpperCase() !== MOT;
        },
      });
    ok.onclick = agir(ok, err, async () => {
      await A.effacer();
      try {
        sessionStorage.setItem('parti', '1');
      } catch {}
      location.reload();
    });
    $('sCorps').replaceChildren(
      el('h2', { textContent: 'Supprimer ton compte ?' }),
      el('p', { style: 'margin-top:8px', textContent: "C'est définitif, personne ne pourra le récupérer." }),
      el(
        'div',
        { className: 'grp perdu' },
        ...[
          'Ton prénom, tes photos, tes cœurs et tes mots disparaissent.',
          'Tout ce que tu étais seul à voir disparaît aussi.',
          'Les idées et les sorties partagées restent aux autres.',
        ].map((t) => el('p', { className: 'lg', textContent: t })),
      ),
      el('div', { className: 'acts' }, bouton("Télécharger mes données d'abord", exporterC)),
      el('label', {}, `Pour confirmer, écris ${MOT}`, i),
      err,
      ok,
      bouton('Garder mon compte', () => sd.close(), 'fort large'),
    );
    sd.showModal();
    sd.scrollTop = 0;
  }
  const carre = async (f) => {
    const b = await createImageBitmap(f),
      s = Math.min(b.width, b.height),
      c = el('canvas', { width: 320, height: 320 });
    c.getContext('2d').drawImage(b, (b.width - s) / 2, (b.height - s) / 2, s, s, 0, 0, 320, 320);
    return new Promise((ok, non) => c.toBlob((x) => (x ? ok(x) : non()), 'image/jpeg', 0.88));
  };
  // ---- Qui vient ? Une ligne, la même sur une sortie, un voyage et un souvenir. On invite à ce moment-là, et à rien d'autre.
  const evtDe = (x) => (x?.evt ? A.S.espaces.find((e) => e.id === x.evt) : null),
    estInvite = (x) => {
      const e = evtDe(x);
      return !!e && !e.hote;
    },
    GINV = { nom: 'Invitations', c: '#6b5563', m: ['a'] },
    clesG = { sorties: 'envies' },
    cleQ = (c, id) => (clesG[c] || c) + '/' + id;
  Object.defineProperty(GR, 'inv', { value: GINV, enumerable: false });
  const chezQui = (x) =>
      x.cote
        ? A.S.espaces.find((e) => e.genre === 'solo')
        : x.avec && x.avec !== 'inv'
          ? A.S.espaces.find((e) => e.id === x.avec)
          : x.avec
            ? null
            : A.deux(),
    presents = (x) => (evtDe(x) || chezQui(x))?.membres || [],
    enPlus = (x) => {
      const e = evtDe(x);
      if (!e) return [];
      const g = x.avec === 'inv' ? [{ id: A.S.moi.id }] : chezQui(x)?.membres || [];
      return e.membres.filter((m) => !g.some((q) => q.id === m.id));
    },
    petite = (L, n = 2) => (L.length > n + 1 ? [...L.slice(0, n), `${L.length - n} autres`] : L),
    moiDans = (x) => evtDe(x)?.membres.find((m) => m.id === A.S.moi.id);
  // Les étiquettes d'une carte : d'où ça vient, et qui s'ajoute
  function etqE(x) {
    const P = enPlus(x),
      t = (nom, c) => el('i', { className: 'etq', style: '--g:' + c, textContent: nom }),
      d = !!evtDe(x) && !x.titre && !moiDans(x)?.reponse ? [t('Tu viens ?', '#b3122f')] : [];
    if (x.avec === 'inv')
      return [
        ...d,
        ...(P.length ? [t('Avec ' + liste(petite(P.map((m) => m.prenom))), GINV.c)] : QUI === 'tout' ? [t('De côté', GINV.c)] : []),
      ];
    return [
      ...d,
      ...(QUI === 'tout' ? [t(GR[cleG(x)].nom, GR[cleG(x)].c)] : []),
      ...(P.length ? [t('+ ' + (P.length > 1 ? P.length : P[0].prenom), GINV.c)] : []),
    ];
  }
  const QG = (c) => (c === 'souvenirs' ? 'Qui y était ?' : 'Qui vient ?');
  function ligneG(c, x) {
    if (!x?.id || !A.S.moi) return null;
    const L = presents(x),
      n = L.map((m) => (m.id === A.S.moi.id ? 'Toi' : m.prenom)).sort((a, b) => (b === 'Toi') - (a === 'Toi')),
      att = c !== 'souvenirs' && evtDe(x) && !moiDans(x)?.reponse,
      b = el(
        'button',
        { type: 'button', className: 'gensL', onclick: () => setTimeout(() => ouvrirGens(c, x.id), 60) },
        el(
          'span',
          { className: 'rds', ariaHidden: 'true' },
          ...L.slice(0, 4).map((m) => rond(A.lettre(m.id))),
          ...(L.length > 4 ? [el('i', { className: 'rd plusR', textContent: '+' + (L.length - 4) })] : []),
        ),
        el(
          'span',
          { className: 'gensT' },
          el('strong', { textContent: QG(c) }),
          el('span', { className: 'doux', textContent: n.length > 1 ? liste(petite(n)) : "Toi seul pour l'instant" }),
        ),
        ...(estInvite(x)
          ? []
          : [Object.assign(el('i', { className: 'gensP', ariaHidden: 'true' }), { innerHTML: SVG('<path d="M12 5v14M5 12h14"/>') })]),
      );
    return el('div', { id: 'iGens', className: 'gensZ' }, ...(att ? [carteRep(c, x)] : []), b);
  }
  // La réponse, en un toucher
  const REP = [
    ['oui', 'Je viens'],
    ['peut', 'Peut-être'],
    ['non', 'Pas cette fois'],
  ];
  async function repondreG(c, x, r) {
    try {
      await A.repondre(x.evt, r);
      if (r === 'non') {
        gG.close();
        $('fiche').close();
        album = voyOuv = null;
        dessiner();
      }
      toast({ oui: "C'est noté, tu viens.", peut: "C'est noté : peut-être.", non: "C'est noté. Ça disparaît de ton app." }[r]);
      return true;
    } catch (e) {
      toast(direE(e));
      return false;
    }
  }
  function carteRep(c, x) {
    const e = evtDe(x),
      h = e.membres.find((m) => m.id === e.par);
    return el(
      'div',
      { className: 'repC' },
      el('strong', { textContent: h ? `${h.prenom} t'invite` : 'Tu es invité' }),
      el(
        'div',
        { className: 'repB' },
        ...REP.map(([r, t]) =>
          el('button', { type: 'button', className: r === 'oui' ? 'fort' : '', textContent: t, onclick: () => repondreG(c, x, r) }),
        ),
      ),
    );
  }
  // La feuille : les gens, puis comment en ajouter
  const gG = feuilleD('gens', 'Qui vient ?', croix('gensFin', '<div id="gensC"></div>'));
  $('gensFin').onclick = () => gG.close();
  let gC = null,
    gIdees = false;
  const objetG = () => {
    const c = clesG[gC?.c] || gC?.c;
    return c && (TOUS[c] || []).find((q) => q.id === gC.id);
  };
  function ouvrirGens(c, id) {
    gC = { c, id };
    gIdees = false;
    peindreGens();
    if (!gG.open) gG.showModal();
    gG.scrollTop = 0;
  }
  gG.addEventListener('close', () => {
    gC = null;
  });
  function peindreGens() {
    const c = gC?.c,
      x = objetG();
    if (!x) return gG.close();
    const e = evtDe(x),
      L = presents(x),
      moiId = A.S.moi.id,
      hote = !estInvite(x),
      pas = c === 'souvenirs',
      err = el('p', { id: 'gensE', className: 'rouge', role: 'alert' }),
      titre = x.nom || x.court || x.titre,
      la = new Set(L.map((m) => m.id)),
      dela = new Set((x.avec === 'inv' ? [] : chezQui(x)?.membres || []).map((m) => m.id));
    // ouvrir : ce moment-là, et lui seul, devient visible par les invités
    const ouvre = async () => x.evt || objetG()?.evt || (await A.ouvrirA(cleQ(c, x.id), gIdees)),
      fais = async (f) => {
        let t = '';
        try {
          await f();
        } catch (q) {
          t = direE(q);
        }
        if (gC) {
          peindreGens();
          $('gensE').textContent = t;
        }
      };
    const etat = (m) => (pas || !e ? '' : m.reponse === 'oui' ? 'Vient' : m.reponse === 'peut' ? 'Peut-être' : 'Pas répondu');
    const gens = L.map((m) => {
      const r = el(
        'div',
        { className: 'lg' },
        rond(A.lettre(m.id)),
        el('span', { textContent: m.id === moiId ? 'Toi' : m.prenom, style: 'flex:1;margin-left:12px' }),
        ...(etat(m) ? [el('span', { className: 'doux', textContent: etat(m) })] : []),
      );
      if (e && hote && m.id !== moiId && m.id !== e.par && !dela.has(m.id))
        r.append(
          bouton(
            'Retirer',
            function () {
              if (!this.dataset.sur) {
                this.dataset.sur = '1';
                this.textContent = 'Vraiment ?';
                return;
              }
              this.disabled = true;
              fais(() => A.retirerG(e.id, m.id));
            },
            'mini',
          ),
        );
      return r;
    });
    const vus = new Set(la),
      connus = A.S.espaces.flatMap((q) => q.membres).filter((m) => !vus.has(m.id) && vus.add(m.id)),
      ides = c === 'voyages' ? (TOUS.etapes || []).filter((q) => q.voyage === x.id && (!e || A.ou('etapes/' + q.id) !== e.id)).length : 0;
    const liens = el(
      'div',
      { className: 'acts' },
      bouton(
        'Inviter avec un lien',
        async function () {
          this.disabled = true;
          await (async () => {
            try {
              const id = await ouvre(),
                l = location.origin + location.pathname + '#i=' + (await A.inviter(id)),
                q = c === 'voyages' ? (jour(x.depart) ? periode({ date: x.depart, fin: x.retour }) : '') : jour(x.date) ? dit(x.date) : '',
                t = pas
                  ? `Nos souvenirs de « ${titre} ». Ajoute tes photos :`
                  : `Et si on… ${titre}${q ? ', ' + q : ''}. Dis-moi si tu viens :`;
              liens.replaceChildren(...boutonsLien(t, l, err));
            } catch (q) {
              err.textContent = direE(q);
              this.disabled = false;
            }
          })();
        },
        'fort',
      ),
      ...(c === 'voyages' || c === 'sorties' || c === 'envies'
        ? [
            bouton('Envoyer juste la carte', () => {
              gG.close();
              partager(c === 'voyages' ? carteVoyage(x) : carteSortie(c === 'envies' ? { ...x, date: '' } : x));
            }),
          ]
        : []),
    );
    $('gensC').replaceChildren(
      h2G(QG(c)),
      el('p', { className: 'doux', style: 'margin-top:4px', textContent: titre }),
      ...(e && !pas ? [segR(c, x)] : []),
      el('div', { className: 'grp', style: 'margin-top:16px' }, ...gens),
      err,
      ...(hote
        ? [
            el('h3', { textContent: pas ? 'Ajouter ceux qui y étaient' : 'Inviter' }),
            ...(connus.length
              ? [
                  el(
                    'div',
                    { className: 'gensR' },
                    ...connus.map((m) =>
                      el(
                        'button',
                        {
                          type: 'button',
                          onclick() {
                            this.disabled = true;
                            this.classList.add('va');
                            fais(async () => {
                              await A.ajouterG(await ouvre(), [m.id]);
                              toast(pas ? `${m.prenom} retrouve ce souvenir dans son app.` : `${m.prenom} est invité.`);
                            });
                          },
                        },
                        rond(A.lettre(m.id)),
                        el('span', { textContent: m.prenom }),
                      ),
                    ),
                  ),
                ]
              : []),
            ...(ides
              ? [
                  el(
                    'div',
                    { className: 'grp', style: 'margin-top:12px' },
                    inter(
                      'Montrer nos idées déjà notées',
                      ides > 1 ? `${ides} idées, visibles seulement par vous` : 'Une idée, visible seulement par vous',
                      gIdees,
                      async (v) => {
                        gIdees = v;
                        if (v && e) {
                          await A.ouvrirA(cleQ(c, x.id), true);
                          if (gC) peindreGens();
                        }
                      },
                    ),
                  ),
                ]
              : []),
            liens,
            el('p', {
              className: 'doux petitG',
              textContent:
                (pas
                  ? 'Ils voient ce souvenir et ajoutent leurs photos.'
                  : c === 'voyages'
                    ? 'Ils voient ce voyage et ajoutent leurs idées.'
                    : 'Ils voient cette sortie.') +
                " Rien d'autre de ton app." +
                (aBillet(x) ? ' Les billets sont visibles aussi.' : ''),
            }),
          ]
        : [
            el(
              'div',
              { style: 'margin-top:26px' },
              partirB(c, x, () => gG.close()),
            ),
          ]),
    );
  }
  const segR = (c, x) => {
    const r = moiDans(x)?.reponse,
      d = el(
        'div',
        { className: 'lang segR' },
        ...REP.slice(0, 2).map(([k, t]) => {
          const b = el('button', {
            type: 'button',
            textContent: t,
            async onclick() {
              if (k !== r && (await repondreG(c, x, k)) && gC) peindreGens();
            },
          });
          b.setAttribute('aria-pressed', k === r);
          return b;
        }),
      );
    d.setAttribute('role', 'group');
    d.setAttribute('aria-label', 'Ta réponse');
    return d;
  };
  // Un invité ne supprime rien pour les autres : il s'en va
  const partirB = (c, x, fin) => {
    const t = c === 'souvenirs' ? 'Retirer de mes souvenirs' : 'Ne plus participer',
      b = el('button', {
        type: 'button',
        className: 'supB',
        textContent: t,
        async onclick(e) {
          e.stopPropagation();
          if (!b.dataset.sur) {
            b.dataset.sur = '1';
            b.textContent = 'Vraiment ?';
            return;
          }
          b.disabled = true;
          try {
            await (c === 'souvenirs' ? A.quitter(x.evt) : A.repondre(x.evt, 'non'));
            fin?.();
            album = voyOuv = null;
            $('fiche').close();
            dessiner();
            toast("C'est fait. Les autres le gardent.");
          } catch (q) {
            toast(direE(q));
            b.disabled = false;
          }
        },
      });
    return b;
  };
  const boutonsLien = (t, l, err) => [
    ...(navigator.share ? [bouton('Envoyer le lien', () => navigator.share({ text: t + ' ' + l }).catch(() => {}), 'fort')] : []),
    Object.assign(
      el('a', {
        className: navigator.share ? '' : 'fort',
        textContent: 'Envoyer sur WhatsApp',
        href: wa(t + ' ' + l),
        target: '_blank',
        rel: 'noopener',
      }),
    ),
    bouton('Copier le lien', async function () {
      try {
        await navigator.clipboard.writeText(l);
        this.textContent = 'Copié';
      } catch {
        err.textContent = l;
      }
    }),
  ];
  // Aller droit à une sortie, un voyage ou un souvenir
  function ouvreSujet(c, id) {
    const D1 = clesG[c] || c,
      x = (TOUS[D1] || []).find((q) => q.id === id);
    if (!x) return;
    if (QUI !== 'tout' && cleG(x) !== QUI) changerQui('tout');
    if (D1 === 'souvenirs') {
      aller('souvenirs');
      album = id;
      souvenirs();
      scrollTo(0, 0);
      ouvertD();
    } else if (D1 === 'voyages') voirVoyage(id);
    else {
      const q = agendaCommun().find((q) => q.t === 's' && q.o.id === id);
      aller(q ? 'avenir' : 'envies');
      q ? ficheDate(q) : ficheEnvie(x);
    }
  }
  // L'écran d'une invitation à un moment : quoi, quand, avec qui. Une réponse suffit.
  function inviteE(v, non) {
    const s = v.sujet,
      pas = s.c === 'souvenirs',
      la = compte.la,
      i = champN(),
      err = el('p', { className: 'rouge', role: 'alert' }),
      q = jour(s.date) ? maj((s.fin > s.date ? 'Du ' : '') + periode(s)) : '',
      B = [];
    const va = (r) => async () => {
      const n = i.value.trim();
      if (!la && !n) {
        err.textContent = 'Il me faut au moins ton prénom.';
        i.focus();
        return;
      }
      B.forEach((b) => (b.disabled = true));
      err.textContent = '';
      try {
        if (!la) await A.commencer(n, null, recu.i);
        const e = await A.rejoindre(recu.i);
        await A.repondre(e, r).catch(() => {});
        fini('i');
        entre();
        changerQui('tout');
        ouvreSujet(s.c, s.id);
        toast(pas ? 'Ce souvenir est aussi à toi. Ajoute tes photos.' : r === 'oui' ? "C'est noté, tu viens." : "C'est noté : peut-être.");
      } catch (x) {
        err.textContent = direE(x);
      }
      B.forEach((b) => (b.disabled = false));
    };
    B.push(
      ...(pas ? [bouton('Voir ce souvenir', va('oui'), 'fort')] : [bouton('Je viens', va('oui'), 'fort'), bouton('Peut-être', va('peut'))]),
      bouton(pas ? 'Non merci' : 'Pas cette fois', non, 'nu'),
    );
    montreB(
      el(
        'form',
        {
          className: 'bv et',
          noValidate: true,
          onsubmit(e) {
            e.preventDefault();
            B[0].click();
          },
        },
        persos({ souvenirs: 'banc', voyages: 'parapente' }[s.c] || 'fete'),
        el('p', {
          className: 'doux',
          style: 'margin-top:20px',
          textContent: pas ? `${v.de} partage un souvenir avec toi` : `${v.de} t'invite`,
        }),
        el('h1', { style: 'margin-top:4px', textContent: s.titre }),
        ...(q || s.lieu ? [el('p', { style: 'font-weight:600', textContent: [q, s.lieu].filter(Boolean).join(' · ') })] : []),
        el('p', { className: 'doux', textContent: 'Avec ' + liste(petite(v.gens || [v.de], 3)) }),
        ...(la ? [] : [el('label', {}, 'Ton prénom', i)]),
        err,
        el('div', { className: 'bas2' }, ...B, ...(la ? [] : [REGLES()])),
      ),
    );
  }

  // ---- Au départ : on attend de savoir si ce téléphone est déjà connecté. Sans réseau, on montre ce qu'on avait.
  appliquerC();
  A.pret.then((r) => {
    appliquerC();
    try {
      if (sessionStorage.getItem('parti')) {
        sessionStorage.removeItem('parti');
        toast('Ton compte et tes données sont effacés.');
      }
    } catch {}
    if (!compte.la) {
      if (r === 'reseau')
        montreB(
          el(
            'div',
            { className: 'bv et fin' },
            persos('banc'),
            el('h1', { textContent: 'Pas de connexion' }),
            el('p', { className: 'doux', textContent: "L'app a besoin d'Internet pour s'ouvrir la première fois." }),
            el(
              'div',
              { className: 'bas2' },
              bouton('Réessayer', () => location.reload(), 'fort'),
            ),
          ),
        );
      else bienvenue();
    } else {
      A.change();
      if (recu.i) invite();
      else if (r === 'reseau') toast('Pas de connexion. Tu vois ce que tu avais la dernière fois.');
      else rappel();
      const v = /^#v=([\w,-]{0,160})$/.exec(location.hash);
      if (v) {
        history.replaceState(null, '', location.pathname + location.search);
        A.vers(v[1]);
      }
    }
  });
  // Un iPhone oublie un site qu'on n'ouvre pas pendant sept jours : dès le lendemain, on propose la clé, au plus tous les trois jours
  function rappel() {
    const n = Date.now(),
      d = compte.rappel || (compte.rappel = n + 72e6);
    garderC();
    if (A.S.moi.secours || n < d) return;
    compte.rappel = n + 2592e5;
    garderC();
    toast("Prends ta clé de secours : elle retrouve tout si ce téléphone t'oublie.", () => {
      mOu = pageTel;
      peindreC();
      mc.showModal();
    });
    $('toast').lastElementChild.textContent = 'La prendre';
  }
  // Un bouton-carte : un dessin, un titre, une ligne
  const carteB = (d, t, l, c, f) => {
    const b = el(
      'button',
      { className: 'capB ' + c, onclick: f },
      el('span', {}, el('strong', { textContent: t }), el('span', { textContent: l })),
    );
    b.insertAdjacentHTML('afterbegin', SVG(d));
    return b;
  };
  // ---- Depuis une capture. Dans cette démo c'est une simulation : trois posts inventés, aucune image n'est lue ni envoyée.
  const pauseK = (t) => new Promise((r) => setTimeout(r, t));
  // ---- On n'arrive pas à choisir : dans un groupe, l'app tire au sort parmi les idées que plusieurs personnes aiment
  const aimees = () => libres().filter((e) => coeurs(e.id).size > 1),
    sD = feuilleD('sort', 'Le tirage', croix('oFin', '<h2></h2><p class="doux" id="oI" role="status"></p><div id="oC"></div>'));
  $('oFin').onclick = () => sD.close();
  sD.querySelector('h2').textContent = 'On laisse le hasard choisir';
  const sortB = carteB(
    '<rect x="4" y="4" width="16" height="16" rx="4.5"/><path d="M9 9h.01M15 15h.01M15 9h.01M9 15h.01"/>',
    "On n'arrive pas à choisir",
    "L'app tire au sort parmi vos idées préférées.",
    'sortB',
    () => {
      sD.showModal();
      lancerSort();
    },
  );
  sortB.hidden = true;
  document.querySelector('#v-envies .filtres').before(sortB);
  const boutonSort = () => {
    sortB.hidden = !estG() || aimees().length < 2;
  };
  let oTour = 0;
  async function lancerSort(sauf) {
    const t = ++oTour,
      L = aimees().filter((e) => e.id !== sauf);
    if (!L.length) return;
    const ici = () => t === oTour && sD.open,
      im = el('img', { alt: '' }),
      nom = el('strong'),
      carte = el('div', { className: 'tire' }, im, nom),
      met = (e) => {
        im.src = `../img/${genreDe([nomE(e), e.detail].join(' ')) || 'ville'}.svg`;
        nom.textContent = nomE(e);
      };
    $('oC').replaceChildren(carte);
    $('oI').textContent = `Tirage parmi les ${L.length} idées que vous êtes plusieurs à aimer.`;
    if (L.length === 1) $('oI').textContent = 'Il ne reste que celle-là.';
    const e = L[Math.floor(Math.random() * L.length)],
      calme = matchMedia('(prefers-reduced-motion:reduce)').matches;
    let k = Math.floor(Math.random() * L.length);
    if (!calme && L.length > 1)
      for (let i = 0; i < 15; i++) {
        k = (k + 1) % L.length;
        met(L[k]);
        await pauseK(70 + i * i * 1.3);
        if (!ici()) return;
      }
    met(e);
    carte.classList.add('ok');
    $('oI').textContent = sauf ? "C'est décidé, plus de relance." : "C'est tombé !";
    $('oC').append(
      el('div', { className: 'chaudsT txt' }, ...pastille(e, coeurs(e.id))),
      el(
        'div',
        { className: 'acts' },
        el('button', {
          className: 'fort',
          textContent: 'Choisir une date',
          onclick() {
            sD.close();
            dater(e);
          },
        }),
        ...(sauf || L.length < 2 ? [] : [el('button', { textContent: 'Relancer, une seule fois', onclick: () => lancerSort(e.id) })]),
      ),
    );
  }
  // ---- Tes goûts. Le même calcul que le serveur, fait ici sur l'appareil : rien ne part, et rien ne se calcule sans un oui.
  const VOC = {
    categorie: [
      ['resto', 'Restos', 'les restos', 'table'],
      ['bar', 'Bars', 'les bars', 'bar'],
      ['cafe', 'Cafés', 'les cafés', 'cafe'],
      ['club', 'Clubs', 'les clubs', 'club'],
      ['scene', 'Concerts et spectacles', 'les spectacles', 'scene'],
      ['expo', 'Expos et musées', 'les expos', 'expo'],
      ['nature', 'Balades et nature', 'la nature', 'nature'],
      ['detente', 'Spas et bains', 'les bains', 'detente'],
      ['jeu', 'Jeux', 'les jeux', 'jeu'],
      ['atelier', 'Ateliers et cours', 'les ateliers', 'atelier'],
      ['voyage', 'Voyages', 'les voyages', 'valise'],
    ],
    cuisine: [
      ['japonais', 'Cuisine japonaise', 'la cuisine japonaise', 'ramen', /japon|japan|ramen|sushi/],
      ['italien', 'Cuisine italienne', 'la cuisine italienne', 'pizza', /itali|pizz|pates|pasta/],
      ['francais', 'Bistrots', 'les bistrots', 'table', /bistro|marche|market/],
      ['oriental', 'Cuisine orientale', 'la cuisine orientale', 'tajine', /persan|persian|maroc|moroc|liban|leban/],
      ['partage', 'Plats à partager', 'les plats à partager', 'table', /partager|sharing/],
      ['brunch', 'Brunchs', 'les brunchs', 'cafe', /brunch|brioche|crepe/],
    ],
    ambiance: [
      ['techno', 'Techno et house', 'la techno', 'club', /techno|house/],
      ['jazz', 'Jazz', 'le jazz', 'scene', /jazz/],
      ['classique', 'Opéra et danse', "l'opéra et la danse", 'scene', /opera|ballet|theatre/],
      ['cocktails', 'Cocktails', 'les cocktails', 'bar', /cocktail|rhum|\brum\b/],
      ['festif', 'Endroits festifs', 'les endroits festifs', 'fete', /karaok|quiz|arcade/],
      ['calme', 'Endroits calmes', 'les endroits calmes', 'detente', /\bspa\b|bains|baths|telephones|phones/],
      ['insolite', 'Lieux insolites', 'les lieux insolites', 'expo', /immersi|cabane|cabin|escape/],
      ['dehors', 'En plein air', 'le plein air', 'nature', /\btoit\b|rooftop|canoe|rando|hike|jardin|garden|petanque/],
    ],
  };
  const CATA = [
    {
      id: 'kaze',
      nom: 'Kazé Ramen',
      type: 'resto',
      cuisine: 'Japonais',
      lieu: '26 rue du Vent, 75011 Paris',
      infos: 'Douze places au comptoir, un bouillon qui mijote dix-huit heures.',
      p: 18,
      j: 6,
      h: '20 h',
      d: 'ramen',
      t: { categorie: ['resto'], cuisine: ['japonais'], quartier: ['11'] },
    },
    {
      id: 'tonbo',
      nom: 'Izakaya Tonbo',
      type: 'resto',
      cuisine: 'Japonais',
      lieu: '7 rue des Libellules, 75010 Paris',
      infos: "Des petites assiettes à partager jusqu'à tard.",
      p: 25,
      j: 5,
      h: '21 h',
      d: 'ramen',
      t: { categorie: ['resto'], cuisine: ['japonais'], quartier: ['10'] },
    },
    {
      id: 'soba',
      nom: 'Soba Kin',
      type: 'resto',
      cuisine: 'Japonais',
      lieu: '19 rue du Sarrasin, 75009 Paris',
      infos: 'Des nouilles coupées au couteau, devant toi.',
      p: 16,
      j: 7,
      h: '13 h',
      d: 'ramen',
      t: { categorie: ['resto'], cuisine: ['japonais'], quartier: ['9'] },
    },
    {
      id: 'mirabelle',
      nom: 'Bar Mirabelle',
      type: 'bar',
      cuisine: 'Cocktails',
      lieu: '4 rue des Vergers, 75002 Paris',
      infos: 'Six cocktails, pas un de plus. Avec ou sans alcool.',
      p: 14,
      j: 5,
      h: '19 h 30',
      d: 'bar',
      t: { categorie: ['bar'], ambiance: ['cocktails'], quartier: ['2'] },
    },
    {
      id: 'tabouret',
      nom: 'Le Tabouret Vert',
      type: 'bar',
      cuisine: 'Cocktails',
      lieu: '31 rue du Citron, 75011 Paris',
      infos: 'Huit tabourets et un barman qui devine.',
      p: 13,
      j: 4,
      h: '20 h',
      d: 'bar',
      t: { categorie: ['bar'], ambiance: ['cocktails'], quartier: ['11'] },
    },
    {
      id: 'renard',
      nom: 'Théâtre du Renard Bleu',
      type: 'culture',
      cuisine: 'Danse',
      lieu: '15 rue de la Rampe, 75009 Paris',
      infos: 'Un ballet de poche, cinquante places.',
      p: 28,
      j: 6,
      h: '20 h 30',
      d: 'scene',
      t: { categorie: ['scene'], ambiance: ['classique'], quartier: ['9'] },
    },
    {
      id: 'poche',
      nom: "L'Opéra de Poche",
      type: 'culture',
      cuisine: 'Opéra',
      lieu: '2 impasse du Rideau, 75018 Paris',
      infos: 'Un grand air, trois musiciens, et toi au premier rang.',
      p: 32,
      j: 4,
      h: '20 h 30',
      d: 'scene',
      t: { categorie: ['scene'], ambiance: ['classique'], quartier: ['18'] },
    },
    {
      id: 'lucioles',
      nom: 'La Cave aux Lucioles',
      type: 'culture',
      cuisine: 'Jazz',
      lieu: '9 rue des Lampions, 75005 Paris',
      infos: 'Deux sets par soir, à la lueur des bougies.',
      p: 22,
      j: 4,
      h: '21 h',
      d: 'scene',
      t: { categorie: ['scene'], ambiance: ['jazz'], quartier: ['5'] },
    },
    {
      id: 'contretemps',
      nom: 'Le Contretemps',
      type: 'culture',
      cuisine: 'Jazz',
      lieu: '44 rue de la Gamme, 75019 Paris',
      infos: 'Une contrebasse, un piano, et personne qui parle.',
      p: 15,
      j: 2,
      h: '20 h 30',
      d: 'scene',
      t: { categorie: ['scene'], ambiance: ['jazz'], quartier: ['19'] },
    },
    {
      id: 'cobalt',
      nom: 'Nuit Cobalt',
      type: 'club',
      cuisine: 'Techno',
      lieu: '70 quai des Grues, 75019 Paris',
      infos: 'Une salle, un son énorme, pas de photo.',
      p: 18,
      j: 6,
      h: '23 h',
      d: 'club',
      ans: 18,
      t: { categorie: ['club'], ambiance: ['techno'], quartier: ['19'] },
    },
    {
      id: 'volt',
      nom: 'Hangar Volt',
      type: 'club',
      cuisine: 'House',
      lieu: '5 rue des Bobines, 75013 Paris',
      infos: "De la house jusqu'au premier métro.",
      p: 20,
      j: 5,
      h: '23 h',
      d: 'club',
      ans: 18,
      t: { categorie: ['club'], ambiance: ['techno'], quartier: ['13'] },
    },
    {
      id: 'pomelo',
      nom: 'Trattoria Pomelo',
      type: 'resto',
      cuisine: 'Italien',
      lieu: '3 rue du Citronnier, 75010 Paris',
      infos: 'Des pâtes fraîches roulées devant toi.',
      p: 24,
      j: 6,
      h: '20 h',
      d: 'pizza',
      veg: 1,
      t: { categorie: ['resto'], cuisine: ['italien'], quartier: ['10'] },
    },
    {
      id: 'lupo',
      nom: 'Forno Lupo',
      type: 'resto',
      cuisine: 'Pizza',
      lieu: '12 rue de la Braise, 75020 Paris',
      infos: 'Quatre pizzas, un four, et la queue qui va avec.',
      p: 16,
      j: 4,
      h: '19 h 30',
      d: 'pizza',
      veg: 1,
      t: { categorie: ['resto'], cuisine: ['italien'], quartier: ['20'] },
    },
    {
      id: 'citron',
      nom: 'Dar Citron',
      type: 'resto',
      cuisine: 'Marocain',
      lieu: '21 rue des Épices, 75018 Paris',
      infos: 'Un tajine qui arrive fermé, et tout le monde se tait.',
      p: 26,
      j: 7,
      h: '13 h',
      d: 'tajine',
      t: { categorie: ['resto'], cuisine: ['oriental'], quartier: ['18'] },
    },
    {
      id: 'grenadier',
      nom: 'Le Grenadier',
      type: 'resto',
      cuisine: 'Persan',
      lieu: '6 rue des Figues, 75015 Paris',
      infos: 'Du riz au safran, croustillant en dessous.',
      p: 24,
      j: 4,
      h: '20 h',
      d: 'tajine',
      t: { categorie: ['resto'], cuisine: ['oriental'], quartier: ['15'] },
    },
    {
      id: 'odette',
      nom: 'Chez Odette et Fils',
      type: 'resto',
      cuisine: 'Bistrot',
      lieu: '18 rue du Panier, 75014 Paris',
      infos: "Trois plats à l'ardoise, et un dessert pour deux.",
      p: 26,
      j: 4,
      h: '20 h',
      d: 'table',
      t: { categorie: ['resto'], cuisine: ['francais'], quartier: ['14'] },
    },
    {
      id: 'mandarine',
      nom: 'Bistrot Mandarine',
      type: 'resto',
      cuisine: 'Bistrot',
      lieu: '50 rue des Tilleuls, 75012 Paris',
      infos: 'Le plat du jour, et du pain qui croustille.',
      p: 22,
      j: 5,
      h: '20 h',
      d: 'table',
      veg: 1,
      t: { categorie: ['resto'], cuisine: ['francais'], quartier: ['12'] },
    },
    {
      id: 'longue',
      nom: 'La Longue Table',
      type: 'resto',
      cuisine: 'Plats à partager',
      lieu: '8 rue du Banc, 75011 Paris',
      infos: 'Une seule table, trente inconnus, dix plats au milieu.',
      p: 24,
      j: 3,
      h: '20 h',
      d: 'table',
      veg: 1,
      t: { categorie: ['resto'], cuisine: ['partage'], quartier: ['11'] },
    },
    {
      id: 'lou',
      nom: 'Dimanche chez Lou',
      type: 'cafe',
      cuisine: 'Brunch',
      lieu: '33 rue de la Grasse Matinée, 75003 Paris',
      infos: "Des brioches chaudes jusqu'à seize heures.",
      p: 19,
      j: 7,
      h: '11 h 30',
      d: 'cafe',
      veg: 1,
      t: { categorie: ['cafe'], cuisine: ['brunch'], quartier: ['3'] },
    },
    {
      id: 'pistache',
      nom: 'Café Pistache',
      type: 'cafe',
      cuisine: 'Café',
      lieu: '10 rue du Moulin à Café, 75018 Paris',
      infos: 'La meilleure terrasse quand il fait froid.',
      p: 7,
      j: 6,
      h: '10 h',
      d: 'cafe',
      veg: 1,
      t: { categorie: ['cafe'], quartier: ['18'] },
    },
    {
      id: 'micro',
      nom: 'Micro Ouvert',
      type: 'bar',
      cuisine: 'Karaoké',
      lieu: '27 rue de la Fausse Note, 75011 Paris',
      infos: 'Un karaoké où tout le monde connaît les paroles.',
      p: 10,
      j: 5,
      h: '21 h',
      d: 'fete',
      t: { categorie: ['bar'], ambiance: ['festif'], quartier: ['11'] },
    },
    {
      id: 'quizz',
      nom: 'Le Grand Quiz',
      type: 'bar',
      cuisine: 'Bar à quiz',
      lieu: '3 rue du Buzzer, 75005 Paris',
      infos: 'Vingt questions, et une revanche à prendre.',
      p: 6,
      j: 2,
      h: '20 h',
      d: 'fete',
      t: { categorie: ['bar'], ambiance: ['festif'], quartier: ['5'] },
    },
    {
      id: 'ondine',
      nom: 'Les Bains Ondine',
      type: 'detente',
      cuisine: 'Bains chauds',
      lieu: '8 rue des Sources, 75012 Paris',
      infos: 'Trois bassins, et personne qui parle fort.',
      p: 36,
      j: 7,
      h: '18 h',
      d: 'detente',
      t: { categorie: ['detente'], ambiance: ['calme'], quartier: ['12'] },
    },
    {
      id: 'vapeur',
      nom: 'La Vapeur Douce',
      type: 'detente',
      cuisine: 'Hammam',
      lieu: '14 rue de la Brume, 75020 Paris',
      infos: 'Deux heures sans téléphone. On en ressort tout mou.',
      p: 29,
      j: 3,
      h: '19 h 30',
      d: 'detente',
      t: { categorie: ['detente'], ambiance: ['calme'], quartier: ['20'] },
    },
    {
      id: 'tente',
      nom: 'Une nuit sous la tente',
      type: 'nature',
      cuisine: 'Camping',
      lieu: 'Clairière des Trois Pins, 77300 Fontainebleau',
      infos: 'Le feu, le lac, et zéro réseau. Tout est déjà monté.',
      p: 24,
      j: 6,
      h: '18 h',
      d: 'nature',
      t: { categorie: ['nature'], ambiance: ['dehors'] },
    },
    {
      id: 'lanternes',
      nom: 'Le Sentier des Lanternes',
      type: 'nature',
      cuisine: 'Balade de nuit',
      lieu: 'Bois des Clairières, 75012 Paris',
      infos: 'Une boucle de trois kilomètres, à la lanterne.',
      p: 8,
      j: 5,
      h: '21 h',
      d: 'nature',
      t: { categorie: ['nature'], ambiance: ['dehors'], quartier: ['12'] },
    },
    {
      id: 'perdues',
      nom: 'Le Musée des Choses Perdues',
      type: 'culture',
      cuisine: 'Expo',
      lieu: "16 rue de l'Oubli, 75004 Paris",
      infos: 'Mille objets oubliés dans le métro, et leur histoire.',
      p: 9,
      j: 7,
      h: '15 h',
      d: 'expo',
      t: { categorie: ['expo'], ambiance: ['insolite'], quartier: ['4'] },
    },
    {
      id: 'encre',
      nom: "Lumières d'Encre",
      type: 'culture',
      cuisine: 'Expo',
      lieu: '60 rue des Pinceaux, 75013 Paris',
      infos: 'On marche dans les dessins. Oui, vraiment.',
      p: 14,
      j: 6,
      h: '16 h',
      d: 'expo',
      t: { categorie: ['expo'], ambiance: ['insolite'], quartier: ['13'] },
    },
    {
      id: 'strike',
      nom: 'Strike Palace',
      type: 'autre',
      cuisine: 'Bowling',
      lieu: '2 rue des Quilles, 75014 Paris',
      infos: 'Douze pistes, et des chaussures qui brillent.',
      p: 11,
      j: 5,
      h: '20 h',
      d: 'jeu',
      t: { categorie: ['jeu'], quartier: ['14'] },
    },
    {
      id: 'minuit',
      nom: 'Minuit Vinyle',
      type: 'club',
      cuisine: 'House',
      lieu: '9 quai des Brumes, 93500 Pantin',
      infos: 'Une nuit de house, uniquement en vinyle.',
      p: 15,
      j: 4,
      h: '23 h',
      d: 'club',
      ans: 18,
      neuf: 1,
      t: { categorie: ['club'], ambiance: ['techno'] },
    },
    {
      id: 'olmo',
      nom: 'Olmo',
      type: 'resto',
      cuisine: 'Italien',
      lieu: '6 rue du Cerisier, 75003 Paris',
      infos: 'Un feu de bois, des pâtes fraîches, ouvert ce mois-ci.',
      p: 30,
      j: 4,
      h: '20 h',
      d: 'table',
      neuf: 1,
      t: { categorie: ['resto'], cuisine: ['italien'], quartier: ['3'] },
    },
    {
      id: 'foret',
      nom: 'Une forêt sous verre',
      type: 'nature',
      cuisine: 'Balade de nuit',
      lieu: 'Serres du Midi, 75013 Paris',
      infos: 'Les serres la nuit, à la lampe de poche.',
      p: 12,
      j: 6,
      h: '19 h',
      d: 'nature',
      neuf: 1,
      t: { categorie: ['nature'], ambiance: ['dehors'], quartier: ['13'] },
    },
    {
      id: 'eteinte',
      nom: 'Lumière éteinte',
      type: 'resto',
      cuisine: 'Dîner dans le noir',
      lieu: "14 rue de l'Ombre, 75003 Paris",
      infos: 'À table sans rien voir. On rit beaucoup.',
      p: 38,
      j: 6,
      h: '20 h',
      d: 'table',
      neuf: 1,
      t: { categorie: ['resto'], ambiance: ['insolite'], quartier: ['3'] },
    },
    {
      id: 'chaussettes',
      nom: 'Courses en chaussettes',
      type: 'autre',
      cuisine: 'Glissade',
      lieu: 'Halle des Patins, 93100 Montreuil',
      infos: 'Une piste en parquet ciré, casque prêté.',
      p: 9,
      j: 7,
      h: '15 h',
      d: 'jeu',
      neuf: 1,
      t: { categorie: ['jeu'] },
    },
    {
      id: 'automates',
      nom: 'Le Musée des Automates',
      type: 'culture',
      cuisine: 'Musée',
      lieu: '1 passage des Ressorts, 75005 Paris',
      infos: 'Des oiseaux qui chantent quand on les remonte.',
      p: 8,
      j: 7,
      h: '15 h',
      d: 'expo',
      neuf: 1,
      t: { categorie: ['expo'], ambiance: ['insolite'], quartier: ['5'] },
    },
    {
      id: 'argile',
      nom: "L'Atelier d'Argile",
      type: 'autre',
      cuisine: 'Cours de céramique',
      lieu: '11 rue du Potier, 75020 Paris',
      infos: 'Deux heures, de la terre partout, un bol chacun.',
      p: 39,
      j: 7,
      h: '15 h',
      d: 'atelier',
      t: { categorie: ['atelier'], quartier: ['20'] },
    },
    {
      id: 'mains',
      nom: 'Cuisine à quatre mains',
      type: 'autre',
      cuisine: 'Cours de cuisine',
      lieu: '9 rue du Fouet, 75011 Paris',
      infos: 'On cuisine à deux, puis on mange tout.',
      p: 45,
      j: 3,
      h: '19 h',
      d: 'atelier',
      t: { categorie: ['atelier'], quartier: ['11'] },
    },
  ];
  const METIERS = [
      ['etudes', 'Études'],
      ['creation', 'Création, mode, médias'],
      ['tech', 'Tech'],
      ['commerce', 'Commerce, vente'],
      ['resto', 'Restauration, hôtellerie'],
      ['sante', 'Santé, social'],
      ['education', 'Enseignement'],
      ['bureau', 'Bureau, administration'],
      ['artisanat', 'Artisanat, bâtiment'],
      ['droit', 'Droit, finance'],
      ['retraite', 'Retraite'],
      ['autre', 'Autre'],
    ],
    RYTHMES = [
      ['semaine', 'En semaine, en journée'],
      ['decale', 'Horaires décalés'],
      ['weekend', 'Souvent le week-end'],
      ['libre', 'Horaires libres'],
    ],
    BUDGETS = [
      ['1', 'Moins de 15 €'],
      ['2', "Jusqu'à 35 €"],
      ['3', "Jusqu'à 70 €"],
      ['4', 'Sans limite'],
    ],
    REGIMES = [
      ['vegetarien', 'Végétarien'],
      ['vegan', 'Végan'],
      ['sansporc', 'Sans porc'],
      ['sansgluten', 'Sans gluten'],
    ];
  const G = () => (compte.gouts ||= { corr: {}, non: [], reg: [] }),
    ageDe = (s) => {
      const n = jour(s),
        a = new Date();
      return n ? a.getFullYear() - n.getFullYear() - (a.getMonth() * 32 + a.getDate() < n.getMonth() * 32 + n.getDate()) : 0;
    },
    ageG = () => ageDe(compte.anniv),
    voc = (d, c) => VOC[d]?.find((v) => v[0] === c);
  const TYPC = { resto: 'resto', bar: 'bar', cafe: 'cafe', club: 'club', detente: 'detente', culture: 'expo', nature: 'nature' },
    GENC = {
      club: 'club',
      scene: 'scene',
      expo: 'expo',
      nature: 'nature',
      detente: 'detente',
      jeu: 'jeu',
      table: 'resto',
      atelier: 'atelier',
    };
  function traitsG(k, x) {
    const t = simple([x.nom, x.titre, x.court, x.detail, x.infos, x.cuisine].filter(Boolean).join(' ')),
      o = {
        categorie: [
          k === 'voyages'
            ? 'voyage'
            : k === 'restos'
              ? typeL(x) === 'culture' && /jazz|concert|opera|theatre|danse|ballet|classique/.test(t)
                ? 'scene'
                : TYPC[typeL(x)]
              : /ceramique|pottery|\bcours\b|\bclass\b/.test(t)
                ? 'atelier'
                : GENC[genreDe(t)],
        ].filter(Boolean),
      };
    if (k === 'voyages') return o;
    if ((k === 'restos' && typeL(x) === 'resto') || /brunch/.test(t)) o.cuisine = VOC.cuisine.filter((v) => v[4].test(t)).map((v) => v[0]);
    o.ambiance = VOC.ambiance.filter((v) => v[4].test(t)).map((v) => v[0]);
    const q = /\b75[01](\d\d)\b/.exec(x.lieu || ''),
      p = /(\d+) ?€|€ ?(\d+)/.exec([x.detail, x.infos].join(' '));
    if (q && +q[1]) o.quartier = [String(+q[1])];
    if (p) {
      const n = +(p[1] || p[2]);
      o.budget = [n < 15 ? '1' : n <= 35 ? '2' : n <= 70 ? '3' : '4'];
    }
    return o;
  }
  // Une sortie faite pèse plus qu'un cœur, et tout s'estompe de moitié tous les quatre mois
  function profilG(q = 'a') {
    const E = [],
      age = (d) => {
        const n = d ? -reste(d) : 0;
        return Math.pow(0.5, Math.max(0, n) / 120);
      },
      met = (k, x, w, g, d) => E.push({ t: traitsG(k, x), w: w * age(d), g, d }),
      la = (x) => membres(x).includes(q),
      c = (id) => coeurs(id).has(q);
    for (const x of TOUS.restos || []) {
      if (!la(x)) continue;
      if (x.etat === 'fait') met('restos', x, 4, 's', x.date);
      if (c(cleR(x))) met('restos', x, 3, 'c');
    }
    for (const x of TOUS.envies || []) {
      if (!la(x)) continue;
      if (c(x.id)) met('envies', x, 3, 'c');
      if (!x.faite && datee(x) && x.reserve) met('envies', x, 3, 's', x.date);
    }
    for (const x of TOUS.souvenirs || []) if (la(x) && !x.voyage) met('envies', x, 4, 's', x.date);
    for (const x of TOUS.voyages || []) if (la(x) && x.depart) met('voyages', x, 3, 's', x.depart);
    const S = {},
      jours = Array(7).fill(0),
      nq = {},
      nb$ = {};
    for (const e of E) {
      for (const [d, l] of Object.entries(e.t))
        for (const k of l) {
          const o = ((S[d] ??= {})[k] ??= { n: 0, a: 0, c: 0, s: 0 });
          o.n += e.w;
          o.a += Math.abs(e.w);
          o[e.g]++;
          if (e.g === 's') {
            if (d === 'quartier') nq[k] = (nq[k] || 0) + 1;
            if (d === 'budget') nb$[k] = (nb$[k] || 0) + 1;
          }
        }
      if (e.g === 's' && e.d && jour(e.d)) jours[(jour(e.d).getDay() + 6) % 7]++;
    }
    if (q === 'a')
      for (const n of G().non) {
        const vt = G().nonT?.[n],
          x = vt ? { t: vt } : CATA.find((y) => y.id === n),
          po = vt ? 1 : 4;
        if (x)
          for (const [d, l] of Object.entries(x.t))
            for (const k of l) {
              const o = ((S[d] ??= {})[k] ??= { n: 0, a: 0, c: 0, s: 0 });
              o.n -= po;
              o.a += po;
            }
      }
    for (const l of Object.values(S)) for (const o of Object.values(l)) o.v = o.n / (o.a + 6);
    if (q === 'a')
      for (const [k, v] of Object.entries(G().corr)) {
        const [d, c] = k.split(':');
        Object.assign(((S[d] ??= {})[c] ??= { c: 0, s: 0 }), { v });
      }
    const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1])[0]?.[0];
    return { S, jours, quartier: top(nq), budget: top(nb$), n: E.length };
  }
  const nbS = (n) => `${n} sortie${n > 1 ? 's' : ''}`,
    nbC = (n) => `${n} cœur${n > 1 ? 's' : ''}`;

  // Le groupe où l'on est. À deux, on compte aussi le moins convaincu ; à plusieurs, il suffit qu'un tiers du groupe aime.
  const ctxG = () => (QUI === 'tout' ? 'deux' : QUI),
    iciG = (x) => cleG(x) === ctxG(),
    nbG = () => GR[ctxG()].m.length,
    avecG = () => (ctxG() === 'deux' ? {} : { avec: ctxG() }),
    moyG = (l) => l.reduce((a, b) => a + b) / l.length,
    assezG = (l) => l.filter((v) => v > 0.15).length >= Math.max(2, Math.ceil(l.length / 3)),
    noteG = (l) => (l.length < 3 ? (moyG(l) + Math.min(...l)) / 2 : moyG(l)),
    forceG = (l) => (l.length < 3 ? Math.min(...l) : assezG(l) ? Math.max(0.16, moyG(l)) : 0);
  const POIDS = { cuisine: 1.2, ambiance: 1.2, categorie: 1, quartier: 0.4 };
  function ideesG(P, n, code) {
    const deja = new Set([
        ...(TOUS.restos || []).filter(iciG).map((r) => r.nom),
        ...(TOUS.envies || []).filter((e) => iciG(e) && !e.faite).map((e) => e.court),
      ]),
      dur = G().bud && +G().bud,
      note = (p, x) => {
        let s = 0,
          w = 0;
        for (const [d, l] of Object.entries(x.t))
          for (const c of l) {
            s += POIDS[d] * (p.S[d]?.[c]?.v || 0);
            w += POIDS[d];
          }
        return s / w;
      };
    let L = CATA.filter(
      (x) =>
        (!code || Object.values(x.t).flat().includes(code)) &&
        !deja.has(x.nom) &&
        !G().non.includes(x.id) &&
        (x.ans || 0) <= ageG() &&
        (!dur || x.p <= [15, 35, 70, 999][dur - 1]) &&
        !(x.type === 'resto' && G().regOk && G().reg.length && !(x.veg && G().reg.every((r) => r === 'vegetarien'))) &&
        !Object.entries(x.t).some(([d, l]) => l.some((c) => P.some((p) => p.S[d]?.[c]?.v === -1))),
    )
      .map((x) => {
        const N = P.map((p) => note(p, x)),
          r = ['cuisine', 'ambiance', 'categorie']
            .flatMap((d) => (x.t[d] || []).map((c) => [forceG(P.map((p) => p.S[d]?.[c]?.v || 0)), voc(d, c), d, c])) // une raison précise (« le jazz ») vaut mieux qu'une générale (« les spectacles »)
            .sort((a, b) => (b[0] > 0.15 && b[1].length > 4) - (a[0] > 0.15 && a[1].length > 4) || b[0] - a[0])[0];
        return { x, s: noteG(N), r: r[0] > 0.15 ? r.slice(1) : null };
      })
      .sort((a, b) => b.s - a.s);
    if (code) return L.slice(0, n);
    const vu = {};
    for (const i of L) {
      const c = i.x.t.categorie[0];
      vu[c] = (vu[c] || 0) + 1;
      i.s -= 0.18 * (vu[c] - 1);
    }
    L.sort((a, b) => b.s - a.s);
    const o = L.slice(0, n - 1),
      neufs = L.slice(n - 1),
      u = neufs.find(
        (i) => !o.some((j) => j.x.t.categorie[0] === i.x.t.categorie[0]) && !P.some((p) => p.S.categorie?.[i.x.t.categorie[0]]),
      );
    if (u) o.push({ ...u, sur: 1 });
    else if (neufs[0]) o.push(neufs[0]);
    return o;
  }
  // ---- De vraies idées, prises dans des données publiques : OpenStreetMap pour les adresses, l'agenda de la Ville de Paris et OpenAgenda pour les sorties.
  // La demande est la même pour tout le monde : on ne donne que la ville. Le tri selon les goûts se fait ici, sur l'appareil.
  const VILLES = [
      ['Paris', '751'],
      ['Lyon', '6938'],
      ['Marseille', '132'],
      ['Toulouse', '31555'],
      ['Bordeaux', '33063'],
      ['Lille', '59350'],
      ['Nantes', '44109'],
      ['Nice', '06088'],
      ['Strasbourg', '67482'],
      ['Montpellier', '34172'],
      ['Rennes', '35238'],
      ['Grenoble', '38185'],
    ],
    OUVERTES = ['Paris'],
    villeV = () => VILLES.find((v) => v[0] === compte.ville && OUVERTES.includes(v[0])) || VILLES[0];
  const CUIV = [
    ['japonais', 'ramen', ['japanese', 'ramen', 'sushi', 'udon', 'izakaya']],
    ['italien', 'pizza', ['italian', 'pizza', 'pasta']],
    ['oriental', 'tajine', ['lebanese', 'moroccan', 'persian', 'syrian', 'oriental', 'couscous', 'maghreb', 'middle_eastern']],
    ['partage', 'table', ['tapas', 'mezze', 'spanish', 'basque']],
    ['brunch', 'cafe', ['brunch', 'breakfast']],
    ['francais', 'table', ['bistro', 'brasserie', 'french', 'regional', 'traditional']],
  ];
  const litV = async (h, d, p) => {
    const c = new AbortController(),
      t = setTimeout(() => c.abort(), 9000);
    try {
      const r = await fetch(`https://${h}/api/explore/v2.1/catalog/datasets/${d}/records?${new URLSearchParams(p)}`, {
        signal: c.signal,
        credentials: 'omit',
        referrerPolicy: 'no-referrer',
      });
      return r.ok ? (await r.json()).results || [] : [];
    } catch {
      return [];
    } finally {
      clearTimeout(t);
    }
  };
  const courtV = (s, n) => {
      s = new DOMParser()
        .parseFromString(String(s || ''), 'text/html')
        .body.textContent.replace(/[\u{1F000}-\u{1FAFF}\u2600-\u27BF\uFE0F]/gu, '')
        .replace(/\s+/g, ' ')
        .trim();
      if (s.length <= n) return s;
      const p = s.slice(0, n + 1).search(/[.!?] [^.!?]*$/);
      return p > 35 ? s.slice(0, p + 1) : s.slice(0, n).replace(/[\s,;:]+\S*$/, '') + '…';
    },
    nomV = (s, n) => {
      s = courtV(s, n).replace(/^[\s|–-]+|[\s|–-]+$/g, '');
      const M = (s.match(/\p{Lu}/gu) || []).length,
        m = (s.match(/\p{Ll}/gu) || []).length;
      return s.length > 5 && M > m * 1.5 ? s.toLowerCase().replace(/(^|[\s'’(-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()) : s;
    };
  const isoV = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-'),
    H24 = '24 h' === '24' + ' h',
    heureV = (t) => {
      const a = +t.slice(0, 2),
        m = t.slice(3, 5);
      return H24 ? `${a} h${m === '00' ? '' : ' ' + m}` : `${a % 12 || 12}${m === '00' ? '' : ':' + m} ${a < 12 ? 'am' : 'pm'}`;
    },
    plusV = (n) => {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + n);
      return d;
    };
  // Le premier prix annoncé, en euros ; null si personne ne le dit
  const prixV = (s) => {
    const t = courtV(s, 600),
      L = [...t.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:(?:à|-|et)\s*\d+(?:[.,]\d+)?\s*)?(?:€|eur)/gi)]
        .map((m) => Math.ceil(parseFloat(m[1].replace(',', '.'))))
        .filter((n) => n > 0 && n < 400);
    return L.length ? Math.min(...L) : null;
  };
  // Les horaires d'OpenStreetMap (« Tu-Sa 12:00-14:30,19:00-22:30 »). Ce qu'on ne comprend pas, on ne l'affiche pas.
  function ouvertV(s, cible) {
    if (!s) return null;
    const J = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
      W = Array.from({ length: 7 }, () => []),
      re =
        /((?:(?:Mo|Tu|We|Th|Fr|Sa|Su|PH)(?:\s*-\s*(?:Mo|Tu|We|Th|Fr|Sa|Su))?[\s,]*)*)((?:\d\d?:\d\d\s*-\s*\d\d?:\d\d\+?(?:\s*,\s*(?=\d))?)+|off|closed)/g,
      t = s.replace(/24\/7/, 'Mo-Su 00:00-24:00');
    if (t.replace(re, '').replace(/[\s;,]/g, '')) return null;
    for (const [, j, h] of t.matchAll(re)) {
      const D = new Set();
      if (!j.trim()) J.forEach((_, i) => D.add(i));
      for (const [, a, b] of j.matchAll(/(Mo|Tu|We|Th|Fr|Sa|Su)(?:\s*-\s*(Mo|Tu|We|Th|Fr|Sa|Su))?/g)) {
        let i = J.indexOf(a),
          f = b ? J.indexOf(b) : i;
        for (D.add(i); i !== f;) D.add((i = (i + 1) % 7));
      }
      const H = [...h.matchAll(/(\d\d?):(\d\d)\s*-\s*(\d\d?):(\d\d)/g)].map((m) => {
        const a = +m[1] * 60 + +m[2],
          b = +m[3] * 60 + +m[4];
        return [a, b <= a ? b + 1440 : b];
      });
      for (const d of D) W[d] = H;
    }
    const n = new Date(),
      m = n.getHours() * 60 + n.getMinutes();
    for (let k = 0; k < 7; k++) {
      const d = plusV(k);
      for (const c of cible)
        if (W[d.getDay()].some(([a, b]) => a <= c && c + 45 <= b && (k || m < c + 60)))
          return {
            date: isoV(d),
            h: String(Math.floor(c / 60)).padStart(2, '0') + ':' + String(c % 60).padStart(2, '0'),
            k,
            midi: c < 960,
          };
    }
    return null;
  }
  function deOsm(r, ville) {
    const q = (Array.isArray(r.cuisine) ? r.cuisine : [r.cuisine]).filter(Boolean),
      n = nomV(r.name, 60),
      t = simple(n + ' ' + (r.website || '')),
      arr = /^(751|6938|132)(\d+)/.exec(r.meta_code_com),
      cp = arr ? (ville === 'Paris' ? '750' : ville === 'Lyon' ? '6900' : '130') + (ville === 'Lyon' ? arr[2].slice(-1) : arr[2]) : '',
      lieu = cp ? cp + ' ' + ville : ville;
    if (!n || q.length > 4 || q.some((c) => /sandwich|kebab|burger|chicken|bubble_tea|donut|fast_food/.test(c))) return null;
    const repas = CUIV.find(([, , L]) => L.some((l) => q.includes(l))),
      base = {
        src: 'osm',
        id: 'o' + r.meta_osm_id,
        nom: n,
        lieu,
        url: https(String(r.website || '').replace(/^http:/, 'https:')),
        oh: r.opening_hours || '',
        ...(r.vegetarian === 'yes' || r.vegetarian === 'only' || r.vegan === 'only' ? { veg: 1 } : {}),
        ...(r.vegan === 'yes' || r.vegan === 'only' ? { vegan: 1 } : {}),
        n: r.meta_users_number || 0,
      },
      quartier = cp && ville === 'Paris' ? { quartier: [String(+cp.slice(3))] } : {};
    if (r.type === 'bar' || r.type === 'pub')
      return {
        ...base,
        type: 'bar',
        cuisine: 'Bar',
        d: 'bar',
        t: {
          categorie: ['bar'],
          ...(/cocktail|speakeasy|mixolog/.test(t) ? { ambiance: ['cocktails'] } : /karaok|quiz/.test(t) ? { ambiance: ['festif'] } : {}),
          ...quartier,
        },
      };
    if (repas && (r.type === 'restaurant' || repas[0] === 'brunch'))
      return {
        ...base,
        type: repas[0] === 'brunch' ? 'cafe' : 'resto',
        cuisine: voc('cuisine', repas[0])[1],
        d: repas[1],
        t: { categorie: [repas[0] === 'brunch' ? 'cafe' : 'resto'], cuisine: [repas[0]], ...quartier },
      };
    return r.type === 'cafe' ? { ...base, type: 'cafe', cuisine: 'Café', d: 'cafe', t: { categorie: ['cafe'], ...quartier } } : null;
  }
  // Une sortie : on lit ses rubriques et ses mots pour savoir à quel goût elle répond. Dans le doute, on ne la prend pas.
  function classeV(tags, titre, texte, salle) {
    const T = simple(titre),
      m = simple(titre + ' ' + texte),
      s = simple(salle),
      tg = tags.map(simple),
      a = (...l) => l.some((x) => tg.includes(x));
    if (
      /\bseniors?\b|parent|enfant|en famille|\bados?\b|bebe|jeune public|conversation|calendrier|bon cadeau|portes ouvertes|\bstages?\b|programmation|inscription|non.mixte|non.mixite|formation|recrutement|emploi|permanence|don du sang|trauma|handicap|benevol/.test(
        T,
      ) ||
      a('enfants', 'solidarite')
    )
      return null;
    const pub = /bibliotheque|mediatheque|paris anim|vie associative/.test(s);
    if (/karaok|\bquiz\b|blind.?test/.test(T))
      return [/karaok/.test(T) ? 'karaoke' : 'fete', 'bar', 'Soirée festive', { categorie: ['bar'], ambiance: ['festif'] }];
    if (/escape game|bowling|\barcade\b/.test(T) || (!pub && /jeux de societe|(soirees?|apres.midis?|cafes?) jeux/.test(T)))
      return ['jeu', 'autre', 'Jeux', { categorie: ['jeu'] }];
    if (pub) return null;
    if (/\byoga\b|bain sonore|meditation|hammam|sophrolog/.test(T))
      return ['detente', 'detente', 'Bien-être', { categorie: ['detente'], ambiance: ['calme'] }];
    if (a('atelier'))
      return a('concert', 'conference') || /marche de noel/.test(T) ? null : ['atelier', 'autre', 'Atelier', { categorie: ['atelier'] }];
    if (a('expo', 'art contemporain', 'photo', 'peinture'))
      return ['expo', 'culture', 'Expo', { categorie: ['expo'], ...(/immersi|insolite/.test(m) ? { ambiance: ['insolite'] } : {}) }];
    if (a('balade urbaine'))
      return [
        'balade',
        'nature',
        'Balade',
        { categorie: ['nature'], ambiance: /insolite|secret|souterrain|fantome|cache/.test(T) ? ['dehors', 'insolite'] : ['dehors'] },
      ];
    const nuit = a('nuit'),
      clubJ = /jazz|jass|baiser sale|duc des lombards|sunset|sunside|huchette/.test(s);
    if (
      !clubJ &&
      (nuit || a('concert')) &&
      (/\btechno\b|\bhouse\b|\belectro\b|\brave\b|trance/.test(m) || (nuit && /le gore|rex club|badaboum|djoon|glazart/.test(s)))
    )
      return ['club', 'club', 'Techno et house', { categorie: ['club'], ambiance: ['techno'] }];
    if (a('concert', 'nuit') && (/\bjazz|manouche|be.?bop|\bswing\b/.test(m) || clubJ))
      return ['jazz', 'culture', 'Jazz', { categorie: ['scene'], ambiance: ['jazz'] }];
    if (nuit && !a('danse', 'loisirs')) return ['club', 'club', 'Soirée', { categorie: ['club'] }];
    if (
      (a('danse') && !a('concert', 'nuit', 'loisirs') && !/\bcours\b|\bjam\b/.test(m)) ||
      (a('concert', 'spectacle musical') &&
        /\bopera\b|ballet|requiem|sonate|symphon|philharmon|quatuor|recital|chopin|mozart|vivaldi|\bbach\b|classique/.test(m))
    )
      return ['opera', 'culture', a('danse') ? 'Danse' : 'Musique classique', { categorie: ['scene'], ambiance: ['classique'] }];
    return a('concert', 'spectacle musical')
      ? ['concert', 'culture', 'Concert', { categorie: ['scene'] }]
      : a('theatre', 'humour', 'cirque')
        ? ['scene', 'culture', 'Théâtre', { categorie: ['scene'] }]
        : null;
  }
  function sortieV(src, r, C, o) {
    if (!C || !o.nom) return null;
    let [d, type, cuisine, t] = C;
    const l = isoV(new Date()) + 'T' + new Date().toTimeString().slice(0, 5),
      q = o.dates.find(([a, b]) => (d === 'expo' && b > a ? b : a) > l && a.slice(0, 10) <= isoV(plusV(45)));
    if (!q && !(d === 'expo' && o.fin && o.fin >= l.slice(0, 10))) return null; // après 22 h, ce n'est ni un ballet ni un cours : c'est une soirée, et pour les adultes
    if (
      q &&
      (q[0].slice(11, 13) >= '22' || (q[0].slice(11, 13) > '00' && q[0].slice(11, 13) < '06')) &&
      ['classique'].includes(t.ambiance?.[0])
    ) {
      [d, type, cuisine, t] = ['club', 'club', 'Soirée', { categorie: ['club'] }];
      o.ans = Math.max(o.ans || 0, 18);
    }
    const p = /^75[01](\d\d)$/.exec(o.cp || '');
    return {
      src,
      id: src[0] + r,
      nom: o.nom,
      salle: o.salle,
      lieu: [o.rue, [o.cp, o.ville].filter(Boolean).join(' ')].filter(Boolean).join(', '),
      infos: o.infos,
      url: https(o.url),
      type,
      cuisine,
      d,
      p: o.p,
      ans: o.ans,
      t: { ...t, ...(p && +p[1] ? { quartier: [String(+p[1])] } : {}) },
      ...(q
        ? {
            date: q[0].slice(0, 10) < l.slice(0, 10) ? l.slice(0, 10) : q[0].slice(0, 10),
            h: q[0].slice(11, 16) === '00:00' ? '' : q[0].slice(11, 16),
          }
        : { fin: o.fin }),
    };
  }
  const ansV = (s) => {
    const m = /partir de (\d+) ans/i.exec(s || '');
    return m ? +m[1] : /^public adultes/i.test(s || '') ? 18 : 0;
  };
  const deParis = (r) => {
    const ans = ansV(r.audience);
    if (ans > 30) return null;
    return sortieV(
      'paris',
      r.id,
      classeV(String(r.qfap_tags || '').split(';'), courtV(r.title, 200), courtV(r.lead_text, 500), r.address_name || ''),
      {
        nom: nomV(r.title, 66),
        salle: nomV(r.address_name, 60),
        rue: courtV(r.address_street, 60),
        cp: r.address_zipcode,
        ville: courtV(r.address_city, 30) || 'Paris',
        infos: courtV(r.lead_text, 140),
        url: r.url,
        ans,
        p: r.price_type === 'gratuit' ? 0 : prixV(r.price_detail),
        fin: String(r.date_end || '').slice(0, 10),
        dates: String(r.occurrences || '')
          .split(';')
          .filter(Boolean)
          .map((o) => o.split('_').map((x) => x.slice(0, 16)))
          .sort(),
      },
    );
  };
  const deAgenda = (r, ville) => {
    let D = [];
    try {
      D = JSON.parse(r.timings)
        .map((t) => [String(t.begin).slice(0, 16), String(t.end).slice(0, 16)])
        .sort();
    } catch {}
    const m = simple([r.title_fr, r.description_fr, ...(Array.isArray(r.keywords_fr) ? r.keywords_fr : [])].join(' ')),
      sg = /shotgun/i.test(r.originagenda_title || ''),
      tags = [
        [/concert|musique|\bjam\b|\bjazz\b|orchestre|\btournee\b/, 'concert'],
        [/theatre|humour|comedie|seule? en scene|one.?wo?man/, 'theatre'],
        [/\bballet\b|\bdanse\b/, 'danse'],
        [/exposition|vernissage/, 'expo'],
        [/\batelier\b/, 'atelier'],
        [/\bbalade\b|randonnee|visite guidee/, 'balade urbaine'],
        [/clubbing|\bdj\b|techno|\bhouse\b/, 'nuit'],
      ]
        .filter(([q]) => q.test(m))
        .map((x) => x[1]);
    if (sg && tags.includes('danse')) tags.splice(tags.indexOf('danse'), 1);
    if (sg && !tags.length) tags.push('nuit');
    if (/france ?travail|emploi/i.test(r.originagenda_title || '')) return null;
    const c = courtV(r.conditions_fr, 200),
      rue = courtV(r.location_address, 90).split(/,?\s*\d{5}/)[0];
    return sortieV('agenda', r.uid, classeV(tags, courtV(r.title_fr, 200), courtV(r.description_fr, 500), r.location_name || ''), {
      nom: nomV(
        courtV(r.title_fr, 120)
          .split(' | ')[0]
          .replace(/\s*[–-]\s*(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b.*$/i, ''),
        80,
      ),
      salle: nomV(r.location_name, 60),
      rue,
      cp: r.location_postalcode,
      ville,
      infos: courtV(r.description_fr, 140),
      url: r.canonicalurl,
      ans: r.age_min || (sg && tags.includes('nuit') ? 18 : 0),
      p: /^gratuit|entree libre/i.test(c) ? 0 : prixV(c),
      fin: D.at(-1)?.[1].slice(0, 10),
      dates: D,
    });
  };
  // ---- La sélection : seules ces adresses et ces salles peuvent apparaître. Chaque adresse vient d'un guide, nommé sur sa fiche.
  const SEL = {
    resto: `Vaisseau|11|T;Cheval d'Or|19|T;Mantra|9|T;Le Dauphin|11|T;Plénitude|1|T;Cendrillon||T;Blanc|16|T;Feel Ling la Table|16|T;Maison|11|T;Clamato|11|T;Zostera|16|T;19 Saint Roch|1|T;Le Duc|14|T;Brutos|11|T;Petit Vatel|6|T;Sur Mer|10|T;Trâm 130|11|T;La Joie|11|T;Mam from Hanoï|2|T;Calcifer|3|T;Eskal|8|T;Paloma||T;Vivide|18|T;Maslow Temple|3|T;Otto|5|T;Table Penja|7|T;Le Coucou|9|M;À L'Improviste|17|M;Jip|11|M;Substance|16|P;Cypsèle||P;Fugue||P;Canard Sauvage||P`,
    japonais: `Hakuba|1|T;Toy||T;Kunitoraya|1|T;Takuto|6|T;Chakaiseki Akiyoshi|15|T;Motsuya|10|T;Hitonigiri|15|T;Haikara Deep Fried|11|T;Marie Akaneya|9|T;Echizen Soba Togo|1|T;Sushi Shunei|18|T;Menkicchi|1|T;Charbon Kunitoraya|1|T;Zakuro|2|T;Ryô|1|T;Sanjo|1|TY;Kodawari Tsukiji|1|T;Soma Sando|6|T;Totto|12|T;Peco Peco|9|T;Sushi B|2|T;Enyaa|1|T;Sagan|6|T;Izumi|8|T;Yen|6|T;Kawamoto|11|T;Takara|1|T;Ika|10|T;Kodawari Ramen|6|Y;Hakata Choten|1|Y;Ramen Wang|14|Y;Ryukishin|2|Y;Ukiyo Ramen|9|Y`,
    italien: `Passerini|12|T;Sugo|2|Z;Faggio|9|Z;Ciasa Mia|5|Z;L'Assaggio|1|Z;Osteria Goto|11|Z;Bianca Trattoria|2|Z;Caïus|17|Z;Ma !|9|Z;Nonno Matteo|9|Z;PastAmore|6|Z;Les Amis des Messina|12|Z;Il Carpaccio|8|Z;Piccolino|16|Z;Sormani|17|Z;Adami|9|ZM;Miglia|8|Z;Giovanna, le Clan des Mamma|17|Z;Pépita|5|Z;Conti|16|Z;L'Enoteca|4|Z;Il Grano|17|Z;Zapi|1|Z`,
    pizza: `Oobatz|11|T;Acid Lactic|11|T;MAD Pizza|11|T;Lazaro Tre|11|T;Rori|11|T;Pizza Viva|16|T;Lavatronic|10|T;Piennolo|15|T;AVE Pizza Romana|11|T;Pizzeria Drogheria Italiana|11|T;Bonvivant Pizza|5|T;Guillaume Grasso|15|T;Daroco|2|T;Marzo|7|T;Pizza di Loretta|9|TZ;Louie Louie|11|T;La Vittoria|3|Z;Gruppomimo|2|Z;Peppe|20|Z;Piccola Mia|11|Z`,
    francais: `Le Baratin|20|T;Septime|11|T;Le Servan|11|T;Dandelion|20|T;Lissit|11|TM;Le Maquis|18|T;Datil|3|T;Parcelles|3|T;Occasion|10|T;Dents de Loup||T;Bistrot des Tournelles|4|T;Grande Brasserie|4|T;Patine|11|T;Paulownia|20|T;Café du Coin|11|T;Le Savarin|9|M;Le Cornichon|14|M;Épopée|11|M;Le Bon Georges|9|P`,
    oriental: `Le Tagine|11|TY;Ozlem|10|T;À Mi-Chemin|14|Y;Sonia|17|Y;Chez Hamadi|5|Y;Choukran Club|9|Y;Le Petit Zerda|10|Y;L'Homme Bleu|11|Y;Darkoum|14|Y;Majouja|9|Y;Vendredi Soir|10|Y;Kubri|11|T;Qasti Green|2|T;Les Mots et le Ciel|15|T;Qasti|3|TY;Makhlouf|15|T;Afendi|10|T`,
    partage: `Le Mary Celeste|3|ZT;Frenchie Bar à Vins|2|T;Déviant|10|T`,
    brunch: `Le Tout Paris|1|J;Coffee Parisien|6|J;Deux|11|J;Café Singuliers|11|J;Holybelly|10|J;Delano Café|8|J;Flora Danica|8|J;Kali Greek Food|10|J;Dos Almas|8|J;Gramme|3|J;Boulom|18|J;Pavyllon|8|J;Le Meurice|1|J;Bar Maillets d'Argent|5|J;Breakfast in America|4|J;Casimir|10|J;Léonie|17|J;Chanceux|11|J;Floréal Belleville|20|J;Passager|11|J;Cafuné|17|J;The Hoxton|2|J;Hôtel du Sentier|2|J`,
    cocktails: `Bibie|5|Z;Babylon|16|Z;Le Shake n'Smash|3|Z;Tiger|6|Z;Le Vieux Carré|11|Z;Brittany|9|Z;Edgar|2|Z;Little Red Door|3|Z5;Avek Bar|2|Z;Isadora Cocktail Bar|1|Z;The 46 Bar|10|Z;The 38 Bar|10|Z;Le Syndicat|10|Z;Le Café Moderne|11|Z;Experimental Cocktail Club|2|Z;Sherry Butt|4|Z;Candelaria|3|Z;Le Verde|8|Z;Bar Nouveau|3|5;Mesures||B;De Vie||B;Superfine||B;Abstract Bistrot||B`,
    bar: `Le Comptoir Général|10|Z`,
    vin: `Marnes Bleues|19|T;Sor|20|T;Bordel|20|T;Éthanol|11|T;Trouble|9|T;Le Baron Rouge|12|T;Passerina|12|T;Buttes Snack Bar|19|T;Bar Principal|11|T;Furia|11|T;La Liquiderie|11|T;Le Dénicheur|2|T;Yard Cave|11|TJ;Grain(s)|6|T;La Cale|19|T;Isola|11|T;Supra|20|T;La Belle Hortense|4|T;Vertical|15|T;Schmoutz|11|T;Bobance|14|T;Au Petit Rozey|17|T;Stéréo|9|T`,
    danse: `Mishmish|11|TIBD|99 rue Oberkampf;La Patate Douce|3|TIC|10 rue Montgolfier;Bambino|11|TIB|25 rue Saint-Sébastien;Fréquence|11|TIB|20 rue Keller;Wax|10|TIB|98 rue d'Hauteville;Discobar|19|TI|92 rue Rébeval;Andy Wahloo|3|TI|69 rue des Gravilliers;À la Folie|19|TB|26 avenue Corentin Cariou;Rosa Bonheur|19|TB;Vice Versa|11|ID|28 rue Keller;Harmony|9|T|61 rue Claude Rodier;Panic Room|11|T|101 rue Amelot;Montezuma Café|2|T|15 rue Notre-Dame-des-Victoires;Fracas|18|T;Noa Hi-fi|11|T;Serpent à Plume|3|T;Désordre|11|T;Le 9b|19|T;Alimentation Générale|11|T;Le Bibou|9|B|1 rue Pierre Semard;Spootnik Klub|3|B|57 rue des Gravilliers;Miami Boulevard|1|B;Chipie Club|2|B;Notre Dame Music Bar|11|I|6 rue Emile Lepeu;Mira|2|I|4 bis rue Saint-Sauveur`,
    techno: `La Station - Gare des Mines|18|T;Essaim|10|TN;Fvtvr|13|TD;La Machine du Moulin Rouge|18|TJ;Mia Mao|19|TD;Rex Club|2|J;Badaboum|11|J;Glazart|19|J;Wanderlust|13|J`,
    club: `Le 211|19|T;Virage|17|T;Pamela|6|TD;Silencio|2|T;Petit Bain|13|T;Sacré|2|J;Les Étoiles|10|J;Bus Palladium|9|NO|6 rue Pierre-Fontaine;Cartilage|12|T|210 rue du Faubourg-Saint-Antoine;Maison 3|1|DN;La Nuit|9|D;Mikado Dancing|9|D;Chez Moune|9|D;Tar|10|N|10 rue Papillon`,
    atelier: `Céramicafé Geneviève|11|BD|6 rue Saint-Bernard|pein;La Papoterie|11|BZD|13 rue Ternaux|pein;Mazette !|2|BD|7 rue d'Alexandrie|brod;Klin d'Œil|11|BD|6 rue Deguerry|diy;Inoui Studio|11|B|24 rue Titon|cer;Pigeon Coq|2|B|7 rue d'Alexandrie|cuir;Laurie et les Petites Mains|13|B|8 rue Duchefdelaville|reli;Étagère Café|11|B|51 rue Léon-Frot|diy;MiniMe Paris|2|B|73 boulevard de Sébastopol|vet;Resap|19|B|134 rue d'Aubervilliers|cou;Le Renard Fleuriste|13|B|187 ter rue de Tolbiac|fleu;Iokko|11|B|48 rue Sedaine|boug;Clay Atelier|11|Z|81 rue Saint-Maur|cer;Trois Potes|10|Z|21 avenue Claude-Vellefaux|cer;Un Jour d'Atelier|14|Z|14 rue Bardinet|cer;Grand Soleil|11|D|8 rue Édouard-Lockroy|cer;Pigments|17|D|85 rue Lemercier|toile;Big Band Poterie|6|D|57 rue Saint-André-des-Arts|cer;Musée du Parfum Fragonard|9|R||parf;Le Cordon Bleu|8|Z|2 place de la Concorde|cuis;Chefsquare|11|Z|40 rue Sedaine|cuis;L'Atelier des Chefs|9|Z|20 rue Saint-Lazare|cuis;Dégust'Émoi|11|Z|10 rue Saint-Sébastien|vins;Bar 1802|5|Z|22 rue Pascal|cock`,
    jeu: `Le 3bis|12|BZR|41 rue des Pirogues-de-Bercy|kara;Les Mauvais Joueurs|11|B|46 rue Sedaine|soc;Jovial|19|B|21 avenue Jean-Jaurès|soc;Les Grands Gamins|2|B|19 rue de Cléry|soc;Le Dernier Bar avant la Fin du Monde|1|B|19 avenue Victoria|soc;Le Nid|3|B|227 rue Saint-Martin|soc;Meisia|10|B|84 rue René-Boulanger|soc;La Revanche|12|B|38 avenue Daumesnil|soc;Oya|13|B|25 rue de la Reine-Blanche|soc;Loufoque|5|B|57 rue Galande|soc;Bar Ourcq|19|B|68 quai de la Loire|pet;Gossima|11|B|4 rue Victor-Gelez|pong;Reset|1|B|17 rue du Cygne|arc;Extra Life Café|5|B|9 passage des Patriarches|arc;Shuffled|19|Z|30 avenue Corentin-Cariou|shuf;Active Room|12|Z|6 place Léonard-Bernstein|act`,
    enigme: `Majestic Escape Game|1|ZS|2 rue Française|esc;Batman Escape|19|ZS|30 avenue Corentin-Cariou|esc;Gamescape|11|Z|17 rue de la Pierre-Levée|esc;Kairos|11|Z|42 rue Sedaine|esc;Pirates Expérience|10|Z|9 cité d'Hauteville|esc`,
    bains: `Les Bains du Marais|2|R|14 rue Saint-Fiacre|ham;Maison Souquet|9|R|10 rue de Bruxelles|ham;Caudalie Le Marais|4|R|11 rue Pavée|spa;Ritz Club et Spa|1|RM|17 place Vendôme|spa;Molitor|16|TM|13 rue Nungesser-et-Coli|spa;Nolinski|1|M|16 avenue de l'Opéra|spa;Ôzenhit|4|S||ham`,
    dehors: `canal|10|J||bal;ceinture15|15|T||bal;buttes|19|B||bal;coulee|12|V|allée Vivaldi|bal;ceinture14|14|V||bal;Akwa|19|V||bat`,
    insolite: `Le Double Fond|4|Z|place du Marché-Sainte-Catherine|mag;Koneo Studio|19|Z|30 avenue Corentin-Cariou|pho;Musée de la Chasse et de la Nature|3|R||mus`,
  };
  const GUIDES = {
      T: 'Time Out',
      Y: 'Yonder',
      Z: 'Paris Zigzag',
      J: "Paris je t'aime",
      M: 'le guide Michelin',
      P: 'Paris by Mouth',
      B: 'Le Bonbon',
      5: "World's 50 Best Bars",
      I: 'Paris Insider',
      D: 'Do It in Paris',
      N: 'Numéro',
      O: "L'Officiel",
      C: 'Monocle',
      S: 'Sortir à Paris',
      R: 'Paris Select Book',
      V: 'la Ville de Paris',
    },
    DECORV = {
      ramen: [
        'Kunitoraya',
        'Haikara Deep Fried',
        'Echizen Soba Togo',
        'Menkicchi',
        'Kodawari Tsukiji',
        'Totto',
        'Peco Peco',
        'Kodawari Ramen',
        'Hakata Choten',
        'Ramen Wang',
        'Ryukishin',
        'Ukiyo Ramen',
        'Sanjo',
      ],
      platine: ['La Patate Douce', 'Bambino', 'Fréquence', 'Harmony', 'Montezuma Café', 'Noa Hi-fi'],
      guinguette: ['Rosa Bonheur', 'À la Folie'],
    },
    // Ce dont on parle en 2026 : cité par plusieurs guides de sortie, ou ouvert cette année
    NEUFV = ['Bus Palladium', 'Cartilage'],
    EN_VUE = (x) => ((x.code === 'danse' || x.type === 'club') && x.par.replace('J', '').length > 1) || NEUFV.includes(x.nom);
  const GENV = {
    resto: ['resto', 'Restaurant', 'gourmet'],
    pizza: ['resto', 'Pizzeria', 'pizza', 'italien'],
    italien: ['resto', 'Cuisine italienne', 'table', 'italien'],
    japonais: ['resto', 'Cuisine japonaise', 'sushi', 'japonais'],
    francais: ['resto', 'Bistrots', 'bistrot', 'francais'],
    oriental: ['resto', 'Cuisine orientale', 'tajine', 'oriental'],
    partage: ['resto', 'Plats à partager', 'partage', 'partage'],
    brunch: ['cafe', 'Brunchs', 'brunch', 'brunch'],
    cocktails: ['bar', 'Cocktails', 'bar', 0, 'cocktails'],
    bar: ['bar', 'Bar', 'bar'],
    vin: ['bar', 'Bar à vin', 'vin'],
    danse: ['bar', 'Bar dansant', 'danse', 0, 'festif'],
    techno: ['club', 'Techno et house', 'club', 0, 'techno'],
    club: ['club', 'Club', 'club'],
    atelier: ['autre', 'Atelier', 'creer', 0, 0, 'atelier'],
    jeu: ['autre', 'Jeux', 'plateau', 0, 0, 'jeu'],
    enigme: ['autre', 'Escape game', 'enigme', 0, 'insolite', 'jeu'],
    bains: ['detente', 'Spa', 'detente', 0, 'calme', 'detente'],
    dehors: ['nature', 'Balade', 'balade', 0, 'dehors', 'nature'],
    insolite: ['culture', 'Insolite', 'expo', 0, 'insolite', 'expo'],
  };
  // Ce qu'on y fait, avec un dessin plus juste si besoin ; en dernier, l'âge minimum
  const LABV = {
      cer: ['Céramique', 'atelier'],
      pein: ['Peinture sur céramique', 'atelier'],
      brod: ['Broderie et tufting'],
      diy: ['Ateliers créatifs'],
      cuir: ['Maroquinerie', 'couture'],
      reli: ['Reliure'],
      vet: ['Customisation de vêtements', 'couture'],
      cou: ['Couture', 'couture'],
      fleu: ['Bouquets', 'fleurs'],
      boug: ['Bougies', 'bougies'],
      toile: ['Peinture', 'peindre'],
      parf: ['Créer son parfum', 'parfum'],
      cuis: ['Cours de cuisine', 'cuisiner'],
      vins: ['Dégustation de vin', 'vin', 18],
      cock: ['Cours de cocktails', 'bar', 18],
      soc: ['Jeux de société'],
      kara: ['Jeux et karaoké', 'karaoke'],
      pet: ['Pétanque', 'petanque'],
      pong: ['Ping-pong', 'pingpong'],
      arc: ['Jeux vidéo et arcade', 'arcade'],
      shuf: ['Shuffleboard et fléchettes', 'flechettes'],
      act: ["Jeu d'action", 'jeu'],
      esc: ['Escape game'],
      ham: ['Hammam', 'hammam'],
      spa: ['Spa'],
      bal: ['Balade'],
      bat: ['Bateau sans permis', 'bateau'],
      mag: ['Magie de près', 'magie'],
      pho: ['Photomaton coréen', 'photomaton'],
      mus: ['Musée insolite'],
    },
    NOMV = {
      canal: "Le canal Saint-Martin, jusqu'à la Villette",
      ceinture15: 'La Petite Ceinture du 15e',
      buttes: 'Des Buttes-Chaumont au pont de Crimée',
      coulee: 'De la Coulée verte au bois de Vincennes',
      ceinture14: 'La Petite Ceinture du 14e',
    };
  // Les salles dont on accepte les sorties
  const SALLES = [
    ['New Morning', 'Duc des Lombards', 'Sunset', 'Sunside', 'Baiser Salé', '38Riv', 'Caveau de la Huchette', 'Bal Blomet', 'Jass Club'],
    [
      'Philharmonie',
      'Palais Garnier',
      'Opéra Bastille',
      'Opéra-Comique',
      'Opéra Comique',
      'Théâtre des Champs-Elysées',
      'Théâtre du Châtelet',
      'Théâtre de la Ville',
      'Chaillot',
      'Salle Gaveau',
      'Salle Cortot',
      'Sainte-Chapelle',
      'Maison de la Radio',
      'La Seine Musicale',
    ],
    [
      'Olympia',
      'La Cigale',
      'Le Trianon',
      'Bataclan',
      'Elysée Montmartre',
      'La Maroquinerie',
      'Point Ephémère',
      'Gaîté Lyrique',
      'Zénith Paris',
      'Accor Arena',
      'Café de la Danse',
      'Le Trabendo',
      'Casino de Paris',
      'Supersonic',
      'Petit Bain',
      'Cabaret Sauvage',
    ],
    [
      'Comédie-Française',
      'Odéon',
      'Bouffes du Nord',
      'Rond-Point',
      'Théâtre de la Colline',
      'Porte Saint-Martin',
      'Théâtre du Soleil',
      'Point Virgule',
      'Théâtre de Belleville',
    ],
    [
      'Louvre',
      "Musée d'Orsay",
      'Orangerie',
      'Palais de Tokyo',
      'Grand Palais',
      'Petit Palais',
      'Bourse de Commerce',
      'Fondation Louis Vuitton',
      'Fondation Cartier',
      "Musée d'Art Moderne",
      'Quai Branly',
      'Jacquemart-André',
      'Musée Rodin',
      'Musée Picasso',
      'Carnavalet',
      'Institut du monde arabe',
      'Jeu de Paume',
      'Maison Européenne de la Photographie',
      'Atelier des Lumières',
      'Halle Saint-Pierre',
      'Musée de la Vie romantique',
      'Musée des Arts Décoratifs',
      'Musée Marmottan',
      'Musée Guimet',
      'Musée Bourdelle',
      'Musée de la Chasse',
    ],
  ];
  const nuV = (s) =>
      simple(s)
        .replace(/[’']/g, ' ')
        .replace(/\brestaurant\b/g, ' ')
        .replace(/^\s*(le|la|les|l|the|chez) /, '')
        .replace(/[^a-z0-9]+/g, ' ')
        .trim(),
    SALLEN = SALLES.flat().map(nuV);
  const ETEV = ['Akwa'],
    selV = () =>
      Object.entries(SEL).flatMap(([c, l]) =>
        l
          .split(';')
          .filter((x) => !ETEV.includes(x.split('|')[0]) || [3, 4, 5, 6, 7, 8].includes(new Date().getMonth()))
          .map((x) => {
            const [n0, arr, par, rue, lab] = x.split('|'),
              nom = NOMV[n0] || n0,
              [type, cu, d0, q, amb, cat] = GENV[c],
              [cuisine, d, ans] = [LABV[lab]?.[0] || cu, LABV[lab]?.[1] || d0, LABV[lab]?.[2] || (type === 'club' ? 18 : 0)];
            return {
              src: 'sel',
              id: 's' + nuV(nom).replace(/ /g, '-') + (arr || ''),
              nom,
              code: c,
              arr: +arr || 0,
              par,
              rue: rue || '',
              lieu: (rue ? rue + ', ' : '') + (arr ? `750${arr.padStart(2, '0')} Paris` : 'Paris'),
              type,
              cuisine,
              d: Object.keys(DECORV).find((k) => DECORV[k].includes(nom)) || d,
              oh: '',
              url: '',
              ...(ans ? { ans } : {}),
              ...(lab === 'bal' ? { p: 0 } : {}),
              t: {
                categorie: [cat || type],
                ...(q ? { cuisine: [q] } : {}),
                ...(amb ? { ambiance: [amb] } : {}),
                ...(arr ? { quartier: [arr] } : {}),
              },
            };
          }),
      );
  const salleV = (x, clubs) => {
    const s = nuV(x.salle || '');
    return !!s && (SALLEN.some((k) => s.includes(k)) || clubs.some((k) => k.length > 4 && s.includes(k)));
  };
  // OpenStreetMap ne sert plus qu'à compléter nos adresses : horaires, site, options végétariennes
  const varV = (n) => {
    const s = new Set([n]);
    for (const x of [n]) {
      const c = /^(Le |La |Les |L'|Chez |The )(.+)$/.exec(x);
      if (c) s.add(c[2][0].toUpperCase() + c[2].slice(1));
      else if (!x.includes(' ')) s.add('Le ' + x);
      s.add('Restaurant ' + x);
    }
    for (const x of [...s]) if (x.includes("'")) s.add(x.replace(/'/g, '’'));
    return [...s];
  };
  async function choisieV() {
    const O = 'public.opendatasoft.com',
      P = 'opendata.paris.fr',
      L = selV(),
      noms = L.flatMap((x) => varV(x.nom)),
      lots = [];
    for (let i = 0; i < noms.length; i += 110) lots.push(noms.slice(i, i + 110));
    const osm = Promise.all(
      lots.map((l) =>
        litV(O, 'osm-france-food-service', {
          select: 'name,opening_hours,website,vegetarian,vegan,meta_code_com',
          where: `meta_code_com like "751*" and name in (${l.map((n) => `"${n.replace(/"/g, '')}"`).join(',')})`,
          limit: 100,
        }),
      ),
    ).then((R) => {
      const M = {};
      for (const r of R.flat()) (M[nuV(r.name)] ??= []).push(r);
      for (const x of L) {
        const m = M[nuV(x.nom)] || [],
          r = x.arr ? m.find((r) => +String(r.meta_code_com).slice(3) === x.arr) : m.length === 1 ? m[0] : null;
        if (!r) continue;
        const a = +String(r.meta_code_com).slice(3);
        Object.assign(x, {
          sur: 1,
          oh: r.opening_hours || '',
          url: https(String(r.website || '').replace(/^http:/, 'https:')),
          lieu: (x.rue ? x.rue + ', ' : '') + `750${String(a).padStart(2, '0')} Paris`,
          ...(/^(yes|only)$/.test(r.vegetarian) || r.vegan === 'only' ? { veg: 1 } : {}),
          ...(/^(yes|only)$/.test(r.vegan) ? { vegan: 1 } : {}),
        });
        x.t.quartier = [String(a)];
      }
      return L;
    });
    const paris = (l) =>
      litV(P, 'que-faire-a-paris-', {
        select:
          'id,title,lead_text,qfap_tags,occurrences,date_end,address_name,address_street,address_zipcode,address_city,price_type,price_detail,audience,url',
        where: `date_end>=now() and date_start<=now(days=45) and not qfap_tags like "Enfants" and (${l.map((m) => `search(address_name,"${m}")`).join(' or ')})`,
        order_by: 'date_end',
        limit: 100,
      }).then((l) => l.map(deParis));
    const shotgun = litV(O, 'evenements-publics-openagenda', {
      select:
        'uid,title_fr,description_fr,keywords_fr,timings,location_name,location_address,location_postalcode,age_min,conditions_fr,canonicalurl,originagenda_title',
      where: 'location_city="Paris" and lastdate_end>=now() and firstdate_begin<=now(days=45) and originagenda_title="Shotgun"',
      order_by: 'lastdate_end',
      limit: 100,
    }).then((l) => l.map((r) => deAgenda(r, 'Paris')));
    const clubs = L.filter((x) => x.type === 'club' || x.code === 'danse').map((x) => nuV(x.nom)),
      [A, B] = await Promise.all([
        osm,
        Promise.all([
          ...SALLES.map(paris),
          paris([
            'Rex Club',
            'Badaboum',
            'Glazart',
            'Machine du Moulin Rouge',
            'Wanderlust',
            'Station',
            'Essaim',
            'Mia Mao',
            'Virage',
            'Bus Palladium',
            'Cartilage',
            'Mishmish',
            'Patate Douce',
            'Rosa Bonheur',
          ]),
          shotgun,
        ]),
      ]),
      vus = new Set();
    return [...A, ...B.flat().filter((x) => x && salleV(x, clubs) && !vus.has(x.id) && vus.add(x.id))];
  }
  const parV = (x) => [...(x.par || '')].map((k) => GUIDES[k]),
    etV = (l) => (l.length < 2 ? l.join('') : l.slice(0, -1).join(', ') + ' et ' + l.at(-1));
  // On demande tout d'un coup, on garde le résultat une demi-journée
  const VR = { ville: '', L: [], etat: '' },
    CLEV = 'et-si-on-idees';
  async function chercherV(ville, code) {
    const O = 'public.opendatasoft.com',
      P = 'opendata.paris.fr',
      an = new Date();
    an.setMonth(an.getMonth() - 18);
    const osm = (w, n) =>
      litV(O, 'osm-france-food-service', {
        select: 'name,type,cuisine,opening_hours,website,vegetarian,vegan,meta_code_com,meta_osm_id,meta_users_number',
        where: `meta_code_com like "${code}*" and name is not null and website is not null and brand is null and meta_last_update>=date'${isoV(an)}' and ${w}`,
        order_by: 'meta_users_number desc',
        limit: n,
      }).then((l) => l.map((r) => deOsm(r, ville)));
    const paris = (w, n = 100) =>
        ville !== 'Paris'
          ? []
          : litV(P, 'que-faire-a-paris-', {
              select:
                'id,title,lead_text,qfap_tags,occurrences,date_end,address_name,address_street,address_zipcode,address_city,price_type,price_detail,audience,url',
              where: `date_end>=now() and date_start<=now(days=30) and not qfap_tags like "Enfants" and (${w})`,
              order_by: 'date_end',
              limit: n,
            }).then((l) => l.map(deParis)),
      mots = (l) => l.map((m) => `search(title,lead_text,"${m}")`).join(' or ');
    const agenda = (w, n = 100) =>
      litV(O, 'evenements-publics-openagenda', {
        select:
          'uid,title_fr,description_fr,keywords_fr,timings,location_name,location_address,location_postalcode,age_min,conditions_fr,canonicalurl,originagenda_title',
        where: `location_city="${ville}" and lastdate_end>=now() and firstdate_begin<=now(days=45)${w}`,
        order_by: 'lastdate_end',
        limit: n,
      }).then((l) => l.map((r) => deAgenda(r, ville)));
    const R = await Promise.all([
      ...CUIV.map(([, , L]) => osm(`type in ("restaurant","cafe") and (${L.map((c) => `cuisine like "*${c}*"`).join(' or ')})`, 60)),
      osm('type="bar"', 70),
      osm('type="cafe"', 50),
      paris('qfap_tags like "Concert"'),
      paris(mots(['jazz']), 60),
      paris('qfap_tags like "Nuit"', 60),
      paris(`qfap_tags like "Danse" or ${mots(['opera', 'ballet', 'requiem', 'quatuor'])}`, 80),
      paris('qfap_tags like "Théâtre" or qfap_tags like "Humour"', 60),
      paris('qfap_tags like "Expo"', 80),
      paris('qfap_tags like "Atelier"'),
      paris('qfap_tags like "Balade urbaine"', 60),
      paris(
        mots([
          'karaoke',
          'quiz',
          'blind test',
          'escape game',
          'bowling',
          'jeux de societe',
          'yoga',
          'hammam',
          'meditation',
          'techno',
          'immersif',
        ]),
        80,
      ),
      agenda(' and originagenda_title="Shotgun"', 60),
      ...(ville === 'Paris' ? [] : [agenda('')]),
    ]);
    const vus = new Set();
    return R.flat().filter((x) => x && !vus.has(x.id) && vus.add(x.id));
  }
  const encoreV = (L) => {
    const j = isoV(new Date());
    return L.filter((x) => (!x.date && !x.fin) || (x.fin || x.date) >= j);
  };
  function chargerV() {
    const [v, code] = villeV();
    if (VR.ville === v && VR.etat) return;
    VR.ville = v;
    VR.L = [];
    VR.etat = 'charge';
    try {
      const c = JSON.parse(localStorage.getItem(CLEV));
      if (c?.v === 8 && c.ville === v && Date.now() - c.q < 432e5 && c.L.length > 12) {
        VR.L = encoreV(c.L);
        VR.etat = 'la';
        return;
      }
    } catch {}
    (v === 'Paris' ? choisieV() : chercherV(v, code))
      .catch(() => (v === 'Paris' ? selV() : []))
      .then((L) => {
        if (VR.ville !== v) return;
        VR.L = encoreV(L);
        VR.etat = 'la';
        if (VR.etat === 'la' && L.some((x) => x.sur || x.src !== 'sel'))
          try {
            localStorage.setItem(CLEV, JSON.stringify({ v: 8, ville: v, q: Date.now(), L }));
          } catch {}
        pvCle = '';
        if (QUI !== 'tout') pourVousG();
        if ([goutG, pageG].includes(gPile.at(-1)?.[0])) poseG();
      });
  }
  const vraiV = () => VR.etat === 'la';
  // Le bon moment d'une idée : la date d'une sortie, ou le prochain soir où l'adresse est ouverte
  // Le prochain samedi ; celui d'aujourd'hui seulement s'il est encore temps
  const samediV = (h) => {
    const n = (6 - new Date().getDay() + 7) % 7;
    return isoV(plusV(n || new Date().getHours() + 1 < parseInt(h) ? n : 7));
  };
  function momentDe(x) {
    if (x.fin && !x.date)
      return {
        date: [samediV('15'), x.fin].sort()[0],
        h: '15:00',
        t: "Jusqu'au " + jour(x.fin).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }).replace(/^1 /, '1er '),
      };
    const dans = (d) => Math.round((jour(d) - jour(isoV(new Date()))) / 864e5);
    if (x.date) {
      const n = dans(x.date),
        h = x.h && !(n <= 0 && x.h < new Date().toTimeString().slice(0, 5)) ? ' à ' + heureV(x.h) : '',
        soir = parseInt(x.h) >= 18;
      return {
        date: x.date,
        h: x.h,
        t:
          (n <= 0
            ? soir
              ? 'Ce soir'
              : "Aujourd'hui"
            : n === 1
              ? 'Demain'
              : maj(
                  jour(x.date)
                    .toLocaleDateString('fr-FR', n < 7 ? { weekday: 'long' } : { weekday: 'long', day: 'numeric', month: 'long' })
                    .replace(/ 1 /, ' 1er '),
                )) + h,
      };
    }
    const H =
        x.src === 'sel' &&
        {
          atelier: ['cuisiner', 'vin', 'bar'].includes(x.d) ? '19:00' : '15:00',
          jeu: '20:00',
          detente: '15:00',
          nature: '15:00',
          expo: '15:00',
        }[x.t.categorie[0]],
      o = ouvertV(
        x.oh,
        H
          ? [+H.slice(0, 2) * 60, 1080, 900]
          : x.type === 'cafe'
            ? [660, 600, 900]
            : x.code === 'danse'
              ? [1320, 1260]
              : x.type === 'bar'
                ? [1200, 1260]
                : x.type === 'club'
                  ? [1410]
                  : [1200, 750],
      );
    if (!o) {
      const h = H || (x.type === 'cafe' ? '11:00' : x.type === 'club' ? '23:00' : x.code === 'danse' ? '22:00' : '20:00');
      return { date: samediV(h), h, t: x.cuisine };
    }
    const j = o.k ? (o.k === 1 ? 'demain' : jour(o.date).toLocaleDateString('fr-FR', { weekday: 'long' })) : '';
    return {
      date: o.date,
      h: o.h,
      t:
        x.type === 'cafe' || (H && H < '18')
          ? o.k
            ? 'Ouvert ' + j
            : "Ouvert aujourd'hui"
          : o.midi
            ? o.k
              ? `Ouvert ${j} midi`
              : 'Ouvert ce midi'
            : o.k
              ? `Ouvert ${j} soir`
              : 'Ouvert ce soir',
    };
  }
  const prixT = (x) => (x.p === 0 ? 'Gratuit' : x.p ? 'dès ' + euros(x.p) : ''),
    ouV = (x) => [x.salle || '', zone(x.lieu)].filter(Boolean).join(', ');
  // Uniquement ce qui répond à un goût. « Les spectacles » ne compte que si on n'a rien dit de plus précis (le jazz, l'opéra) de ce côté-là.
  function vraisG(P, n, code) {
    const g = G(),
      dur = g.bud && +g.bud,
      max = dur ? [15, 35, 70, 999][dur - 1] : 0,
      deja = new Set([
        ...(TOUS.restos || []).filter(iciG).map((r) => r.nom),
        ...(TOUS.envies || []).filter((e) => iciG(e) && !e.faite).map((e) => e.court),
      ]),
      F = (d, c) => forceG(P.map((p) => p.S[d]?.[c]?.v || 0)),
      nb = {};
    for (const x of VR.L) for (const [d, c] of gcts(x)) nb[c] = (nb[c] || 0) + 1;
    const fins = new Set(['cuisine', 'ambiance'].flatMap((d) => VOC[d].filter((v) => F(d, v[0]) > 0.15 && nb[v[0]] > 2).map((v) => v[3]))),
      seul = nb[code]
        ? code
        : VOC.categorie.find(
            (v) =>
              v[3] ===
                Object.values(VOC)
                  .flat()
                  .find((v) => v[0] === code)?.[3] && v[0] !== 'resto',
          )?.[0],
      cuis = VOC.cuisine.some((v) => F('cuisine', v[0]) > 0.15),
      bon = (d, c, x) =>
        code
          ? c === seul
          : d === 'categorie'
            ? (c !== 'resto' || (x.src === 'sel' && (!x.t.cuisine || !cuis))) &&
              F(d, c) > 0.15 &&
              (g.corr[d + ':' + c] === 1 || !fins.has(voc(d, c)[3]))
            : F(d, c) > 0.15,
      jr = isoV(new Date()),
      dec = (x) => [...(jr + ctxG() + x.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) / 997;
    const L = VR.L.filter(
      (x) =>
        !deja.has(x.nom) &&
        !g.non.includes(x.id) &&
        (x.ans || 0) <= ageG() &&
        !(max && x.p > max) &&
        !(
          x.type === 'resto' &&
          g.regOk &&
          g.reg.length &&
          !g.reg.every((r) => (r === 'vegetarien' ? x.veg || x.vegan : r === 'vegan' && x.vegan))
        ) &&
        !gcts(x).some(([d, c]) => P.some((p) => p.S[d]?.[c]?.v === -1)),
    )
      .map((x) => {
        const r = gcts(x)
          .filter(([d, c]) => bon(d, c, x))
          .sort((a, b) => F(...b) - F(...a))[0];
        if (!r) return null;
        const j = x.date ? Math.max(0, (jour(x.date) - jour(jr)) / 864e5) : 3;
        return {
          x,
          c: r[1],
          f: F(...r),
          s:
            dec(x) * 0.4 +
            (x.oh ? 0.12 : 0) +
            (x.sur ? 0.15 : 0) +
            ((x.par || '').length > 1 ? 0.12 : 0) +
            (x.src === 'sel' && EN_VUE(x) && r[1] !== 'bar' ? 0.3 : 0) +
            (j < 8 ? 0.25 : 0) +
            (x.p !== undefined && x.p !== null ? 0.12 : 0) +
            Math.min(x.n || 0, 16) / 40 +
            (F('quartier', x.t.quartier?.[0]) > 0.15 ? 0.2 : 0),
          r: [voc(...r), ...r],
        };
      })
      .filter(Boolean)
      .sort((a, b) => b.s - a.s);
    const R = {},
      salles = new Set();
    for (const i of L) {
      const s = simple(i.x.salle || i.x.nom);
      if (salles.has(s)) continue;
      salles.add(s);
      (R[i.c] ??= []).push(i);
    } // à tour de rôle : un peu de chaque goût, en commençant par le plus fort
    const T = Object.values(R).sort((a, b) => b[0].f - a[0].f),
      o = [];
    for (let k = 0; k < n && o.length < n; k++) for (const l of T) if (l[k] && o.length < n) o.push(l[k]);
    return o;
  }
  // Les plus en vue d'abord ; un léger brassage chaque jour. Jamais une adresse déjà dans « Pour vous ».
  const enVueV = (sauf) => {
    const g = G(),
      deja = new Set([...sauf, ...(TOUS.restos || []).filter(iciG).map((r) => r.nom)]),
      jr = isoV(new Date()),
      dec = (x) => [...(jr + x.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) / 997,
      poids = (x) => x.par.length + dec(x) + (NEUFV.includes(x.nom) ? 1.5 : 0);
    return VR.L.filter((x) => x.src === 'sel' && EN_VUE(x) && (x.ans || 0) <= ageG() && !deja.has(x.nom) && !g.non.includes(x.id))
      .sort((a, b) => poids(b) - poids(a))
      .slice(0, 20);
  };
  // Sans accord sur les goûts : un peu de tout, et surtout pas cinq fois la même chose
  const momentV = () => {
    const jr = isoV(new Date()),
      dec = (x) => [...(jr + x.id)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7) / 997,
      vus = new Set(),
      L = VR.L.filter((x) => !x.ans && x.src !== 'osm' && !(x.type === 'bar' && ctxG() === 'famille')).sort(
        (a, b) => (a.date || '9').localeCompare(b.date || '9') || (b.par || '').length + dec(b) - (a.par || '').length - dec(a),
      );
    return ['scene', 'atelier', 'resto', 'expo', 'jeu', 'bar', 'nature']
      .map((c) => L.find((x) => x.t.categorie[0] === c && (c !== 'atelier' || x.src === 'sel') && !vus.has(x.d) && vus.add(x.d)))
      .filter(Boolean)
      .slice(0, 6)
      .map((x) => ({ x, t: x.src === 'sel' ? 'Recommandé' : 'En ce moment' }));
  };
  // ---- La fiche d'une vraie idée : rien d'inventé, et la réservation se fait chez eux
  const SOURCES = {
      osm: ['OpenStreetMap', 'https://www.openstreetmap.org/copyright'],
      sel: ['OpenStreetMap', 'https://www.openstreetmap.org/copyright'],
      paris: ['Que faire à Paris ?', 'https://www.paris.fr/quefaire'],
      agenda: ['OpenAgenda', 'https://openagenda.com'],
    },
    lienV = (t, h, c = '') => el('a', { className: c, textContent: t, href: h, target: '_blank', rel: 'noopener' });
  function vraiG(x) {
    const me = profilG(),
      au = autreG(),
      t = gcts(x),
      q = momentDe(x),
      g = G(),
      m = t.filter(([d, c]) => (c !== 'resto' || !x.t.cuisine) && (me.S[d]?.[c]?.v || 0) > 0.15)[0],
      qui = au
        ? t
            .filter(([, c]) => c !== 'resto')
            .map((k) => [k, au.L.filter((p) => (p.S[k[0]]?.[k[1]]?.v || 0) > 0.15)])
            .sort((a, b) => b[1].length - a[1].length)[0]
        : null,
      a = qui && qui[1].length >= (au.grp ? 2 : 1) && qui,
      infos =
        x.infos ||
        (x.src === 'sel' || x.type === 'resto' || x.veg
          ? [x.cuisine, x.vegan ? 'options véganes' : x.veg ? 'options végétariennes' : ''].filter(Boolean).join(', ') + '.'
          : ''),
      s = SOURCES[x.src];
    return [
      el('div', { className: 'gGr' }, imG(desG(x.d, x.id))),
      el('span', { className: 'gTag' + (m ? '' : ' neuf'), textContent: m ? 'Tu aimes ' + voc(...m)[2] : x.cuisine }),
      h2G(x.nom),
      ...(x.par
        ? [
            el(
              'p',
              { className: 'gPa' },
              Object.assign(el('i'), { innerHTML: SVG('<path d="M5 12.500l4.500 4.500L19 7.500"/>') }),
              'Recommandé par ' + etV(parV(x)),
            ),
          ]
        : []),
      ...(x.src === 'sel' && EN_VUE(x)
        ? [el('p', { className: 'gOu', textContent: NEUFV.includes(x.nom) ? 'Ouvert en 2026' : 'Très en vue en 2026' })]
        : []),
      ...(infos && infos !== q.t + '.' ? [el('p', { textContent: infos })] : []),
      el('p', { className: 'gOu', textContent: q.t }),
      el(
        'p',
        { className: 'doux' },
        [x.salle, x.lieu].filter(Boolean).join(', ') + ' ',
        lienV(
          'Voir sur la carte',
          'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([x.salle || x.nom, x.lieu].join(', ')),
        ),
      ),
      ...(a ? [ensembleG(au, a)] : []),
      el(
        'div',
        { className: 'gPr' },
        el(
          'div',
          {},
          ...(prixT(x)
            ? [
                el('strong', { textContent: maj(prixT(x)) }),
                ...(x.p ? [el('span', { className: 'doux', textContent: 'par personne' })] : []),
              ]
            : [el('span', { className: 'doux', textContent: 'Prix à voir sur leur site' })]),
        ),
        bouton(
          'On y va',
          function () {
            this.disabled = true;
            allerV(x, q);
          },
          'fort',
        ),
      ),
      ...(x.url
        ? [lienV(['osm', 'sel'].includes(x.src) ? 'Voir leur site' : 'Infos et billets', x.url, 'gRv')]
        : x.src === 'sel' && x.p !== 0
          ? [lienV('Trouver leur site', 'https://www.google.com/search?q=' + encodeURIComponent(x.nom + ' Paris'), 'gRv')]
          : []),
      el(
        'div',
        { className: 'gDe' },
        bouton(garde(x) ? 'Retirer' : 'Plus tard', async () => {
          sortirG();
          await tenterG(x);
        }),
        bouton('Pas pour moi', () => {
          g.non.push(x.id);
          (g.nonT ??= {})[x.id] = x.t;
          garderC();
          sortirG();
          toast("Noté, on évite ce genre d'adresse.", () => {
            g.non = g.non.filter((n) => n !== x.id);
            delete g.nonT[x.id];
            majG();
          });
        }),
      ),
      el(
        'p',
        { className: 'doux pt' },
        x.src === 'sel' ? 'Horaires : ' : 'Source : ',
        lienV(s[0], s[1]),
        x.src === 'osm' || x.src === 'sel' ? ". Vérifie les horaires avant d'y aller." : '.',
      ),
    ];
  }
  async function allerV(x, q) {
    const id = neuf();
    if (
      !(await sauver('envies', id, {
        titre: '',
        court: x.nom,
        humeur: 'sortie',
        date: q.date,
        heure: q.h ? heureV(q.h) : '',
        reserve: '',
        detail: [x.salle, x.lieu].filter(Boolean).join(', ') + '.',
        ...avecG(),
        lien: x.url || '',
        cree: Date.now(),
      }))
    )
      return poseG();
    gPile = [];
    montreG(noteV, x, id, q);
  }
  function noteV(x, id, q) {
    return [
      el(
        'div',
        { className: 'gHa fini', style: `--f:${FONDG[x.d] || '#ffe3bd'}` },
        imG('o-' + x.d),
        Object.assign(el('i'), { innerHTML: SVG('<path d="M5 12.500l4.500 4.500L19 7.500"/>') }),
      ),
      h2G("C'est dans À venir"),
      el('p', { className: 'gSous', textContent: x.nom }),
      el('p', { className: 'gOu', textContent: jourWa(q.date, q.h && heureV(q.h)) }),
      el(
        'div',
        { className: 'acts' },
        ...(x.url ? [lienV(['osm', 'sel'].includes(x.src) ? 'Voir leur site' : 'Infos et billets', x.url, 'fort gLb')] : []),
        bouton(
          'Voir dans À venir',
          () => {
            gD.close();
            aller('avenir');
          },
          x.url ? '' : 'fort',
        ),
        bouton('Annuler', async () => {
          await ecrire(() => db.doc('envies/' + id).delete());
          gD.close();
          toast('Annulé.');
        }),
      ),
      nota("L'app ne réserve rien à ta place."),
    ];
  }
  const choixV = () => {
      const s = el(
        'select',
        {
          className: 'gVi',
          onchange() {
            compte.ville = this.value;
            garderC();
            pvCle = '';
            VR.etat = '';
            pourVousG();
            majV();
          },
        },
        ...VILLES.filter((v) => OUVERTES.includes(v[0])).map(([v]) =>
          el('option', { value: v, textContent: v, selected: v === villeV()[0] }),
        ),
      );
      s.setAttribute('aria-label', 'Ma ville');
      s.hidden = OUVERTES.length < 2;
      return s;
    },
    majV = () => {
      for (const s of document.querySelectorAll('.gVi')) s.value = villeV()[0];
    };
  // ---- Une phrase par portrait. Écrites à l'avance : d'abord les mélanges, puis le goût le plus fort.
  const PHR = [
    ['japonais,techno', 'Ramen à minuit, techno à deux heures'],
    ['classique,festif', "L'opéra le jeudi, le karaoké le vendredi"],
    ['techno,calme', 'Danse la nuit, trempe le dimanche'],
    ['jazz,cocktails', 'Une contrebasse, deux verres, trois rappels'],
    ['classique,japonais', 'Ballet, puis bol de nouilles'],
    ['dehors,techno', 'Bottes le jour, baskets la nuit'],
    ['italien,classique', 'Un grand air, une grande pizza'],
    ['cocktails,calme', 'Du bar au bain, sans se presser'],
    ['insolite,dehors', 'Jamais deux fois le même chemin'],
    ['japonais', 'Plutôt comptoir que nappe blanche'],
    ['italien', "Jamais loin d'un four à pizza"],
    ['francais', 'Plutôt plat du jour que grand menu'],
    ['oriental', 'Toujours partant pour un tajine de plus'],
    ['partage', 'Tout au milieu, et on partage'],
    ['brunch', 'Le matin commence à onze heures'],
    ['techno', 'Rentre avec le premier métro'],
    ['jazz', "Une bougie, une contrebasse, et c'est bon"],
    ['classique', 'Premier rang, et les larmes au deuxième acte'],
    ['cocktails', 'Plutôt tabouret que canapé'],
    ['festif', 'Jamais loin du micro'],
    ['calme', 'Téléphone éteint, tout va bien'],
    ['insolite', "Plus c'est bizarre, mieux c'est"],
    ['dehors', 'Plutôt herbe que moquette'],
    ['resto', 'La vraie question du soir : on mange où ?'],
    ['bar', 'Un tabouret, et la soirée commence'],
    ['cafe', "Toujours une terrasse d'avance"],
    ['club', 'Le lundi attendra'],
    ['scene', 'Arrive avant le lever de rideau'],
    ['expo', 'Lit vraiment les petits panneaux'],
    ['nature', 'Plutôt sentier que trottoir'],
    ['detente', 'Le peignoir, une seconde peau'],
    ['jeu', 'Joue pour rire, compte les points'],
    ['atelier', 'Fait les choses de ses mains'],
  ];
  const COURT = {
      resto: 'Restos',
      japonais: 'Japonais',
      italien: 'Italien',
      francais: 'Bistrots',
      oriental: 'Tajines',
      partage: 'Partage',
      brunch: 'Brunch',
      techno: 'Techno',
      jazz: 'Jazz',
      classique: 'Opéra',
      cocktails: 'Cocktails',
      festif: 'La fête',
      calme: 'Le calme',
      insolite: 'Insolite',
      dehors: 'Dehors',
      bar: 'Bars',
      cafe: 'Cafés',
      club: 'Clubs',
      scene: 'Spectacles',
      expo: 'Expos',
      nature: 'Nature',
      detente: 'Bains',
      jeu: 'Jeux',
      atelier: 'Ateliers',
    },
    FONDG = {
      ramen: '#ffd9bd',
      atelier: '#ffe3bd',
      bar: '#c4e6e1',
      scene: '#ffcdc2',
      nature: '#ffe49a',
      club: '#ffd3dc',
      expo: '#ffe3bd',
      fete: '#ffd9bd',
      detente: '#c4e6e1',
      table: '#ffcdc2',
      pizza: '#ffe49a',
      tajine: '#ffcdc2',
      cafe: '#ffe3bd',
      jeu: '#c4e6e1',
      danse: '#c4e6e1',
      platine: '#ffe49a',
      guinguette: '#ffe3bd',
      plateau: '#c4e6e1',
      creer: '#ffe3bd',
      enigme: '#c4e6e1',
      gourmet: '#ffcdc2',
      bistrot: '#cfeadb',
      sushi: '#c4e6e1',
      partage: '#ffe3bd',
      brunch: '#ffe49a',
      vin: '#ffe49a',
      cuisiner: '#c4e6e1',
      bougies: '#c4e6e1',
      parfum: '#ffd9d0',
      peindre: '#c4e6e1',
      couture: '#ffe49a',
      fleurs: '#ffe3bd',
      karaoke: '#ffd3dc',
      petanque: '#ffe3bd',
      pingpong: '#c4e6e1',
      arcade: '#c4e6e1',
      flechettes: '#ffe49a',
      bateau: '#ffe3bd',
      balade: '#ffe49a',
      hammam: '#c4e6e1',
      magie: '#ffcdc2',
      photomaton: '#ffd3dc',
      jazz: '#ffcdc2',
      opera: '#ffcdc2',
      concert: '#ffe49a',
    };
  const ENTREE = [
    ['categorie:bar,ambiance:cocktails', 'bar', 'Boire un verre'],
    ['categorie:resto', 'gourmet', 'Bien manger'],
    ['ambiance:festif,categorie:club', 'club', 'Danser'],
    ['ambiance:dehors', 'balade', "Prendre l'air"],
    ['categorie:scene', 'scene', 'Voir un spectacle'],
    ['ambiance:calme', 'detente', 'Ne rien faire'],
    ['categorie:atelier', 'creer', 'Créer'],
    ['categorie:jeu', 'plateau', 'Jouer'],
    ['categorie:expo', 'expo', 'Voir une expo'],
  ];
  const phraseG = (A) => {
    const c = A.slice(0, 4).map((x) => x.c);
    return (
      PHR.find(([k]) => k.includes(',') && k.split(',').every((q) => c.includes(q))) ||
      PHR.find(([k]) => k === c[0]) ||
      PHR.find(([k]) => c.includes(k)) ||
      PHR[9]
    );
  };
  // Un seul goût par dessin : pas « les bars » à côté des « cocktails »
  function goutsG(P) {
    const S = {},
      non = new Set();
    for (const [k, v] of Object.entries(G().corr)) if (v < 0) non.add(voc(...k.split(':'))?.[3]);
    for (const d of ['cuisine', 'ambiance', 'categorie'])
      for (const v of VOC[d]) {
        const l = P.map((p) => p.S[d]?.[v[0]]?.v || 0),
          m = noteG(l),
          o = P[0].S[d]?.[v[0]];
        if (
          (l.length < 3 ? m > 0.12 && Math.min(...l) > 0.05 : assezG(l)) &&
          !l.includes(-1) &&
          COURT[v[0]] &&
          !(d === 'categorie' && non.has(v[3]))
        )
          (S[v[3]] ??= []).push({ d, c: v[0], v, s: m, o, fin: d !== 'categorie' });
      }
    // « Les restos » ne se montre que si on n'a pas dit quelle cuisine
    const L = Object.values(S)
      .map((l) => l.sort((a, b) => b.fin - a.fin || b.s - a.s)[0])
      .sort((a, b) => b.s - a.s);
    return L.some((x) => x.d === 'cuisine') ? L.filter((x) => x.c !== 'resto') : L;
  }
  // Les autres : la personne avec qui on est à deux, l'ami qui a envoyé sa carte, ou tout le groupe où l'on est
  function autreG() {
    const c = ctxG();
    if (c !== 'deux') {
      const L = GR[c].m
        .filter((q) => q !== 'a')
        .map((q) => ({ ...profilG(q), q }))
        .filter((p) => p.n);
      return L.length ? { nom: GR[c].nom, L, grp: true } : null;
    }
    const a = G().ami;
    if (a) {
      const S = {};
      for (const k of a.l) {
        const [d, c] = k.split(':');
        (S[d] ??= {})[c] = { v: 0.8, c: 0, s: 0 };
      }
      return { nom: a.n, L: [{ S, n: 1 }] };
    }
    const p = profilG('b');
    return p.n ? { nom: BANDE.b, L: [p] } : null;
  }
  // Les goûts d'un lieu, du plus précis au plus général ; « jamais essayé » veut dire aucune trace, ni cœur ni sortie
  const gcts = (x) => ['cuisine', 'ambiance', 'categorie'].flatMap((d) => (x.t[d] || []).map((c) => [d, c])),
    jamaisG = (p, x) => {
      const t = gcts(x),
        f = t.filter(([d]) => d !== 'categorie');
      return (f.length ? f : t).every(([d, c]) => !p.S[d]?.[c]);
    };
  const prochainJ = (j) => {
      const d = new Date();
      d.setHours(12, 0, 0, 0);
      d.setDate(d.getDate() + ((j - d.getDay() + 7) % 7 || 7));
      return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
    },
    jourG = (x) => maj(jour(prochainJ(x.j)).toLocaleDateString('fr-FR', { weekday: 'long' })) + ' à ' + x.h,
    euros = (n) => n.toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', maximumFractionDigits: 0 });
  // ---- L'écran : une seule fenêtre, plusieurs pages, un retour
  const FLECHE = '<path d="M15 5l-7 7 7 7"/>',
    ENVOI = '<path d="M12 15V4M8 7.500L12 3.500l4 4M5 12v7.500h14V12"/>',
    gD = feuilleD(
      'gouts',
      'Tes goûts',
      '<div class="prise" aria-hidden="true"></div><button class="croix" id="goFin" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.500 6.500l11 11M17.500 6.500l-11 11"/></svg></button><div id="goC"></div>',
    ),
    rondG = (d, t, f, c = '') =>
      Object.assign(el('button', { type: 'button', className: 'gRd ' + c, ariaLabel: t, onclick: f }), { innerHTML: SVG(d) }),
    imG = (n, c = '') => el('img', { src: `../img/${n}.svg`, alt: '', className: c }),
    h2G = (t) => el('h2', { textContent: t, tabIndex: -1 }),
    nota = (t) => el('p', { className: 'doux pt', textContent: t });
  let gQui = 'moi',
    gPile = [],
    gTri = false;
  $('goFin').onclick = () => gD.close();
  gD.addEventListener('close', () => {
    gPile = [];
    gTri = false;
    sCle = '';
    dessiner();
    if (QUI !== 'tout') pourVousG();
    if (!compte.la) bienvenue();
  });
  function montreG(f, ...a) {
    gPile.push([f, a]);
    poseG();
    if (!gD.open) gD.showModal();
    gD.scrollTop = 0;
    $('goC').querySelector('h2')?.focus({ preventScroll: true });
  }
  function poseG() {
    const [f, a] = gPile.at(-1),
      z = $('goC');
    z.className = 'gV-' + f.name;
    z.replaceChildren(...f(...a).filter(Boolean));
    if (gPile.length > 1)
      z.prepend(
        rondG(
          FLECHE,
          'Retour',
          () => {
            gPile.pop();
            poseG();
            gD.scrollTop = 0;
          },
          'gRet',
        ),
      );
  }
  const majG = () => {
    garderC();
    if (gPile.length) poseG();
  };
  function ouvrirGouts() {
    gPile = [];
    montreG(G().oui ? pageG : ouiG);
  }
  function ouiG() {
    return [
      imG('parapente', 'gIm'),
      h2G('Des idées qui te ressemblent'),
      el('p', {
        textContent: "L'app regarde tes cœurs et tes sorties, et te propose les bonnes adresses. Jamais tes photos, jamais tes mots.",
      }),
      el(
        'div',
        { className: 'acts' },
        bouton(
          'Oui, montre-moi',
          () => {
            G().oui = Date.now();
            garderC();
            gPile = [];
            montreG(pageG);
          },
          'fort',
        ),
        bouton('Non merci', () => gD.close()),
      ),
      nota('Tu peux tout corriger ou effacer quand tu veux. Tes goûts ne quittent pas ton appareil.'),
    ];
  }
  // Range les bulles, la préférée d'abord : chacune prend la place libre la plus proche du centre, sans en toucher une autre.
  // On part grand et on rétrécit jusqu'à ce que tout tienne ; s'il le faut, la dernière sort.
  const RAYONS = [88, 69, 58, 51, 45, 40, 37];
  function rangeG(L, W, H) {
    for (let k = 1.12; k > 0.72; k -= 0.03) {
      const P = [];
      for (const [i, x] of L.entries()) {
        const r = Math.max(34, RAYONS[i] * k);
        let m = null;
        for (let a = r; a <= W - r; a += 5)
          for (let b = r; b <= H - r; b += 5) {
            if (!P.every((p) => Math.hypot(p.a - a, p.b - b) >= p.r + r + 5)) continue;
            const d = P.length
              ? Math.hypot(a - W * 0.5, (b - H * 0.5) * 1.25)
              : Math.hypot(a - W * (L.length > 2 ? 0.33 : 0.5), b - H * (L.length > 2 ? 0.44 : 0.5));
            if (!m || d < m.d) m = { d, x, a, b, r };
          }
        if (!m) break;
        P.push(m);
      }
      if (P.length === L.length) return P;
    }
    return L.length > 1 ? rangeG(L.slice(0, -1), W, H) : [];
  }
  function pageG() {
    chargerV();
    const moiP = profilG(),
      au = autreG();
    if (!au) gQui = 'moi';
    const deux = gQui === 'deux',
      P = deux ? [moiP, ...au.L] : [moiP],
      A = goutsG(P),
      g = G();
    if ((!A.length || gTri) && !deux) {
      const on = (k) => k.split(',').every((q) => g.corr[q] === 1),
        n = ENTREE.filter(([k]) => on(k)).length,
        maj1 = (f) => {
          gTri = true;
          f();
          const y = gD.scrollTop;
          majG();
          gD.scrollTop = y;
        },
        mange = on('categorie:resto');
      return [
        h2G('Par quoi on commence ?'),
        el('p', { className: 'gSous', textContent: 'Touche tout ce qui te fait envie.' }),
        tuilesG(
          (k) =>
            maj1(() => {
              const v = on(k);
              for (const q of k.split(','))
                if (v) delete g.corr[q];
                else g.corr[q] = 1;
              if (v && k === 'categorie:resto') for (const c of VOC.cuisine) delete g.corr['cuisine:' + c[0]];
            }),
          on,
        ),
        // « Bien manger » suffit ; ceux qui veulent peuvent préciser
        ...(mange
          ? [
              el('p', { className: 'gSous gPl', textContent: 'Plutôt quoi ? Seulement si tu as une préférence.' }),
              el(
                'div',
                { className: 'gM gM2' },
                ...VOC.cuisine.map(([c]) => {
                  const k = 'cuisine:' + c,
                    b = bouton({ oriental: 'Oriental', partage: 'Plats à partager' }[c] || COURT[c], () =>
                      maj1(() => {
                        if (g.corr[k] === 1) delete g.corr[k];
                        else g.corr[k] = 1;
                      }),
                    );
                  b.setAttribute('aria-pressed', g.corr[k] === 1);
                  return b;
                }),
              ),
            ]
          : []),
        el(
          'div',
          { className: 'acts' },
          Object.assign(
            bouton(
              "C'est parti",
              () => {
                gTri = false;
                majG();
                gD.scrollTop = 0;
              },
              'fort',
            ),
            { disabled: !n },
          ),
        ),
      ];
    }
    const W = Math.min(420, Math.max(270, gD.open ? $('goC').clientWidth : Math.min(innerWidth, 560) - 40)),
      B = A.slice(0, 7),
      H = B.length > 4 ? 300 : B.length > 2 ? 256 : 200,
      top = vraiV()
        ? (B.length && vraisG(P, 1, B[0].c)[0]) || vraisG(P, 1)[0]
        : VR.etat === 'charge'
          ? null
          : (B.length && ideesG(P, 1, B[0].c)[0]) || ideesG(P, 1)[0],
      ph = B.length ? phraseG(B)[1] : 'Tout reste à inventer';
    return [
      el('p', { className: 'gSur', textContent: deux ? (au.grp ? au.nom : `Toi et ${au.nom}`) : compte.prenom || '' }),
      h2G(ph),
      ...(au
        ? [
            el(
              'div',
              { className: 'seg gS' },
              ...[
                ['moi', 'Tes goûts'],
                ['deux', au.grp ? au.nom : `Avec ${au.nom}`],
              ].map(([k, t]) => {
                const b = bouton(t, () => {
                  gQui = k;
                  poseG();
                });
                b.setAttribute('aria-pressed', gQui === k);
                return b;
              }),
            ),
          ]
        : []),
      el(
        'div',
        { className: 'gBu', style: `width:${W}px;height:${H}px` },
        ...(B.length ? rangeG(B, W, H) : []).map(({ x, a, b, r }, i) => {
          const gr = r >= 43,
            l = el(
              'button',
              {
                className: 'gb',
                style: `left:${a - r}px;top:${b - r}px;width:${2 * r}px;height:${2 * r}px;--f:${FONDG[x.v[3]] || '#ffe3bd'};--i:${i};font-size:${Math.min(19, Math.max(12.5, r * 0.225))}px`,
                onclick: () => montreG(goutG, x),
              },
              ...(gr ? [imG('o-' + x.v[3])] : []),
              el('span', { textContent: COURT[x.c] }),
            );
          return l;
        }),
      ),
      ...(B.length ? [] : [nota('Pas encore de goût en commun. Mettez quelques cœurs chacun.')]),
      ...(top
        ? [
            el(
              'button',
              { className: 'gH', onclick: () => montreG(lieuG, top.x) },
              el(
                'span',
                { className: 'gHi' },
                imG(desG(top.x.d, top.x.id)),
                el('span', { className: 'gTag', textContent: deux ? (au.grp ? 'Pour vous tous' : 'Pour vous deux') : 'Choisi pour toi' }),
              ),
              el(
                'span',
                { className: 'gHt' },
                el('strong', { textContent: top.x.nom }),
                ...(top.x.src
                  ? prixT(top.x)
                    ? [el('b', { textContent: prixT(top.x) })]
                    : []
                  : [el('b', { textContent: euros(top.x.p) })]),
                el('span', {
                  className: 'doux',
                  textContent: top.x.src ? momentDe(top.x).t + ', ' + ouV(top.x) : jourG(top.x) + ', ' + zone(top.x.lieu),
                }),
              ),
              el('span', { className: 'gBt', textContent: top.x.src ? 'Voir' : 'Réserver' }),
            ),
          ]
        : []),
      ...(B.length && !deux
        ? [
            el(
              'button',
              { className: 'gCa', onclick: () => montreG(carteG, B) },
              el('span', { className: 'gMi' }, imG(B[0].v[3])),
              el(
                'span',
                {},
                el('strong', { textContent: 'Ta carte' }),
                el('span', { className: 'doux', textContent: 'Envoie-la, et découvre celle de tes amis.' }),
              ),
              Object.assign(el('i'), { innerHTML: SVG('<path d="M9 5l7 7-7 7"/>') }),
            ),
          ]
        : []),
      ...(Object.values(g.corr).includes(-1)
        ? [
            el(
              'div',
              { className: 'gN' },
              el('span', { className: 'doux', textContent: 'Écartés' }),
              ...Object.entries(g.corr)
                .filter(([, v]) => v === -1)
                .map(([k]) => {
                  const [d, c] = k.split(':'),
                    v = voc(d, c);
                  return (
                    v &&
                    el('button', {
                      textContent: (COURT[c] || v[1]) + ' ×',
                      ariaLabel: 'Remettre : ' + v[1],
                      onclick() {
                        delete g.corr[k];
                        majG();
                      },
                    })
                  );
                })
                .filter(Boolean),
            ),
          ]
        : []),
    ];
  }
  const tuilesG = (f, on) =>
    el(
      'div',
      { className: 'gTu' },
      ...ENTREE.map(([k, d, t]) => {
        const b = el(
          'button',
          {
            style: `--f:${FONDG[d]}`,
            onclick() {
              f(k, this);
            },
          },
          imG('o-' + d),
          t,
        );
        b.setAttribute('aria-pressed', on(k));
        return b;
      }),
    );
  // ---- Un goût : on le corrige d'un geste, et on trouve où aller
  function goutG(x) {
    chargerV();
    const g = G(),
      k = x.d + ':' + x.c,
      v = g.corr[k] || 0,
      L = vraiV() ? vraisG([profilG()], 8, x.c) : VR.etat === 'charge' ? [] : ideesG([profilG()], 3, x.c),
      n = [x.o?.c ? nbC(x.o.c) : '', x.o?.s ? nbS(x.o.s) : ''].filter(Boolean).join(', '),
      ferme =
        !L.length &&
        VR.etat !== 'charge' &&
        (vraiV() ? VR.L : CATA).some((y) => (y.ans || 0) > ageG() && Object.values(y.t).flat().includes(x.c));
    return [
      el('div', { className: 'gHa', style: `--f:${FONDG[x.v[3]] || '#ffe3bd'}` }, imG('o-' + x.v[3])),
      h2G(x.v[1]),
      el('p', { className: 'gSous', textContent: v === 1 ? 'Tu en veux encore plus.' : n || 'Un début de goût.' }),
      el(
        'div',
        { className: 'seg gS gS3' },
        ...[
          [-1, 'Pas pour moi'],
          [0, "C'est ça"],
          [1, 'Encore plus'],
        ].map(([q, t]) => {
          const b = bouton(t, () => {
            if (q) g.corr[k] = q;
            else delete g.corr[k];
            if (q < 0) {
              garderC();
              gPile.pop();
              poseG();
              gD.scrollTop = 0;
              toast("C'est noté, on n'en parle plus.", () => {
                delete g.corr[k];
                majG();
              });
            } else majG();
          });
          b.setAttribute('aria-pressed', v === q);
          return b;
        }),
      ),
      ...(L.length
        ? [
            el('h3', { textContent: 'Où aller cette semaine' }),
            el(
              'div',
              { className: 'gLi' },
              ...L.map(({ x: y }, i) =>
                el(
                  'button',
                  { onclick: () => montreG(lieuG, y) },
                  imG(VARIE.has(y.d) ? desG(y.d, y.id) : i % 2 ? 'i-' + y.d : y.d),
                  el(
                    'span',
                    {},
                    el('strong', { textContent: y.nom }),
                    el('span', { className: 'doux', textContent: y.src ? momentDe(y).t + ', ' + ouV(y) : jourG(y) + ', ' + zone(y.lieu) }),
                  ),
                  ...(y.src ? (prixT(y) ? [el('b', { textContent: prixT(y) })] : []) : [el('b', { textContent: euros(y.p) })]),
                ),
              ),
            ),
            ...(vraiV() ? [creditV()] : []),
          ]
        : ferme
          ? [
              nota('Ces adresses sont réservées aux adultes. Il nous faut ta date de naissance.'),
              el(
                'div',
                { className: 'acts' },
                bouton(
                  "L'ajouter dans Mon compte",
                  () => {
                    gD.close();
                    monCompte();
                  },
                  'fort',
                ),
              ),
            ]
          : [
              nota(
                VR.etat === 'charge'
                  ? 'On cherche dans ta ville…'
                  : vraiV()
                    ? 'Rien de ce côté-là dans notre sélection pour le moment.'
                    : 'Tu as déjà gardé toutes nos adresses de ce côté.',
              ),
            ]),
    ];
  }
  // ---- Le lieu créé dans l'espace des lieux (resto.html), sur ce même appareil. Tout est relu et raccourci avant d'être affiché.

  const lieuP = () => null;
  const noterL = () => {};
  // ---- Un lieu : une image, un prix, un bouton
  const ensembleG = (au, a) =>
    el(
      'div',
      { className: 'gAm' },
      el(
        'span',
        { className: 'gAv' },
        avatar(),
        ...(au.grp ? a[1].slice(0, 3).map((p) => BANDE[p.q]) : [au.nom]).map((t) =>
          el('span', { className: 'ava b', textContent: [...t][0] }),
        ),
      ),
      el('span', { textContent: au.grp ? `${a[1].length} autres aiment ${voc(...a[0])[2]}` : `${au.nom} aime aussi ${voc(...a[0])[2]}` }),
    );
  function lieuG(x, offre, essai) {
    if (x.src) return vraiG(x);
    const me = profilG(),
      au = autreG(),
      t = gcts(x),
      aime = (p) => t.find(([d, c]) => (p.S[d]?.[c]?.v || 0) > 0.2),
      m = aime(me),
      neuf = jamaisG(me, x),
      n = nbG(),
      qui = au
        ? t.map((k) => [k, au.L.filter((p) => (p.S[k[0]]?.[k[1]]?.v || 0) > 0.2)]).sort((a, b) => b[1].length - a[1].length)[0]
        : null,
      a = qui && qui[1].length >= (au.grp ? 2 : 1) && qui,
      promo = offre && !x.lieuP,
      prix = promo ? 12 : x.p,
      g = G();
    return [
      el('div', { className: 'gGr' }, imG(desG(x.d, x.id))),
      el('span', {
        className: 'gTag' + (offre || (m && !neuf) ? '' : ' neuf'),
        textContent: offre ? 'Offre partenaire' : neuf ? 'Jamais essayé' : m ? 'Tu aimes ' + voc(...m)[2] : 'Pour changer',
      }),
      h2G(x.nom),
      el('p', { textContent: x.infos }),
      el('p', { className: 'gOu', textContent: jourG(x) }),
      el('p', { className: 'doux', textContent: x.lieu }),
      ...(a ? [ensembleG(au, a)] : []),
      el(
        'div',
        { className: 'gPr' },
        el(
          'div',
          {},
          el('strong', { textContent: euros(prix * n) }),
          el('span', {
            className: 'doux',
            textContent: (n === 2 ? 'pour deux' : `pour ${n}`) + (promo ? ', au lieu de ' + euros(x.p * n) : x.lieuP ? ', environ' : ''),
          }),
        ),
        bouton(
          'Réserver',
          function () {
            this.disabled = true;
            reserverG(x, prix);
          },
          'fort',
        ),
      ),
      offre
        ? nota(
            `Montrée aux gens qui aiment ${voc(...t[0])[2]}. ` +
              (x.lieuP ? 'Le lieu reçoit ton prénom si tu réserves, jamais tes goûts.' : 'Le lieu ne connaît ni ton nom, ni tes goûts.'),
          )
        : nota("Démo : rien n'est réservé ni payé pour de vrai."),
      ...(essai ? [el('a', { className: 'gRv', href: 'resto.html', textContent: 'Aperçu client. Revenir à mon espace' })] : []),
      el(
        'div',
        { className: 'gDe' },
        ...(essai
          ? []
          : offre
            ? [
                bouton('Masquer cette offre', () => {
                  g.offM = 1;
                  garderC();
                  gD.close();
                }),
              ]
            : [
                bouton(garde(x) ? 'Retirer' : 'Plus tard', async () => {
                  sortirG();
                  await tenterG(x);
                }),
                bouton('Pas pour moi', () => {
                  g.non.push(x.id);
                  garderC();
                  sortirG();
                  toast("Noté, on évite ce genre d'adresse.", () => {
                    g.non = g.non.filter((n) => n !== x.id);
                    majG();
                  });
                }),
              ]),
      ),
    ];
  }
  const sortirG = () => {
    gPile.pop();
    if (gPile.length) {
      poseG();
      gD.scrollTop = 0;
    } else gD.close();
  };
  async function reserverG(x, prix) {
    const id = neuf(),
      date = prochainJ(x.j);
    if (
      !(await sauver('envies', id, {
        titre: '',
        court: x.nom,
        humeur: 'sortie',
        date,
        heure: x.h,
        reserve: '1',
        detail: `${x.lieu}. ${nbG() === 2 ? 'Pour deux' : `Pour ${nbG()}`}, ${euros(prix * nbG())}.`,
        ...avecG(),
        lien: '',
        cree: Date.now(),
      }))
    )
      return poseG();
    if (x.lieuP) noterL(id, nbG());
    gPile = [];
    montreG(faitG, x, id, date);
  }
  function faitG(x, id, date) {
    return [
      el(
        'div',
        { className: 'gHa fini', style: `--f:${FONDG[x.d] || '#ffe3bd'}` },
        imG('o-' + x.d),
        Object.assign(el('i'), { innerHTML: SVG('<path d="M5 12.500l4.500 4.500L19 7.500"/>') }),
      ),
      h2G("C'est réservé"),
      el('p', { className: 'gSous', textContent: x.nom }),
      el('p', { className: 'gOu', textContent: jourWa(date, x.h) }),
      el(
        'div',
        { className: 'acts' },
        bouton(
          'Voir dans À venir',
          () => {
            gD.close();
            aller('avenir');
          },
          'fort',
        ),
        bouton('Annuler', async () => {
          await ecrire(() => db.doc('envies/' + id).delete());
          if (x.lieuP) noterL(id);
          gD.close();
          toast('Annulé.');
        }),
      ),
      ...(x.lieuP ? [el('a', { className: 'gRv', href: 'resto.html', textContent: 'Voir la réservation côté lieu' })] : []),
      nota("Démo : rien n'est réservé ni payé pour de vrai."),
    ];
  }
  // ---- La carte à envoyer
  const envoiG = (b) => {
      const t = b.textContent;
      b.innerHTML = SVG(ENVOI);
      b.append(t);
      return b;
    },
    troisG = (B) => B.slice(0, 3),
    lienG = (B) =>
      location.origin +
      location.pathname +
      '#g=' +
      btoa(
        String.fromCharCode(
          ...new TextEncoder().encode(
            JSON.stringify({ n: (compte.prenom || '').slice(0, 20), k: PHR.indexOf(phraseG(B)), l: troisG(B).map((x) => x.d + ':' + x.c) }),
          ),
        ),
      )
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '');
  const afficheG = (nom, ph, L) =>
    el(
      'div',
      { className: 'gCarte' },
      imG(L[0].v[3], 'fd'),
      el(
        'div',
        {},
        el('strong', { textContent: ph }),
        ...L.map((x, i) => el('span', {}, el('b', { textContent: i + 1 }), imG('o-' + x.v[3]), x.v[1])),
        el('em', { textContent: nom }),
      ),
    );
  function carteG(B) {
    const L = troisG(B),
      ph = phraseG(B)[1],
      nom = compte.prenom || '',
      t = ph + '. ' + 'Et toi ?',
      lien = lienG(B),
      f = dessineG(nom, ph, L);
    let blob = null;
    f.then((b) => (blob = b)).catch(() => {});
    return [
      el('h2', { textContent: 'Ta carte', tabIndex: -1, className: 'pt2' }),
      afficheG(nom, ph, L),
      el(
        'div',
        { className: 'acts' },
        envoiG(
          bouton(
            'Envoyer ma carte',
            async () => {
              try {
                const i = blob && new File([blob], 'ma-carte.png', { type: 'image/png' }),
                  d = i && navigator.canShare?.({ files: [i], text: t }) ? { files: [i], text: t + '\n' + lien } : { text: t, url: lien };
                if (!navigator.share) throw 0;
                await navigator.share(d);
              } catch (e) {
                if (e?.name !== 'AbortError') open(wa(t + '\n' + lien), '_blank', 'noopener');
              }
            },
            'fort gEn',
          ),
        ),
        bouton("Enregistrer l'image", async () => {
          try {
            await telech.save({ filename: 'ma-carte.png', data: blob || (await f) });
            toast('Ta carte est dans tes téléchargements.');
          } catch {
            toast('Le téléchargement est bloqué ici.');
          }
        }),
      ),
      nota('La carte ne contient que ton prénom, cette phrase et ces trois goûts.'),
    ];
  }
  async function dessineG(nom, ph, L) {
    const W = 1080,
      H = 1580,
      c = el('canvas', { width: W, height: H }).getContext('2d'),
      im = async (n) => {
        const i = new Image();
        i.src = `../img/${n}.svg`;
        await i.decode();
        return i;
      };
    await Promise.all(
      ['700 112px Gabarito', '600 58px Gabarito', '500 44px Figtree'].map((f) => document.fonts.load(f, 'é').catch(() => {})),
    );
    c.fillStyle = '#ffc93f';
    c.fillRect(0, 0, W, H);
    c.drawImage(await im(L[0].v[3]), -60, 0, 1200, 900);
    const d = c.createLinearGradient(0, 560, 0, 810);
    d.addColorStop(0, '#ffc93f00');
    d.addColorStop(1, '#ffc93f');
    c.fillStyle = d;
    c.fillRect(0, 560, W, 400);
    c.fillStyle = '#3a1230';
    let px = 118,
      l;
    do {
      c.font = `700 ${px}px Gabarito,sans-serif`;
      l = [''];
      for (const m of ph.split(' ')) {
        const b = l.at(-1) ? l.at(-1) + ' ' + m : m;
        if (c.measureText(b).width > 936 && l.at(-1)) l.push(m);
        else l[l.length - 1] = b;
      }
      px -= 4;
    } while (l.length > 3 && px > 60);
    let y = 1090 - (l.length - 1) * (px + 2);
    y = Math.max(790, y);
    for (const t of l) {
      c.fillText(t, 72, y);
      y += px + 2;
    }
    y = Math.max(y - px + 110, 1200);
    let k = 1;
    for (const x of L) {
      c.font = '700 62px Gabarito,sans-serif';
      c.fillText(String(k++), 72, y + 22);
      c.drawImage(await im('o-' + x.v[3]), 130, y - 54, 108, 108);
      c.font = '600 52px Gabarito,sans-serif';
      c.fillText(x.v[1], 268, y + 18);
      y += 108;
    }
    c.font = '500 38px Figtree,sans-serif';
    c.textAlign = 'right';
    c.fillText(nom + ' · ' + 'Et si on…', 1008, 1536);
    return new Promise((ok, non) => c.canvas.toBlob((b) => (b ? ok(b) : non()), 'image/png'));
  }
  // ---- La carte reçue. Le lien vient de quelqu'un d'autre : on ne garde que ce qui est dans nos propres listes.
  function recevoirG() {
    const m = /^#g=([\w-]{8,600})$/.exec(location.hash);
    if (!m) return;
    history.replaceState(history.state, '', location.pathname + location.search);
    let p;
    try {
      p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
    } catch {}
    const n = typeof p?.n === 'string' ? p.n.trim().slice(0, 20) : '',
      ph = PHR[p?.k]?.[1],
      l = (Array.isArray(p?.l) ? p.l : []).slice(0, 3).filter((k) => typeof k === 'string' && voc(...k.split(':')));
    if (!n || !ph || !l.length) {
      toast("Ce lien est abîmé. Demande qu'on te le renvoie.");
      if (!compte.la) bienvenue();
      return;
    }
    gPile = [];
    montreG(recuG, n, ph, l, new Set());
  }
  function recuG(n, ph, l, pris) {
    const L = l.map((k) => {
        const [d, c] = k.split(':');
        return { d, c, v: voc(d, c) };
      }),
      neuve = !compte.la,
      go = () => {
        const g0 = { corr: {}, non: [], reg: [] };
        if (neuve) {
          compte = { la: true, invite: true, prenom: $('gPre').value.trim() || 'Moi' };
          window.DEMO.vider();
          garderC();
          appliquerC();
          boutonsQui();
        }
        Object.assign((compte.gouts ||= g0), { oui: compte.gouts?.oui || Date.now(), ami: { n, l } });
        for (const k of pris) for (const q of k.split(',')) compte.gouts.corr[q] = 1;
        garderC();
        gQui = 'moi';
        gPile = [];
        montreG(pageG);
      };
    return [
      el('div', { className: 'gRe' }, afficheG(n, ph, L)),
      h2G(`Voilà ${n}. Et toi ?`),
      ...(neuve
        ? [
            el('p', { className: 'gSous', textContent: 'Touche ce qui te fait envie. On te dit où sortir ensemble.' }),
            tuilesG(
              (k, b) => {
                pris.has(k) ? pris.delete(k) : pris.add(k);
                b.setAttribute('aria-pressed', pris.has(k));
                $('gGo').disabled = !pris.size;
              },
              (k) => pris.has(k),
            ),
            el('input', { id: 'gPre', maxLength: 20, autocomplete: 'given-name', placeholder: 'Ton prénom', ariaLabel: 'Ton prénom' }),
          ]
        : [el('p', { className: 'gSous', textContent: 'Regarde ce que vous avez en commun.' })]),
      el(
        'div',
        { className: 'acts' },
        el('button', { id: 'gGo', className: 'fort', textContent: 'Voir mes goûts', disabled: neuve && !pris.size, onclick: go }),
      ),
      nota(neuve ? 'Vingt secondes, sans compte. Tes goûts restent sur ton appareil.' : 'Tes goûts restent sur ton appareil.'),
    ];
  }
  const essaiL = () => {
    if (location.hash !== '#lieu') return;
    history.replaceState(history.state, '', location.pathname + location.search);
    const l = lieuP();
    gPile = [];
    if (l) montreG(lieuG, l.x, true, true);
    else if (!compte.la) bienvenue();
  };
  if (location.hash === '#lieu') {
    const pretE = () => (moi && pret.voyages ? essaiL() : setTimeout(pretE, 60));
    pretE();
  }
  addEventListener('hashchange', essaiL);
  addEventListener('hashchange', recevoirG);
  if (location.hash.startsWith('#g=')) {
    const pretG = () => (moi && pret.voyages ? recevoirG() : setTimeout(pretG, 60));
    pretG();
  }
  // ---- « Pour vous », dans Envies : une seule rangée. Cinq idées, chacune avec sa raison ; la liste ne bouge pas pendant qu'on met des cœurs.
  const cleCata = (x) => ['cata', ...Object.values(avecG()), x.id].join('-'),
    MOMENT = { deux: ['olmo', 'micro', 'foret', 'ondine'], famille: ['automates', 'foret', 'strike', 'lou'] },
    garde = (x) => coeurs(cleCata(x)).has(moi),
    entete = el('div', { className: 'rang entre' });
  $('pv').querySelector('h2').replaceWith(entete);
  let pvCle = '',
    pvL = [];
  async function tenterG(x) {
    const id = cleCata(x),
      co = 'coeurs/' + id + '--' + moi,
      oter = async () => {
        await ecrire(() => db.doc(co).delete());
        await ecrire(() => db.doc('restos/' + id).delete());
      };
    if (garde(x)) {
      await oter();
      toast('Retiré de vos lieux.', () => tenterG(x));
      return;
    }
    if (
      !(await sauver('restos', id, {
        nom: x.nom,
        type: x.type,
        cuisine: x.cuisine,
        lieu: x.lieu,
        infos: x.infos || '',
        etat: 'envie',
        mot: '',
        lien: x.url || '',
        date: '',
        tente: true,
        cree: Date.now(),
        ...avecG(),
      }))
    )
      return;
    await ecrire(() => db.doc(co).set({ envie: id, qui: moi, quand: Date.now() }));
    toast(x.nom + ' est dans vos lieux.', oter);
  }
  function choisirPV() {
    const g = G();
    if (!g.oui && vraiV()) return momentV();
    if (!g.oui)
      return (MOMENT[ctxG()] || ['chaussettes', 'eteinte', 'quizz', 'longue'])
        .map((i) => CATA.find((x) => x.id === i))
        .map((x) => ({ x, t: x.neuf ? 'Nouveau' : 'En ce moment' }));
    const me = profilG(),
      au = autreG(),
      P = au ? [me, ...au.L] : [me], // un petit décalage propre à chaque groupe : les surprises ne sont pas les mêmes partout
      dec = (x) => ([...(ctxG() + x.id)].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 997, 7) / 997) * 0.12,
      nt = (i) => i.s + (i.x.neuf ? 0.08 : 0) + dec(i.x),
      L = ideesG(P, 99).sort((a, b) => nt(b) - nt(a)),
      vus = new Set(),
      prend = (f, n, t) => L.filter((i) => !vus.has(i.x.d) && f(i) && n-- > 0 && vus.add(i.x.d)).map((i) => ({ x: i.x, t: t(i) }));
    // Une seule carte payée, et seulement si on aime déjà ça
    const lp = lieuP(),
      po =
        g.offres && !g.offM && ageG() >= 18
          ? [...(lp?.actif ? [lp.x] : []), ...(vraiV() ? [] : [CATA.find((x) => x.id === 'cobalt')])].find((x) =>
              gcts(x).some(([d, c], i, l) => (d !== 'categorie' || l.length === 1) && (me.S[d]?.[c]?.v || 0) >= 0.3),
            )
          : null,
      of = !!po,
      A = [...(of ? [{ x: po, t: 'Offre partenaire', of }] : [])];
    if (of) vus.add(po.d);
    const mot = ([v, d, c]) => {
      const k = P.filter((p) => (p.S[d]?.[c]?.v || 0) > 0.15).length;
      return P.length < 3
        ? (au ? 'Vous aimez ' : 'Tu aimes ') + v[2]
        : k === P.length
          ? 'Vous aimez ' + v[2]
          : `Vous êtes ${k} à aimer ${v[2]}`;
    };
    // Avec de vraies données, rien que ce qui correspond : ni surprise, ni remplissage
    if (vraiV()) {
      const V = vraisG(P, 8).map((i) => ({ x: i.x, t: mot(i.r) }));
      if (of) V.splice(1, 0, A[0]);
      return V;
    }
    const aime = prend(
        (i) => i.r && !jamaisG(me, i.x),
        of ? 2 : 3,
        (i) => mot(i.r),
      ),
      neufs = prend(
        (i) => jamaisG(me, i.x),
        aime.length ? 2 : 0,
        () => 'Jamais essayé',
      ),
      o = [aime[0], A[0], aime[1], neufs[0], aime[2], neufs[1]].filter(Boolean);
    return [
      ...o,
      ...prend(
        () => true,
        5 - o.length,
        (i) => (i.x.neuf ? 'Nouveau' : 'À découvrir'),
      ),
    ];
  }
  const creditV = () =>
    el(
      'p',
      { className: 'doux gCr' },
      ...(villeV()[0] === 'Paris'
        ? [
            "Notre sélection à Paris, d'après les guides. Sorties : ",
            lienV('Ville de Paris', SOURCES.paris[1]),
            ' et ',
            lienV('OpenAgenda', SOURCES.agenda[1]),
          ]
        : ['Sorties : ', lienV('OpenAgenda', SOURCES.agenda[1])]),
      '. Horaires : © ',
      lienV('OpenStreetMap', SOURCES.osm[1]),
      '.',
    );
  const carteV = ({ x, t, of }) => {
    const h = el('button', {
      className: 'coeur' + (garde(x) ? ' moi' : ''),
      innerHTML: DESSIN,
      onclick() {
        this.disabled = true;
        tenterG(x).finally(() => (this.disabled = false));
      },
    });
    h.setAttribute('aria-label', (garde(x) ? 'Retirer mon cœur : ' : 'Ça me tente : ') + x.nom);
    h.setAttribute('aria-pressed', garde(x));
    return el(
      'div',
      { className: 'pv' },
      el(
        'button',
        {
          className: 'ouvre',
          onclick() {
            gPile = [];
            montreG(lieuG, x, of);
          },
        },
        el(
          'span',
          { className: 'pvI' },
          imG(desG(x.d, x.id)),
          el('i', { className: 'gTag' + (t === 'Jamais essayé' ? ' neuf' : ''), textContent: t }),
        ),
        el(
          'span',
          { className: 'bloc' },
          el('span', { className: 'date1', textContent: x.src ? momentDe(x).t : jourG(x) }),
          el('strong', { textContent: x.nom }),
          el('span', {
            textContent: x.src
              ? [ouV(x), x.par ? parV(x)[0].replace(/^(le|la|the) /, '') : prixT(x)].filter(Boolean).join(' · ')
              : zone(x.lieu) + ' · ' + euros(of && !x.lieuP ? 12 : x.p),
          }),
        ),
      ),
      h,
    );
  };
  // Les bars et clubs dansants dont on parle : la rangée est masquée pour le moment (« Pour vous » suffit). Mettre true pour la revoir.
  const RANGEE_VUE = false;
  function enVueG() {
    if (!RANGEE_VUE) return;
    let z = $('enVue');
    if (!z) {
      z = el(
        'section',
        { id: 'enVue' },
        h2G('Très en vue'),
        el('p', { className: 'doux', textContent: 'Bars dansants et clubs dont on parle en 2026.' }),
        el('div', { className: 'pvs' }),
      );
      $('pvListe').after(z);
    }
    const L = vraiV() && ctxG() !== 'famille' ? enVueV(pvL.map((i) => i.x.nom)) : [];
    z.hidden = !L.length;
    z.querySelector('.pvs').replaceChildren(
      ...L.map((x) => carteV({ x, t: NEUFV.includes(x.nom) ? 'Ouvert en 2026' : `Dans ${x.par.length} guides` })),
      ...(ageG() < 18 && L.length
        ? [
            el(
              'div',
              { className: 'pv' },
              el(
                'button',
                { className: 'gInv', onclick: monCompte },
                imG('club'),
                el(
                  'span',
                  {},
                  el('strong', { textContent: 'Et les clubs ?' }),
                  el('span', { textContent: 'Ils sont réservés aux adultes. Ajoute ton anniversaire pour les voir.' }),
                  el('b', { textContent: 'Ajouter' }),
                ),
              ),
            ),
          ]
        : []),
    );
  }
  function pourVousG() {
    chargerV();
    const g = G(),
      k = JSON.stringify([
        VR.ville,
        VR.etat,
        isoV(new Date()),
        ctxG(),
        nbG(),
        lieuP(),
        g.oui,
        g.corr,
        g.non,
        g.reg,
        g.bud,
        g.offres,
        g.offM,
        g.ami,
        compte.anniv,
        (TOUS.envies || []).filter((e) => e.reserve).length,
      ]);
    const neuve = k !== pvCle;
    if (neuve) {
      pvCle = k;
      pvL = VR.etat === 'charge' ? [] : choisirPV();
    }
    $('pv').hidden = $('pvListe').hidden = false;
    entete.replaceChildren(el('h2', { textContent: 'Pour vous' }), ...(g.oui ? [bouton('Tes goûts', ouvrirGouts, 'gLn')] : []));
    const au = autreG(),
      att = VR.etat === 'charge';
    $('pvMot').textContent = att
      ? 'On cherche dans ta ville…'
      : VR.etat === 'rien'
        ? 'Pas de connexion : voici des exemples.'
        : vraiV() && g.oui && !pvL.length
          ? "Rien dans notre sélection aujourd'hui. Ajoute un goût pour élargir."
          : !g.oui || (!vraiV() && !pvL.some((i) => i.t !== 'Nouveau' && i.t !== 'À découvrir'))
            ? 'Quelques idées du moment.'
            : au?.grp
              ? 'Selon les goûts du groupe.'
              : au
                ? 'Selon vos goûts à tous les deux.'
                : ctxG() === 'deux'
                  ? 'Selon tes goûts.'
                  : 'Selon tes goûts, en attendant les cœurs des autres.';
    let vi = $('pv').querySelector('.gVi');
    if (!vi) {
      vi = choixV();
      const l = el('div', { className: 'gVl' });
      $('pvMot').before(l);
      l.append($('pvMot'), vi);
    }
    $('pv').querySelector('.gCr')?.remove();
    if (vraiV() && pvL.length) $('pv').append(creditV());
    if (att) {
      $('pvListe').replaceChildren(...[1, 2, 3].map(() => el('div', { className: 'pv gAt' })));
      if ($('enVue')) $('enVue').hidden = true;
      return;
    }
    $('pvListe').replaceChildren(
      ...pvL.map(carteV),
      ...(g.oui
        ? []
        : [
            el(
              'div',
              { className: 'pv' },
              el(
                'button',
                { className: 'gInv', onclick: ouvrirGouts },
                imG('parapente'),
                el(
                  'span',
                  {},
                  el('strong', { textContent: 'Des idées qui te ressemblent' }),
                  el('span', { textContent: "L'app apprend ce que tu aimes, si tu veux bien." }),
                  el('b', { textContent: 'Voir' }),
                ),
              ),
            ),
          ]),
    );
    if (neuve) $('pvListe').scrollLeft = 0;
    if (neuve || !$('enVue')) enVueG();
  }
  // ---- Les réglages, dans Mon compte
  function infosG() {
    const g = G(),
      choix = (k, L) =>
        el(
          'select',
          {
            onchange() {
              g[k] = this.value;
              garderC();
            },
          },
          el('option', { value: '', textContent: 'Choisir' }),
          ...L.map(([v, t]) => el('option', { value: v, textContent: t, selected: g[k] === v })),
        );
    return [
      ['Métier', choix('met', METIERS)],
      ['Horaires', choix('ryt', RYTHMES)],
      ['Budget par sortie', choix('bud', BUDGETS)],
    ].map(([t, i]) => el('label', { className: 'lg' }, el('span', { textContent: t }), i));
  }
  function reglagesG() {
    const g = G(),
      re = () => {
        garderC();
        const y = mc.scrollTop;
        peindreC();
        mc.scrollTop = y;
      },
      sw = (t, on, f) => {
        const i = el('input', {
          type: 'checkbox',
          className: 'sw',
          checked: !!on,
          onchange() {
            f(this.checked, this);
          },
        });
        i.setAttribute('role', 'switch');
        return el('label', { className: 'lg' }, el('span', { textContent: t }), i);
      };
    return [
      el('h3', { textContent: 'Mes goûts' }),
      el(
        'div',
        { className: 'grp' },
        ...(OUVERTES.length > 1 ? [el('label', { className: 'lg' }, el('span', { textContent: 'Ma ville' }), choixV())] : []),
        sw('Des idées selon mes goûts', g.oui, (v) => {
          const a = compte.gouts;
          if (v) g.oui = Date.now();
          else {
            compte.gouts = undefined;
            toast('Tes goûts sont effacés.', () => {
              compte.gouts = a;
              re();
            });
          }
          re();
        }),
        ...(g.oui
          ? [
              sw('Tenir compte de ce que je mange', g.regOk, (v) => {
                g.regOk = v;
                if (!v) g.reg = [];
                re();
              }),
              ...(g.regOk
                ? [
                    el(
                      'div',
                      { className: 'gM' },
                      ...REGIMES.map(([k, t]) => {
                        const b = bouton(t, () => {
                          g.reg = g.reg.includes(k) ? g.reg.filter((r) => r !== k) : [...g.reg, k];
                          re();
                        });
                        b.setAttribute('aria-pressed', g.reg.includes(k));
                        return b;
                      }),
                    ),
                  ]
                : []),
            ]
          : []),
      ),
      nota('Les idées viennent de données publiques. On leur demande une ville, jamais tes goûts : le tri se fait sur ton appareil.'),
      nota("Rien n'est deviné : c'est toi qui le dis. Ce que tu manges ne sert qu'aux restos, et reste sur ce téléphone."),
    ];
  }
  // ---- Avec qui ? Un seul sélecteur filtre toute l'app. Elle s'ouvre toujours sur « À deux ».
  function changerQui(q) {
    if (q === QUI) return;
    libereD();
    QUI = q;
    compte.qui = q;
    garderC();
    for (const c of COL) D[c] = triQui(c);
    album = voyOuv = idee = rId = null;
    filtre = 'tout';
    sFiltre = 'tout';
    sCle = '';
    boutonsQui();
    dessiner();
    scrollTo(0, 0);
  }
  function boutonsQui() {
    document.body.dataset.qui = estG() ? 'groupe' : QUI;
    const z = $('qui');
    z.replaceChildren(
      ...[...Object.entries(GR).map(([k, g]) => [k, g.nom]), ['tout', 'Tout']].map(([k, t]) => {
        const b = el(
          'button',
          {
            onclick() {
              fermerMenu();
              changerQui(k);
            },
          },
          el('i', { style: '--g:' + (GR[k]?.c || '#8e8e93') }),
          t,
        );
        b.setAttribute('aria-pressed', QUI === k);
        return b;
      }),
      ...(estG()
        ? [
            el('button', {
              className: 'plusQ',
              textContent: A.S.espaces.find((e) => e.id === QUI)?.mien ? 'Renommer, inviter' : 'Membres du groupe',
              onclick() {
                fermerMenu();
                gererG(QUI);
              },
            }),
          ]
        : []),
      el('button', {
        className: 'plusQ',
        textContent: 'Nouveau groupe',
        onclick() {
          fermerMenu();
          ouvrirGr();
        },
      }),
    );
    const b = z.querySelector('[aria-pressed=true]');
    $('quiN').textContent = QUI === 'tout' ? 'Tout' : GR[QUI].nom;
  }
  const TEINTESG = ['#a8481a', '#3f7d3a', '#8a3a62', '#33658a', '#7a5b12'],
    RONDS = [
      ['#6a2350', '#fff'],
      ['#f3a9b4', '#3a1230'],
      ['#ffc83a', '#3a1230'],
      ['#1f767b', '#fff'],
      ['#c62f4e', '#fff'],
      ['#bfe4d6', '#3a1230'],
      ['#5a55c9', '#fff'],
      ['#a8481a', '#fff'],
      ['#f7d9a8', '#3a1230'],
    ];
  document.body.append(
    Object.assign(el('dialog', { id: 'gr', className: 'rose bas', ariaLabel: 'Un nouveau groupe' }), {
      innerHTML:
        '<div class="prise" aria-hidden="true"></div><button class="croix" id="gFin" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button><h2>Un nouveau groupe</h2><p class="doux" style="margin-top:6px">Il aura ses envies, ses voyages, ses souvenirs et ses comptes.</p><div id="gCorps"></div>',
    }),
  );
  $('gFin').onclick = () => $('gr').close();
  $('gr').addEventListener('click', (e) => {
    if (e.target === $('gr')) $('gr').close();
  });
  document.body.prepend(el('div', { id: 'qui', role: 'group', ariaLabel: 'Avec qui ?' }));
  document.body.dataset.vue = vue;
  const rond = (k) => {
    const [b, c] = RONDS[Object.keys(BANDE).indexOf(k) % RONDS.length],
      ph = IMG(A.S.espaces.flatMap((e) => e.membres).find((m) => A.lettre(m.id) === k)?.photo),
      i = el('i', {
        className: 'rd',
        style: `--b:${b};--c:${c}` + (ph ? `;background:url("${ph}") center/cover` : ''),
        textContent: ph ? '' : [...BANDE[k]][0].toUpperCase(),
      });
    i.title = BANDE[k];
    return i;
  };

  // ---- Les comptes : qui a payé quoi, et le moins de remboursements possible. Montants en centimes, aucun paiement dans l'app.
  // « 1 250,50 », « 1.250,50 » et « 1,250.50 » donnent le même montant : le dernier signe suivi d'un ou deux chiffres est la virgule
  function lireMontant(v) {
    const t = String(v || '').replace(/[^\d.,-]/g, ''),
      i = Math.max(t.lastIndexOf('.'), t.lastIndexOf(',')),
      d = t.length - i - 1,
      n = i >= 0 && d > 0 && d < 3 ? t.slice(0, i).replace(/[.,]/g, '') + '.' + t.slice(i + 1) : t.replace(/[.,]/g, '');
    const c = Math.round(parseFloat(n) * 100) || 0;
    return c > 1e9 ? 0 : c;
  }
  const eur = (c) => (c / 100).toLocaleString('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: c % 100 ? 2 : 0 }),
    cleC = (x) => x.sur || x.id,
    depensesDe = (x) => D.depenses.filter((d) => d.sur === cleC(x)).sort((a, b) => (b.cree || 0) - (a.cree || 0));
  function soldes(l) {
    const s = {};
    for (const k in BANDE) s[k] = 0;
    for (const d of l) {
      const p = d.pour.filter((k) => k in BANDE);
      if (!p.length) continue;
      s[d.par] += d.montant;
      const part = Math.floor(d.montant / p.length);
      let r = d.montant - part * p.length;
      for (const k of p) {
        s[k] -= part + (r > 0 ? 1 : 0);
        r--;
      }
    }
    return s;
  }
  function quittes(l) {
    const s = soldes(l),
      L = [];
    for (let n = 0; n < 20; n++) {
      const t = Object.entries(s).sort((a, b) => a[1] - b[1]),
        [de, a] = t[0],
        [vers, b] = t.at(-1);
      const m = Math.min(-a, b);
      if (m <= 0) break;
      s[de] += m;
      s[vers] -= m;
      L.push({ de, vers, m });
    }
    return L;
  }
  const rend = (q) =>
    q.vers === moi
      ? `${BANDE[q.de]} te rend ${eur(q.m)}`
      : q.de === moi
        ? `Tu rends ${eur(q.m)} à ${BANDE[q.vers]}`
        : `${BANDE[q.de]} rend ${eur(q.m)} à ${BANDE[q.vers]}`;
  function phraseC(x) {
    const l = depensesDe(x);
    if (!l.length) return "Note les dépenses, l'app fait les calculs.";
    const q = quittes(l),
      pr = q.filter((v) => v.vers === moi),
      du = q.filter((v) => v.de === moi),
      t = (a) => a.reduce((n, v) => n + v.m, 0);
    return pr.length === 1
      ? `${BANDE[pr[0].de]} te doit ${eur(pr[0].m)}`
      : pr.length
        ? `On te doit ${eur(t(pr))}`
        : du.length === 1
          ? `Tu dois ${eur(du[0].m)} à ${BANDE[du[0].vers]}`
          : du.length
            ? `Tu dois ${eur(t(du))}`
            : q.length
              ? "Pour toi, c'est réglé"
              : 'Tout est réglé';
  }
  const carteComptes = (x) =>
    el(
      'button',
      { className: 'cptC', onclick: () => ouvrirCpt(x) },
      el('span', {}, el('strong', { textContent: 'Les comptes' }), phraseC(x)),
      el('span', { className: 'rds', ariaHidden: 'true' }, ...membres(x).slice(0, 6).map(rond)),
    );
  document.body.append(
    Object.assign(el('dialog', { id: 'cpt', className: 'rose bas', ariaLabel: 'Les comptes' }), {
      innerHTML:
        '<div class="prise" aria-hidden="true"></div><button class="croix" id="cFin" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button><p class="doux" id="cHaut"></p><h2 id="cNom"></h2><div id="cCorps"></div>',
    }),
  );
  let cX = null,
    cF = null;
  function ouvrirCpt(x) {
    cX = x;
    cF = null;
    peindreCpt();
    $('cpt').showModal();
    $('cpt').scrollTop = 0;
  }
  $('cFin').onclick = () => $('cpt').close();
  $('cpt').addEventListener('click', (e) => {
    if (e.target === $('cpt')) $('cpt').close();
  });
  function peindreCpt() {
    const z = $('cCorps');
    $('cHaut').textContent = cX.nom || (cX.titre && cX.date && !cX.humeur && cX.titre) || (cX.court || cX.titre ? nomE(cX) : '');
    if (cF) return formCpt(z);
    $('cNom').textContent = 'Les comptes';
    const l = depensesDe(cX),
      q = quittes(l),
      vrai = l.filter((d) => !d.remb),
      nom = (k) => (k === moi ? 'Tu' : BANDE[k]);
    z.replaceChildren(
      el(
        'div',
        { className: 'cptS' },
        el('strong', { textContent: phraseC(cX) }),
        ...(vrai.length ? [el('span', { textContent: `${eur(vrai.reduce((n, d) => n + d.montant, 0))} dépensés en tout` })] : []),
      ),
      ...(q.length
        ? [
            el('h3', { textContent: 'Pour être quittes' }),
            el(
              'div',
              { className: 'cptG' },
              ...[...q]
                .sort((a, b) => (b.vers === moi || b.de === moi) - (a.vers === moi || a.de === moi))
                .map((v) =>
                  el(
                    'div',
                    { className: 'cptL' },
                    el('span', { className: 'rds', ariaHidden: 'true' }, rond(v.de), rond(v.vers)),
                    el('span', { textContent: rend(v) }),
                    el('button', {
                      textContent: 'Réglé',
                      ariaLabel: 'Marquer comme réglé : ' + rend(v),
                      async onclick() {
                        const id = neuf();
                        if (
                          await sauver('depenses', id, {
                            sur: cleC(cX),
                            quoi: '',
                            remb: true,
                            montant: v.m,
                            par: v.de,
                            pour: [v.vers],
                            cree: Date.now(),
                          })
                        )
                          toast('Remboursement noté.', () => ecrire(() => db.doc('depenses/' + id).delete()));
                      },
                    }),
                  ),
                ),
            ),
          ]
        : []),
      ...(l.length
        ? [
            el('h3', { textContent: 'Dépenses' }),
            el(
              'div',
              { className: 'cptG' },
              ...l.map((d) =>
                el(
                  'button',
                  {
                    className: 'cptL',
                    onclick() {
                      if (d.remb) {
                        toast('Retirer ce remboursement ?', () => ecrire(() => db.doc('depenses/' + d.id).delete()));
                        $('toast').lastElementChild.textContent = 'Retirer';
                        return;
                      }
                      cF = { ...d, pour: new Set(d.pour) };
                      peindreCpt();
                    },
                  },
                  rond(d.par),
                  el(
                    'span',
                    {},
                    el('b', {
                      textContent: d.remb
                        ? d.par === moi
                          ? `Tu as remboursé ${BANDE[d.pour[0]]}`
                          : `${BANDE[d.par]} ${d.pour[0] === moi ? "t'a remboursé" : 'a remboursé ' + BANDE[d.pour[0]]}`
                        : d.quoi,
                    }),
                    ...(d.remb
                      ? []
                      : [
                          el('span', {
                            className: 'doux',
                            textContent: `${nom(d.par)} ${d.par === moi ? 'as' : 'a'} payé pour ${d.pour.length === membres(cX).length ? 'tout le monde' : d.pour.length === 1 ? BANDE[d.pour[0]] : d.pour.length}`,
                          }),
                        ]),
                  ),
                  el('span', { className: 'mt', textContent: eur(d.montant) }),
                ),
              ),
            ),
          ]
        : []),
      el(
        'div',
        { className: 'acts' },
        el('button', {
          className: 'fort',
          textContent: 'Ajouter une dépense',
          onclick() {
            cF = { quoi: '', montant: 0, par: moi, pour: new Set(membres(cX)) };
            peindreCpt();
            $('cQuoi').focus();
          },
        }),
        ...(q.length ? [el('button', { textContent: 'Partager les comptes', onclick: () => partager(carteCpt(cX, vrai, q)) })] : []),
      ),
    );
  }
  function formCpt(z) {
    $('cNom').textContent = cF.id ? 'Modifier la dépense' : 'Une dépense';
    const puce = (k, on, f) => {
        const b = el('button', { type: 'button', className: 'puce', onclick: f }, rond(k), k === moi ? 'Moi' : BANDE[k]);
        b.setAttribute('aria-pressed', on);
        return b;
      },
      err = el('p', { className: 'doux', role: 'alert' }),
      part = el('p', { className: 'doux' });
    const lu = () => lireMontant($('cMt')?.value),
      direPart = () => {
        const m = lu();
        part.textContent = m > 0 && cF.pour.size ? `${eur(Math.round(m / cF.pour.size))} chacun` : '';
      };
    const quoi = el('input', {
        id: 'cQuoi',
        value: cF.quoi,
        placeholder: 'Courses, essence, resto',
        maxLength: 60,
        oninput() {
          cF.quoi = this.value;
        },
      }),
      mt = el('input', {
        id: 'cMt',
        inputMode: 'decimal',
        value: cF.montant ? String(cF.montant / 100).replace('.', ',') : cF.txt || '',
        placeholder: '0',
        oninput() {
          cF.txt = this.value;
          cF.montant = 0;
          direPart();
        },
      });
    const f = el(
      'form',
      {
        noValidate: true,
        async onsubmit(e) {
          e.preventDefault();
          const m = lu();
          if (!quoi.value.trim()) {
            err.textContent = "Écris ce que c'était.";
            quoi.focus();
            return;
          }
          if (m <= 0) {
            err.textContent = 'Il manque le montant.';
            mt.focus();
            return;
          }
          if (!cF.pour.size) {
            err.textContent = 'Choisis au moins une personne.';
            return;
          }
          const { id, txt: _, ...r } = cF;
          if (
            await sauver('depenses', id || neuf(), {
              ...r,
              sur: cleC(cX),
              quoi: quoi.value.trim(),
              montant: m,
              pour: [...cF.pour],
              cree: cF.cree || Date.now(),
            })
          ) {
            cF = null;
            peindreCpt();
          }
        },
      },
      el('label', {}, 'Quoi ?', quoi),
      el('label', {}, 'Combien ?', el('span', { className: 'cptM' }, mt, el('b', { textContent: '€' }))),
      el('p', { className: 'cptT', textContent: 'Qui a payé ?' }),
      el(
        'div',
        { className: 'puces' },
        ...membres(cX).map((k) =>
          puce(k, cF.par === k, () => {
            cF.par = k;
            formCpt(z);
          }),
        ),
      ),
      el('p', { className: 'cptT', textContent: 'Pour qui ?' }),
      el(
        'div',
        { className: 'puces' },
        ...membres(cX).map((k) =>
          puce(k, cF.pour.has(k), () => {
            cF.pour.has(k) ? cF.pour.delete(k) : cF.pour.add(k);
            formCpt(z);
          }),
        ),
      ),
      part,
      err,
      el(
        'div',
        { className: 'acts' },
        el('button', { className: 'fort', textContent: 'Enregistrer' }),
        el('button', {
          type: 'button',
          textContent: 'Annuler',
          onclick() {
            cF = null;
            peindreCpt();
          },
        }),
        ...(cF.id
          ? [
              el('button', {
                type: 'button',
                textContent: 'Supprimer',
                async onclick() {
                  const { id, pour, ...r } = cF,
                    p = [...pour];
                  if (await ecrire(() => db.doc('depenses/' + id).delete())) {
                    cF = null;
                    peindreCpt();
                    toast('Dépense supprimée.', () => sauver('depenses', id, { ...r, pour: p }));
                  }
                },
              }),
            ]
          : []),
      ),
    );
    z.replaceChildren(f);
    direPart();
  }

  // ---- Partager : la carte des comptes, et le lien qui ouvre la même chose dans l'app de celui qui reçoit
  const nomC = (x) => x.nom || (x.court || x.humeur ? nomE(x) : x.titre) || '',
    rondC = (k) => {
      const [b, c] = RONDS[Object.keys(BANDE).indexOf(k) % RONDS.length];
      return { nom: BANDE[k], b, c };
    };
  const carteCpt = (x, vrai, q) => ({
    t: 'c',
    haut: 'Les comptes',
    nom: nomC(x),
    quand: eur(vrai.reduce((n, d) => n + d.montant, 0)) + ' dépensés en tout',
    l: q.map((v) => [BANDE[v.de], BANDE[v.vers], v.m]),
    lignes: q.map((v) => ({ de: rondC(v.de), vers: rondC(v.vers), t: `${BANDE[v.de]} rend à ${BANDE[v.vers]}`, m: eur(v.m) })),
    msg: [`Les comptes, ${nomC(x)} :`, ...q.map((v) => `${BANDE[v.de]} rend ${eur(v.m)} à ${BANDE[v.vers]}`)].join('\n'),
  });
  function lienDe(o) {
    const x = o.o || {},
      c = (t, n) => String(t || '').slice(0, n),
      p = { t: o.t, n: c(o.nom, 80) };
    if (o.t === 'r') Object.assign(p, { y: x.type, q: c(x.cuisine, 40), a: c(x.lieu, 90), i: c(x.infos, 110) });
    if (o.t === 's') Object.assign(p, { d: x.date, h: x.heure, g: x.humeur, i: c(x.detail, 110) });
    if (o.t === 'v') Object.assign(p, { d: x.depart, f: x.retour, a: c(x.lieu, 60) });
    if (o.t === 'c') p.l = o.l.slice(0, 12);
    for (const k in p) if (!p[k]) delete p[k];
    return (
      location.origin +
      location.pathname +
      '#p=' +
      btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(p))))
        .replace(/\+/g, '-')
        .replace(/\//g, '_')
        .replace(/=+$/, '')
    );
  }
  document.body.append(
    Object.assign(el('dialog', { id: 'recu', className: 'rose bas', ariaLabel: 'Reçu' }), {
      innerHTML:
        '<div class="prise" aria-hidden="true"></div><button class="croix" id="uFin" aria-label="Fermer"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 6.5l11 11M17.5 6.5l-11 11"/></svg></button><div id="uCorps"></div>',
    }),
  );
  $('uFin').onclick = () => $('recu').close();
  $('recu').onclose = () => {
    if (!compte.la) bienvenue();
  };
  // Le lien vient de quelqu'un d'autre : tout est relu, raccourci et affiché comme du simple texte
  function recevoir() {
    const m = /^#p=([\w-]{8,4000})$/.exec(location.hash);
    if (!m) return;
    history.replaceState(history.state, '', location.pathname + location.search);
    let p;
    try {
      p = JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(m[1].replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0))));
    } catch {
      return toast("Ce lien est abîmé. Demande qu'on te le renvoie.");
    }
    const s = (k, n) => (typeof p?.[k] === 'string' ? p[k].trim().slice(0, n) : ''),
      dt = (k) => (jour(s(k, 10)) ? s(k, 10) : ''),
      nom = s('n', 80);
    if (!nom || !['r', 's', 'v', 'c'].includes(p.t)) return toast("Ce lien est abîmé. Demande qu'on te le renvoie.");
    const z = $('uCorps'),
      fini = () => $('recu').close(),
      avec = QUI === 'deux' || QUI === 'tout' ? '' : QUI;
    if (p.t === 'c') {
      const l = (Array.isArray(p.l) ? p.l : [])
          .slice(0, 12)
          .filter((v) => Array.isArray(v) && typeof v[0] === 'string' && typeof v[1] === 'string' && Number.isFinite(v[2])),
        R = [...new Set(l.flatMap((v) => [v[0], v[1]]))],
        rd = (t) => {
          const [b, c] = RONDS[R.indexOf(t) % RONDS.length];
          return el('i', { className: 'rd', style: `--b:${b};--c:${c}`, textContent: ([...t][0] || '').toUpperCase() });
        };
      z.replaceChildren(
        el('p', { className: 'doux', textContent: 'On te partage les comptes' }),
        el('h2', { textContent: nom }),
        el(
          'div',
          { className: 'cptG', style: 'margin-top:18px' },
          ...l.map((v) =>
            el(
              'div',
              { className: 'cptL' },
              el('span', { className: 'rds', ariaHidden: 'true' }, rd(v[0]), rd(v[1])),
              el('span', { textContent: `${v[0].slice(0, 20)} rend ${eur(v[2])} à ${v[1].slice(0, 20)}` }),
            ),
          ),
        ),
        el('div', { className: 'acts' }, el('button', { className: 'fort', textContent: 'Compris', onclick: fini })),
      );
    } else {
      const lieu = p.t === 'r',
        voy = p.t === 'v',
        type = Object.hasOwn(TYPE, s('y', 12)) ? s('y', 12) : 'resto',
        base = { cree: Date.now(), par: monNom, ...(avec ? { avec } : {}) },
        g = Object.hasOwn(HUM, s('g', 12)) ? s('g', 12) : 'sortie';
      const [col, x, ou] = lieu
        ? [
            'restos',
            { ...base, nom, type, etat: 'envie', cuisine: s('q', 40), lieu: s('a', 90), infos: s('i', 110), date: '', mot: '', lien: '' },
            'restos',
          ]
        : voy
          ? ['voyages', { ...base, nom, depart: dt('d'), retour: dt('f'), lieu: s('a', 60), mot: '', infos: '', lien: '' }, 'voyages']
          : [
              'envies',
              {
                ...base,
                titre: '',
                court: nom,
                humeur: g,
                date: dt('d'),
                heure: dt('d') ? s('h', 10) : '',
                detail: s('i', 110),
                lien: '',
                reserve: '',
              },
              dt('d') && reste(dt('d')) >= 0 ? 'avenir' : 'envies',
            ];
      const o = lieu ? carteLieu(x) : voy ? carteVoyage(x) : carteSortie(x),
        im = image(o.d, 'recuI');
      z.replaceChildren(
        im,
        el('p', {
          className: 'doux',
          textContent: lieu ? 'On te propose un lieu' : voy ? 'On te propose un voyage' : 'On te propose une sortie',
        }),
        el('h2', { textContent: nom }),
        ...(o.quand ? [el('p', { style: 'margin-top:6px;font-weight:600', textContent: o.quand })] : []),
        ...[o.ou, lieu ? s('q', 40) : '', o.infos]
          .filter(Boolean)
          .map((t) => el('p', { className: 'doux', style: 'margin-top:6px', textContent: t })),
        el(
          'div',
          { className: 'acts' },
          el('button', {
            className: 'fort',
            textContent: 'Ajouter à mon app',
            async onclick() {
              const id = neuf();
              if (!(await sauver(col, id, x))) return;
              fini();
              if (lieu) rEtat = 'envie';
              aller(ou);
              toast('Ajouté.', () => ecrire(() => db.doc(col + '/' + id).delete()));
            },
          }),
          ...(lieu
            ? [
                el('a', {
                  textContent: 'Voir sur Google Maps',
                  target: '_blank',
                  rel: 'noopener',
                  href:
                    'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent([nom, s('a', 90)].filter(Boolean).join(' ')),
                }),
              ]
            : []),
          el('button', { textContent: 'Non merci', onclick: fini }),
        ),
      );
    }
    z.tabIndex = -1;
    $('recu').showModal();
    z.focus();
    $('recu').scrollTop = 0;
  }
  addEventListener('hashchange', recevoir);
  if (location.hash.startsWith('#p=')) {
    const pretL = () => (moi && pret.voyages ? recevoir() : setTimeout(pretL, 60));
    pretL();
  }
  boutonsQui();
  // ---- Revenir en arrière. Chaque écran ouvert compte pour un pas : le bouton retour du téléphone les refait un par un, et ne quitte l'app que depuis « À venir ».
  let pas = history.state?.pas || 0,
    tait = false,
    ordreD = 0;
  history.scrollRestoration = 'manual';
  {
    const ouvre = HTMLDialogElement.prototype.showModal;
    HTMLDialogElement.prototype.showModal = function () {
      this._o = ++ordreD;
      ouvre.call(this);
      setTimeout(veille);
    };
  }
  const ouvertsD = () => [...document.querySelectorAll('dialog[open]')].sort((a, b) => (a._o || 0) - (b._o || 0)),
    flecheD = (d) => [...d.querySelectorAll('.ret,.gRet')].find((b) => b.getClientRects().length);
  function profondeur() {
    let n = (album || voyOuv ? 1 : 0) + (vue !== 'avenir' ? 1 : 0) + (document.body.classList.contains('menuQ') ? 1 : 0);
    for (const d of ouvertsD())
      n += d.id === 'bienvenue' ? (flecheD(d) ? 1 : 0) : 1 + (d.id === 'gouts' ? Math.max(0, gPile.length - 1) : flecheD(d) ? 1 : 0);
    return n;
  }
  function recule() {
    const d = ouvertsD().at(-1);
    if (d) {
      const f = flecheD(d);
      if (f) f.click();
      else if (d.id !== 'bienvenue') d.close();
      return;
    }
    if (document.body.classList.contains('menuQ')) return fermerMenu();
    if (album || voyOuv) return fermerD();
    if (vue !== 'avenir') aller('avenir');
  }
  function veille() {
    if (tait) return;
    const n = profondeur();
    if (n > pas) while (pas < n) history.pushState({ pas: ++pas }, '');
    else if (n < pas) {
      const k = pas - n;
      pas = n;
      tait = true;
      history.go(-k);
    }
  }
  addEventListener('popstate', () => {
    if (tait) {
      tait = false;
      return veille();
    }
    if (/^#([pgic]=|lieu)/.test(location.hash)) return;
    const n = history.state?.pas || 0;
    if (n > pas) pas = n;
    else
      while (pas > n) {
        pas--;
        recule();
      }
    setTimeout(veille);
  });
  document.addEventListener('click', () => setTimeout(veille), true);
  // Une fenêtre qui se ferme rend le message du bas à celle d'en dessous
  const poseT = () => {
    const z = TOASTZ,
      d = ouvertsD().at(-1) || document.body;
    if (z.parentElement !== d) d.append(z);
  };
  document.addEventListener(
    'close',
    () => {
      poseT();
      setTimeout(veille);
    },
    true,
  );
  // « Retour » d'Android dans une fenêtre à plusieurs pages : on recule d'une page avant de fermer
  document.addEventListener(
    'cancel',
    (e) => {
      const f = e.target instanceof HTMLDialogElement && flecheD(e.target);
      if (f) {
        e.preventDefault();
        f.click();
      }
    },
    true,
  );
  function ouvertD() {
    setTimeout(veille);
  }
  function fermerD() {
    album = voyOuv = null;
    if (vue === 'souvenirs') souvenirs();
    else voyages();
    scrollTo(0, hautL);
  }
  const retourD = () => fermerD(),
    libereD = () => {};
  // ---- Supprimer, avec six secondes pour changer d'avis. Un voyage part avec ses lignes, une sortie avec ses comptes.
  const argentDe = (c, d) => (['sorties', 'envies', 'voyages', 'souvenirs'].includes(c) && grp(d) ? depensesDe(d) : []);
  async function supprimerX(c, d) {
    const k = col(c),
      L = [
        ...(c === 'voyages' ? D.etapes.filter((x) => x.voyage === d.id).map((x) => ['etapes', x]) : []),
        ...argentDe(c, d).map((x) => ['depenses', x]),
      ];
    // tout disparaît d'un coup à l'écran ; la base suit, dans l'ordre
    Promise.all([...L.map(([q, x]) => ecrire(() => db.doc(q + '/' + x.id).delete())), ecrire(() => db.doc(k + '/' + d.id).delete())]);
    let garde = false;
    toast('Supprimé.', async () => {
      garde = true;
      await Promise.all([sauver(k, d.id, sans(d)), ...L.map(([q, x]) => sauver(q, x.id, sans(x)))]);
    });
    if (photos(d).length) setTimeout(() => garde || jeter(photos(d), d.minis), 8000);
    return true;
  }
  // Une photo qui n'est plus nulle part quitte aussi le coffre
  function jeter(P, minis = {}) {
    const T = JSON.stringify(TOUS);
    for (const p of P) if (!T.includes(p)) for (const i of [p, minis?.[p]]) if (i) assets?.delete?.(i);
  }
  function boutonS(b, c, d, fin) {
    b.onclick = async (e) => {
      e.stopPropagation();
      if (argentDe(c, d).length && !b.dataset.sur) {
        b.dataset.sur = '1';
        b.textContent = 'Supprimer aussi ses dépenses ?';
        return;
      }
      b.disabled = true;
      if (await supprimerX(c, d)) fin?.();
      b.disabled = false;
    };
    return b;
  }
  const supB = (c, d, fin) =>
    estInvite(d) ? partirB(c, d, fin) : boutonS(el('button', { type: 'button', className: 'supB', textContent: 'Supprimer' }), c, d, fin);
  $('fFin').onclick = () => $('dlg').close();
  $('vSup').onclick = async () => {
    const x = D.souvenirs.find((q) => q.id === vSouv),
      p = vPh[vPos()];
    if (!x || !p) return;
    const reste = photos(x).filter((q) => q !== p),
      n = { ...sans(x), photos: reste, minis: { ...x.minis } };
    delete n.photo;
    delete n.minis[p];
    if (n.couv === p) delete n.couv;
    if (!(await sauver('souvenirs', x.id, n))) return;
    $('vis').close();
    let garde = false;
    toast('Photo supprimée.', () => {
      garde = true;
      sauver('souvenirs', x.id, sans(x));
    });
    setTimeout(() => garde || jeter([p], x.minis), 8000);
  };
  // ---- Le calendrier des voyages et des souvenirs : le début puis la fin, au même endroit
  function calendrier(a, b, voy) {
    const A = $('f-' + a),
      B = $('f-' + b),
      dep = A.parentElement,
      iso = (d) => [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
    let fin = false,
      mois = null,
      T;
    const quand = el('button', { type: 'button', className: 'calB' }),
      z = el('div', { className: 'cal', hidden: true }),
      q = el('p', { className: 'doux', role: 'status' }),
      grille = el('div', { className: 'calG' }),
      tete = el('div', { className: 'calT' }),
      bas = el('div', { className: 'calP' }),
      pied = el('div', { className: 'rang' });
    const boite = el('div', { className: 'calZ' }, el('span', { textContent: 'Dates' }), quand, z);
    dep.replaceWith(boite);
    B.parentElement.remove();
    A.hidden = B.hidden = true;
    boite.append(A, B);
    const an = new Date().getFullYear(),
      choix = el(
        'select',
        {
          ariaLabel: 'Mois',
          onchange() {
            const [y, m] = this.value.split('-').map(Number);
            mois = new Date(y, m, 1);
            peindre();
          },
        },
        ...Array.from({ length: (voy ? 8 : 14) * 12 }, (_, i) => new Date(an - (voy ? 3 : 12), i, 1)).map((d) =>
          el('option', {
            value: d.getFullYear() + '-' + d.getMonth(),
            textContent: maj(d.toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })),
          }),
        ),
      );
    const saut = (n) => {
        const m = new Date(mois.getFullYear(), mois.getMonth() + n, 1);
        if ([...choix.options].some((o) => o.value === m.getFullYear() + '-' + m.getMonth())) {
          mois = m;
          peindre();
        }
      },
      fl = (t, n) => el('button', { type: 'button', className: 'calF' + (n < 0 ? ' g' : ''), ariaLabel: t, onclick: () => saut(n) });
    tete.append(fl('Mois précédent', -1), choix, fl('Mois suivant', 1));
    const pose = (d, f) => {
      A.value = d;
      B.value = f;
      for (const i of [A, B]) i.dispatchEvent(new CustomEvent('input', { bubbles: true, detail: 'calendrier' }));
    };
    const ferme = () => {
      clearTimeout(T);
      z.hidden = true;
      fin = false;
      quand.setAttribute('aria-expanded', 'false');
      peindre();
    };
    // Premier toucher : le début. Deuxième : la fin. Un jour plus tôt, ou un troisième toucher, recommence.
    function touche(j) {
      clearTimeout(T);
      if (!fin || j < A.value) {
        pose(j, '');
        fin = true;
        peindre();
      } else {
        pose(A.value, j === A.value ? '' : j);
        fin = false;
        peindre();
        T = setTimeout(() => {
          if (z.isConnected) {
            ferme();
            quand.focus({ preventScroll: true });
          }
        }, 650);
      }
    }
    function peindre() {
      const d = A.value,
        f = B.value;
      quand.textContent = d ? maj((f > d ? 'Du ' : '') + periode({ date: d, fin: f })) : 'Choisir les dates';
      quand.classList.toggle('vide', !d);
      if (z.hidden) return;
      choix.value = mois.getFullYear() + '-' + mois.getMonth();
      const n = new Date(mois.getFullYear(), mois.getMonth() + 1, 0).getDate(),
        av = (mois.getDay() + 6) % 7,
        ce = auj(),
        foc = grille.contains(document.activeElement) ? document.activeElement.dataset.j : '';
      q.textContent = !fin
        ? d
          ? 'Touche un jour pour changer.'
          : voy
            ? 'Touche le jour du départ.'
            : 'Touche le premier jour.'
        : voy
          ? 'Et maintenant, le jour du retour.'
          : 'Et maintenant, le dernier jour. Un seul jour ? Touche « Terminé ».';
      grille.replaceChildren(
        ...Array.from({ length: n }, (_, i) => {
          const x = new Date(mois.getFullYear(), mois.getMonth(), i + 1),
            j = iso(x),
            deux = f > d,
            b = el('button', { type: 'button', onclick: () => touche(j) }, el('span', { textContent: i + 1 }));
          b.dataset.j = j;
          if (!i) b.style.gridColumn = av + 1;
          b.className = [
            j === d && 'deb',
            deux && j === f && 'fin',
            deux && j > d && j < f && 'dans',
            deux && j === d && 'suit',
            j === ce && 'auj',
          ]
            .filter(Boolean)
            .join(' ');
          b.setAttribute('aria-label', dit(j));
          b.setAttribute('aria-pressed', !!d && j >= d && j <= (f || d));
          return b;
        }),
      );
      if (foc) grille.querySelector(`[data-j="${foc}"]`)?.focus({ preventScroll: true });
      pied.firstChild.hidden = !d;
    }
    pied.append(
      el('button', {
        type: 'button',
        textContent: 'Effacer',
        onclick() {
          pose('', '');
          fin = false;
          peindre();
        },
      }),
      el('button', { type: 'button', className: 'fort', textContent: 'Terminé', onclick: () => ferme() }),
    );
    bas.append(
      ...Array.from({ length: 7 }, (_, i) =>
        el('span', { textContent: new Date(2024, 0, 1 + i).toLocaleDateString('fr-FR', { weekday: 'narrow' }) }),
      ),
    );
    bas.ariaHidden = 'true';
    z.append(q, tete, bas, grille, pied);
    quand.setAttribute('aria-expanded', 'false');
    quand.onclick = () => {
      if (!z.hidden) return ferme();
      z.hidden = false;
      fin = false;
      const x = jour(A.value) || new Date();
      mois = new Date(x.getFullYear(), x.getMonth(), 1);
      quand.setAttribute('aria-expanded', 'true');
      peindre();
      z.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    for (const i of [A, B])
      i.addEventListener('maj', () => {
        const x = jour(A.value);
        if (x && !z.hidden) mois = new Date(x.getFullYear(), x.getMonth(), 1);
        peindre();
      });
    boite.hidden = false;
    peindre();
  }
  // ---- Un lieu déjà rangé dans un groupe se reprend dans un autre, sans le retaper. Seuls le nom, l'adresse et le type suivent : l'avis, les photos et la date restent où ils sont.
  const cleL = (x) =>
      String(x.nom || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, ''),
    cpL = (x) => /\b\d{5}\b/.exec(x.lieu || '')?.[0],
    memeL = (a, b) => !!cleL(a) && cleL(a) === cleL(b) && (!cpL(a) || !cpL(b) || cpL(a) === cpL(b)),
    lieuxT = () => (TOUS.restos || []).filter((x) => !x.cote);
  const chezL = (e) =>
    new Set(
      lieuxT()
        .filter((x) => memeL(x, e))
        .map(cleG),
    );
  async function reprendreL(e, g) {
    const id = neuf(),
      n = {
        nom: e.nom,
        lieu: e.lieu || '',
        type: e.type || '',
        cuisine: e.cuisine || '',
        etat: 'envie',
        date: '',
        mot: '',
        infos: '',
        lien: '',
        tente: !!e.lieu,
        cree: Date.now(),
        ...(monNom ? { par: monNom } : {}),
        ...(g === 'deux' ? {} : { avec: g }),
      };
    return (await sauver('restos', id, n)) ? id : '';
  }
  const oterL = (id) => ecrire(() => db.doc('restos/' + id).delete());
  // Depuis la fiche d'un lieu
  function boutonL(e) {
    const deja = chezL(e),
      L = Object.keys(GR).filter((k) => !deja.has(k));
    return L.length
      ? [
          el('button', {
            textContent: 'Ajouter à un autre groupe',
            onclick: () =>
              setTimeout(
                () =>
                  fiche(
                    e.nom,
                    'Dans quel groupe ?',
                    ["Le nom, l'adresse et le type suivent. Ton avis, tes photos et la date restent ici."],
                    L.map((k) => {
                      const b = el('button', {
                        className: 'choixG',
                        textContent: GR[k].nom,
                        async onclick() {
                          const id = await reprendreL(e, k);
                          if (id) toast(`Ajouté au groupe ${GR[k].nom}.`, () => oterL(id));
                        },
                      });
                      b.style.setProperty('--g', GR[k].c);
                      return b;
                    }),
                  ),
                60,
              ),
          }),
        ]
      : [];
  }
  // En ajoutant un lieu : ceux de tes autres groupes, à toucher
  function rangeeL() {
    const s = $('f-avec'),
      z = el('div', { id: 'dejaL' }),
      faits = new Map(),
      fm = forme;
    $('dire') ? $('dire').after(z) : $('champs').prepend(z);
    const peins = () => {
      const g = s?.value || 'deux',
        q = cleL({ nom: $('f-nom').value || $('dT')?.value || '' }),
        vus = [];
      for (const x of lieuxT().sort((a, b) => (b.cree || 0) - (a.cree || 0))) {
        if (
          cleG(x) === g ||
          [...faits.values()].includes(x.id) ||
          vus.some((y) => memeL(x, y)) ||
          (chezL(x).has(g) && !faits.has(g + cleL(x))) ||
          (q && !cleL(x).includes(q) && !q.includes(cleL(x)))
        )
          continue;
        vus.push(x);
      }
      z.hidden = !vus.length;
      z.replaceChildren(
        el('p', { textContent: 'Déjà dans tes autres groupes' }),
        el(
          'div',
          { className: 'dejaR' },
          ...vus.slice(0, 40).map((x) => {
            const k = g + cleL(x),
              oui = faits.has(k),
              b = el(
                'button',
                {
                  type: 'button',
                  async onclick() {
                    b.disabled = true;
                    if (oui) {
                      await oterL(faits.get(k));
                      faits.delete(k);
                    } else {
                      const id = await reprendreL(x, g);
                      if (id) faits.set(k, id);
                    }
                    if (forme === fm) peins();
                  },
                },
                vignL({ ...x, photos: [], photo: '' }),
                el(
                  'span',
                  {},
                  el('strong', { textContent: x.nom }),
                  el('span', {
                    className: 'doux',
                    textContent: oui ? 'Ajouté' : [TYPE[typeL(x)][0], zone(x.lieu)].filter(Boolean).join(' · '),
                  }),
                ),
              );
            b.setAttribute('aria-pressed', oui);
            b.style.setProperty('--g', GR[cleG(x)].c);
            return b;
          }),
        ),
      );
    };
    s?.addEventListener('change', peins);
    $('champs').addEventListener('input', () => setTimeout(() => forme === fm && peins(), 0));
    peins();
  }
  // Dans « Tout », un lieu rangé dans deux groupes n'apparaît qu'une fois, avec ses deux étiquettes
  const MEMES = new Map();
  function unirL(l) {
    MEMES.clear();
    if (QUI !== 'tout') return l;
    const R = [];
    for (const x of l) {
      const y = R.find((r) => memeL(r, x));
      if (!y) {
        R.push(x);
        MEMES.set(x.id, [cleG(x)]);
      } else if (!MEMES.get(y.id).includes(cleG(x))) MEMES.get(y.id).push(cleG(x));
    }
    return R;
  }
  function peindreVue() {
    if (aFaire.delete(vue)) ECRANS[vue]();
  }
  function dessiner() {
    for (const k in ECRANS) aFaire.add(k);
    if ($('billet').open) billets();
    if ($('cpt').open && !cF) peindreCpt();
    peindreVue();
  }
  function start(s = {}) {
    aller(s.vue);
    album = s.album || null;
    voyOuv = s.voyOuv || null;
    dessiner();
    if (s.c) ouvrir(s.c, s.d, s.valeurs);
  }
  const hot = window.claude?.hot;
  hot?.snapshot?.(() => ({
    vue,
    album,
    voyOuv,
    ...(forme
      ? {
          c: forme.c,
          d: forme.d,
          valeurs: Object.fromEntries(F[forme.c][1].filter((f) => f.y !== 'file').map((f) => [f.n, $('f-' + f.n).value])),
        }
      : {}),
  }));
  hot?.ready ? hot.ready(start) : start(hot?.data ?? {});
  (async () => {
    const use = (n) => (window.claude?.use ? window.claude.use(n).catch(() => null) : null);
    const lent = setTimeout(() => {
      if (!pret.envies) $('attente').textContent = "C'est long. Vérifie ta connexion.";
    }, 10000);
    use('downloads')?.then((x) => (telech = x));
    const [d, u, a] = await Promise.all([use('db'), use('user'), use('assets')]);
    db = d;
    assets = a;
    moi = u ? await u.id().catch(() => null) : null;
    if (u) {
      proprio = await u.isOwner().catch(() => false);
      autre = NOMS[proprio ? 1 : 0];
      monNom = NOMS[proprio ? 0 : 1];
    }
    if (!db) {
      clearTimeout(lent);
      $('attente').textContent = "Ouvre l'app en étant connecté à Claude pour voir vos envies.";
      return;
    }
    for (const c of COL)
      db.collection(c).onSnapshot(
        (s) => {
          TOUS[c] = s.docs.map((x) => ({ ...x.data(), id: x.id })).filter((x) => c !== 'voyages' || !x.cote || x.cote === monNom);
          if (c === 'groupes' || c === 'depenses') lireGroupes();
          D[c] = triQui(c);
          pret[c] = true;
          if (c === 'envies') clearTimeout(lent);
          tout();
          if (s.metadata?.fromCache) return;
        },
        () => toast('Connexion perdue. Recharge la page.'),
      );
  })();
}
