/** Un club lu de la façon commune à tous (`standard.ts`), avec la même forme que ceux qu'on lit un par un. */
import type { SiteDeClub } from './clubs.ts';
import { lireLaPage } from './page-de-soiree.ts';
import type { SitePartout } from './sites-partout.ts';
import { lireAgenda } from './standard.ts';
import { endroitDe } from './villes.ts';

/** Au-delà, peu de gens choisissent déjà leur soirée, et c'est autant de pages qu'on n'ouvre pas chez eux. */
const JOURS = 120;
const SOIREES = 60;

export function siteCommun({ nom, ville, agenda, pages, nuit, sauf }: SitePartout): SiteDeClub {
  const endroit = endroitDe(ville);
  return {
    nom,
    agendas: [agenda],
    affiches: false,
    lire: (page, aujourdhui) => {
      const fin = new Date(Date.parse(aujourdhui) + JOURS * 86_400_000).toISOString().slice(0, 10);
      return lireAgenda(page, agenda, aujourdhui, endroit)
        .annonces.filter(({ jour, page }) => jour <= fin && !(sauf && page.includes(sauf)))
        .sort((a, b) => a.jour.localeCompare(b.jour))
        .slice(0, SOIREES)
        .map((annonce) => ({ ...annonce, ...(nuit && !annonce.heure && { nuit }) }));
    },
    ...(pages && {
      completer: (page, annonce, aujourdhui) => {
        const lue = lireLaPage(page, annonce, nom, aujourdhui, endroit);
        return lue && { ...lue, nuit: nuit === true && !lue.heure };
      },
    }),
  };
}
