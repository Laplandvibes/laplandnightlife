import { dayDiff, isDatedDay, isHoliday, plusDays, todayIntervals, SNAPSHOT_MAX_AGE_DAYS, type Snapshot, type SnapshotEntry } from '../shared/openNow/openNow';
import ratings from '../data/generated/venue-ratings.json';
import varasto from '../data/generated/aukiolot.json';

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
  | { laji: 'aina' }
  | null; /* ei tietoa */

/** Paikan aukiolo illalla, joka on nyt menossa. */
export function illanTila(rivi: SnapshotEntry | undefined, kuva: Tilannekuva, nyt: Date): IllanTila {
  if (!rivi) return null;
  const { pvm, hetki } = iltaNyt(nyt);
  const ika = dayDiff(kuva.base, pvm);
  if (ika < 0 || ika > SNAPSHOT_MAX_AGE_DAYS) return null;
  if (onJuhlapyha(pvm) && !isDatedDay(rivi, kuva, ika)) {
    const vpv = new Date(`${pvm}T12:00:00Z`).getUTCDay();
    return { laji: 'pyha', jaksot: (rivi.w ?? []).filter(([d]) => d === vpv).map(([, a, b]) => [a, b]).sort((x, y) => x[0] - y[0]) };
  }
  if (rivi.a === 1) return { laji: 'aina' };
  const jaksot = todayIntervals(rivi, kuva, hetki);
  if (jaksot) return { laji: 'auki', jaksot };
  return null;
}

/** Onko paikka tavallisina viikkoina auki vielä kello 18 jälkeen (iltatyökalun paikkavalinta). */
export const onIltapaikka = (rivi: SnapshotEntry | undefined): boolean =>
  !!rivi && (rivi.a === 1 || !!rivi.w?.some(([, , b]) => b > ILTA_ALKAA + 60));

const kaksi = (n: number) => String(n).padStart(2, '0');
export const kello = (min: number): string => `${kaksi(Math.floor(min / 60) % 24)}:${kaksi(min % 60)}`;
export const vali = ([a, b]: number[]): string => `${kello(a)}–${kello(b)}`;

/** "Saaristonkatu 12, 90100 Oulu": osoite ilman maata. */
export const lyhytOsoite = (osoite?: string): string | undefined => osoite?.replace(/,\s*Finland$/i, '').trim() || undefined;
