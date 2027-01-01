/**
 * Les clubs et les salles de Londres. Mêmes règles que `clubs.ts`, vérifiées le 1er janvier 2027.
 * EartH et Oslo refusent les robots : on ne les lit pas.
 * Aucune affiche : la plupart viennent des billetteries, qui ne disent pas si on peut les montrer. Aucun prix : l'app les écrit en euros.
 */

import type { Annonce, SiteDeClub } from './clubs.ts';
import { blocs, enTexte, lireHeure, lireJour, lu } from './page.ts';

/** « Friday 8th January », « January 8, 2027 », « 8th Jan ». */
const lireJourAnglais = (texte: string, aujourdhui: string): string =>
  lireJour(
    texte
      // « 7.30pm » n'est pas le 7 d'un mois.
      .replace(/\d{1,2}[.:]\d\d\s?[ap]m/gi, '')
      .replace(/(\d)(?:st|nd|rd|th)\b/g, '$1')
      .replace(/\b(\p{L}{3,}) (\d{1,2}), (20\d\d)/u, '$2 $1 $3'),
    aujourdhui,
  );
/** « 10:30pm », « 8.30pm », « 7pm » ; sinon « 23.00 » ou « 23:00 ». */
function lireHeureAnglaise(texte: string): string {
  const [, h, m = '00', moitie] = /(\d{1,2})(?:[.:](\d\d))?\s?([ap])m\b/i.exec(texte) ?? [];
  if (!h || !moitie) return lireHeure(texte.replace(/(\d\d)\.(\d\d)/, '$1:$2'));
  const heure = (Number(h) % 12) + (moitie.toLowerCase() === 'p' ? 12 : 0);
  return `${String(heure).padStart(2, '0')}:${m}`;
}
/** « fabric: Traumer », « XOYO Presents: … » : la salle est déjà écrite à côté. */
const sansLeurNom = (titre: string, salle: string): string => titre.replace(new RegExp(`^${salle}(?: pres(?:ents)?\\.?)?: `, 'i'), '');
/** Ce ne sont ni des concerts ni des soirées. */
const AUTRE_CHOSE =
  /comedy|workshop|podcast|quiz|bingo|screening|book club|book launch|life drawing|craft|kids|famil(?:y|ies)|yoga|in conversation|market/i;

