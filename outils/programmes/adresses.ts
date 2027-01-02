/** Où sont les clubs dont on lit le programme un par un. Les autres disent leur adresse dans `sites-partout.ts`. */

/** Les musiques de l'app (`src/fonctions/soirees/musiques.ts`). */
export type Musique = 'electro' | 'hipHop' | 'rock' | 'jazz' | 'latino';
export interface Lieu {
  /** Comme dans `grandes-villes.ts`. */
  ville: string;
  lieu: string;
  /** Ce qu'on y joue toujours. */
  styles?: readonly Musique[];
}
export const ADRESSES: Readonly<Record<string, Lieu>> = {
  Badaboum: { ville: 'Paris', lieu: '2 bis rue des Taillandiers, 75011 Paris' },
  Gibus: { ville: 'Paris', lieu: '18 rue du Faubourg du Temple, 75011 Paris' },
  Glazart: { ville: 'Paris', lieu: '7 avenue de la Porte de la Villette, 75019 Paris' },
  'La Bellevilloise': { ville: 'Paris', lieu: '19 rue Boyer, 75020 Paris' },
  'La Java': { ville: 'Paris', lieu: '105 rue du Faubourg du Temple, 75010 Paris' },
  'La Machine du Moulin Rouge': { ville: 'Paris', lieu: '90 boulevard de Clichy, 75018 Paris' },
  'Le Trabendo': { ville: 'Paris', lieu: '211 avenue Jean Jaurès, 75019 Paris' },
  'Les Étoiles': { ville: 'Paris', lieu: "61 rue du Château d'Eau, 75010 Paris" },
  'Mia Mao': { ville: 'Paris', lieu: '2 rue de la Clôture, 75019 Paris', styles: ['electro'] },
  Virage: { ville: 'Paris', lieu: '26 rue Hélène et François Missoffe, 75017 Paris', styles: ['electro'] },
  'Rock School Barbey': { ville: 'Bordeaux', lieu: '18 cours Barbey, 33800 Bordeaux' },
  "L'Aéronef": { ville: 'Lille', lieu: '168 avenue Willy Brandt, 59777 Lille' },
  'Le Petit Salon': { ville: 'Lyon', lieu: '3 rue de Cronstadt, 69007 Lyon', styles: ['electro'] },
  'Le Sucre': { ville: 'Lyon', lieu: '50 quai Rambaud, 69002 Lyon' },
  'Espace Julien': { ville: 'Marseille', lieu: '39 cours Julien, 13006 Marseille' },
  'Le Molotov': { ville: 'Marseille', lieu: '3 place Paul Cézanne, 13006 Marseille' },
  Rockstore: { ville: 'Montpellier', lieu: '20 rue de Verdun, 34000 Montpellier' },
  'Victoire 2': { ville: 'Montpellier', lieu: '2 rue Théophraste Renaudot, 34430 Saint-Jean-de-Védas' },
  'Le Ferrailleur': { ville: 'Nantes', lieu: '21 quai des Antilles, 44200 Nantes' },
  Macadam: { ville: 'Nantes', lieu: '17 rue Jules Launey, 44100 Nantes', styles: ['electro'] },
  Warehouse: { ville: 'Nantes', lieu: '21 quai des Antilles, 44200 Nantes' },
  'La Laiterie': { ville: 'Strasbourg', lieu: '17 rue du Hohwald, 67000 Strasbourg' },
  Interference: { ville: 'Toulouse', lieu: '56 route de Lavaur, 31130 Balma' },
  'Le Bikini': { ville: 'Toulouse', lieu: 'Rue Théodore Monod, 31520 Ramonville-Saint-Agne' },
  'Le Metronum': { ville: 'Toulouse', lieu: '2 rond-point Madame de Mondonville, 31200 Toulouse' },
  'Cafe OTO': { ville: 'Londres', lieu: '18-22 Ashwin Street, London E8 3DL' },
  E1: { ville: 'Londres', lieu: '110 Pennington Street, London E1W 2BB', styles: ['electro'] },
  Egg: { ville: 'Londres', lieu: '200 York Way, London N7 9AX', styles: ['electro'] },
  fabric: { ville: 'Londres', lieu: '77a Charterhouse Street, London EC1M 6HJ', styles: ['electro'] },
  KOKO: { ville: 'Londres', lieu: '1a Camden High Street, London NW1 7JE' },
  Phonox: { ville: 'Londres', lieu: '418 Brixton Road, London SW9 7AY', styles: ['electro'] },
  Scala: { ville: 'Londres', lieu: '275 Pentonville Road, London N1 9NL' },
  'The Jago': { ville: 'Londres', lieu: '440 Kingsland Road, London E8 4AA' },
  'The Social': { ville: 'Londres', lieu: '5 Little Portland Street, London W1W 7JD' },
  'Village Underground': { ville: 'Londres', lieu: '54 Holywell Lane, London EC2A 3PQ' },
  XOYO: { ville: 'Londres', lieu: '32-37 Cowper Street, London EC2A 4AP', styles: ['electro'] },
};
