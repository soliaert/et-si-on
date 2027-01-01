/** Ce qu'on écrit pour l'app, à partir de ce que disent les sites des clubs. */

import type { Annonce, SiteDeClub } from './clubs.ts';
import { blocs } from './page.ts';

export interface SoireeDeClub {
  club: string;
  /** La page de la soirée, chez eux. */
  page: string;
  nom: string;
  /** « 2027-01-23 » */
  jour: string;
  /** « 23:59 », à l'heure de la ville. Vide si leur site ne la dit pas. */
  heure: string;
  /** Une nuit en club, sinon un concert. */
  nuit: boolean;
  /** « house », quand ils le disent. */
  style: string;
  prix: number | null;
  /** Les billets, sinon leur page. */
  lien: string;
  /** L'affiche, montrée depuis leur site. */
  image: string;
  vignette: string;
}

const DEBUT_DES_NUITS = '22:00';
const FIN_DES_NUITS = '06:00';
/** `pageDeLaSoiree` : vide si on ne l'a pas ouverte. `agenda` : les liens qu'il porte déjà ne sont pas ceux de cette soirée. */
export function ecrireSoiree(site: SiteDeClub, annonce: Annonce, pageDeLaSoiree: string, agenda: string): SoireeDeClub | null {
  const lue = { ...annonce, ...(pageDeLaSoiree && sansVides(site.completer?.(pageDeLaSoiree) ?? {})) };
  if (!lue.page || !lue.nom || !lue.jour || /\bannul[ée]|\bcancell?ed\b|\bpostponed\b/i.test(lue.nom)) return null;
  const billets = blocs(/https:\/\/shotgun\.live\/(?:\w\w\/)?events\/[\w-]+/g, pageDeLaSoiree).find((lien) => !agenda.includes(lien));
  // « 00:19 » est une faute de frappe : une soirée commence à l'heure pile, au quart, ou à 23 h 59.
  const heure = /(?:[0-5][05]|59)$/.test(lue.heure ?? '') ? (lue.heure ?? '') : '';
  const tard = heure !== '' && (heure >= DEBUT_DES_NUITS || heure < FIN_DES_NUITS);
  const image = site.affiches ? (lue.image ?? '') : '';
  return {
    ...{ club: site.nom, page: lue.page, nom: lue.nom, jour: lue.jour, heure, style: lue.style ?? '', prix: lue.prix ?? null },
    nuit: tard || lue.nuit === true,
    lien: lue.lien || billets || lue.page,
    image,
    vignette: site.affiches ? lue.vignette || image : '',
  };
}
const sansVides = <T extends object>(objet: T): Partial<T> =>
  Object.fromEntries(Object.entries(objet).filter(([, valeur]) => valeur !== '' && valeur !== null)) as Partial<T>;

/** Un site en panne ou refait ne vide pas le programme : on garde ce qu'on en savait. */
export function mettreAJour(
  avant: readonly SoireeDeClub[],
  lues: Readonly<Record<string, readonly SoireeDeClub[]>>,
  aujourdhui: string,
): SoireeDeClub[] {
  return Object.entries(lues)
    .flatMap(([club, soirees]) => (soirees.length ? soirees : avant.filter((s) => s.club === club)))
    .filter((s) => s.jour >= aujourdhui)
    .sort((a, b) => (a.jour + a.heure).localeCompare(b.jour + b.heure) || a.nom.localeCompare(b.nom));
}
