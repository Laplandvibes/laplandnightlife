/**
 * Jokaisen sivun yläkuvan esilataus oikeassa koossa (LCP). Aja esirenderöinnin jälkeen ja ennen version-images.mjs:ää.
 *
 * index.html on kaikkien sivujen kuori, joten yksi kiinteä esilataus lataisi etusivun kuvan joka sivulla. Tämä kirjoittaa
 * jokaiseen dist-sivuun sen oman yläkuvan: AVIF, samat leveydet ja sama sizes kuin components/Kuva.tsx antaa.
 * Kuva puuttuu tai sivulta puuttuu yläkuva: rakennus pysähtyy.
 */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const KOOT = JSON.parse(readFileSync('src/data/kuvakoot.json', 'utf8'));
const KIELET = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
const kk = new Date().getMonth() + 1;
const kesa = kk >= 5 && kk <= 7; // sama raja kuin src/data/images.ts isSummerSeason
const KUVAT = {
  '/': kesa ? '/images/drive/summerHero' : '/images/card/city-levi',
  '/cities': '/images/ilta/levi-ilta',
  '/nightclubs': '/images/drive/pillarNightclubs',
  '/aurora-bars': '/images/drive/pillarAuroraBars',
  '/events': '/images/drive/pillarEvents',
  '/new-year': '/images/drive/eventNewYear',
  '/photography': '/images/drive/pillarPhotography',
  '/summer-nights': '/images/drive/summerJuhannus',
  '/tips': '/images/ilta/rovaniemi-taksi',
};
const cities = readFileSync('src/data/cities.ts', 'utf8');
for (const m of cities.matchAll(/slug: '([a-z-]+)'[\s\S]*?img: '([^']+)\.webp'/g)) KUVAT[`/city/${m[1]}`] = m[2];
const ILMAN = new Set(['/privacy', '/terms', '/cookie-policy']);

const virheet = [];
let sivuja = 0;
for (const { path } of JSON.parse(readFileSync('scripts/routes.json', 'utf8'))) {
  const kuva = KUVAT[path];
  if (!kuva) { if (!ILMAN.has(path)) virheet.push(`${path}: yläkuva puuttuu`); continue; }
  const koko = KOOT[kuva];
  if (!koko || !existsSync(join('dist', `${kuva}-${koko.l[0]}.avif`))) { virheet.push(`${path}: ${kuva} ei ole kuvakoot.jsonissa tai levyllä`); continue; }
  const srcset = koko.l.map((w) => `${kuva}-${w}.avif ${w}w`).join(', ');
  const sizes = path === '/' ? '100vw' : '(min-width: 1024px) 790px, 100vw';
  const tagi = `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="${srcset}" imagesizes="${sizes}" />`;
  for (const k of KIELET) {
    const p = join('dist', k, path, 'index.html');
    if (!existsSync(p)) { virheet.push(`${p} puuttuu`); continue; }
    const html = readFileSync(p, 'utf8');
    if (html.includes('imagesrcset=')) continue;
    writeFileSync(p, html.replace(/<meta name="viewport"[^>]*>/i, (v) => `${v}\n    ${tagi}`));
    sivuja++;
  }
}
if (virheet.length) { console.error(`[yläkuvat] ${virheet.length} virhettä:\n  ${virheet.join('\n  ')}`); process.exit(1); }
console.log(`[yläkuvat] esilataus ${sivuja} sivulla`);
