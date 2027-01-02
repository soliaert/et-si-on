/**
 * Les clubs et les salles des autres grandes villes. Mêmes règles que `clubs.ts`, vérifiées le 1er janvier 2027.
 * Presque tous disent l'heure dans leur agenda : on n'ouvre alors aucune autre page.
 */

import type { Annonce, SiteDeClub } from './clubs.ts';
import { blocs, deLargeur, enTexte, lireHeure, lireJour, lirePrix, lu } from './page.ts';

/** « club » tout seul n'est pas un nom : ce sont les artistes qui le disent. */
const avecArtistes = (nom: string, artistes: string): string => (/^(?:club|concert|)$/i.test(nom) ? artistes : `${nom} : ${artistes}`);
/** Chaque étiquette d'une carte, comme « Techno ». */
const etiquettes = (motif: RegExp, carte: string): string[] => blocs(motif, carte).map(enTexte);
const SHOTGUN = /href="(https:\/\/shotgun\.live\/(?:\w\w\/)?events\/[\w-]+)/;
/** Ce ne sont pas des soirées. */
const AUTRE_CHOSE = /humour|théâtre|en famille|forum|atelier|masterclass|visite|stage|audition/i;

/** L'Aéronef et l'Espace Julien ont le même outil : le jour, le mois et l'heure chacun dans sa case. */
const debutDEvenement = (carte: string, aujourdhui: string): Pick<Annonce, 'jour' | 'heure'> => {
  const debut = lu(/evt-date-from">(.*?)(?:evt-date-to"|agenda--title|font-bold)/s, carte);
  const jour = lu(/evt-date-day">\D*(\d+)/, debut);
  const mois = lu(/evt-date-month"><span class="sr-only">([^<]+)/, debut);
  return {
    jour: lireJour(`${jour} ${mois} ${lu(/evt-date-year">\s*(\d{4})/, debut)}`, aujourdhui),
    heure: lireHeure(lu(/evt-date-hour">([^<]+)/, debut)),
  };
};
interface Evenement {
  title: string;
  url: string;
  start_date: string;
  tags: readonly { name: string }[];
}

export const SITES_DES_VILLES: readonly SiteDeClub[] = [
  {
    nom: 'Warehouse',
    agendas: ['https://www.warehouse-nantes.fr/event'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<article class="card event-card">.*?<\/article>/gs, agenda)
        .map((carte) => {
          const quand = enTexte(lu(/event-card-date[^>]*>(.*?)<\/p>/s, carte));
          const [genre = '', ...styles] = etiquettes(/<div class="[^"]*fs-pill[^>]*>.*?<\/div>/gs, carte);
          return {
            page: `https://www.warehouse-nantes.fr${lu(/href="(\/event\/[^"]+)"/, carte)}`,
            nom: enTexte(lu(/card-title[^>]*>(.*?)<\/h2>/s, carte)),
            jour: lireJour(quand, aujourdhui),
            heure: lireHeure(quand),
            nuit: genre === 'Soirée',
            style: styles.join(', '),
          };
        })
        .filter(({ nom, nuit }) => nuit || !AUTRE_CHOSE.test(nom)),
  },
  {
    nom: 'Macadam',
    agendas: ['https://www.macadam-nantes.fr/agenda-a-venir'],
    affiches: true,
    lire: (agenda) =>
      blocs(/<a [^>]*href="\/agenda\/[^"]+" class="link-block.*?event-date-field">[^<]*/gs, agenda).map((carte) => ({
        page: `https://www.macadam-nantes.fr${lu(/href="(\/agenda\/[^"]+)"/, carte)}`,
        nom: avecArtistes(
          enTexte(lu(/field="name"[^>]*>(.*?)<\/div>/s, carte)),
          enTexte(lu(/field="line-up"[^>]*>(.*?)<\/div>/s, carte)).replace(/\s*\|\s*/g, ', '),
        ),
        jour: lu(/event-date-field">(\d{4}-\d\d-\d\d)/, carte),
        heure: lireHeure(enTexte(lu(/class="horaire">(.*?<\/div>)/s, carte))),
        nuit: true,
        style: [...new Set(etiquettes(/field="genre"[^>]*>.*?<\/div>/gs, carte).map((e) => e.replace(/^.*>/, '')))].join(', '),
        image: lu(/background-image:url\(&quot;(https:.*?)&quot;/, carte),
      })),
  },
  {
    nom: 'Le Ferrailleur',
    agendas: ['https://www.leferrailleur.fr/agenda'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a\s+href="\/evenement\/[^"]+".*?<\/a>/gs, agenda).map((carte) => {
        const quand = enTexte(lu(/block_event_date_top[^>]*>(.*?)<\/div>/s, carte));
        return {
          page: `https://www.leferrailleur.fr${lu(/href="([^"]+)"/, carte)}`,
          nom:
            enTexte(lu(/block_event_title[^>]*>(.*?)<\/div>/s, carte)) ||
            etiquettes(/<span[^>]*>.*?<\/span>/gs, lu(/block_event_bands(.*?)block_event_genre/s, carte)).join(' + '),
          jour: lireJour(quand, aujourdhui),
          heure: lireHeure(quand),
          style: enTexte(lu(/block_event_genre[^>]*>(.*?)<\/div>/s, carte)),
        };
      }),
  },
  {
    nom: 'La Laiterie',
    agendas: ['', 'page/2/', 'page/3/', 'page/4/'].map((suite) => `https://www.artefact.org/la-laiterie/programmation/${suite}`),
    affiches: false,
    // Leur site se ferme un moment à qui va trop vite.
    pause: 3,
    lire: (agenda) =>
      blocs(/<a href="https:\/\/www\.artefact\.org\/la-laiterie\/evenements\/[^"]+" class="event-list-item.*?<\/a>/gs, agenda)
        .filter((carte) => /Location Icon".*?Laiterie/s.test(carte))
        .map((carte) => ({
          page: lu(/href="([^"]+)"/, carte),
          nom: enTexte(lu(/<h4[^>]*>(.*?)<\/h4>/s, carte)),
          jour: lu(/datetime="(\d{4}-\d\d-\d\d)T/, carte),
          heure: lu(/datetime="[^"]*T(\d\d:\d\d)/, carte),
          style: enTexte(lu(/<p[^>]*>\s*(#.*?)<\/p>/s, carte)),
        })),
  },
  {
    nom: 'Le Sucre',
    agendas: ['https://le-sucre.eu/agenda/'],
    // Leur site refuse de montrer ses images ailleurs que chez lui.
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a class="event".*?<\/a>/gs, agenda).map((carte) => ({
        page: lu(/href="([^"]+)"/, carte),
        nom: avecArtistes(enTexte(lu(/<h2>(.*?)<\/h2>/s, carte)), etiquettes(/<h3>.*?<\/h3>/gs, carte).join(', ')),
        jour: lireJour(enTexte(lu(/class="date">(.*?)<\/div>/s, carte)), aujourdhui),
        nuit: / type="club"/.test(carte),
        style: etiquettes(/<div class="style">.*?<\/div>/gs, carte).join(', '),
      })),
    completer: (page) => {
      const texte = enTexte(page);
      return { heure: lireHeure(lu(/(\d\d:\d\d) — \d\d:\d\d/, texte)), prix: lirePrix(lu(/— \d\d:\d\d ([\d ,./]+€)/, texte)) };
    },
  },
  {
    nom: 'Le Petit Salon',
    agendas: ['https://www.lpslyon.fr/programmation/'],
    affiches: true,
    lire: (agenda, aujourdhui) =>
      blocs(/<article class="card-event .*?<\/article>/gs, agenda).map((carte) => ({
        page: lu(/href="(https:\/\/www\.lpslyon\.fr\/programmation\/[^"]+)"/, carte),
        nom: enTexte(lu(/<h2[^>]*>(.*?)<\/h2>/s, carte)),
        jour: lireJour(enTexte(lu(/card-event-date-text">(.*?)<\/span>/s, carte)), aujourdhui),
        nuit: true,
        lien: lu(SHOTGUN, carte),
        image: lu(/\ssrc="(https:[^"]+)"/, carte),
        vignette: lu(/(https:[^\s"]+) 300w/, carte),
      })),
    completer: (page) => ({
      heure: lu(/"startDate":\s*"\d{4}-\d\d-\d\dT(\d\d:\d\d)/, page),
      prix: lirePrix(lu(/à partir de ([\d,]+ ?€)/i, enTexte(page))),
    }),
  },
  {
    nom: 'Le Molotov',
    agendas: ['https://lemolotov.com/agenda/'],
    affiches: false,
    // Ils annoncent aussi les dates du Dodu.
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="https:\/\/lemolotov\.com\/events\/[^/"]+\/">\s*<div\s+id="eveCard".*?<\/h1>\s*<h2>.*?<\/h2>/gs, agenda)
        .filter((carte) => /@ Le Molotov/.test(carte))
        .map((carte) => ({
          page: lu(/href="([^"]+)"/, carte),
          nom: enTexte(lu(/<h1>(.*?)<\/h1>/s, carte)),
          jour: lireJour(enTexte(lu(/class="eveDate">(.*?)<\/div>/s, carte)), aujourdhui),
          heure: lireHeure(enTexte(lu(/@ Le Molotov(.*?)<\/h4>/s, carte))),
          style: enTexte(lu(/<\/h1>\s*<h2>(.*?)<\/h2>/s, carte)),
          prix: lirePrix(enTexte(lu(/Prévente:(.*?)<\/h4>/s, carte))),
        })),
  },
  {
    nom: 'Espace Julien',
    agendas: ['https://espace-julien.com/agenda'],
    affiches: false,
    // Les humoristes et les ballets ont leur place dans les spectacles : on ne garde que ce qui dit sa musique.
    lire: (agenda, aujourdhui) =>
      blocs(/<article.*?<\/article>/gs, agenda)
        .map((carte) => ({
          page: `https://espace-julien.com${lu(/href="(\/agenda\/[^"]+)"/, carte)}`,
          nom: enTexte(lu(/aria-label="([^"]+)"/, carte)),
          ...debutDEvenement(carte, aujourdhui),
          style: etiquettes(/<span class="badge .*?<\/span>/gs, carte).join(', '),
        }))
        .filter(({ style }) => style && !AUTRE_CHOSE.test(style)),
  },
  {
    nom: 'Le Bikini',
    agendas: ['https://lebikini.com/programmation'],
    affiches: false,
    // Ils vendent aussi la navette, et des dates dans d'autres salles.
    lire: (agenda) =>
      agenda
        .split('<div class="event-card ')
        .slice(1)
        .filter((carte) => /md:pl-2">\s*Le Bikini\s*</.test(carte) && !/<h3[^>]*>\s*la navette/i.test(carte))
        .map((carte) => {
          const [, page = '', a, m, j] = /href="(\/(\d{4})\/(\d\d)\/(\d\d)\/[^"]+)"/.exec(carte) ?? [];
          return {
            page: page && `https://lebikini.com${page}`,
            nom: enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte)),
            jour: page && `${a}-${m}-${j}`,
            heure: lireHeure(enTexte(lu(/href="\/\d{4}\/[^"]+"><div class="md:mr-1">.*? à (.*?)<\/div>/s, carte))),
            style: enTexte(lu(/capitalize">(.*?)<\/div>/s, carte)),
            prix: lirePrix(enTexte(lu(/>(À partir de [\d,]+\s?€)/, carte))),
          };
        }),
  },
  {
    nom: 'Interference',
    agendas: ['https://www.interference-toulouse.fr/programmation'],
    affiches: true,
    lire: (agenda, aujourdhui) =>
      agenda
        .split(/(?=<a class="[^"]*aspect-square)/)
        .slice(1)
        .map((carte) => {
          const quand = enTexte(lu(/<\/h3>(.*?)<\/span>/s, carte));
          const [genre = '', ...styles] = etiquettes(/<span[^>]*rounded-full[^>]*>.*?<\/span>/gs, carte);
          const image = lu(/src="(https:\/\/static\.interference-toulouse\.fr\/[^"]+)"/, carte);
          return {
            page: `https://www.interference-toulouse.fr${lu(/href="(\/event\/[^"]+)"/, carte)}`,
            nom: enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte)),
            jour: lireJour(quand, aujourdhui),
            heure: lireHeure(quand),
            nuit: genre === 'Club',
            style: styles.join(', '),
            lien: lu(SHOTGUN, carte),
            image,
          };
        })
        .filter(({ style }) => !AUTRE_CHOSE.test(style)),
  },
  {
    nom: 'Le Metronum',
    agendas: ['https://lemetronum.fr/wp-json/tribe/events/v1/events?per_page=50'],
    affiches: false,
    // « 00:00 » : ils n'ont pas dit l'heure.
    lire: (agenda) =>
      (JSON.parse(agenda) as { events: Evenement[] }).events
        .filter(({ title, tags }) => !AUTRE_CHOSE.test([title, ...tags.map(({ name }) => name)].join(' ')))
        .map(({ title, url, start_date }) => ({
          page: url,
          nom: enTexte(title),
          jour: start_date.slice(0, 10),
          heure: start_date.slice(11, 16).replace('00:00', ''),
        })),
  },
  {
    nom: "L'Aéronef",
    agendas: ['https://aeronef.fr/agenda', 'https://aeronef.fr/agenda?page=1'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<a class="agenda--item ')
        .slice(1)
        .filter((carte) => !/Hors les Murs/.test(carte))
        .map((carte) => ({
          page: `https://aeronef.fr${lu(/href="(\/agenda\/[^"]+)"/, carte)}`,
          nom: enTexte(lu(/agenda--title[^>]*>(.*?)<\/div>/s, carte)),
          ...debutDEvenement(carte, aujourdhui),
          genre: etiquettes(/<span class="border .*?<\/span>/gs, carte).join(' '),
        }))
        .filter(({ nom, genre }) => !AUTRE_CHOSE.test(`${nom} ${genre}`)),
  },
  {
    nom: 'Rock School Barbey',
    agendas: ['https://www.rockschool-barbey.com/agenda'],
    affiches: false,
    // « Bertrand Belin - au Pin Galant » : c'est une autre salle.
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="\/agenda\/\d+\/[^"]+" class="calendar-event.*?<\/a>/gs, agenda)
        .map((carte) => ({
          page: `https://www.rockschool-barbey.com${lu(/href="([^"]+)"/, carte)}`,
          nom: enTexte(lu(/<h3>(.*?)<\/h3>/s, carte)),
          jour: lireJour(enTexte(lu(/class="num">(.*?class="month">.*?)<\/div>/s, carte)), aujourdhui),
        }))
        .filter(({ nom }) => !AUTRE_CHOSE.test(nom) && !/ - (?:au|à) /i.test(nom)),
    completer: (page) => {
      const texte = enTexte(page);
      return { heure: lireHeure(lu(/Concert : (\d{1,2}H\d{0,2})/i, texte)), style: lu(/Style\(s\) : (.*?) Tarif/, texte) };
    },
  },
  {
    nom: 'Rockstore',
    agendas: ['https://rockstore.fr/concerts/'],
    affiches: true,
    // L'agenda n'est fait que d'affiches : le jour est dans l'adresse de la page, le nom sur la page.
    lire: (agenda, aujourdhui) =>
      blocs(/href="https:\/\/rockstore\.fr\/[\w-]+-\d{1,2}-[a-z]+-\d{4}\/"/g, agenda).map((lien) => {
        const page = lu(/"(.*)"/, lien);
        const [, nom = '', jour = ''] = /fr\/(.*?)-(\d{1,2}-[a-z]+-\d{4})\/$/.exec(page) ?? [];
        return { page, nom: nom.replaceAll('-', ' '), jour: lireJour(jour.replaceAll('-', ' '), aujourdhui) };
      }),
    completer: (page) => ({
      nom: enTexte(lu(/<h1[^>]*>(.*?)<\/h1>/s, page)),
      heure: lireHeure(lu(/og:description" content="[^"]* à ([^"]*)"/, page)),
      // L'affiche entière pèse un demi-mégaoctet. Le bandeau du site, lui, n'existe pas dans ces largeurs.
      image: deLargeur(page, 682),
    }),
  },
  {
    nom: 'Victoire 2',
    agendas: ['https://www.victoire2.com/programmation/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      agenda
        .split('<div data-elementor-type="loop-item"')
        .slice(1)
        .filter((carte) => /category-concerts/.test(carte) && !/category-annule/.test(carte))
        .map((carte) => ({
          page: lu(/href="(https:\/\/www\.victoire2\.com\/saison_en_cours\/[^"]+)"/, carte),
          nom: enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte)),
          jour: lireJour(enTexte(lu(/^[^>]*>(.*?)<h3/s, carte)), aujourdhui),
        })),
    completer: (page) => ({ heure: lireHeure(lu(/Début du concert ([\d:hH ]+)/, enTexte(page))) }),
  },
];
