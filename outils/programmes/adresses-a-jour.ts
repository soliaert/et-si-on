/**
 * Réécrit l'adresse et les photos des clubs dans les programmes déjà publiés, sans relire aucun site.
 *
 *     node outils/programmes/adresses-a-jour.ts <dossier>
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { dejaEcrites, ecrireLaVille } from './fichier.ts';
import { CLUBS } from './tous.ts';
import { fichierDeLaVille } from './villes.ts';

const [dossier = ''] = process.argv.slice(2);
for (const [ville, clubs] of Map.groupBy(CLUBS, ({ lieu }) => lieu.ville))
  if (existsSync(join(dossier, fichierDeLaVille(ville)))) ecrireLaVille(dossier, ville, clubs, dejaEcrites(dossier, ville));
