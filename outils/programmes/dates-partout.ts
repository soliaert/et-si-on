/** Une date et une heure, écrites dans n'importe laquelle des langues de nos villes. */
import { lireHeure, lireJour, lu } from './page.ts';

/** L'heure du lieu, et sa façon d'écrire une date. */
export interface Endroit {
  fuseau: string;
  americain: boolean;
}

/** « 2027-01-23T04:00:00Z » est le 22 au soir à New York. Sans fuseau écrit, c'est déjà l'heure du lieu. */
export function aSonHeure(instant: string | number, fuseau: string): { jour: string; heure: string } {
  const texte = String(instant);
  const [, jour = '', heure = ''] = /^(\d{4}-\d\d-\d\d)(?:[T ](?:CES?T )?(\d\d:\d\d))?/.exec(texte) ?? [];
  const universel = typeof instant === 'number' || /T.*(?:Z|[+-]00:?00)$/.test(texte);
  if (!universel || (typeof instant !== 'number' && Number.isNaN(Date.parse(texte)))) return { jour, heure };
  const [j = '', h = ''] = new Date(instant).toLocaleString('sv-SE', { timeZone: fuseau }).split(' ');
  return { jour: j, heure: h.slice(0, 5) };
}
/** « 10:30pm », « 8 PM » ; sinon « 23:00 », « 20h ». */
export function lireHeureLocale(texte: string): string {
  const [, h, m = '00', moitie] = /(\d{1,2})(?:[.:](\d\d))?\s?([ap])\.?m\b/i.exec(texte) ?? [];
  if (h && moitie && Number(h) <= 12) return `${String((Number(h) % 12) + (moitie.toLowerCase() === 'p' ? 12 : 0)).padStart(2, '0')}:${m}`;
  return lireHeure(texte.replace(/(?<![\d.])([01]\d|2[0-3])\.([0-5]\d)(?![.\d])/, '$1:$2'));
}
/** Les mois des autres langues, ramenés à l'anglais. */
const MOIS: readonly (readonly [RegExp, string])[] = [
  [/\b(?:ene(?:ro)?|genn?(?:aio)?|j[aä]nner|tammikuuta|januar[iy]?|ledna|stycznia)\b/giu, 'jan'],
  [/\b(?:febbraio|febrero|februar[iy]?|fevereiro|helmikuuta|[uú]nora|lutego)\b/giu, 'feb'],
  [/\b(?:marzo|m[aä]rz|maart|mrt|março|maaliskuuta|b[rř]ezna|marca)\b/giu, 'mar'],
  [/\b(?:abr(?:il)?|aprile?|huhtikuuta|dubna|kwietnia)\b/giu, 'apr'],
  [/\b(?:maggio|magg?|mayo|maio|mei|maj|toukokuuta|kv[eě]tna|maja)\b/giu, 'may'],
  [/\b(?:giu(?:gno)?|junio|junho|juni|kes[aä]kuuta|[cč]ervna|czerwca)\b/giu, 'jun'],
  [/\b(?:lug(?:lio)?|julio|julho|juli|hein[aä]kuuta|[cč]ervence|lipca)\b/giu, 'jul'],
  [/\b(?:ago(?:sto)?|augusti?|elokuuta|srpna|sierpnia)\b/giu, 'aug'],
  [/\b(?:settembre|sett?|septiembre|setembro|syyskuuta|z[aá][rř][ií]|wrze[sś]nia)\b/giu, 'sep'],
  [/\b(?:ott(?:obre)?|octubre|outubro|oktober|okt|lokakuuta|[rř][ií]jna|pa[zź]dziernika)\b/giu, 'oct'],
  [/\b(?:noviembre|novembro|novembre|marraskuuta|listopadu|listopada)\b/giu, 'nov'],
  [/\b(?:dic(?:iembre|embre)?|dez(?:embro|ember)?|joulukuuta|prosince|grudnia)\b/giu, 'dec'],
];
const ANGLAIS = 'jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec';
/** Une date dans n'importe laquelle de nos langues. En Amérique, « 1/23 » est le 23 janvier ; en Italie, « martedì 26 gennaio » n'est pas en mars. */
export function lireJourPartout(texte: string, aujourdhui: string, americain: boolean): string {
  const iso = lu(/\b(20\d\d-[01]\d-[0-3]\d)\b/, texte);
  if (iso) return iso;
  const net = MOIS.reduce((t, [motif, mois]) => t.replace(motif, mois), texte.replace(/\d{1,2}[.:]\d\d\s?[ap]\.?m\.?/gi, ' '))
    .replace(/(\d)(?:st|nd|rd|th|º|°)\b/gi, '$1')
    .replace(/(\d{1,2})\.?\s+(?:de\s+)?(?=\p{L}{3})/gu, '$1 ')
    .replace(new RegExp(`\\b((?:${ANGLAIS})\\p{L}*)\\.?\\s+(\\d{1,2})(?!\\d|:|\\s(?:${ANGLAIS}))(?:,?\\s+(20\\d\\d))?`, 'giu'), '$2 $1 $3');
  const ecritEnLettres = new RegExp(`\\b\\d{1,2}\\s+(?:${ANGLAIS})\\p{L}*\\.?(?:,?\\s+20\\d\\d)?`, 'iu').exec(net)?.[0];
  if (ecritEnLettres) return lireJour(ecritEnLettres, aujourdhui);
  if (!americain)
    return lireJour(lu(/(?<![\d.:/-])((?:[0-2]?\d|3[01])[./-](?:0[1-9]|1[0-2])(?:[./-](?:20)?\d\d)?)(?![\d:])/, net), aujourdhui);
  const [, m, j, a] = /(?<![\d./:-])(0?[1-9]|1[0-2])[./](\d{1,2})(?:[./](?:20)?(\d\d))?(?![\d:])/.exec(net) ?? [];
  return m && j ? lireJour(`${j.padStart(2, '0')}.${m.padStart(2, '0')}${a ? `.${a}` : ''}`, aujourdhui) : '';
}
/** « 2027-05-00 » et « 2027-09-31 » n'existent pas. */
export const vraiJour = (jour: string): boolean => {
  const quand = Date.parse(jour);
  return /^20\d\d-\d\d-\d\d$/.test(jour) && !Number.isNaN(quand) && new Date(quand).toISOString().startsWith(jour);
};
/** « /carlo5-09-04-2027 », « /2027-04-09-carlo5 », « /carlo5_20270409 ». */
export function jourDeLAdresse(adresse: string, americain: boolean): string {
  const [, a, m, j] = /(20\d\d)[-/_]?([01]\d)[-/_]?([0-3]\d)(?!\d)/.exec(adresse) ?? [];
  if (a) return `${a}-${m}-${j}`;
  const [, un = '', deux = '', an = ''] = /(?<!\d)(\d{1,2})-(\d{1,2})-(20\d\d)(?!\d)/.exec(adresse) ?? [];
  const [jour, mois] = americain ? [deux, un] : [un, deux];
  return an && `${an}-${mois.padStart(2, '0')}-${jour.padStart(2, '0')}`;
}
