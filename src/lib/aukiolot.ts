import { dayDiff, isDatedDay, isHoliday, plusDays, todayIntervals, SNAPSHOT_MAX_AGE_DAYS, type Snapshot, type SnapshotEntry } from '../shared/openNow/openNow';
import ratings from '../data/generated/venue-ratings.json';
import varasto from '../data/generated/aukiolot.json';
import { KARTTAHAKU, OMAT_AUKIOLOT, OSOITTEET } from '../data/omatAukiolot';
import type { Lang } from '../i18n/useLang';
import { nimiLauseessa } from '../data/paikannimet';

/**
 * Baarien ja yökerhojen aukiolot. Lähde on LaplandVibes-sovelluksen viikoittainen Google-tilannekuva, jonka
 * /api/baarit-nyt rajaa tämän sivuston paikkoihin. Rakennuksessa mukana oleva varasto (generated/aukiolot.json) näkyy heti,
 * ja tuoreempi kuva vaihtuu tilalle, kun se on haettu. Yli 30 päivää vanhasta kuvasta ei näytetä mitään.
 * Juhlapyhänä viikkorytmistä ei väitetä mitään (Hero 25.12.2026): merkkiä "auki" tai "kiinni" ei näytetä, vaan "Juhlapyhä, tarkista
 * aukiolo", ja tavallinen aika sanalla "tavallisesti". Poikkeus on paikan oma päivätty aika samalle päivälle (kenttä c).
 */
export type Tilannekuva = Snapshot;

type Paikka = { name: string; citySlug: string; placeId?: string; matched: boolean; address?: string; mapsUri?: string | null };
const PAIKAT = (ratings as Paikka[]).filter((r) => r.matched && r.placeId);
const TUNNUS = new Map(PAIKAT.map((r) => [`${r.citySlug}|${r.name}`, r]));

/** Paikan Google-tiedot (tunnus, osoite, karttalinkki), jos paikka on tunnistettu varmasti. */
export const paikanTiedot = (slug: string, nimi: string): Paikka | undefined => TUNNUS.get(`${slug}|${nimi}`);

export const VARASTO = varasto as unknown as Tilannekuva;

/** Haku kerran sivulatausta kohti. Virhe tai vanhempi kuva: varasto jää käyttöön. */
let haku: Promise<Tilannekuva> | null = null;
export function haeAukiolot(): Promise<Tilannekuva> {
  haku ??= fetch('/api/baarit-nyt', { headers: { accept: 'application/json' } })
    .then((r) => (r.ok && (r.headers.get('content-type') ?? '').includes('json') ? (r.json() as Promise<Tilannekuva>) : VARASTO))
    .then((k) => (k?.places && k.generatedAt >= VARASTO.generatedAt ? k : VARASTO))
    .catch(() => VARASTO);
  return haku;
}

export const ILTA_ALKAA = 18 * 60;
export const ILTA_LOPPUU = 30 * 60; // klo 6 seuraavana aamuna

const osat = (d: Date) => {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
  const o: Record<string, string> = {};
  for (const x of f.formatToParts(d)) if (x.type !== 'literal') o[x.type] = x.value;
  return { pvm: `${o.year}-${o.month}-${o.day}`, min: (Number(o.hour) % 24) * 60 + Number(o.minute) };
};

/** Mikä ilta on menossa: aamuyöllä ennen kuutta yhä edellinen päivä. `min` = minuutit illan päivän keskiyöstä. */
export function iltaNyt(nyt: Date): { pvm: string; min: number; hetki: Date } {
  const t = osat(nyt);
  const yolla = t.min < 6 * 60;
  return { pvm: yolla ? plusDays(t.pvm, -1) : t.pvm, min: yolla ? t.min + 1440 : t.min, hetki: yolla ? new Date(nyt.getTime() - 7 * 3600_000) : nyt };
}

