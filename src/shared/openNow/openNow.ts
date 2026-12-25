/**
 * AUKI NYT — ilman yhtäkään Google-kutsua ajossa.
 *
 * Tausta mitattuna, ei muistinvaraisesti:
 *
 * - 24.8.2026 Google veloitti 100 €, ja laskutusraportin mukaan **100 % siitä
 *   oli yksi SKU**: Places API (New) → Place Details Enterprise, eli appin
 *   `/api/openhours`. 2 senttiä per paikka per kutsu.
 * - 10.9.2026 budjettihälytys (50 €/kk) laukesi 90 %:ssa jo kuun 10. päivänä.
 *   Syy ei ollut uusi vuoto vaan aritmetiikka: päiväkiintiö 1 000–1 500 kutsua
 *   sallii 550–820 €/kk. Katto ja budjetti eivät olleet koskaan sama luku.
 *
 * Siksi aukiolot eivät enää ole live-haku. Ne haetaan **kerran viikossa
 * buildissa** (`scripts/refresh-openhours.mjs`) yhteen tilannekuvaan, ja tämä
 * moduuli laskee auki-tilan siitä selaimessa. Ajossa maksullisia kutsuja: 0.
 *
 * Kolme asiaa, jotka tilannekuva säilyttää tarkoituksella:
 *
 * 1. **Poikkeukset.** Googlen `currentOpeningHours` tietää juhlapyhät ja
 *    kausimuutokset; `regularOpeningHours` ei. Lapissa juuri joulu on se
 *    viikko jolloin aukiolot poikkeavat, joten tilannekuvassa on molemmat:
 *    `c` = seuraavat 7 päivää betonina, `w` = ikivihreä viikkorytmi.
 * 2. **Vaikeneminen.** Kun `c`-ikkuna on ohitettu, lasketaan `w`:stä; kun koko
 *    tilannekuva on yli 30 vrk vanha, vastaus on `null` = ei merkkiä lainkaan.
 *    Väärä "Auki" lähettää ihmisen lukitulle ovelle pimeässä — se on pahempaa
 *    kuin ettei sanota mitään.
 * 3. **Pyhät.** Viikkorytmi ei tunne pyhiä eikä aattoja, joten niinä päivinä
 *    kelpaa vain päivätty tieto (`isHoliday`). Mitattu 22.12.2026: 334 paikalla
 *    656:sta oli vain rytmi, ja 327 niistä olisi näkynyt joulupäivänä auki.
 */

/** Googlen aukiolojakson muoto (sekä päivämäärällinen että viikonpäiväinen). */
export interface GooglePeriodPoint {
  day?: number;
  hour?: number;
  minute?: number;
  date?: { year: number; month: number; day: number };
}
export interface GooglePeriod {
  open?: GooglePeriodPoint;
  close?: GooglePeriodPoint;
}

/**
 * Yksi paikka tilannekuvassa. Kentät ovat lyhyitä, koska tiedosto ladataan
 * puhelimeen: 467 paikkaa pitkillä nimillä olisi satoja kilotavuja, kolmikoina
 * se on kymmeniä.
 *
 * `[viikonpäivä|päiväsiirtymä, avausminuutti, sulkemisminuutti]`, minuutit
 * keskiyöstä. Sulkeminen yli 1440 = seuraava vuorokausi (yökahvila).
 */
export interface SnapshotEntry {
  /** Ikivihreä viikkorytmi: viikonpäivä 0 = sunnuntai. */
  w?: number[][];
  /** Seuraavat `days` päivää: päiväsiirtymä 0 = `base`. */
  c?: number[][];
  /** Ympäri vuorokauden auki (Google palauttaa jakson ilman sulkemista). */
  a?: 1;
  /**
   * Päiväsiirtymät, joista päivätty viikko (`c`, `lc`) ei tiedä mitään, vaikka ne ovat sen ikkunassa: päivä luetaan
   * kuin ikkuna olisi ohi. Kirjoittavat scripts/openhours-perinta.mjs ja openhours-own.mjs, jotta rytmistä täytetty pyhä
   * ei näytä päivätyltä tiedolta.
   */
  u?: number[];
  /** Google-tähdet ja hintaluokka samasta kutsusta — ei omaa hintaa. Puhelinta ei tallenneta: mikään näkymä ei lue sitä. */
  r?: number | null;
  rc?: number | null;
  pl?: string | null;
  /**
   * Googlen erilliset lounasajat (`*SecondaryOpeningHours`, tyyppi LUNCH, 8.12.2026), samat kolmikot kuin `w` ja `c`.
   * Lounasaikaa ei koskaan päätellä aukioloajasta: ilman näitä kenttiä paikalla ei ole lounasaikaa.
   */
  lw?: number[][];
  lc?: number[][];
}

