/** Tous les clubs dont on lit le programme, avec leur adresse. */
import { ADRESSES, type Lieu } from './adresses.ts';
import { SITES, type SiteDeClub } from './clubs.ts';
import { siteCommun } from './site-partout.ts';
import { SITES_PARTOUT } from './sites-partout.ts';

export interface ClubLu {
  site: SiteDeClub;
  lieu: Lieu;
}
export const CLUBS: readonly ClubLu[] = [
  ...SITES.flatMap((site) => {
    const lieu = ADRESSES[site.nom];
    return lieu ? [{ site, lieu }] : [];
  }),
  ...SITES_PARTOUT.map((club) => ({ site: siteCommun(club), lieu: club })),
];
