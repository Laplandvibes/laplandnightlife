import {
  HUB_PICKS, ACTIVITIES_PICKS, WELLNESS_PICKS, VISIT_PICKS, CHRISTMAS_PICKS,
  localizePicks, type GygPick, type LocalizedGygPick,
} from '../shared/gyg/picks';
import { isSummerSeason } from './images';

/**
 * Iltaretket, jotka GetYourGuide-osio näyttää kortteina, kun GetYourGuiden oma
 * widget ei lataudu (lukija ei ole hyväksynyt evästeitä tai mainosesto estää sen).
 *
 * Rivejä ei kirjoiteta käsin: ne poimitaan tunnisteella verkoston tarkistetuista
 * listoista (`shared/gyg/picks.ts`, jokainen polku avattu selaimessa), joten
 * otsikot ovat valmiiksi 12 kielellä ja kuolleeksi mitattu tuote putoaa pois
 * (`localizePicks` → `gygAvailable`). Kaikki kuusi ovat iltaan ajoittuvia
 * revontuliretkiä, eli sopivat yöelämäsivuston "tämän illan retkiin".
 *
 * Kesällä (touko–heinäkuu, `isSummerSeason`) revontuliretkiä ei ajeta, joten
 * kortteja ei näytetä: osioon jää pelkkä linkki GetYourGuideen.
 */
// Järjestys: neljä ensimmäistä ovat etusivun kortit (neljä eri retkeä, kolme paikkakuntaa).
const NIGHT_IDS = ['492901', '192594', '600186', '805244', '762238', '693623'];

/** Saman järjestäjän sama retki eri lähtöpaikoista: kortteihin vain toinen. */
const SAME_TOUR = ['492901', '693623'];

const ALL: GygPick[] = [...HUB_PICKS, ...ACTIVITIES_PICKS, ...WELLNESS_PICKS, ...VISIT_PICKS, ...CHRISTMAS_PICKS];

const NIGHT: GygPick[] = NIGHT_IDS
  .map((id) => ALL.find((p) => p.path.endsWith(`-t${id}`)))
  .filter((p): p is GygPick => !!p);

/** Kaupunkisivun tunniste → poiminnan `place`. */
const PLACE_BY_CITY: Record<string, string> = {
  rovaniemi: 'Rovaniemi',
  levi: 'Levi',
  saariselka: 'Saariselkä',
};

/**
 * Lukijan kielellä näytettävät iltaretket. Kaupunkisivulla saman paikkakunnan
 * retket ensin, muut perään. `topic: 'summer'` (kesäöiden sivu) = ei kortteja.
 */
export function nightPicks(lang: string, city?: string, topic: 'night' | 'summer' = 'night'): LocalizedGygPick[] {
  if (topic === 'summer' || isSummerSeason()) return [];
  const rows = localizePicks(NIGHT, lang);
  const place = city ? PLACE_BY_CITY[city] : undefined;
  const ordered = place
    ? [...rows.filter((r) => r.source.place === place), ...rows.filter((r) => r.source.place !== place)]
    : rows;
  // Sama retki kahdesta lähtöpaikasta (Rovaniemi t492901, Levi t693623) näyttää kaksoiskappaleelta: jälkimmäinen pois.
  // Verrataan tunnisteita, koska nimet eroavat toisistaan lähtöpaikan mukaan (19.12.2026).
  const own = ordered.find((r) => SAME_TOUR.some((id) => r.path.endsWith(`-t${id}`)));
  return ordered.filter((r) => r === own || !SAME_TOUR.some((id) => r.path.endsWith(`-t${id}`)));
}
