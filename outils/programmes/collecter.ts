/**
 * Une fois par jour, dans le dépôt du site (`programmes.yml`) : relit le programme des clubs et l'écrit à côté de l'app.
 *
 *     node outils/programmes/collecter.ts <fichier>
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { SITES, type SiteDeClub } from './clubs.ts';
import { ecrireSoiree, mettreAJour, type SoireeDeClub } from './lire.ts';

const fichier = process.argv[2];
if (!fichier) throw new Error('Donne le fichier à écrire.');
const aujourdhui = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Paris' });
const avant: SoireeDeClub[] = existsSync(fichier) ? (JSON.parse(readFileSync(fichier, 'utf8')) as SoireeDeClub[]) : [];
const attendre = (secondes: number): Promise<void> => new Promise((finir) => setTimeout(finir, secondes * 1000));

async function ouvrir(page: string): Promise<string> {
  const reponse = await fetch(page, { signal: AbortSignal.timeout(20_000), headers: { 'User-Agent': 'programmes-des-clubs/1.0' } });
  if (!reponse.ok) throw new Error(`${page} : ${reponse.status}`);
  return reponse.text();
}
/** Une page à la fois, et seulement celles qu'on n'a jamais ouvertes : on reste léger pour leur site. */
async function lireLeSite(site: SiteDeClub): Promise<SoireeDeClub[]> {
  const pages: string[] = [];
  for (const [rang, adresse] of site.agendas.entries()) {
    if (rang) await attendre(site.pause ?? 1);
    pages.push(await ouvrir(adresse));
  }
  const agenda = pages.join('\n');
  const soirees = new Map<string, SoireeDeClub>();
  for (const annonce of site.lire(agenda, aujourdhui)) {
    if (!annonce.page || annonce.jour < aujourdhui || soirees.has(annonce.page)) continue;
    const connue = avant.find((s) => s.page === annonce.page && s.jour === annonce.jour && s.heure);
    let page = '';
    if (site.completer && !connue) {
      await attendre(site.pause ?? 0.3);
      page = await ouvrir(annonce.page).catch(() => '');
    }
    const soiree = connue ?? ecrireSoiree(site, annonce, page, agenda);
    if (soiree) soirees.set(annonce.page, soiree);
  }
  return [...soirees.values()];
}

const lues = Object.fromEntries(
  await Promise.all(
    SITES.map(async (site) => {
      const soirees = await lireLeSite(site).catch((erreur: unknown) => {
        console.log(`::warning::${site.nom} : ${String(erreur)}`);
        return [];
      });
      console.log(`${site.nom} : ${soirees.length} soirées`);
      if (!soirees.length) console.log(`::warning::${site.nom} : rien de lu, on garde ce qu'on savait.`);
      return [site.nom, soirees] as const;
    }),
  ),
);
mkdirSync(dirname(fichier), { recursive: true });
writeFileSync(fichier, `${JSON.stringify(mettreAJour(avant, lues, aujourdhui), null, 1)}\n`);
