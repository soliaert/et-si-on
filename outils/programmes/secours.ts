/**
 * Une fois par jour, dans le dépôt du site (`programmes.yml`) : copie à côté de l'app ce qu'elle demande à OpenAgenda, à la Ville de Paris
 * et à la carte ouverte. Si l'un d'eux nous coupe l'accès, l'app lit sa dernière copie. Leurs licences le permettent, en les nommant :
 * Licence Ouverte pour OpenAgenda, ODbL pour les deux autres.
 *
 *     node outils/programmes/secours.ts <dossier des programmes>        écrit dans son sous-dossier `secours/`
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ACopier } from './a-copier.ts';

type Lignes = readonly Record<string, unknown>[];
/** Comme l'app : le service rend cent lignes au plus. Moins, c'est la dernière page. */
const PAR_PAGE = 100;
const PAUSE = 250;
/** Quelques copies à la fois : bien moins qu'un seul téléphone qui ouvre l'app. */
const ENSEMBLE = 4;

async function demander(adresse: string): Promise<Lignes> {
  const reponse = await fetch(adresse, { signal: AbortSignal.timeout(30_000), headers: { 'User-Agent': 'copie-de-secours/1.0' } });
  if (!reponse.ok) throw new Error(`${new URL(adresse).host} : ${reponse.status}`);
  const lu = (await reponse.json()) as { results?: Lignes };
  if (!Array.isArray(lu.results)) throw new Error(`${new URL(adresse).host} : réponse illisible`);
  return lu.results;
}
async function toutLire(adresses: readonly string[]): Promise<Lignes> {
  const lignes: Record<string, unknown>[] = [];
  for (const adresse of adresses) {
    const lues = await demander(adresse);
    lignes.push(...lues);
    await new Promise((finir) => setTimeout(finir, PAUSE));
    if (/[?&]offset=/.test(adresse) && lues.length < PAR_PAGE) break;
  }
  return lignes;
}
/** Une ligne par fiche, toujours dans le même ordre : d'un jour à l'autre, peu de lignes changent. */
const enTexte = (lignes: Lignes): string =>
  `{"results":[\n${lignes
    .map((ligne) => JSON.stringify(ligne))
    .sort()
    .join(',\n')}\n]}\n`;

/** Une panne, ou une réponse soudain vide, ne remplace jamais ce qu'on avait. */
export async function copier({ copie, adresses }: ACopier, dossier: string): Promise<void> {
  const fichier = join(dossier, `${copie}.json`);
  const lignes = await toutLire(adresses);
  if (lignes.length || !existsSync(fichier)) writeFileSync(fichier, enTexte(lignes));
  console.log(`${copie} : ${lignes.length} lignes`);
}
if (import.meta.main) {
  const [programmes = ''] = process.argv.slice(2);
  if (!programmes) throw new Error('Donne le dossier des programmes.');
  const dossier = join(programmes, 'secours');
  mkdirSync(dossier, { recursive: true });
  const copies = JSON.parse(readFileSync(new URL('demandes.json', import.meta.url), 'utf8')) as ACopier[];
  const reste = copies.values();
  const unParUn = async (): Promise<void> => {
    for (const aCopier of reste)
      await copier(aCopier, dossier).catch((erreur: unknown) => console.log(`::warning::${aCopier.copie} : ${erreur}`));
  };
  await Promise.all(Array.from({ length: ENSEMBLE }, unParUn));
  // Ce que l'app ne demande plus.
  const utiles = new Set(copies.map(({ copie }) => `${copie}.json`));
  for (const fichier of readdirSync(dossier)) if (!utiles.has(fichier)) rmSync(join(dossier, fichier));
}
