/** La page d'une soirée dit mieux que l'agenda son nom, son jour et son heure. Quand les deux ne s'accordent pas, on se tait. */
import type { Annonce } from './clubs.ts';
import { type Endroit, jourDeLAdresse, lireHeureLocale, lireJourPartout, vraiJour } from './dates-partout.ts';
import { estUnNom, nomDeLaPage, sansDate } from './noms.ts';
import { enTexte, lu } from './page.ts';
import { lireDescription } from './standard.ts';

/** Le début, quand la page le dit en toutes lettres : « Doors: 19:00 », « Einlass 20 Uhr ». */
const DEBUT =
  /(?:doors?|start|beginn|einlass|aanvang|ovet|d[øo]r(?:e|ene)?|show|puertas|apertura|inizio|abertura|time|uhrzeit|kl)\b[^\d]{0,16}(\d{1,2}(?:[.:]\d\d)?\s?(?:[ap]\.?m|uhr|h\b)?)/i;
/** Autour d'un nombre, de quoi lire une date, mais pas deux. */
const AUTOUR_D_UN_NOMBRE =
  /(?:\p{L}{3,10}\.?,? )?\d{1,2}(?:[./-]\d{1,2}[./-]?(?:20\d\d|\d\d)?|\.?(?: de)? \p{L}{3,11}\.?(?:,? 20\d\d)?|, 20\d\d)?/gu;

/** Les jours écrits sur la page, dans l'ordre, à partir de son titre. */
function joursDeLaPage(texte: string, nom: string, aujourdhui: string, americain: boolean): string[] {
  const titre = Math.max(texte.toLowerCase().indexOf(nom.toLowerCase().slice(0, 20)), 0);
  const pres = texte.slice(Math.max(titre - 160, 0), titre + 1500);
  return (pres.match(AUTOUR_D_UN_NOMBRE) ?? []).map((bout) => lireJourPartout(bout, aujourdhui, americain)).filter(vraiJour);
}
/** « 20:00 », « 20.00 », « 20h », « 8:00 PM », « 8pm ». Une description se trompe parfois de fuseau : on ne croit que l'heure que la page montre. */
function montre(texte: string, heure: string): boolean {
  const [h = 0, m = 0] = heure.split(':').map(Number);
  const minutes = String(m).padStart(2, '0');
  const fin = m ? `[:.h]${minutes}` : '(?:[:.h]00|\\s?h|\\s?uhr)';
  return new RegExp(
    `(?<!\\d)(?:0?${h}${fin}|${h % 12 || 12}${m ? `[:.]${minutes}` : '(?:[:.]00)?'}\\s?${h < 12 ? 'a' : 'p'}\\.?m)`,
    'i',
  ).test(texte);
}
/** Rien quand la page ne confirme aucun jour. */
export function lireLaPage(page: string, annonce: Annonce, salle: string, aujourdhui: string, endroit: Endroit): Annonce | null {
  const texte = enTexte(page.replace(/<(script|style|svg|head|nav|footer)\b.*?<\/\1>/gis, ' '));
  const dit = lu(DEBUT, texte);
  const debut = /[:.]|m\.?$|h$|uhr$/i.test(dit) ? lireHeureLocale(dit.replace(/\s?uhr$/i, 'h')) : '';
  const decrites = lireDescription(page, annonce.page, endroit.fuseau).filter((d) => vraiJour(d.jour) && estUnNom(d.nom));
  const decrite = decrites.find((d) => d.jour === annonce.jour) ?? (decrites.length === 1 ? decrites[0] : undefined);
  if (decrite)
    return {
      ...decrite,
      nom: sansDate(decrite.nom) || decrite.nom,
      page: annonce.page,
      heure: decrite.heure && montre(texte, decrite.heure) ? decrite.heure : debut,
    };
  const nom = nomDeLaPage(page, salle) || annonce.nom;
  const jours = joursDeLaPage(texte, nom, aujourdhui, endroit.americain);
  const jour =
    [jourDeLAdresse(annonce.page, endroit.americain)].find(vraiJour) ??
    (jours.includes(annonce.jour) ? annonce.jour : new Set(jours).size === 1 ? jours[0] : '');
  return jour ? { page: annonce.page, nom, jour, heure: debut || (annonce.heure ?? '') } : null;
}
