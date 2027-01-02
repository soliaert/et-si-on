/**
 * Les clubs qui écrivent leur programme sur leur propre site, et comment le lire.
 * Vérifiés le 31 décembre 2026 : leur robots.txt l'accepte. On ne garde que des faits (nom, jour, heure, prix) et des liens.
 * `affiches` : leurs mentions légales n'interdisent pas de montrer leurs images. Sinon, l'app met un dessin à elle.
 */

import { SITES_DE_LONDRES } from './clubs-de-londres.ts';
import { SITES_DES_VILLES } from './clubs-des-villes.ts';
import { blocs, enTexte, lireHeure, lireJour, lirePrix, lu } from './page.ts';

/** Ce que dit l'agenda d'un club. Le reste se lit sur la page de la soirée. */
export interface Annonce {
  page: string;
  nom: string;
  jour: string;
  heure?: string;
  /** Une nuit en club, sinon un concert. Sans réponse, l'heure le dira. */
  nuit?: boolean | undefined;
  style?: string;
  prix?: number | null;
  lien?: string;
  image?: string;
  vignette?: string;
}
export interface SiteDeClub {
  nom: string;
  agendas: readonly string[];
  lire: (agenda: string, aujourdhui: string) => Annonce[];
  /** Ce que la page d'une soirée ajoute, ou rien si elle contredit l'agenda. Absent : l'agenda dit déjà tout. */
  completer?: (page: string, annonce: Annonce, aujourdhui: string) => Partial<Annonce> | null;
  affiches: boolean;
  /** Le temps que leur site demande entre deux pages, en secondes. */
  pause?: number;
}

