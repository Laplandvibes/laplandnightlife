/**
 * Sivuston kuvat. Kaikki ovat oikeita valokuvia: omia (images/ilta) tai Wikimedia Commonsista avoimella lisenssillä
 * (tekijät data/photoCredits.ts). Koot tulevat tiedostosta data/kuvakoot.json, ja kuvan piirtää components/Kuva.tsx.
 */

/**
 * Kesä on yöelämäsivustolla touko–heinäkuu, ei syyskuuhun asti (korjattu 9.9.2026): keskiyön auringon aika on 6.6.–7.7.
 * ja revontulet palaavat elokuun lopussa. Muulloin etusivulla on talvinen iltakuva.
 */
export const isSummerSeason = () => {
  const m = new Date().getMonth() + 1;
  return m >= 5 && m <= 7;
};

export const IMG = {
  // Etusivu: Levin kävelykatu sinisellä hetkellä, ihmisiä kadulla ja valaistut rinteet (Arkke, CC BY 4.0).
  heroHome: '/images/card/city-levi.webp',
  // Etusivu kesällä ja kesäiltojen saunakortti: järvi koivujen välistä klo 0.33 heinäkuussa.
  summerHero: '/images/drive/summerHero.webp',

  primeWindow: '/images/drive/primeWindow.webp',
  primeFilm: '/images/drive/primeFilm.webp',
  primeJuhannus: '/images/drive/primeJuhannus.webp',

  pillarAuroraBars: '/images/drive/pillarAuroraBars.webp',
  pillarNightclubs: '/images/drive/pillarNightclubs.webp',
  pillarEvents: '/images/drive/pillarEvents.webp',
  pillarPhotography: '/images/drive/pillarPhotography.webp',
  pubScene: '/images/drive/pubScene.webp',
  hulluPoro: '/images/ilta/hullu-poro-areena.webp',
  riekonlinna: '/images/ilta/riekonlinna.webp',

  // Retket, oppaat ja verkoston sivustot (components/GygWidget, LinkkiRivit)
  koivut: '/images/ilta/revontulet-koivut.webp',
  mannyt: '/images/ilta/lappi-mannyt.webp',
  taksi: '/images/ilta/rovaniemi-taksi.webp',
  leviIlta: '/images/ilta/levi-ilta.webp',
  koskikatu: '/images/hero/koskikatu-night.webp',
  kemiMerijaa: '/images/ilta/kemi-merijaa.webp',
  auroraLevi: '/images/retki/aurora-levi.webp',
  auroraJarvi: '/images/retki/aurora-jarvi.webp',
  auroraKuuset: '/images/retki/aurora-kuuset.webp',
  auroraInarijarvi: '/images/retki/aurora-inarijarvi.webp',
  sauna: '/images/retki/sauna.webp',
  sauna2: '/images/retki/sauna2.webp',
  pororeki: '/images/retki/pororeki.webp',
  kelkka: '/images/retki/kelkka.webp',
  husky: '/images/retki/husky.webp',
  illallinen: '/images/retki/illallinen.webp',
  lohi: '/images/retki/lohi.webp',
  posio: '/images/retki/posio.webp',
  haaparanta: '/images/retki/haaparanta.webp',
  salmiakki: '/images/retki/salmiakki.webp',
  iglukyla: '/images/retki/iglukyla.webp',
  luosto: '/images/retki/luosto.webp',
  lumihotelli: '/images/retki/lumihotelli.webp',
  pajakyla: '/images/retki/pajakyla.webp',
  mokit: '/images/retki/mokit.webp',
  yojuna: '/images/retki/yojuna.webp',
  oluthuone: '/images/retki/oluthuone.webp',
  baarikyltit: '/images/retki/baarikyltit.webp',
  poro: '/images/retki/poro-metsassa.webp',

  // Tapahtumat. Kuva sanoo saman kuin kortti: tapahtuma tai sen paikka. Muualla otetun kuvan paikka on tekijärivissä (`pictured`).
  eventIjahisIdja: '/images/drive/eventIjahisIdja.webp',
  eventLeviFis: '/images/drive/eventLeviFis.webp',
  eventRukaFis: '/images/drive/eventRukaFis.webp',
  eventNewYear: '/images/drive/eventNewYear.webp',
  eventArcticRally: '/images/drive/eventArcticRally.webp',
  eventSamiDay: '/images/drive/eventSamiDay.webp',
  eventPorocup: '/images/drive/eventPorocup.webp',
  eventKuninkuusajot: '/images/drive/eventKuninkuusajot.webp',
  eventOuluMusic: '/images/drive/eventOuluMusic.webp',
  eventInariviikot: '/images/drive/eventInariviikot.webp',
  eventFilmFestival: '/images/drive/eventFilmFestival.webp',
  eventRockFestival: '/images/drive/eventRockFestival.webp',
  eventJazz: '/images/drive/eventJazz.webp',
  eventCityRock: '/images/drive/eventCityRock.webp',

  // Kesäillat
  summerSodankyla: '/images/drive/summerSodankyla.webp',
  summerJuhannus: '/images/drive/summerJuhannus.webp',
  summerSwim: '/images/drive/summerSwim.webp',
  summerCycle: '/images/drive/summerCycle.webp',
  summerOulu: '/images/drive/summerOulu.webp',
  summerRovaniemi: '/images/drive/summerRovaniemi.webp',
  summerJazz: '/images/drive/summerJazz.webp',
  summerAirGuitar: '/images/drive/summerAirGuitar.webp',
  summerTunturi: '/images/ilta/tunturi-ilta.webp',
};

/**
 * Baarien kuvat paikkakuntasivun korteissa (kolme ensimmäistä samat kuin laplandbars.comissa, tekijät data/photoCredits.ts).
 * Kuvat näkyvät vain, kun paikkakunnan jokaisella baarilla on kuva (CityPage), joten yksi kortti ei jää kuvattomaksi.
 * Panorama Sky Barin kuva on näkymä Levin tunturista kylään, ei baarista.
 */
export const PAIKKAKUVAT: Record<string, string> = {
  'levi|Hullu Poro Areena': '/images/venues/hullu-poro-areena.webp',
  'levi|Ihku': '/images/venues/bar-ihku.webp',
  "levi|V'inkkari": '/images/venues/v-inkkari.webp',
  'levi|Panorama Sky Bar': '/images/ilta/levi-kyla-ylhaalta.webp',
};

/** object-position, kun keskirajaus leikkaisi aiheen. */
export const PAIKKAKUVAN_KOHTA: Record<string, string> = { 'levi|Panorama Sky Bar': '50% 88%' };
