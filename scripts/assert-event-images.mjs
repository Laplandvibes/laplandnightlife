#!/usr/bin/env node
/**
 * Julkaisuportti: jokaisella kalenterin tapahtumalla on oma kuva.
 *
 * Vesa 6.12.2026: *"monet kuvat ei näy"*. Etusivun kuudesta tapahtumakortista viidessä oli
 * tyhjä tumma ala, koska 16.10.2026 kalenteriin lisätyille talven tapahtumille (uusivuosi,
 * Arctic Lapland Rally, saamelaisten kansallispäivä, porokilpailut, porokuninkuusajot) ei
 * tehty kuvaa. Vika ei näkynyt lisäyspäivänä: etusivu näyttää aina kuusi SEURAAVAA
 * tapahtumaa, ja kuvattomat tulivat vuoroon vasta joulukuussa. Mikään ei pysäyttänyt
 * julkaisua, vaikka sääntö "kortti ei koskaan jää ilman kuvaa" (Vesa 20.10.2026) oli olemassa.
 *
 * Lukee lähteen tekstinä (ei TypeScript-ajoa): `src/data/events.ts` CALENDAR-taulukon
 * tunnisteet ja `src/data/eventImages.ts` EVENT_IMG-avaimet. Kuva on oltava myös levyllä.
 * PENDING-tapahtumat (ei vielä päivää) ja jo menneet eivät näy korteissa, joten niitä ei vaadita.
 *
 * Exit 1 = julkaisu pysähtyy ja tuloste nimeää kuvattomat tapahtumat.
 */
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const events = readFileSync(join(root, 'src/data/events.ts'), 'utf8');
const map = readFileSync(join(root, 'src/data/eventImages.ts'), 'utf8');
const images = readFileSync(join(root, 'src/data/images.ts'), 'utf8');

const cal = events.slice(events.indexOf('const CALENDAR'), events.indexOf('const PENDING'));
const all = [...cal.matchAll(/\{\s*id:\s*'([^']+)',\s*start:\s*'(\d{4}-\d{2}-\d{2})'(?:,\s*end:\s*'(\d{4}-\d{2}-\d{2})')?/g)]
  .map((m) => ({ id: m[1], ends: m[3] ?? m[2] }));
// Mennyt tapahtuma ei enää näy etusivun korteissa (upcomingEvents), joten sitä ei vaadita.
const today = new Date().toISOString().slice(0, 10);
const ids = all.filter((e) => e.ends >= today).map((e) => e.id);
if (all.length === 0) {
  console.error('[tapahtumakuvat] 0 tapahtumaa luettu: lukija on rikki, ei vihreä.');
  process.exit(1);
}

const block = map.slice(map.indexOf('EVENT_IMG'), map.indexOf('};', map.indexOf('EVENT_IMG')));
const imgKey = new Map([...block.matchAll(/^\s*'?([a-z0-9-]+)'?:\s*IMG\.(\w+)/gm)].map((m) => [m[1], m[2]]));

const puuttuu = [];
for (const id of ids) {
  const key = imgKey.get(id);
  if (!key) { puuttuu.push(`${id}: ei riviä EVENT_IMG:ssä`); continue; }
  const path = images.match(new RegExp(`\\b${key}:\\s*'([^']+)'`))?.[1];
  if (!path) { puuttuu.push(`${id}: IMG.${key} puuttuu images.ts:stä`); continue; }
  if (!existsSync(join(root, 'public', path.split('?')[0]))) puuttuu.push(`${id}: tiedosto ${path} puuttuu`);
}

if (puuttuu.length) {
  console.error(`[tapahtumakuvat] ${puuttuu.length}/${ids.length} tulevaa kalenterin tapahtumaa ilman kuvaa:`);
  for (const p of puuttuu) console.error('  - ' + p);
  console.error('Kortti ei jää ilman kuvaa: hanki kuva (muistin _jobs/01-kuvat.md) ennen kuin tapahtuma lisätään kalenteriin.');
  process.exit(1);
}
console.log(`[tapahtumakuvat] ${ids.length}/${ids.length} tulevalla kalenterin tapahtumalla on kuva (${all.length - ids.length} mennyttä ohitettu).`);