export interface Snapshot {
  generatedAt: string;
  /** Ensimmäinen `c`-taulukon kattama päivä, `YYYY-MM-DD` Helsingin aikaa. */
  base: string;
  /** Montako päivää `c` kattaa (Google antaa 7). */
  days: number;
  places: Record<string, SnapshotEntry>;
}

/** Tilannekuva vaikenee kokonaan tämän jälkeen. Viikkorytmikin vanhenee. */
export const SNAPSHOT_MAX_AGE_DAYS = 30;

/** Helsingin seinäkelloaika: leimana (YYYYMMDDHHmm), viikonpäivänä ja minuutteina. */
function helsinkiNyt(d: Date) {
  const f = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Helsinki', year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false,
  });
  const o: Record<string, string> = {};
  for (const x of f.formatToParts(d)) if (x.type !== 'literal') o[x.type] = x.value;
  const hh = o.hour === '24' ? '00' : o.hour;
  const DOW: Record<string, number> = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  return {
    leima: Number(`${o.year}${o.month}${o.day}${hh}${o.minute}`),
    vpv: DOW[o.weekday] ?? 0,
    min: Number(hh) * 60 + Number(o.minute),
    pvm: `${o.year}-${o.month}-${o.day}`,
  };
}

/**
 * Helsingin viikonpäivä (0 = su … 6 = la), kuten Googlen jaksoissa ja `getDay()`:ssä. Lounaspaikan oman sivun
 * lounaspäivät (appin docs/place-lunch.json `days`) verrataan tähän, ei laitteen aikavyöhykkeeseen (Vesa 9.12.2026).
 */
export function helsinkiWeekday(now: Date = new Date()): number {
  return helsinkiNyt(now).vpv;
}

/**
 * Päivät, joina suomalainen paikka voi olla kiinni viikkoajoistaan huolimatta: pyhäpäivät sekä joulu-, uudenvuoden- ja
 * juhannusaatto. Viikkorytmistä ei väitetä näinä päivinä mitään ilman paikan päivättyä tietoa. Sama kalenteri museoille ja
 * autoavulle (appin lib/finnishHolidays.ts).
 */
const KIINTEAT_PYHAT = new Set(['01-01', '01-06', '05-01', '12-06', '12-24', '12-25', '12-26', '12-31']);

/** Pääsiäissunnuntai (gregoriaaninen laskukaava). */
export function easterSunday(y: number): string {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100;
  const h = (19 * a + b - Math.floor(b / 4) - Math.floor((b - Math.floor((b + 8) / 25) + 1) / 3) + 15) % 30;
  const l = (32 + 2 * (b % 4) + 2 * Math.floor(c / 4) - h - (c % 4)) % 7;
  const n = h + l - 7 * Math.floor((a + 11 * h + 22 * l) / 451) + 114;
  return `${y}-${kaksi(Math.floor(n / 31))}-${kaksi((n % 31) + 1)}`;
}

/** Ensimmäinen annettu viikonpäivä (0 = su) päivästä alkaen. */
const ekaViikonpaiva = (alku: string, vpv: number) => plusDays(alku, (vpv - new Date(`${alku}T12:00:00Z`).getUTCDay() + 7) % 7);

/** Onko `YYYY-MM-DD` pyhä tai aatto. */
export function isHoliday(iso: string): boolean {
  if (KIINTEAT_PYHAT.has(iso.slice(5))) return true;
  const y = Number(iso.slice(0, 4));
  const paasiainen = easterSunday(y);
  // Pitkäperjantai, pääsiäispäivä, 2. pääsiäispäivä, helatorstai, helluntai.
  if ([-2, 0, 1, 39, 49].some((n) => plusDays(paasiainen, n) === iso)) return true;
  const juhannusaatto = ekaViikonpaiva(`${y}-06-19`, 5);
  return iso === juhannusaatto || iso === plusDays(juhannusaatto, 1) || iso === ekaViikonpaiva(`${y}-10-31`, 6);
}

/** Onko Helsingissä nyt pyhä tai aatto. */
export function isHolidayNow(now: Date = new Date()): boolean {
  return isHoliday(helsinkiNyt(now).pvm);
}

const kaksi = (n: number) => String(n).padStart(2, '0');
const leimaksi = (x?: GooglePeriodPoint) =>
  x && x.date
    ? Number(`${x.date.year}${kaksi(x.date.month)}${kaksi(x.date.day)}${kaksi(x.hour || 0)}${kaksi(x.minute || 0)}`)
    : null;

