/** Le fichier de chaque ville, son heure, et sa façon d'écrire une date. */
import type { Endroit } from './dates-partout.ts';

/** « La Nouvelle-Orléans » : `la-nouvelle-orleans.json`. L'app calcule le même nom (`fonctions/soirees/programmes.ts`). */
const nomDeFichier = (ville: string): string =>
  ville
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-');
export const fichierDeLaVille = (ville: string): string => `${nomDeFichier(ville)}.json`;

const EUROPE: Readonly<Record<string, string>> = {
  londres: 'London',
  dublin: 'Dublin',
  lisbonne: 'Lisbon',
  porto: 'Lisbon',
  athenes: 'Athens',
  santorin: 'Athens',
  mykonos: 'Athens',
  istanbul: 'Istanbul',
  bucarest: 'Bucharest',
  helsinki: 'Helsinki',
  riga: 'Riga',
  sofia: 'Sofia',
  tallinn: 'Tallinn',
  vilnius: 'Vilnius',
};
const AMERIQUE: Readonly<Record<string, string>> = {
  boston: 'New_York',
  miami: 'New_York',
  'new-york': 'New_York',
  washington: 'New_York',
  chicago: 'Chicago',
  'nouvelle-orleans': 'Chicago',
  'las-vegas': 'Los_Angeles',
  'los-angeles': 'Los_Angeles',
  'san-francisco': 'Los_Angeles',
};
export const endroitDe = (ville: string): Endroit => {
  const nom = nomDeFichier(ville).replace(/^la-(?=nouvelle)/, '');
  const americaine = AMERIQUE[nom];
  return { fuseau: americaine ? `America/${americaine}` : `Europe/${EUROPE[nom] ?? 'Paris'}`, americain: americaine !== undefined };
};
/** Celles dont aucun club ne se laisse lire ont quand même leur fichier, vide : l'app le demande sans se poser de question. */
export const SANS_PROGRAMME: readonly string[] = [
  'Alpes',
  'Belgrade',
  'Bratislava',
  'Bruxelles',
  'Cannes',
  'Chisinau',
  'Corse',
  'Deauville',
  'Dubrovnik',
  'Istanbul',
  'La Valette',
  'Ljubljana',
  'Mykonos',
  'Nice',
  'Nicosie',
  'Pays basque',
  'Podgorica',
  'Pristina',
  'Reykjavik',
  'Riga',
  'Saint-Tropez',
  'Santorin',
  'Sarajevo',
  'Sardaigne',
  'Skopje',
  'Sofia',
  'Tirana',
  'Zagreb',
];
