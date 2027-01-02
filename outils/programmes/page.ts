/** Lire un bout de page web : du texte, une date, une heure, un prix. */

const SIGNES: Readonly<Record<string, string>> = {
  amp: '&',
  quot: '"',
  lt: '<',
  gt: '>',
  nbsp: ' ',
  rsquo: '’',
  lsquo: '‘',
  ndash: '–',
  mdash: '—',
  hellip: '…',
};
/** Le texte d'un bout de page. */
export const enTexte = (html: string): string =>
  html
    .replace(/<[^>]*>/g, ' ')
    .replace(/&#(x?)([\da-f]+);/gi, (_, hexa: string, code: string) => String.fromCodePoint(Number.parseInt(code, hexa ? 16 : 10)))
    .replace(/&(\w+);/g, (tout, nom: string) => SIGNES[nom] ?? tout)
    .replace(/\s+/g, ' ')
    .trim();
/** Ce qu'un motif capture, ou rien. */
export const lu = (motif: RegExp, texte: string): string => motif.exec(texte)?.[1] ?? '';
/** Chaque bloc de la page qui répond au motif. */
export const blocs = (motif: RegExp, page: string): string[] => page.match(motif) ?? [];
/** « https://… 300w, https://… 1024w » : celle de cette largeur. */
export const deLargeur = (html: string, largeur: number): string => lu(new RegExp(`(https://[^\\s"']+) ${largeur}w`), html);

/** Une adresse entière, même quand la page ne donne que la fin. */
export const absolue = (adresse: string, base: string): string => {
  try {
    return adresse ? new URL(adresse, base).href.replace(/^http:/, 'https:') : '';
  } catch {
    return '';
  }
};

/** Les sites mélangent le français et l'anglais. */
const MOIS = [/^jan/, /^fev|^feb/, /^mar/, /^a[vp]r/, /^ma[iy]/, /^jui?n/, /^jui?l/, /^aou|^aug/, /^sep/, /^oct/, /^nov/, /^dec/];
const jourEcrit = (annee: string | number, mois: string | number, jour: string): string =>
  `${annee}-${String(mois).padStart(2, '0')}-${jour.padStart(2, '0')}`;
/** Sans année, c'est la prochaine fois que ce jour revient. Une soirée d'hier peut encore être affichée, même celle du réveillon. */
function annee(mois: string, jour: string, aujourdhui: string): number {
  const ilYAUnMois = new Date(Date.parse(aujourdhui) - 30 * 86_400_000).toISOString().slice(0, 10);
  const sonAnnee = Number(ilYAUnMois.slice(0, 4));
  return jourEcrit(sonAnnee, mois, jour) >= ilYAUnMois ? sonAnnee : sonAnnee + 1;
}
/** « 23 Jan, 2027 », « 03 février 2027 », « 08 jan. », « 08.01 », « 28.01.27 ». */
export function lireJour(texte: string, aujourdhui: string): string {
  const [, j, m, a] = /(\d{1,2})[./-](0[1-9]|1[0-2])(?:[./-](?:20)?(\d{2}))?(?!\d)/.exec(texte) ?? [];
  if (j && m) return jourEcrit(a ? `20${a}` : annee(m, j, aujourdhui), m, j);
  const [, jour, nom, an] = /(\d{1,2})[\s―]+(\p{L}{3,})\.?,?(?:\s+(20\d\d))?/u.exec(texte) ?? [];
  if (!jour || !nom) return '';
  const nu = nom.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
  const rang = MOIS.findIndex((motif) => motif.test(nu)) + 1;
  return rang ? jourEcrit(an ?? annee(String(rang).padStart(2, '0'), jour, aujourdhui), rang, jour) : '';
}
/** « 23:59 », « 23h », « 19H30 » : la première heure écrite. */
export function lireHeure(texte: string): string {
  const [, h, m] = /(?<!\d)([01]?\d|2[0-3])\s?[h:]\s?([0-5]\d)?(?![\d])/i.exec(texte) ?? [];
  return h ? `${h.padStart(2, '0')}:${m ?? '00'}` : '';
}
/** Le prix le plus bas. Zéro est souvent un oubli : on ne dit pas « gratuit » à leur place. */
export function lirePrix(texte: string): number | null {
  const prix = [...texte.matchAll(/(\d+)(?:[.,]\d+)?\s*(?:\/\s*\d+(?:[.,]\d+)?\s*)*€/g)].map(([, n]) => Number(n)).filter((n) => n > 0);
  return prix.length ? Math.min(...prix) : null;
}
