// Change l'adresse du site partout : node scripts/changer-domaine.mjs https://www.exemple.fr
import { readFileSync, writeFileSync } from 'node:fs';
const nouvelle = new URL(process.argv[2]).origin;
const fichier = (f) => new URL('../public/' + f, import.meta.url);
const actuelle = /rel="canonical" href="(https:\/\/[^/"]+)/.exec(readFileSync(fichier('index.html'), 'utf8'))[1];
for (const f of ['index.html', 'robots.txt', 'sitemap.xml']) {
  const t = readFileSync(fichier(f), 'utf8');
  writeFileSync(fichier(f), t.replaceAll(actuelle, nouvelle));
  console.log(f, ':', t.split(actuelle).length - 1, 'remplacement(s)');
}