/**
 * Onko paikka auki juuri nyt aukiolojaksojen perusteella.
 * true / false / null (ei tietoa). Päivämäärälliset jaksot ratkaistaan
 * seinäkellovertailuna, jolloin kesäaika ei vaadi omaa laskentaa; jaksot ilman
 * päivämäärää käsitellään viikonpäivinä ja osaavat ylittää keskiyön.
 *
 * Siirretty 11.9.2026 Workerista tähän: laskenta tapahtuu nyt selaimessa, eikä
 * Workerin tarvitse enää katsoa kelloa lainkaan.
 */
export function openNowFromPeriods(periods: GooglePeriod[] | null | undefined, now: Date = new Date()): boolean | null {
  if (!Array.isArray(periods) || periods.length === 0) return null;
  const t = helsinkiNyt(now);
  for (const j of periods) {
    const o = j && j.open;
    if (!o) continue;
    if (!j.close) return true; // ympäri vuorokauden auki
    const a = leimaksi(o), b = leimaksi(j.close);
    if (a !== null && b !== null) {
      if (t.leima >= a && t.leima < b) return true;
      continue;
    }
    const am = (o.day ?? 0) * 1440 + (o.hour || 0) * 60 + (o.minute || 0);
    const bm = (j.close.day ?? 0) * 1440 + (j.close.hour || 0) * 60 + (j.close.minute || 0);
    const nm = t.vpv * 1440 + t.min;
    if (am <= bm ? nm >= am && nm < bm : nm >= am || nm < bm) return true;
  }
  return false;
}

/** `YYYY-MM-DD` + n vuorokautta → `YYYY-MM-DD` (UTC-laskenta, ei aikavyöhykettä). */
export function plusDays(isoDate: string, n: number): string {
  const [y, m, d] = isoDate.split('-').map(Number);
  const t = new Date(Date.UTC(y, m - 1, d + n));
  return `${t.getUTCFullYear()}-${kaksi(t.getUTCMonth() + 1)}-${kaksi(t.getUTCDate())}`;
}

/** Päivien määrä kahden `YYYY-MM-DD`-päivän välillä (b - a). */
export function dayDiff(a: string, b: string): number {
  const [ay, am, ad] = a.split('-').map(Number);
  const [by, bm, bd] = b.split('-').map(Number);
  return Math.round((Date.UTC(by, bm - 1, bd) - Date.UTC(ay, am - 1, ad)) / 86400000);
}

const pisteAika = (min: number) => ({ hour: Math.floor((min % 1440) / 60), minute: (min % 1440) % 60 });

/** Kolmikot → päivämäärälliset jaksot. `base` on `c`-taulukon nollapäivä. */
export function decodeDated(triples: number[][], base: string): GooglePeriod[] {
  const out: GooglePeriod[] = [];
  for (const [offset, openMin, closeMin] of triples) {
    const openPvm = plusDays(base, offset);
    const closePvm = plusDays(base, offset + Math.floor(closeMin / 1440));
    const [oy, om, od] = openPvm.split('-').map(Number);
    const [cy, cm, cd] = closePvm.split('-').map(Number);
    out.push({
      open: { ...pisteAika(openMin), date: { year: oy, month: om, day: od } },
      close: { ...pisteAika(closeMin), date: { year: cy, month: cm, day: cd } },
    });
  }
  return out;
}

/** Kolmikot → viikonpäiväiset jaksot (ilman päivämäärää). */
export function decodeWeekly(triples: number[][]): GooglePeriod[] {
  return triples.map(([day, openMin, closeMin]) => ({
    open: { day, ...pisteAika(openMin) },
    close: { day: (day + Math.floor(closeMin / 1440)) % 7, ...pisteAika(closeMin) },
  }));
}

/** Kertooko tilannekuvan päivätty viikko `c` päivästä, joka on `ika` vuorokautta `base`-päivän jälkeen. */
export function isDatedDay(entry: SnapshotEntry, snap: Pick<Snapshot, 'days'>, ika: number): boolean {
  return !!entry.c?.length && ika < (snap.days || 7) && !entry.u?.includes(ika);
}

/** Kuuluuko hetki rytmin vuoroon, joka alkoi eilen, kun eilinen oli pyhä. */
function pyhanaAlkanut(w: number[][], t: { pvm: string; vpv: number; min: number }): boolean {
  const eilen = (t.vpv + 6) % 7;
  return isHoliday(plusDays(t.pvm, -1)) && w.some(([d, , sulku]) => d === eilen && t.min < sulku - 1440);
}

/**
 * Auki-tila yhdelle paikalle tilannekuvasta.
 *
 * Järjestys on tarkoituksellinen: betoni ensin, viikkorytmi varalla, sitten
 * hiljaisuus. Jokainen pudotus on askel epävarmempaan tietoon, eikä viimeistä
 * askelta oteta lainkaan. Pyhänä rytmi ohitetaan, ja sama koskee pyhän iltana
 * alkanutta vuoroa seuraavan yön puolella: ei tiedetä, avattiinko ovi lainkaan.
 */
