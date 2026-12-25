/**
 * /api/baarit-nyt: tämän sivuston baarien ja yökerhojen aukiolot, Googlen arvosana ja arvostelujen määrä.
 *
 *  - Lähde on https://app.laplandvibes.com/data/openhours.json, staattinen tiedosto, jonka sovelluksen `npm run openhours:refresh`
 *    kirjoittaa kerran viikossa. Tämä funktio ei kutsu Googlea, joten maksullisia kutsuja on 0.
 *  - Vain tämän sivuston paikat (generated/venue-ratings.json, placeId). Auki-tila lasketaan selaimessa (shared/openNow).
 *  - Malli: laplanddiningin /api/ravintolat-nyt.
 *
 * Reunavälimuisti 1 h, selain 30 min. Jos lähde ei vastaa, vastaus on 502 ja sivu käyttää rakennuksessa mukana olevaa varastoa.
 */
import paikat from '../../src/data/generated/venue-ratings.json';

const LAHDE = 'https://app.laplandvibes.com/data/openhours.json';
const AIKARAJA_MS = 8_000;
const SELAIN_S = 1800;
const REUNA_S = 3600;

interface Rivi { w?: number[][]; c?: number[][]; u?: number[]; a?: 1; r?: number; rc?: number }
interface Tilannekuva { generatedAt: string; base: string; days: number; places: Record<string, Rivi & Record<string, unknown>> }

const OMAT = new Set(
  (paikat as Array<{ placeId?: string; matched?: boolean }>).filter((r) => r.matched).map((r) => r.placeId).filter((id): id is string => typeof id === 'string'),
);

function vastaa(body: unknown, status: number, cacheControl: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cacheControl },
  });
}

function reunaValimuisti(): Cache | undefined {
  return typeof caches === 'undefined' ? undefined : (caches as unknown as { default?: Cache }).default;
}

export const onRequestGet: PagesFunction = async (context) => {
  const url = new URL(context.request.url);
  const avain = new Request(`${url.origin}/api/baarit-nyt?v=1`);
  const valimuisti = reunaValimuisti();
  if (valimuisti) {
    try {
      const osuma = await valimuisti.match(avain);
      if (osuma) return vastaa(await osuma.json(), 200, `public, max-age=${SELAIN_S}`);
    } catch { /* välimuisti on vain nopeutus */ }
  }

  let kuva: Tilannekuva | null = null;
  try {
    const res = await fetch(LAHDE, { signal: AbortSignal.timeout(AIKARAJA_MS), headers: { accept: 'application/json' } });
    if (res.ok) kuva = (await res.json()) as Tilannekuva;
  } catch { kuva = null; }
  if (!kuva || !kuva.places || typeof kuva.base !== 'string') return vastaa({ virhe: 'lähde ei vastannut' }, 502, 'no-store');

  const places: Record<string, Rivi> = {};
  for (const [id, r] of Object.entries(kuva.places)) {
    if (!OMAT.has(id)) continue;
    const rivi: Rivi = {};
    if (r.a === 1) rivi.a = 1;
    if (Array.isArray(r.w) && r.w.length) rivi.w = r.w;
    if (Array.isArray(r.c) && r.c.length) rivi.c = r.c;
    if (Array.isArray(r.u) && r.u.length) rivi.u = r.u;
    if (typeof r.r === 'number' && typeof r.rc === 'number' && r.rc > 0) { rivi.r = r.r; rivi.rc = r.rc; }
    if (rivi.a || rivi.w || rivi.c || rivi.r) places[id] = rivi;
  }
  const body = { generatedAt: kuva.generatedAt, base: kuva.base, days: kuva.days || 7, places };

  if (valimuisti) {
    const tallenne = vastaa(body, 200, `public, max-age=${REUNA_S}`);
    context.waitUntil(valimuisti.put(avain, tallenne).catch(() => {}));
  }
  return vastaa(body, 200, `public, max-age=${SELAIN_S}`);
};
