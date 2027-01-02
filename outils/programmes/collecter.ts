/**
 * Une fois par jour, dans le dépôt du site (`programmes.yml`) : relit le programme des clubs et l'écrit à côté de l'app, un fichier par ville.
 *
 *     node outils/programmes/collecter.ts <dossier> [ville]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { ADRESSES, type Lieu } from './adresses.ts';
import { type Annonce, SITES, type SiteDeClub } from './clubs.ts';
import { abreger, deplier, ecrireSoiree, mettreAJour, type SoireeDeClub } from './lire.ts';
import { siteCommun } from './site-partout.ts';
import { SITES_PARTOUT } from './sites-partout.ts';
import { fichierDeLaVille, SANS_PROGRAMME } from './villes.ts';

const [dossier = '', seule] = process.argv.slice(2);
if (!dossier) throw new Error('Donne le dossier où écrire.');
mkdirSync(dossier, { recursive: true });
const aujourdhui = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
const attendre = (secondes: number): Promise<void> => new Promise((finir) => setTimeout(finir, secondes * 1000));

async function ouvrir(page: string): Promise<string> {
  const reponse = await fetch(page, { signal: AbortSignal.timeout(20_000), headers: { 'User-Agent': 'programmes-des-clubs/1.0' } });
  if (!reponse.ok) throw new Error(`${page} : ${reponse.status}`);
  return reponse.text();
}
/** Chaque page est rouverte une fois par semaine : une soirée peut être déplacée. */
const aRevoir = (page: string): boolean =>
  [...page].reduce((total, lettre) => (total * 31 + lettre.charCodeAt(0)) % 997, 7) % 7 ===
  Math.floor(Date.parse(aujourdhui) / 86_400_000) % 7;
/** Un site très lent attendra demain pour ses dernières soirées. */
const PATIENCE = 120_000;
/** Une page à la fois, et presque seulement celles qu'on n'a jamais ouvertes : on reste léger pour leur site. */
async function lireLeSite(site: SiteDeClub, avant: readonly SoireeDeClub[]): Promise<SoireeDeClub[]> {
  const debut = Date.now();
  const pages: string[] = [];
  for (const [rang, adresse] of site.agendas.entries()) {
    if (rang) await attendre(site.pause ?? 1);
    pages.push(await ouvrir(adresse));
  }
  const agenda = pages.join('\n');
  const soirees = new Map<string, SoireeDeClub>();
  const connueDe = ({ page, jour }: Annonce): SoireeDeClub | undefined =>
    avant.find((s) => s.club === site.nom && s.page === page && (s.jour === jour || (s.vue === jour && s.jour >= aujourdhui)) && s.heure);
  for (const annonce of site.lire(agenda, aujourdhui)) {
    if (!annonce.page || annonce.jour < aujourdhui || soirees.has(annonce.page)) continue;
    const connue = aRevoir(annonce.page) ? undefined : connueDe(annonce);
    let page = '';
    if (!connue && Date.now() - debut > PATIENCE) continue;
    if (site.completer && !connue) {
      await attendre(site.pause ?? 0.3);
      page = await ouvrir(annonce.page).catch(() => '');
    }
    const soiree = connue ?? ecrireSoiree(site, annonce, page, agenda, aujourdhui);
    if (soiree && soiree.jour >= aujourdhui) soirees.set(annonce.page, soiree);
  }
  return sansRedite([...soirees.values()]);
}
/** La même soirée a parfois deux pages, dont une qui ne dit pas l'heure. */
const sansRedite = (soirees: readonly SoireeDeClub[]): SoireeDeClub[] =>
  soirees.filter((s) => s.heure || !soirees.some((autre) => autre.heure && autre.jour === s.jour && memesMots(s.nom, autre.nom)));
const mots = (nom: string): string[] => nom.toLowerCase().match(/[\p{L}\p{N}]{3,}/gu) ?? [];
const memesMots = (a: string, b: string): boolean => mots(a).some((mot) => mots(b).includes(mot));

const clubs: readonly { site: SiteDeClub; lieu: Lieu }[] = [
  ...SITES.flatMap((site) => {
    const lieu = ADRESSES[site.nom];
    return lieu ? [{ site, lieu }] : [];
  }),
  ...SITES_PARTOUT.map((club) => ({ site: siteCommun(club), lieu: club })),
].filter(({ lieu }) => !seule || lieu.ville === seule);

async function lireLaVille(ville: string, lesSiens: typeof clubs): Promise<void> {
  const fichier = join(dossier, fichierDeLaVille(ville));
  const avant = existsSync(fichier) ? deplier(JSON.parse(readFileSync(fichier, 'utf8'))) : [];
  const lues = await Promise.all(
    lesSiens.map(async ({ site }) => {
      const soirees = await lireLeSite(site, avant).catch((erreur: unknown) => {
        console.log(`::warning::${site.nom} : ${String(erreur)}`);
        return [];
      });
      console.log(soirees.length ? `${ville}, ${site.nom} : ${soirees.length} soirées` : `::warning::${ville}, ${site.nom} : rien de lu`);
      return [site.nom, soirees] as const;
    }),
  );
  const soirees = mettreAJour(avant, Object.fromEntries(lues), aujourdhui);
  const adresses = Object.fromEntries(
    lesSiens.map(({ site, lieu }) => [site.nom, { lieu: lieu.lieu, ...(lieu.styles && { styles: lieu.styles }) }]),
  );
  writeFileSync(
    fichier,
    `{"clubs":${JSON.stringify(adresses)},\n"soirees":[\n${soirees.map((s) => JSON.stringify(abreger(s))).join(',\n')}\n]}\n`,
  );
}
await Promise.all([...Map.groupBy(clubs, ({ lieu }) => lieu.ville)].map(([ville, lesSiens]) => lireLaVille(ville, lesSiens)));

for (const ville of SANS_PROGRAMME) writeFileSync(join(dossier, fichierDeLaVille(ville)), '{"clubs":{},"soirees":[]}\n');

// Les téléphones qui ont encore l'app d'avant lisent un seul fichier, où sont les clubs qu'elle connaît.
if (!seule) {
  const connus = new Set(SITES.map(({ nom }) => nom));
  const villes = new Set(clubs.filter(({ site }) => connus.has(site.nom)).map(({ lieu }) => lieu.ville));
  const toutes = [...villes].flatMap((v) => deplier(JSON.parse(readFileSync(join(dossier, fichierDeLaVille(v)), 'utf8'))));
  const soirees = toutes.filter(({ club }) => connus.has(club)).map(({ vue: _, ...s }) => s);
  writeFileSync(join(dossier, 'soirees.json'), `${JSON.stringify(soirees, null, 1)}\n`);
}