export function openNowFromSnapshot(
  entry: SnapshotEntry | undefined,
  snap: Pick<Snapshot, 'base' | 'days'>,
  now: Date = new Date(),
): boolean | null {
  if (!entry) return null;
  if (entry.a === 1) return true;
  const t = helsinkiNyt(now);
  const ika = dayDiff(snap.base, t.pvm);
  if (ika < 0 || ika > SNAPSHOT_MAX_AGE_DAYS) return null; // liian vanha ⇒ ei merkkiä
  if (entry.c && isDatedDay(entry, snap, ika)) return openNowFromPeriods(decodeDated(entry.c, snap.base), now);
  if (!entry.w?.length || isHoliday(t.pvm)) return null;
  const auki = openNowFromPeriods(decodeWeekly(entry.w), now);
  return auki && pyhanaAlkanut(entry.w, t) ? null : auki;
}

/**
 * Lounasajat tavallisen aukiolon muodossa (`w` = lounaan viikkorytmi, `c` = poikkeava viikko), jotta kaikki
 * aukioloapurit toimivat lounaalle sellaisinaan. `undefined`, kun Google ei kerro lounasaikoja.
 */
export function lunchEntry(entry: SnapshotEntry | undefined): SnapshotEntry | undefined {
  if (!entry || (!entry.lw && !entry.lc)) return undefined;
  return { w: entry.lw, c: entry.lc, u: entry.u };
}

/**
 * Tämän päivän jaksot `[avaus, sulku]` Helsingin minuutteina, järjestettynä. `[]` = ei tänään, `null` = ei tietoa tai
 * tilannekuva on yli SNAPSHOT_MAX_AGE_DAYS vanha. Sama järjestys kuin openNowFromSnapshotissa: betoni `c` niin kauan
 * kuin se kattaa tämän päivän, sitten viikkorytmi `w`, ja pyhänä rytmin sijasta `null`.
 */
export function todayIntervals(
  entry: SnapshotEntry | undefined,
  snap: Pick<Snapshot, 'base' | 'days'>,
  now: Date = new Date(),
): number[][] | null {
  if (!entry) return null;
  const t = helsinkiNyt(now);
  const ika = dayDiff(snap.base, t.pvm);
  if (ika < 0 || ika > SNAPSHOT_MAX_AGE_DAYS) return null;
  if (entry.a === 1) return [[0, 1440]];
  let jaksot: number[][];
  if (entry.c && isDatedDay(entry, snap, ika)) jaksot = entry.c.filter(([o]) => o === ika);
  else if (entry.w?.length && !isHoliday(t.pvm)) jaksot = entry.w.filter(([d]) => d === t.vpv);
  else return null;
  return jaksot.map(([, a, b]) => [a, b]).sort((x, y) => x[0] - y[0]);
}

/** Lounaan tila tänään: meneillään, myöhemmin, päättynyt tai ei tänään. */
export type LunchState = 'now' | 'later' | 'over' | 'none';
export interface LunchToday { state: LunchState; from?: number; to?: number }

/**
 * Lounas tänään Googlen lounasajoista. `null` = ei lounastietoa (tilannekuva vanhentunut, tai pyhä, josta on vain
 * lounaan viikkorytmi): kortti ei silloin näytä aikaa. `none` = Google tietää lounasajat, mutta tänään lounasta ei ole
 * (lauantai, pyhän päivätty tieto): kortti ei lupaa lounasta.
 */
export function lunchToday(
  entry: SnapshotEntry | undefined,
  snap: Pick<Snapshot, 'base' | 'days'>,
  now: Date = new Date(),
): LunchToday | null {
  const jaksot = todayIntervals(lunchEntry(entry), snap, now);
  if (jaksot === null) return null;
  if (!jaksot.length) return { state: 'none' };
  const min = helsinkiNyt(now).min;
  const nyt = jaksot.find(([a, b]) => min >= a && min < b);
  if (nyt) return { state: 'now', from: nyt[0], to: nyt[1] };
  const tuleva = jaksot.find(([a]) => a > min);
  if (tuleva) return { state: 'later', from: tuleva[0], to: tuleva[1] };
  const viimeinen = jaksot[jaksot.length - 1];
  return { state: 'over', from: viimeinen[0], to: viimeinen[1] };
}

/** Onko tilannekuva vielä kelvollinen (kertoo myös milloin se vanhenee). */
export function snapshotAgeDays(snap: Pick<Snapshot, 'base'>, now: Date = new Date()): number {
  return dayDiff(snap.base, helsinkiNyt(now).pvm);
}
