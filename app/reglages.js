// Adresse de la base, et sa clé publique : elle est faite pour être vue. Ce sont les règles de la base qui protègent les données.
{
  // La langue : celle qu'on a choisie, sinon celle du téléphone à la première visite
  const lire = (k) => { try { return localStorage.getItem('et-si-on-app-1' + k); } catch { return null; } },
    ici = document.documentElement.lang,
    veut = lire('-langue') || (lire('-session') ? ici : /^fr/i.test(navigator.language) ? 'fr' : 'en');
  if (veut !== ici) location.replace((veut === 'en' ? 'en.html' : './') + location.search + location.hash);
  else {
    window.APP = { url: 'https://qzyfefksonkfsfzgtmkj.supabase.co', cle: 'sb_publishable_kRwhNq7Ts5S_i99HB_ENWQ_9Sph00zQ', nom: 'et-si-on-app-1' };
    window.DEMO = { cle: APP.nom, livre: APP.nom + '-livre' };
  }
}