/** Juhlapyhät ja aatot: 24.–26.12., 31.12., 1.1., 6.1., pääsiäinen, vapunaatto ja vappu, helatorstai, juhannus, pyhäinpäivä ja 6.12. */
export const onJuhlapyha = (pvm: string): boolean => isHoliday(pvm) || pvm.endsWith('-04-30');

export type IllanTila =
  | { laji: 'auki'; jaksot: number[][] } /* tämän päivän varmat ajat, tyhjä = ei auki tänään */
  | { laji: 'pyha'; jaksot: number[][] } /* juhlapyhä: vain tavallinen viikkorytmi, ei väitettä auki tai kiinni */
  | null; /* ei tietoa */

const viikonpaiva = (pvm: string): number => new Date(`${pvm}T12:00:00Z`).getUTCDay();
const jaksotPaivalle = (w: number[][], vpv: number): number[][] =>
  w.filter(([d]) => d === vpv).map(([, a, b]) => [a, b]).sort((x, y) => x[0] - y[0]);

/** Paikan rivi tilannekuvassa. Hotelli, joka on auki ympäri vuorokauden, ei kerro baarin aikaa, joten se on sama kuin ei tietoa. */
export function paikanRivi(slug: string, nimi: string, kuva: Tilannekuva): SnapshotEntry | undefined {
  const rivi = kuva.places[paikanTiedot(slug, nimi)?.placeId ?? ''];
  return rivi?.a === 1 ? { r: rivi.r, rc: rivi.rc } : rivi;
}

const omaJakso = (slug: string, nimi: string, pvm: string, vainRytmi = false) =>
  OMAT_AUKIOLOT[`${slug}|${nimi}`]?.find((o) => o.alku <= pvm && pvm <= o.loppu && !(vainRytmi && o.paivatty));

/** Paikan aukiolo illalla, joka on nyt menossa. */
export function illanTila(slug: string, nimi: string, kuva: Tilannekuva, nyt: Date): IllanTila {
  const { pvm, hetki } = iltaNyt(nyt);
  const vpv = viikonpaiva(pvm);
  const rivi = paikanRivi(slug, nimi, kuva);
  const oma = omaJakso(slug, nimi, pvm);
  if (oma && (oma.paivatty || !rivi?.w)) {
    const jaksot = jaksotPaivalle(oma.w, vpv);
    return { laji: onJuhlapyha(pvm) && !oma.paivatty ? 'pyha' : 'auki', jaksot };
  }
  const ika = dayDiff(kuva.base, pvm);
  if (!rivi?.w || ika < 0 || ika > SNAPSHOT_MAX_AGE_DAYS) return null;
  if (onJuhlapyha(pvm) && !isDatedDay(rivi, kuva, ika)) return { laji: 'pyha', jaksot: jaksotPaivalle(rivi.w, vpv) };
  const jaksot = todayIntervals(rivi, kuva, hetki);
  return jaksot ? { laji: 'auki', jaksot } : null;
}

/** Onko paikka auki juuri nyt. Juhlapyhänä vastaus on aina ei, ellei aika ole paikan omaa tietoa samalle päivälle. */
export const onAukiNyt = (tila: IllanTila, nyt: Date): boolean => {
  const { min } = iltaNyt(nyt);
  return tila?.laji === 'auki' && tila.jaksot.some(([a, b]) => min >= a && min < b);
};

/** Tavallinen viikko: Googlen tilannekuva, sen puuttuessa paikan oma sivu. Tyhjä = ei tietoa. */
export function viikkorytmi(slug: string, nimi: string, kuva: Tilannekuva, nyt: Date): number[][] {
  const { pvm } = iltaNyt(nyt);
  const ika = dayDiff(kuva.base, pvm);
  const rivi = ika >= 0 && ika <= SNAPSHOT_MAX_AGE_DAYS ? paikanRivi(slug, nimi, kuva) : undefined;
  return rivi?.w ?? omaJakso(slug, nimi, pvm, true)?.w ?? [];
}

