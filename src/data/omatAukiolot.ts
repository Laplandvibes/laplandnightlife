/**
 * Paikkojen omat aukioloajat ja osoitteet, kun ne puuttuvat Googlen tilannekuvasta tai paikka on ilmoittanut ajan juhlapyhälle.
 * Lähde on aina paikan oma sivu, luettu 25.12.2026. Jakson ulkopuolella aikaa ei näytetä.
 * Rivi on [viikonpäivä 0 = sunnuntai, avausminuutti, sulkemisminuutti], minuutit keskiyöstä, yli 1440 = seuraava päivä.
 */
export interface OmaJakso {
  w: number[][];
  alku: string;
  loppu: string;
  /** Aika on ilmoitettu juuri näille päiville, joten se kelpaa myös juhlapyhänä ja ohittaa viikkorytmin. */
  paivatty?: true;
  lahde: string;
}

const JOKA = [1, 2, 3, 4, 5, 6, 0];
const joka = (alku: number, loppu: number): number[][] => JOKA.map((d) => [d, alku, loppu]);

export const OMAT_AUKIOLOT: Record<string, OmaJakso[]> = {
  // "Ti–To 16–22.30, Pe 11–4.30, La 16–4.30"
  'oulu|45 Special': [
    { w: [[2, 960, 1350], [3, 960, 1350], [4, 960, 1350], [5, 660, 1710], [6, 960, 1710]], alku: '2026-12-25', loppu: '2027-04-30', lahde: 'https://45special.com/' },
  ],
  // "30.–31.12.2026 klo 18–04", muuten karaoke joka ilta 21–04 kuten Googlessa
  'levi|Ihku': [{ w: joka(1080, 1680), alku: '2026-12-30', loppu: '2026-12-31', paivatty: true, lahde: 'https://barihku.fi/levi' }],
  // "Baari 27.11.–30.12.2026 klo 21–24 (02), 31.12.2026 klo 22–02, 1.1.–18.4.2027 klo 18–24 (02)"
  'levi|Panorama Sky Bar': [
    { w: joka(1260, 1440), alku: '2026-11-27', loppu: '2026-12-30', lahde: 'https://www.kassiopeia.fi/hotel-levi-panorama/ravintolat/panorama-sky-bar/' },
    { w: joka(1320, 1560), alku: '2026-12-31', loppu: '2026-12-31', paivatty: true, lahde: 'https://www.kassiopeia.fi/hotel-levi-panorama/ravintolat/panorama-sky-bar/' },
    { w: joka(1080, 1440), alku: '2027-01-01', loppu: '2027-04-18', lahde: 'https://www.kassiopeia.fi/hotel-levi-panorama/ravintolat/panorama-sky-bar/' },
  ],
  // "16.11.2026 – 4.4.2027: ma – su 11:00 – 23:00"
  'ivalo|Hotel Kultahippu Pub': [{ w: joka(660, 1380), alku: '2026-11-16', loppu: '2027-04-04', lahde: 'https://hotellikultahippu.fi/ravintola-ja-yokerho/' }],
  'pyha-luosto|SportBar Pyhä': [{ w: joka(900, 1440), alku: '2026-12-25', loppu: '2027-04-30', lahde: 'https://www.tulikuuma.fi/restaurant/sport-bar-pyha/' }],
  // "ma–to 14–22, pe–la 12–24, su 12–22"
  'ruka|Colorado Bar': [
    {
      w: [[1, 840, 1320], [2, 840, 1320], [3, 840, 1320], [4, 840, 1320], [5, 720, 1440], [6, 720, 1440], [0, 720, 1320]],
      alku: '2026-12-25', loppu: '2027-04-30', lahde: 'https://www.ravintolacolorado.fi/en/colorado-ruka/',
    },
  ],
};

/** Osoitteet paikkojen omilta sivuilta (samat kuin laplandbars.comissa). */
export const OSOITTEET: Record<string, string> = {
  "levi|V'inkkari": 'Hissitie 6, 99130 Levi',
  'levi|Panorama Sky Bar': 'Tunturitie 205, 99130 Levi',
  'saariselka|Igloo Bar': 'Kiilopääntie 9, 99830 Saariselkä',
  'saariselka|Hotel Riekonlinna Bar': 'Saariseläntie 13, 99830 Saariselkä',
  'yllas|Pirtukellari Night Club': 'Äkäsentie 10, 95970 Äkäslompolo',
  'yllas|Taiga Pub': 'Vaeltajantie 2, 95980 Ylläsjärvi',
  'ruka|Colorado Bar': 'Rukankyläntie 6, 93825 Kuusamo',
  'pyha-luosto|Nightclub Karhu': 'Luostontie 1, 99555 Luosto',
  "pyha-luosto|Santa's Hotel Aurora": 'Luppokeino 1, 99555 Luosto',
  'pyha-luosto|SportBar Pyhä': 'Kultakeronkatu 4, 98530 Pyhätunturi',
  'salla|Ravintola Sallan Maja': 'Hautajärventie 32, 98900 Salla',
};

/** Hakusana kartalle, kun baarilla ei ole omaa karttamerkintää: hotelli, jossa baari on. */
export const KARTTAHAKU: Record<string, string> = {
  'levi|Panorama Sky Bar': 'Hotel Levi Panorama',
  'saariselka|Igloo Bar': 'Kakslauttanen Arctic Resort West Village',
  'saariselka|Hotel Riekonlinna Bar': 'Lapland Hotels Riekonlinna',
  'yllas|Pirtukellari Night Club': 'Lapland Hotels Äkäshotelli',
  'yllas|Taiga Pub': 'Taiga Ylläs',
  'ruka|Colorado Bar': 'Restaurant Colorado Ruka',
  'pyha-luosto|Nightclub Karhu': 'Lapland Hotels Luostotunturi',
  'pyha-luosto|SportBar Pyhä': 'Sport Bar Pyhä',
  'inari|Aanaar': 'Wilderness Hotel Juutua',
  'kemi|SnowCastle Ice Bar': 'SnowExperience365 Kemi',
  'sodankyla|Hotel Sodankylä Bar': 'Hotel Sodankylä',
  'ivalo|Hotel Ivalo Lobby Bar': 'Hotel Ivalo',
};
