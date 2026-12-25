/**
 * Jokaisen sivun yläkuvan ja sivun oman koodin esilataus (LCP). Aja esirenderöinnin jälkeen ja ennen version-images.mjs:ää.
 *
 * index.html on kaikkien sivujen kuori, joten yksi kiinteä esilataus lataisi etusivun kuvan joka sivulla. Tämä kirjoittaa
 * jokaiseen dist-sivuun sen oman yläkuvan: AVIF, samat leveydet ja sama sizes kuin components/Kuva.tsx antaa.
 *
 * Sivun koodi, kielen tekstit ja niiden osat latautuvat samaan aikaan pääpaketin kanssa eikä vasta sen jälkeen: ilman tätä
 * selain haki ne kahdessa peräkkäisessä vaiheessa (etusivun otsikko näkyi 3,7–4,2 s, mitattu 25.12.2026).
 * Kuva puuttuu, sivulta puuttuu yläkuva tai koodipala ei löydy: rakennus pysähtyy.
 */
import { existsSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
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

/* ── Sivun oma koodi ── */
const PALAT = readdirSync('dist/assets').filter((f) => f.endsWith('.js'));
const pala = (nimi) => PALAT.find((f) => f.startsWith(`${nimi}-`) && /^[\w-]{8}\.js$/.test(f.slice(nimi.length + 1)));
/** Palan omat tuonnit (evOsat, GygWidget…). Pääpaketti ja vendor-palat ovat jo index.html:ssä. */
const osat = (f, joukko = new Set()) => {
  if (!f || joukko.has(f) || /^(index|react-vendor|ui-vendor|rolldown-runtime)-/.test(f)) return joukko;
  joukko.add(f);
  for (const m of readFileSync(join('dist/assets', f), 'utf8').matchAll(/(?:from|import)\s*["']\.\/([\w.-]+\.js)["']/g)) osat(m[1], joukko);
  return joukko;
};
const SIVU = { '/': 'Home', '/cities': 'Cities', '/nightclubs': 'Nightclubs', '/aurora-bars': 'AuroraBars', '/events': 'Events', '/new-year': 'NewYear', '/photography': 'Photography', '/summer-nights': 'SummerNights', '/tips': 'Tips' };
/** Kielen palat: tekstit, paikkakunnat, otsikot. Tiedostonimessä pt-BR ja zh-CN, tekstitiedostossa ptBR ja zhCN. */
const TUNNUS = { br: 'pt-BR', cn: 'zh-CN', kr: 'ko' };
const kielenPalat = (k) => {
  const l = TUNNUS[k] ?? k;
  return [`copy.${l.replace('-', '')}`, `cities.${l}`, l];
};

const virheet = [];
let sivuja = 0;
for (const { path } of JSON.parse(readFileSync('scripts/routes.json', 'utf8'))) {
  const kuva = KUVAT[path];
  if (!kuva) { if (!ILMAN.has(path)) virheet.push(`${path}: yläkuva puuttuu`); continue; }
  const koko = KOOT[kuva];
  if (!koko || !existsSync(join('dist', `${kuva}-${koko.l[0]}.avif`))) { virheet.push(`${path}: ${kuva} ei ole kuvakoot.jsonissa tai levyllä`); continue; }
  const srcset = koko.l.map((w) => `${kuva}-${w}.avif ${w}w`).join(', ');
  // Sama laskenta kuin components/Kuva.tsx ylakuvanKoko: panoraamakuva tarvitsee leveämmän tiedoston.
  const suhde = koko.w / koko.h;
  const sizes = path === '/' ? '100vw' : `(min-width: 1024px) ${Math.max(790, Math.round(445 * suhde))}px, ${suhde > 1.8 ? Math.round(69 * suhde) : 100}vw`;
  const sivu = pala(SIVU[path] ?? 'CityPage');
  if (!sivu) { virheet.push(`${path}: sivun koodipala puuttuu`); continue; }
  const tagi = `<link rel="preload" as="image" type="image/avif" fetchpriority="high" imagesrcset="${srcset}" imagesizes="${sizes}" />`;
  for (const k of KIELET) {
    const p = join('dist', k, path, 'index.html');
    if (!existsSync(p)) { virheet.push(`${p} puuttuu`); continue; }
    const html = readFileSync(p, 'utf8');
    if (html.includes('imagesrcset=')) continue;
    const kieli = k ? kielenPalat(k).map((n) => [n, pala(n)]) : [];
    for (const [n, f] of kieli) if (!f) virheet.push(`${k}: kielipala ${n} puuttuu`);
    const koodit = [...osat(sivu)].concat(kieli.map(([, f]) => f)).filter((f, i, a) => f && a.indexOf(f) === i && !html.includes(f));
    const tagit = [tagi, ...koodit.map((f) => `<link rel="modulepreload" crossorigin href="/assets/${f}" />`)];
    writeFileSync(p, html.replace(/<meta name="viewport"[^>]*>/i, (v) => `${v}\n    ${tagit.join('\n    ')}`));
    sivuja++;
  }
}
if (virheet.length) { console.error(`[yläkuvat] ${virheet.length} virhettä:\n  ${virheet.join('\n  ')}`); process.exit(1); }
console.log(`[yläkuvat] esilataus ${sivuja} sivulla`);
