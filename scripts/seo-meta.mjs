/**
 * src/locales/seo/<kieli>.json -> scripts/prerender-meta.json kaikille reiteille (scripts/routes.json).
 *
 * Title ja kuvaus tulevat samasta tiedostosta kuin selaimessa (src/locales/seo.ts), joten palvelimen HTML ja selain eivät voi
 * antaa eri tekstiä. Puuttuva sivu, kieli tai kenttä pysäyttää rakennuksen. Samoin kuvaus, jonka esirenderöinti
 * (_prerender_routes.mjs) lyhentäisi tai pidentäisi: 70–160 merkkiä, japani, korea ja kiina 100–200 leveysyksikköä.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

const lue = (p) => JSON.parse(readFileSync(resolve(p), 'utf-8'));
const KIELET = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];
const LEVEA = /[\u1100-\u11FF\u2E80-\uA4CF\uA960-\uA97F\uAC00-\uD7FF\uF900-\uFAFF\uFE30-\uFE4F\uFF00-\uFF60\uFFE0-\uFFE6]/;
const leveys = (s) => [...s].reduce((n, c) => n + (LEVEA.test(c) ? 2 : 1), 0);

function kuvausVika(d) {
  if (typeof d !== 'string' || !d) return 'puuttuu';
  if (d !== d.replace(/\s+/g, ' ').trim()) return 'tupla- tai sitova välilyönti';
  if (d.length > 160 || leveys(d) > 200) return `liian pitkä (${d.length} merkkiä, ${leveys(d)} leveysyksikköä)`;
  if (d.length < 70 && leveys(d) < 100) return `liian lyhyt (${d.length} merkkiä, ${leveys(d)} leveysyksikköä)`;
  return '';
}

const seo = Object.fromEntries(KIELET.map((k) => [k, lue(`src/locales/seo/${k}.json`)]));
const meta = {};
const virheet = [];
for (const { path } of lue('scripts/routes.json')) {
  meta[path] = {};
  for (const k of KIELET) {
    const t = seo[k][path];
    if (!t?.title || !t.description || !t.h1) { virheet.push(`${k} ${path}: teksti puuttuu`); continue; }
    const vika = kuvausVika(t.description);
    if (vika) virheet.push(`${k} ${path}: kuvaus ${vika}`);
    meta[path][k] = { title: t.title, description: t.description };
  }
}
if (virheet.length) {
  console.error(`[seo-meta] ${virheet.length} virhettä:\n  ${virheet.join('\n  ')}`);
  process.exit(1);
}
writeFileSync(resolve('scripts/prerender-meta.json'), `${JSON.stringify(meta, null, 2)}\n`, 'utf-8');
console.log(`[seo-meta] ${Object.keys(meta).length} sivua × ${KIELET.length} kieltä`);
