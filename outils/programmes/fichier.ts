/** Le fichier d'une ville, que l'app lit : ses clubs, où ils sont, les photos de leur salle, puis leurs soirées. */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { abreger, deplier, type SoireeDeClub } from './lire.ts';
import type { ClubLu } from './tous.ts';
import { fichierDeLaVille } from './villes.ts';

/** `credit` : l'auteur et la licence d'une photo libre. Sinon, elle vient du site du club, à `page`. */
interface PhotoDeClub {
  image: string;
  page: string;
  credit?: string;
}
/** Écrit par `outils/villes/clubs.py`. */
const PHOTOS = JSON.parse(readFileSync(new URL('photos.json', import.meta.url), 'utf8')) as Readonly<
  Record<string, readonly PhotoDeClub[]>
>;

export function dejaEcrites(dossier: string, ville: string): SoireeDeClub[] {
  const fichier = join(dossier, fichierDeLaVille(ville));
  return existsSync(fichier) ? deplier(JSON.parse(readFileSync(fichier, 'utf8'))) : [];
}
export function ecrireLaVille(dossier: string, ville: string, clubs: readonly ClubLu[], soirees: readonly SoireeDeClub[]): void {
  const adresses = Object.fromEntries(
    clubs.map(({ site: { nom }, lieu: { lieu, styles } }) => [
      nom,
      { lieu, ...(styles && { styles }), ...(PHOTOS[nom] && { photos: PHOTOS[nom] }) },
    ]),
  );
  writeFileSync(
    join(dossier, fichierDeLaVille(ville)),
    `{"clubs":${JSON.stringify(adresses)},\n"soirees":[\n${soirees.map((s) => JSON.stringify(abreger(s))).join(',\n')}\n]}\n`,
  );
}
