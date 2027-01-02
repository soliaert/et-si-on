/** Le nom d'une soirée, parmi tout ce qu'une page écrit autour. */
import { enTexte, lu } from './page.ts';

/** Des boutons et des étiquettes, jamais le nom d'une soirée. */
const PAS_UN_NOM =
  /^(?:buy|get|find|more|tickets?|info|read|view|details?|book|learn|see|sold out|free|events?|upcoming|date|doors?|add to|image|share|rsvp|what.s on|google calendar|ical|lees meer|k[oø]b|billet|mehr|ausverkauft|anmeldung|karten|comprar|entradas?|agotado|detalhes|bilhetes|acquista|biglietti|info\/|liput|lippu|vstop|zobrazit|kup|bilety|menu|home|blog|shows?|agenda|calendar|conciertos|programma|sign up|reserve|l[æa]s mere|past events|browse|facebook|tonight|today|cancell?ed|postponed|moved|presale|19\+|18\+|21\+|all ages)(?![\p{L}])[^:]{0,22}$/iu;
/** Les jours et les mois de toutes nos langues, entiers ou coupés, et ce qu'on écrit autour. */
const MOTS_DE_DATE = new Set(
  `mon tue tues wed thu thur thurs fri sat sun monday tuesday wednesday thursday friday saturday sunday
  mo di mi do fr sa so montag dienstag mittwoch donnerstag freitag samstag sonntag ma wo vr za zo maandag dinsdag woensdag donderdag vrijdag zaterdag zondag
  lun mar mer jeu ven sam dim lundi mardi mercredi jeudi vendredi samedi dimanche mié mie jue vie sáb sab dom lunes martes miércoles jueves viernes sábado domingo
  man tir ons tor fre lør søn mandag tirsdag onsdag torsdag fredag lørdag søndag måndag tisdag lördag söndag
  lunedì martedì mercoledì giovedì venerdì sabato domenica po út st čt pá so ne pondělí úterý středa čtvrtek pátek sobota neděle
  jan feb mar apr may jun jul aug sep sept oct nov dec january february march april june july august september october november december
  januar februar märz mai juni juli oktober dezember januari februari maart mei augustus enero febrero marzo abril mayo junio julio agosto septiembre octubre noviembre diciembre
  gennaio febbraio aprile maggio giugno luglio settembre ottobre novembre dicembre leden únor březen duben květen červen červenec srpen září říjen listopad prosinec
  dilluns dimarts dimecres dijous divendres dissabte diumenge gener febrer març abril maig juny juliol agost setembre novembre desembre
  segunda terça quarta quinta sexta janeiro fevereiro março maio junho julho setembro outubro novembro dezembro
  pm am uhr kl doors the th st nd rd de of h`.split(/\s+/),
);
const estUneDate = (texte: string): boolean => (texte.toLowerCase().match(/\p{L}+/gu) ?? []).every((mot) => MOTS_DE_DATE.has(mot));
export const estUnNom = (texte: string): boolean =>
  texte.length > 2 && texte.length < 160 && /\p{L}{2}/u.test(texte) && !PAS_UN_NOM.test(texte) && !estUneDate(texte);
/** « 22/01 Fri - Khanh », « Babalon | 2027-01-07 », « 8 gennaio: Khanh », « Atlanta - Thursday 25 March » : la date est déjà écrite à côté. */
export const sansDate = (nom: string): string =>
  nom
    .replace(/^(?:\p{L}{2,9}\.?,?\s+)?\d{1,2}[./]\d{1,2}\.?(?:\d{2,4})?\s*(?:\p{L}{2,3}\b)?\s*[-–:|]?\s*/u, '')
    .replace(/\s+Tickets(?:,.*)?$/, '')
    .replace(/^Concierto de (.+) en (?:la|sala) .+$/i, '$1')
    .replace(/(?:\s*[|–-]\s*|\s+)(?:\d{4}-\d\d-\d\d|\d{1,2}[./]\d{1,2}[./]\d{2,4}).*$/, '')
    .replace(/^([^:]{5,24}): (?=\S)/, (tout, avant: string) => (/\d/.test(avant) && estUneDate(avant) ? '' : tout))
    .replace(/\s+[-–|] ([^-–|]{5,32})$/, (tout, apres: string) => (/\d/.test(apres) && estUneDate(apres) ? '' : tout))
    .trim();
/** « Opera - Carmen - Teatro La Fenice » : la sorte de spectacle, pas son nom. */
const UNE_SORTE = /^(?:opera|concert[oi]?|concierto|balletto|danza|teatro|jazz)$/i;
/** Le titre de la page d'une soirée, sans le nom de la salle ni la date : « The Velveteers - Loppen - 26.02.2027 ». */
export function nomDeLaPage(page: string, salle: string): string {
  const nu = (texte: string): string => texte.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '');
  const titres = [
    lu(/property="og:title"[^>]*content="([^"]*)"/, page),
    lu(/content="([^"]*)"[^>]*property="og:title"/, page),
    lu(/<h1[^>]*>(.*?)<\/h1>/s, page),
  ];
  for (const titre of titres) {
    const bouts = enTexte(titre)
      .split(/\s+[|–—·•-]\s+|\s*\|\s*/)
      .filter((bout) => estUnNom(bout) && !UNE_SORTE.test(bout) && !(nu(bout).includes(nu(salle)) || nu(salle).includes(nu(bout))));
    if (bouts[0]) return sansDate(bouts[0]);
  }
  return '';
}
