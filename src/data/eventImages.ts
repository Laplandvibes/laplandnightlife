import { IMG } from './images';

/**
 * Tapahtuma → kuva. Avain on tapahtuman tunniste (`data/events.ts` CALENDAR[].id), joka ei käänny.
 *
 * 🔴 **Puuttuva kuva ei saa tarkoittaa väärää kuvaa.** Jos tapahtumalle ei ole
 * omaa kuvaa, käytetään neutraalia tapahtumakuvaa — ei lähintä sinne päin
 * olevaa. Väärä kuva on katteeton lupaus tapahtumasta, samaa lajia kuin väärä
 * arvio nimetystä yrityksestä.
 *
 * 🔴🔴 **Talvitapahtumilta puuttuu kuva kokonaan** (mitattu 2026-09-09): Levi
 * FIS, Ruka FIS ja Rovaniemen joulu ovat seuraavat kolme tapahtumaa kalenterissa
 * eikä yhdelläkään ole omaa kuvaa — sivustolla on 21 kesäkuvaa ja nolla
 * kilpailu- tai jouluaiheista. Ne generoidaan Picsartilla (4K) omana eränään;
 * siihen asti ne näyttävät varakuvaa.
 */
export const EVENT_IMG: Record<string, string> = {
  skabmagovat: IMG.eventFilmFestival, // Skábmagovatin lumiteatteri, Inari 2024 (tapahtuma)
  'ijahis-idja': IMG.eventIjahisIdja, // Sajos, Inari (paikka)
  'midnight-sun': IMG.primeWindow,
  msff: IMG.primeFilm,
  juhannus: IMG.primeJuhannus,
  qstock: IMG.eventRockFestival, // Qstockin ilotulitus 2012 (tapahtuma)
  simerock: IMG.eventCityRock, // Ounaspaviljongin lava (paikka)
  'air-guitar': IMG.summerAirGuitar, // AGWC Oulu 2019 (tapahtuma)
  jutajaiset: IMG.eventJutajaiset,
  'levi-fis': IMG.eventLeviFis,
  'ruka-nordic': IMG.eventRukaFis,
  // 6.12.2026 (Vesa: "monet kuvat ei näy"): 16.10. lisätyt tapahtumat olivat kuvatta, ja etusivun
  // kuudesta kortista viisi oli tyhjiä, kun ne tulivat vuoroon. Nyt portti scripts/assert-event-images.mjs
  // pysäyttää buildin, jos tulevalla tapahtumalla ei ole kuvaa.
  // Kuva ei ole kortin paikkakunnalta ⇒ krediitissä näkyvä "Kuvassa: …" (photoCredits `pictured`):
  //   new-year = Oulu 31.12.2007 (vapaata Levin/Rovaniemen ilotulituskuvaa ei ole; sama kuva kuin /new-year-heron),
  //   sami-day = Helsinki 6.2.2024, porocup = Tromssa, kuninkuusajot = Jokkmokk (Suomesta ei vapaata poroajokuvaa).
  'new-year': IMG.eventNewYear,
  'arctic-rally': IMG.eventArcticRally, // juuri tämä ralli, 2010
  'sami-day': IMG.eventSamiDay,
  'porocup-rovaniemi': IMG.eventPorocup,
  kuninkuusajot: IMG.eventKuninkuusajot,
  'oulu-music-festival': IMG.eventOuluMusic, // Madetojan sali, jossa avajaiskonsertti on
  inariviikot: IMG.eventInariviikot, // Inarinjärvi heinäkuussa
};

/** Kuvan kohdistus kortissa (CSS background-position), kun keskirajaus leikkaisi aiheen pois. */
const EVENT_FOCUS: Record<string, string> = {
  'sami-day': '50% 28%', // pystykuva: lippu kuvan yläkolmanneksessa
};
export const eventFocus = (id: string): string => EVENT_FOCUS[id] ?? '50% 50%';

/** 🔴🔴 EI VARAVALOKUVAA (Vesa 2026-09-09: *"sama kuva kaikissa?"*).
 *
 *  Ensimmäinen versio palautti yhden neutraalin tapahtumakuvan kaikille joilta
 *  kuva puuttuu. Koska seuraavat kolme tapahtumaa ovat KAIKKI talvitapahtumia
 *  joilta kuva puuttuu, etusivulle tuli **kolme identtistä konserttilava-kuvaa**
 *  vierekkäin — ja ne väittivät kolmen eri tapahtuman näyttävän samalta
 *  rock-festivaalilta. Jutajaiset on folkloristifestivaali ja Levi FIS on
 *  laskettelukilpailu.
 *
 *  ⇒ `null` = tälle tapahtumalle EI ole kuvaa. Kortti renderöi silloin
 *  tummanpuhuvan taustan eikä lainaa toisen tapahtuman valokuvaa. Puuttuva kuva
 *  näyttää puuttuvalta; väärä kuva näyttää väitteeltä.
 *
 *  Oikea korjaus on generoida talvitapahtumille omat kuvat — se on maksullista
 *  työtä ja odottaa Vesan hyväksyntää kustannukselle.
 *
 *  🟢 4.10.2026: tapahtumakuvat ovat nyt Wikimedia Commonsin valokuvia tapahtumasta
 *  tai sen paikasta (data/photoCredits.ts). Yksi kuva = yksi tapahtuma: entiset
 *  yhteiskuvat (jazz, rock, saamelaismusiikki) jaettiin, koska Ylläksen rinnefestivaalin
 *  kuva ei kelpaa Oulun jazzviikolle. */
export const eventImage = (id: string): string | null => EVENT_IMG[id] ?? null;
