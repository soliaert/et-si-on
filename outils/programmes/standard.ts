/**
 * Lire l'agenda d'un club sans rien savoir de son site : la plupart décrivent leurs soirées pour les moteurs de recherche,
 * ou se servent d'un des deux outils les plus répandus (The Events Calendar, Squarespace). Sinon, on lit les cartes qui se répètent.
 */

import { lireCartes } from './cartes.ts';
import type { Annonce } from './clubs.ts';
import { aSonHeure, type Endroit, vraiJour } from './dates-partout.ts';
import { estUnNom, sansDate } from './noms.ts';
import { absolue, enTexte } from './page.ts';

type Objet = Record<string, unknown>;
const estObjet = (x: unknown): x is Objet => typeof x === 'object' && x !== null && !Array.isArray(x);
const ecrit = (x: unknown): string => (typeof x === 'string' ? x.trim() : '');

/** Chaque objet d'un JSON, à toutes les profondeurs. */
function* objets(x: unknown): Generator<Objet> {
  if (Array.isArray(x)) for (const y of x) yield* objets(y);
  else if (estObjet(x)) {
    yield x;
    for (const y of Object.values(x)) yield* objets(y);
  }
}
function lireJson(texte: string): unknown {
  try {
    return JSON.parse(texte.trim().replace(/[\n\r\t]+/g, ' '));
  } catch {
    return null;
  }
}
/** De minuit à minuit, ou de minuit à un soir : personne n'a écrit l'heure, l'outil a rempli la case. De minuit à six heures, c'est une nuit. */
const heureOubliee = (debut: string, fin: string): boolean =>
  debut.slice(11, 16) === '00:00' && (fin.slice(11, 16) === '00:00' || Number(fin.slice(11, 13)) >= 12);
const aLHeureDite = (debut: string, fin: string, fuseau: string): { jour: string; heure: string } => ({
  ...aSonHeure(debut, fuseau),
  ...(heureOubliee(debut, fin) && { heure: '' }),
});
/** Les soirées décrites en JSON-LD (schema.org). */
export const lireDescription = (page: string, base: string, fuseau: string): Annonce[] =>
  [...page.matchAll(/<script[^>]*application\/ld\+json[^>]*>(.*?)<\/script>/gis)].flatMap(([, json = '']) =>
    [...objets(lireJson(json))]
      .filter(
        (o) => [o['@type']].flat().some((t) => /Event$/.test(ecrit(t))) && o.startDate && !/Cancel|Postpon/i.test(ecrit(o.eventStatus)),
      )
      .map((o) => ({
        page: absolue(ecrit(o.url), base),
        nom: enTexte(ecrit(o.name)),
        ...aLHeureDite(ecrit(o.startDate), ecrit(o.endDate), fuseau),
      })),
  );
/** L'outil de beaucoup de sites WordPress. */
const lireCalendrier = (json: Objet, fuseau: string): Annonce[] =>
  (Array.isArray(json.events) ? json.events : []).filter(estObjet).map((e) => ({
    page: ecrit(e.url),
    nom: enTexte(ecrit(e.title)),
    ...aLHeureDite(ecrit(e.start_date), ecrit(e.end_date), fuseau),
  }));
const lireSquarespace = (json: Objet, base: string, fuseau: string): Annonce[] =>
  [json.upcoming, json.items]
    .flat()
    .filter(estObjet)
    .flatMap((e) =>
      typeof e.startDate === 'number'
        ? [{ page: absolue(ecrit(e.fullUrl), base), nom: enTexte(ecrit(e.title)), ...aSonHeure(e.startDate, fuseau) }]
        : [],
    );

const bonne = ({ page, nom, jour }: Annonce): boolean => Boolean(page) && estUnNom(nom) && vraiJour(jour);
/** Ce que dit un agenda, de la façon la plus sûre à la moins sûre. */
export function lireAgenda(page: string, base: string, aujourdhui: string, endroit: Endroit): { par: string; annonces: Annonce[] } {
  const json = /^\s*\{/.test(page) ? lireJson(page) : null;
  const essais: [string, Annonce[]][] = estObjet(json)
    ? [
        ['calendrier', lireCalendrier(json, endroit.fuseau)],
        ['squarespace', lireSquarespace(json, base, endroit.fuseau)],
      ]
    : [
        ['description', lireDescription(page, base, endroit.fuseau)],
        ['cartes', lireCartes(page, base, aujourdhui, endroit)],
      ];
  const lus = essais.map(([par, annonces]) => ({
    par,
    annonces: annonces.filter((a) => bonne(a) && a.jour >= aujourdhui).map((a) => ({ ...a, nom: sansDate(a.nom) || a.nom })),
  }));
  return (
    lus.find(({ annonces }) => annonces.length > 2) ??
    lus.sort((a, b) => b.annonces.length - a.annonces.length)[0] ?? { par: '', annonces: [] }
  );
}
