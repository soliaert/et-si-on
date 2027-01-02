/** Un agenda que son site ne décrit pas : on lit les cartes qui se répètent, chacune avec son lien, son nom et sa date. */
import type { Annonce } from './clubs.ts';
import { aSonHeure, type Endroit, jourDeLAdresse, lireHeureLocale, lireJourPartout, vraiJour } from './dates-partout.ts';
import { estUnNom, sansDate } from './noms.ts';
import { absolue, enTexte, lu } from './page.ts';

const UNE_SOIREE =
  /\/(?:events?|shows?|calendar|program(?:me?|a)?|agenda|concerts?|konzerte?|veranstaltung(?:en)?|whats-on|tm-event|gigs?|eventi|evento?s?|koncert[siy]?|keikat?|tapahtumat?|musik|music|parties|party|e|ohjelma|kalender|event-details|activit[a-z]+)\/[^"#?]{3,}/i;
const PAS_UNE_SOIREE = /\/(?:category|tag|page|feed|list|past|archive|month|venue)\/|calendar\.google|\.(?:ics|jpe?g|png|webp|pdf)$/i;
/** Le premier texte qui peut être un nom : un titre, puis ce qui est rangé comme un titre, puis le reste. */
function nomDeLaCarte(carte: string): string {
  const titres = [
    /<h[1-6][^>]*>(.*?)<\/h[1-6]>/gs,
    /<\w+[^>]*class="[^"]*(?:title|name|headline)[^"]*"[^>]*>(.*?)<\/(?:div|a|span|p)>/gis,
    />([^<>]{3,160})</g,
  ];
  for (const motif of titres) for (const [, dit = ''] of carte.matchAll(motif)) if (estUnNom(enTexte(dit))) return sansDate(enTexte(dit));
  return '';
}
const TROP = 400;
/** Les cartes d'un agenda : des liens qui se ressemblent, chacun avec sa date. */
export function lireCartes(page: string, base: string, aujourdhui: string, { fuseau, americain }: Endroit): Annonce[] {
  const net = page.replace(/<(script|style|svg|head)\b.*?<\/\1>/gis, ' ');
  const liens = [...net.matchAll(/<a\b[^>]*href=["']([^"'#]+)["'][^>]*>/gi)]
    .map((m) => ({ ou: m.index, page: absolue(m[1] ?? '', base) }))
    .filter(({ page: p }) => UNE_SOIREE.test(p) && !PAS_UNE_SOIREE.test(p) && p.replace(/\/$/, '') !== base.replace(/\/$/, ''));
  const vus = new Map<string, { debut: number; fin: number }>();
  for (const { ou, page: p } of liens) vus.set(p, { debut: vus.get(p)?.debut ?? ou, fin: ou });
  const cartes = [...vus].slice(0, TROP);
  return cartes.map(([adresse, { debut, fin }], i) => {
    const suivante = cartes[i + 1]?.[1].debut ?? fin + 3000;
    const carte = net.slice(debut, Math.max(debut, Math.min(suivante, fin + 4000, debut + 9000)));
    // Le nom et la date sont parfois écrits juste avant le lien.
    const avant = net.slice(Math.max(cartes[i - 1]?.[1].fin ?? 0, debut - 1500), debut).replace(/^[^<]*<?[^>]*>/, '');
    const dater = (html: string): string =>
      aSonHeure(lu(/datetime="(20\d\d-[^"]+)"/, html), fuseau).jour || lireJourPartout(enTexte(html), aujourdhui, americain);
    return {
      page: adresse,
      nom: nomDeLaCarte(carte) || nomDeLaCarte(avant),
      jour: [jourDeLAdresse(adresse, americain)].find(vraiJour) ?? (dater(carte) || dater(avant)),
      heure: lireHeureLocale(sansLesJours(enTexte(carte))) || lireHeureLocale(sansLesJours(enTexte(avant))),
    };
  });
}
/** « 15.01. » n'est pas 15 h 01. */
const sansLesJours = (texte: string): string => texte.replace(/\b\d{1,2}\.\d{1,2}\.(?:\d{2,4})?|\b\d{1,2}\.\d{1,2}(?=\s*[-–|])/g, ' ');