/** Onko paikka tavallisina viikkoina auki vielä kello 19 jälkeen (iltatyökalun paikkavalinta). */
export const onIltapaikka = (slug: string, nimi: string, kuva: Tilannekuva, nyt: Date): boolean =>
  viikkorytmi(slug, nimi, kuva, nyt).some(([, , b]) => b > ILTA_ALKAA + 60);

/** Näillä paikkakunnilla yökerho ei ole julkaissut aikojaan, joten myöhäisintä baaria ei voi sanoa. */
const YOKERHON_AIKA_PUUTTUU = new Set(['yllas', 'pyha-luosto', 'salla']);

/** Baari, joka on paikkakunnalla auki pisimpään tavallisena viikkona. `paivat` = päivät, joina se sulkee näin myöhään. */
export function myohaisinBaari(slug: string, nimet: string[], kuva: Tilannekuva, nyt: Date): { nimi: string; min: number; paivat: number[] } | null {
  if (YOKERHON_AIKA_PUUTTUU.has(slug)) return null;
  let paras: { nimi: string; min: number; paivat: number[] } | null = null;
  for (const nimi of nimet) {
    const w = viikkorytmi(slug, nimi, kuva, nyt);
    const min = Math.max(0, ...w.map(([, , b]) => b));
    if (min >= 22 * 60 && (!paras || min > paras.min)) paras = { nimi, min, paivat: [...new Set(w.filter(([, , b]) => b === min).map(([d]) => d))] };
  }
  return paras;
}

const kaksi = (n: number) => String(n).padStart(2, '0');
/** Kellonaika lukijan tavalla: suomeksi 1.30, muilla kielillä 01:30. Sulkemisaika keskiyöllä on 24, englanniksi 00:00. */
export function kello(min: number, lang: Lang, sulkee = false): string {
  const h = min === 1440 && sulkee && lang !== 'en' ? 24 : Math.floor(min / 60) % 24;
  return lang === 'fi' ? `${h}.${kaksi(min % 60)}` : `${kaksi(h)}:${kaksi(min % 60)}`;
}
/** Aikaväli, joka ei katkea ajatusviivan kohdalta (U+2060). */
export const vali = ([a, b]: number[], lang: Lang): string => `${kello(a, lang)}\u2060–\u2060${kello(b, lang, true)}`;

/** "Saaristonkatu 12, 90100 Oulu": osoite ilman maata. */
export const lyhytOsoite = (osoite?: string): string | undefined => osoite?.replace(/,\s*Finland$/i, '').trim() || undefined;

/** Osoite Googlesta tai paikan omalta sivulta: katu ja postitoimipaikka ilman numeroa. Sivun oma paikkakunta jää pois ("Maakuntakatu 24"). */
export function paikanOsoite(slug: string, nimi: string): string | undefined {
  const [katu, ...loput] = (lyhytOsoite(paikanTiedot(slug, nimi)?.address) ?? OSOITTEET[`${slug}|${nimi}`] ?? '').split(/,\s*/);
  if (!katu) return undefined;
  const paikka = loput.join(', ').replace(/^\d{5}\s*/, '');
  return paikka && paikka !== nimiLauseessa(slug, 'en') ? `${katu}, ${paikka}` : katu;
}

/** Karttalinkki: paikan oma Google-merkintä, sen puuttuessa haku nimellä ja osoitteella (`haku` = ei varma merkintä). */
export function karttalinkki(slug: string, nimi: string): { href: string; haku: boolean } {
  const oma = paikanTiedot(slug, nimi)?.mapsUri;
  if (oma) return { href: oma, haku: false };
  const osoite = OSOITTEET[`${slug}|${nimi}`];
  const sana = [KARTTAHAKU[`${slug}|${nimi}`] ?? nimi, osoite ?? nimiLauseessa(slug, 'en')].join(', ');
  return { href: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(sana)}`, haku: !osoite };
}