/** « https://… 300w, https://… 1024w » : celle de cette largeur. */
const deLargeur = (html: string, largeur: number): string => lu(new RegExp(`(https://[^\\s"']+) ${largeur}w`), html);
/** Beaucoup de sites décrivent la soirée pour les moteurs de recherche. */
const heureDecrite = (page: string): string => lu(/"startDate":\s*"\d{4}-\d\d-\d\dT(\d\d:\d\d)/, page);

const SITES_DE_PARIS: readonly SiteDeClub[] = [
  {
    nom: 'Mia Mao',
    agendas: ['https://www.miamao.fr/agenda/'],
    affiches: true,
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="https:\/\/www\.miamao\.fr\/show\/[^"]+" class="c-event_card.*?<\/a>/gs, agenda).map((carte) => {
        // Leur affiche entière pèse plus d'un mégaoctet : on montre la plus petite qu'ils aient.
        const image = lu(/<img[^>]* src="(https:[^"]+)"/, carte)
          .replace('-768x960.', '-480x600.')
          .replace('-720x960.', '-450x600.');
        const nom = enTexte(lu(/c-card_title[^>]*>(.*?)<\/(?:span|h\d|div)>/s, carte));
        return { page: lu(/href="([^"]+)"/, carte), nom, jour: lireJour(enTexte(carte), aujourdhui), nuit: true, image };
      }),
    completer: (page) => ({
      nom: enTexte(lu(/class="c-record_title[^>]*>(.*?)<\/span>/s, page)),
      heure: lireHeure(lu(/class="c-date">[^<]*?—([^<]*)</, page.replaceAll('&nbsp;', ' '))),
      prix: lirePrix(enTexte(lu(/<span>\s*(PR[ÉE]VENTE.*?)<\/span>/su, page))),
    }),
  },
  {
    nom: 'La Machine du Moulin Rouge',
    agendas: ['https://www.lamachinedumoulinrouge.com/agenda/'],
    affiches: true,
    // Le cabaret, les ateliers et les rencontres n'en sont pas. Leur site écrit l'heure de Paris, suivie à tort de « +00:00 ».
    lire: (agenda) =>
      blocs(/<article class="evenement-item[^"]*typevt-(?:club|concert)\b.*?<\/article>/gs, agenda).map((article) => ({
        page: lu(/href="(https:\/\/www\.lamachinedumoulinrouge\.com\/[^"]+)"/, article),
        nom: enTexte(lu(/class="titevtagenda">(.*?)<\/h2>/s, article)),
        jour: lu(/datetime="(\d{4}-\d\d-\d\d)T/, article),
        heure: lu(/datetime="[^"]*T(\d\d:\d\d)/, article),
        nuit: /typevt-club\b/.test(article),
        image: lu(/<img[^>]* src="(https:[^"]+)"/, article),
        vignette: deLargeur(article, 400),
      })),
  },
  {
    nom: 'La Java',
    agendas: ['https://www.la-java.fr/programmation'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a class="event-card.*?<\/a>/gs, agenda).map((carte) => {
        const lien = lu(/href="(https:\/\/shotgun\.live[^"]+)"/, carte);
        const quand = enTexte(lu(/<\/h3><p[^>]*>(.*?)<\/p>/s, carte));
        const nom = enTexte(lu(/<h3[^>]*>(.*?)<\/h3>/s, carte));
        return { page: lien, lien, nom, jour: lireJour(quand, aujourdhui), heure: lireHeure(quand), nuit: />Club<\/span>/.test(carte) };
      }),
  },
  {
    nom: 'Badaboum',
    agendas: ['https://badaboum.paris/agenda/'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="https:\/\/badaboum\.paris\/evenement\/[^"]+" class="elem-agenda.*?<\/a>/gs, agenda).map((carte) => ({
        page: lu(/href="([^"]+)"/, carte),
        nom: enTexte(lu(/<h2>(.*?)<\/h2>/s, carte)).replace(/^concert\s*[–:-]\s*/i, ''),
        jour: lireJour(enTexte(lu(/class="date"[^>]*>(.*?)<\/span>/s, carte)), aujourdhui),
      })),
    completer: (page) => ({ heure: heureDecrite(page) }),
  },
  {
    nom: 'Virage',
    agendas: ['https://www.virage17.paris/agenda/'],
    // Leurs images sont chez Shotgun, pas chez eux.
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="https:\/\/www\.virage17\.paris\/evenement\/[^"]+" class="elem-agenda.*?<\/a>/gs, agenda)
        .map((carte) => ({
          page: lu(/href="([^"]+)"/, carte),
          nom: enTexte(lu(/<h2>(.*?)<\/h2>/s, carte)),
          jour: lireJour(enTexte(lu(/class="date">\s*(<span>.*?<\/span>)/s, carte)), aujourdhui),
        }))
        .filter(({ nom }) => !/\bpass\b.*\bjours\b/i.test(nom)),
    completer: (page) => ({ heure: heureDecrite(page) }),
  },
  {
    nom: 'Glazart',
    agendas: ['https://www.glazart.com/agenda-concerts/'],
    affiches: true,
    // « 28.01.27 – Concert : Fake Names », « 09.01.27 AFTER O'CLOCK : ISA » : tout est dans le titre.
    lire: (agenda, aujourdhui) =>
      blocs(/<div class="portfolio-item portfolio-item-type.*?<h3>.*?<\/h3>/gs, agenda).map((carte) => {
        const titre = enTexte(lu(/<h3>(.*?)<\/h3>/s, carte));
        const matin = /\bafter\b/i.test(titre);
        return {
          page: lu(/href="([^"]+)"/, carte),
          nom: titre.replace(/^[\d.]+\s*(?:[–-]\s*concert\s*:\s*)?/i, ''),
          jour: lireJour(titre, aujourdhui),
          nuit: matin,
          ...(matin && { heure: '06:00' }),
          image: deLargeur(carte, 768) || deLargeur(carte, 300),
          vignette: deLargeur(carte, 300),
        };
      }),
    completer: (page) => {
      const texte = enTexte(page);
      return { heure: lireHeure(lu(/ouverture[^\d]{0,20}(\d{1,2} ?h ?\d{0,2})/i, texte)), prix: lirePrix(lu(/(\d+ ?€) en pr/i, texte)) };
    },
  },
  {
    nom: 'Les Étoiles',
    agendas: ['https://www.etoiles.paris/agenda/', 'https://www.etoiles.paris/agenda/page/2/'],
    affiches: false,
    pause: 10,
    lire: (agenda, aujourdhui) =>
      blocs(/<a class="component-card-event.*?<\/a>/gs, agenda).map((carte) => {
        const [quand = '', heure = ''] = blocs(/class="ts-label">[^<]*/g, carte).map((b) => b.split('>')[1] ?? '');
        return {
          page: lu(/href="([^"]+)"/, carte),
          nom: enTexte(lu(/component__title">(.*?)<\/h3>/s, carte)),
          jour: lireJour(quand, aujourdhui),
          heure: lireHeure(heure),
          nuit: /<span>Club<\/span>/.test(carte),
        };
      }),
  },
  {
    nom: 'Gibus',
    agendas: ['https://gibusclub.fr/agenda'],
    affiches: true,
    // L'année n'est que dans l'adresse de la page : « fierce-080127 ».
    lire: (agenda) =>
      blocs(/<article id="post-.*?<\/article>/gs, agenda).map((article) => {
        const page = lu(/href="(https:\/\/gibusclub\.fr\/[^"]+-\d{6})"/, article);
        const [, j, m, a] = /(\d\d)(\d\d)(\d\d)$/.exec(page) ?? [];
        const nom = enTexte(lu(/<h3 class="title">(.*?)<\/h3>/s, article)).replace(/\s*(?:@\s*gibus|\/\/).*$/i, '');
        return {
          page,
          nom,
          jour: a ? `20${a}-${m}-${j}` : '',
          nuit: true,
          image: deLargeur(article, 900),
          vignette: deLargeur(article, 400),
        };
      }),
    completer: (page) => ({ heure: lireHeure(lu(/🕛([^—–📍]*)/u, enTexte(page))) }),
  },
  {
    nom: 'Le Trabendo',
    agendas: ['https://www.letrabendo.net/programmation'],
    affiches: false,
    lire: (agenda, aujourdhui) =>
      blocs(/<a href="https:\/\/www\.letrabendo\.net\/programmation\/[^"]+" class="link-act event.*?<\/a>/gs, agenda).map((carte) => ({
        page: lu(/href="([^"]+)"/, carte),
        nom: enTexte(lu(/name-event[^>]*>(.*?)<\/h3>/s, carte)),
        jour: lireJour(enTexte(lu(/date-event">(.*?)<\/h2>/s, carte)), aujourdhui),
        nuit: /pastille club/.test(carte),
        style: enTexte(lu(/class="style">(.*?)<\/h5>/s, carte)),
      })),
    completer: (page) => ({ heure: lireHeure(lu(/ouverture des portes([^A-Za-z]{0,20})/i, enTexte(page))) }),
  },
  {
    nom: 'La Bellevilloise',
    agendas: ['https://www.labellevilloise.com/agenda/'],
    // Un à trois mégaoctets chacune : trop pour un téléphone.
    affiches: false,
    // Les brunchs, les bals et les repas en musique de la Halle ont leur place ailleurs.
    lire: (agenda, aujourdhui) =>
      blocs(/<article\s+class="c-tile".*?<\/article>/gs, agenda)
        .filter((carte) => /c-tile_tag -(?:concert|clubbing|soiree|festival)"/.test(carte))
        .map((carte) => ({
          page: lu(/href="([^"]+)" class="c-link"/, carte),
          nom: enTexte(lu(/c-tile_title">(.*?)<\/span>/s, carte)),
          jour: lireJour(enTexte(lu(/c-tile_date">(.*?)<\/span>/s, carte)), aujourdhui),
          ...(/-clubbing"/.test(carte) && { nuit: true }),
        })),
    completer: (page) => ({ heure: lireHeure(lu(/(\d{1,2}h\d{0,2}) à \d{1,2}h/, enTexte(page))) }),
  },
];
export const SITES: readonly SiteDeClub[] = [...SITES_DE_PARIS, ...SITES_DES_VILLES, ...SITES_DE_LONDRES];