export const SITES_DE_LONDRES: readonly SiteDeClub[] = [
  {
    nom: 'Village Underground',
    agendas: ['https://villageunderground.co.uk/events/'],
    affiches: false,
    lire: (agenda) =>
      agenda
        .split('<li class="list--events__item"')
        .slice(1)
        .map((carte) => ({
          page: lu(/href="(https:\/\/villageunderground\.co\.uk\/events\/[^"]+)"/, carte),
          nom: enTexte(lu(/itemprop="name"[^>]*>(.*?)<\/h3>/s, carte)),
          jour: lu(/itemprop="startDate" datetime="(\d{4}-\d\d-\d\d)/, carte),
          heure: lireHeureAnglaise(enTexte(lu(/<time class="time">(.*?)<\/time>/s, carte))),
          style: enTexte(lu(/class="listed-in">(.*?)<\/div>/s, carte)),
        }))
        .filter(({ nom, style }) => !AUTRE_CHOSE.test(`${nom} ${style}`)),
  },
  {
    nom: 'fabric',
    agendas: ['https://www.fabriclondon.com/whats-on'],
    affiches: false,
    lire: (agenda) =>
      agenda
        .split('<div role="listitem" class="mix w-dyn-item">')
        .slice(1)
        .map((carte) => ({
          page: `https://www.fabriclondon.com${lu(/href="(\/event\/[^"]+)"/, carte)}`,
          nom: sansLeurNom(enTexte(lu(/<h\d[^>]*>(.*?)<\/h\d>/s, carte)), 'fabric'),
          jour: lu(/class="mix-date">(\d{4}-\d\d-\d\d)/, carte),
          heure: lireHeureAnglaise(enTexte(lu(/class="event-time-wrapper">(.*?<\/div>)/s, carte))),
          nuit: true,
        })),
  },
  {
    nom: 'E1',
    agendas: ['https://www.e1ldn.co/events'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="\/events\/[^"]+" class="group.*?<\/h3>/gs, agenda).map((carte) => ({
        page: `https://www.e1ldn.co${lu(/href="([^"]+)"/, carte)}`,
        nom: enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte)),
        jour: lireJourAnglais(enTexte(lu(/<p[^>]*>(.*?)<\/p>/s, carte)), aujourdhui),
        nuit: true,
      })),
    completer: (page) => ({ heure: lu(/"startDate":"[^"]*T(\d\d:\d\d)/, page) }),
  },
  {
    nom: 'XOYO',
    agendas: ['https://www.xoyo.co.uk/whats-on'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<div class="event-block">')
        .slice(1)
        .map((carte) => ({
          page: `https://www.xoyo.co.uk${lu(/href="(\/events\/[^"]+)"/, carte)}`,
          // « LOW STEPPA | 13TH FEB » : la date est écrite à côté.
          nom: sansLeurNom(enTexte(lu(/<h2[^>]*>(.*?)<\/h2>/s, carte)), 'XOYO').replace(/\s*\|\s*\d{1,2}(?:st|nd|rd|th)\b.*$/i, ''),
          jour: lireJourAnglais(enTexte(lu(/class="date-block">(.*?)<\/div>/s, carte)), aujourdhui),
          nuit: /event-brand-tag night"/.test(carte),
        })),
    completer: (page) => ({ heure: lireHeureAnglaise(lu(/\|\s*(\d{1,2}(?:[.:]\d\d)?\s?[AP]M)/i, enTexte(page))) }),
  },
  {
    nom: 'Phonox',
    agendas: ['https://phonox.co.uk/whats-on/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split(/<div class="post post-single /)
        .slice(1)
        .map((carte) => ({
          page: lu(/<h2><a href="(https:\/\/phonox\.co\.uk\/whats-on\/[^"]+)"/, carte),
          nom: sansLeurNom(enTexte(lu(/<h2>(.*?)<\/h2>/s, carte)), 'Phonox'),
          jour: lireJourAnglais(enTexte(lu(/class="day-number">(.*?class="month">.*?)<\/small>/s, carte)), aujourdhui),
          heure: lireHeure(enTexte(lu(/class="start-time">(.*?<\/span>)/s, carte))),
          nuit: true,
        })),
  },
  {
    nom: 'KOKO',
    agendas: ['https://www.koko.co.uk/whats-on'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split(/<div class="EventTile-[\w-]+__component /)
        .slice(1)
        .map((carte) => ({
          page: `https://www.koko.co.uk${lu(/href="(\/events\/[^"]+)"/, carte)}`,
          nom: enTexte(lu(/__title">(.*?)<\/div>/s, carte)),
          jour: lireJourAnglais(enTexte(lu(/__date">(.*?)<\/div>/s, carte)), aujourdhui),
          nuit: /__venue">Electronic Nights/.test(carte),
        }))
        .filter(({ nom }) => !AUTRE_CHOSE.test(nom)),
    completer: (page) => ({ heure: lireHeureAnglaise(lu(/Doors: (\d{1,2}[.:]\d\d[ap]m)/i, enTexte(page))) }),
  },
  {
    nom: 'Egg',
    agendas: ['https://egglondon.co.uk/events/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<div class="heading-box">.*?class="date-box">.*?<\/div>/gs, agenda).map((carte) => {
        const quand = enTexte(lu(/class="date-box">(.*?)<\/div>/s, carte));
        return {
          page: lu(/href="(https:\/\/egglondon\.co\.uk\/events\/[^"]+)"/, carte),
          nom: sansLeurNom(enTexte(lu(/<h4>(.*?)<\/h4>/s, carte)), 'Egg LDN'),
          jour: lireJourAnglais(quand, aujourdhui),
          heure: lireHeure(quand),
          nuit: true,
        };
      }),
  },
  {
    nom: 'Scala',
    agendas: ['https://scala.co.uk/all-events-list/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<div class="tb-event-thumb-pic-a">')
        .slice(1)
        .map((carte) => ({
          page: lu(/href="(https:\/\/scala\.co\.uk\/events\/[^"]+)"/, carte),
          nom: enTexte(lu(/<h2>(.*?)<\/h2>/s, carte)),
          jour: lireJourAnglais(enTexte(lu(/class="date-a">(.*?)<\/p>/s, carte)), aujourdhui),
          heure: lireHeureAnglaise(enTexte(lu(/class="time-a">(.*?)<\/p>/s, carte))),
        }))
        .filter(({ nom }) => !AUTRE_CHOSE.test(nom)),
  },
  {
    nom: 'The Social',
    agendas: ['https://www.thesocial.com/events/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<div class="card card--list-alternate')
        .slice(1)
        .map((carte) => {
          const quand = enTexte(lu(/meta--date">(.*?)<\/span>/s, carte));
          return {
            page: lu(/href="(https:\/\/www\.thesocial\.com\/event\/[^"]+)"/, carte),
            nom: enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte)),
            jour: lireJourAnglais(quand, aujourdhui),
            heure: lireHeureAnglaise(quand),
          };
        })
        .filter(({ nom }) => !AUTRE_CHOSE.test(nom)),
  },
  {
    nom: 'Cafe OTO',
    agendas: ['https://www.cafeoto.co.uk/events/'],
    affiches: false,
    // Une seule page : ils demandent dix secondes entre deux.
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<div class="each-activity ')
        .slice(1)
        .map((carte): Annonce => {
          const quand = enTexte(lu(/<p>(.*?)<\/p>/s, carte));
          return {
            page: `https://www.cafeoto.co.uk${lu(/href="(\/events\/[^"]+)"/, carte)}`,
            nom: enTexte(lu(/class="each-image">.*?<a href="\/events\/[^"]+">\s*([^<]+?)\s*<\/a>\s*<\/p>/s, carte)),
            jour: /[–-]/.test(quand) ? '' : lireJourAnglais(quand, aujourdhui),
            heure: lireHeureAnglaise(quand),
          };
        })
        .filter(({ nom }) => !AUTRE_CHOSE.test(nom)),
  },
  {
    nom: 'The Jago',
    agendas: ['https://www.thejagodalston.com/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<!--<a href="https:\/\/www\.thejagodalston\.com\/event\/.*?fa-calendar".*?<\/span>/gs, agenda).map((carte) => ({
        page: lu(/href="([^"]+)"/, carte),
        nom: enTexte(lu(/-->(.*?)<!--/s, carte)),
        jour: lireJourAnglais(enTexte(lu(/fa-calendar"(.*)/s, carte).replace(/^[^>]*>/, '')), aujourdhui),
      })),
    completer: (page) => ({ heure: lu(/"startDate":"\d{4}-\d\d-\d\d (\d\d:\d\d)/, page) }),
  },
];
