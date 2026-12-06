/**
 * Image registry — self-hosted under /images/drive/.
 *
 * 2026-06-09: migrated every Google Drive (lh3.googleusercontent.com) hotlink
 * to a locally-hosted, sharp-optimized WebP under public/images/drive/. Drive
 * was throttling real mobile traffic, leaving blank/dark blocks. Source Drive
 * file IDs are preserved in scripts/dl-drive.mjs for re-fetch if needed.
 */

/**
 * Seasonal switch — true May–Sep (months 5–9), false Oct–Apr.
 * Drives the home hero so the site shows midnight-sun summer nightlife in
 * summer and the aurora/neon winter scene the rest of the year.
 */
/**
 * 🔴🔴 KESÄ ON TÄÄLLÄ TOUKO–HEINÄKUU, EI TOUKO–SYYSKUU (korjattu 2026-09-09).
 *
 * Verkoston yleinen `seasonal()` käyttää touko–syyskuuta. Se on oikein
 * sivustolle joka myy maisemaa, mutta **väärin sivustolle joka myy yötä**:
 * keskiyön auringon ikkuna on sivuston OMAN datan mukaan 6.6.–7.7. ja
 * kaupunkien pikafaktoissa revontulikausi on syys–maalis. Touko–syys-rajalla
 * etusivu myi 8.9. juhannuskokkoja ja väitti ettei aurinko käy horisontin alla.
 * Vesa 9.9.: *"en pidä yhtään tästä hero-osion h2-teksteistä, jotenkin ei sovi"*
 * — teksti ei sopinut KUVAAN, ja molemmat olivat väärän kauden puolella.
 *
 * 🟢 Tämä EI riko `gate:og`ia: portti vertaa vain `functions/og.jpg.js`:ää
 * kanoniseen malliin (`scripts/og/audit.mjs:49`), ei tätä tiedostoa.
 * 🔴 Sivuvaikutus: elo–syyskuussa jakokortti näyttää yhä kesää vaikka sivu on
 * talvinen. Se on pienempi virhe kuin sivu joka valehtelee, ja korjaantuu vasta
 * jos OG-malliin lisätään kolmas kausi koko verkostoon.
 */
export const isSummerSeason = () => {
  const m = new Date().getMonth() + 1;
  return m >= 5 && m <= 7;
};

export const IMG = {
  // Site hero — local file so index.html <link rel="preload"> matches the fetch.
  // Winter (Oct–Apr) default; summer hero is selected at runtime in Hero.tsx
  // via isSummerSeason() + heroHomeSeasonal().
  // 6.12.2026 (Vesa: "etusivun hero osio aivan paaska"): entinen revontulikuva (Juoksenki) näytti sähkölinjat
  // taivaan poikki ja oranssiksi valaistut puut, eikä siinä ollut yöelämää. Nyt Rovaniemen Koskikatu illalla:
  // baarien terassit ja kävelykatu, se kierros, josta sivu kertoo. Kuvassa ei ole lunta (2.11.2015).
  heroHome: '/images/hero/koskikatu-night.webp',

  // Prime-time cards
  primeWindow: '/images/drive/primeWindow.webp',
  primeFilm: '/images/drive/primeFilm.webp',
  primeJuhannus: '/images/drive/primeJuhannus.webp',

  // Pillar hero backgrounds (per pillar, on-brand images Vesa created)
  pillarAuroraBars: '/images/drive/pillarAuroraBars.webp',
  pillarNightclubs: '/images/drive/pillarNightclubs.webp',
  pillarEvents: '/images/drive/pillarEvents.webp',
  pillarEventsAlt: '/images/drive/pillarEventsAlt.webp',
  pillarPhotography: '/images/drive/pillarPhotography.webp',
  pillarPhotographyAlt: '/images/drive/pillarPhotographyAlt.webp',
  pillarSummer: '/images/drive/pillarSummer.webp',

  // Atmospheric extras (HF-generated — moody venues + scenes)
  iceBar: '/images/drive/iceBar.webp',
  iceCastle: '/images/drive/iceCastle.webp',
  pubScene: '/images/drive/pubScene.webp',

  // Summer Nights pillar — bespoke set. Warm peach-gold palette, midnight-sun
  // window. These override the generic pillarSummer hero on /summer-nights.
  summerHero: '/images/drive/summerHero.webp',
  // Tapahtumakorttien omat kuvat. Ennen 2026-08-10 tapahtumat lainasivat
  // kaupunkikohtausten ja paikallislistan kuvia, jolloin kuusi kuvaa esiintyi
  // kahdesti samalla sivulla (Vesa: verkoston kuva-auditti). Nämä renderöityvät
  // CSS-taustakuvina, minkä takia <img>-pohjainen mittari ei nähnyt niitä.
  // Talvitapahtumien omat kuvat (9.9.2026). Naita ei ollut lainkaan, joten
  // etusivulle tuli tummia tyhjia kortteja.
  // 🟢 4.10.2026: valtaosa alla olevista on nyt Wikimedia Commonsin VALOKUVIA, ei
  // tekoälykuvitusta — tekijät, lisenssit ja kuitit `data/photoCredits.ts`. Tiedostonimet
  // pidettiin, jotta välimuistitagi (?v=) ja kaikki viittaukset pysyvät. Yhä tekoälyä:
  // eventJutajaiset, eventSamiMusic (Saamelaisten viikko), summerSauna ja kaupunkikortti
  // city-pyha — aitoa vapaata kuvaa juuri niistä ei löytynyt (haut kirjattu muistiin).
  // Yhteiset kuvat jaettiin tapahtumittain: kuva sanoo saman kuin kortti.
  eventIjahisIdja: '/images/drive/eventIjahisIdja.webp',
  eventFrozenPeople: '/images/drive/eventFrozenPeople.webp',
  eventYllasSoikoon: '/images/drive/eventYllasSoikoon.webp',
  // Etusivun Levi / Hullu Poro -kortti (ennen lainasi /nightclubs-heron).
  sceneLevi: '/images/drive/sceneLevi.webp',
  eventJutajaiset: '/images/drive/eventJutajaiset.webp',
  eventLeviFis: '/images/drive/eventLeviFis.webp',
  eventRukaFis: '/images/drive/eventRukaFis.webp',
  eventChristmas: '/images/drive/eventChristmas.webp',
  eventNewYear: '/images/drive/eventNewYear.webp',
  // 6.12.2026: kalenterin talven ja kesän 2027 tapahtumat (Wikimedia Commons, data/photoCredits.ts).
  // Ulkomailla otetuissa kuvissa näkyvä "Kuvassa: …" -merkintä (photoCredits `pictured`).
  eventArcticRally: '/images/drive/eventArcticRally.webp',
  eventSamiDay: '/images/drive/eventSamiDay.webp',
  eventPorocup: '/images/drive/eventPorocup.webp',
  eventKuninkuusajot: '/images/drive/eventKuninkuusajot.webp',
  eventOuluMusic: '/images/drive/eventOuluMusic.webp',
  eventInariviikot: '/images/drive/eventInariviikot.webp',
  eventMidnightSun: '/images/drive/eventMidnightSun.webp',
  eventFilmFestival: '/images/drive/eventFilmFestival.webp',
  eventRockFestival: '/images/drive/eventRockFestival.webp',
  eventJazz: '/images/drive/eventJazz.webp',
  eventSamiMusic: '/images/drive/eventSamiMusic.webp',
  eventCityRock: '/images/drive/eventCityRock.webp',
  summerSodankyla: '/images/drive/summerSodankyla.webp',
  summerJuhannus: '/images/drive/summerJuhannus.webp',
  summerSwim: '/images/drive/summerSwim.webp',
  summerCycle: '/images/drive/summerCycle.webp',
  summerOulu: '/images/drive/summerOulu.webp',
  summerRovaniemi: '/images/drive/summerRovaniemi.webp',
  summerJazz: '/images/drive/summerJazz.webp',
  summerAirGuitar: '/images/drive/summerAirGuitar.webp',
  summerNordkapp: '/images/drive/summerNordkapp.webp',
  summerSauna: '/images/drive/summerSauna.webp',

  // HF-generated atmospheric library — section backgrounds, parallax, city teasers
  hf: [
    '/images/drive/hf0.webp',
    '/images/drive/hf1.webp',
    '/images/drive/hf2.webp',
    '/images/drive/hf3.webp',
    '/images/drive/hf4.webp',
    '/images/drive/hf5.webp',
    '/images/drive/hf6.webp',
    '/images/drive/hf7.webp',
    '/images/drive/hf8.webp',
    '/images/drive/hf9.webp',
    '/images/drive/hf10.webp',
    '/images/drive/hf11.webp',
    '/images/drive/hf12.webp',
    '/images/drive/hf13.webp',
    '/images/drive/hf14.webp',
    '/images/drive/hf15.webp',
    '/images/drive/hf16.webp',
    '/images/drive/hf17.webp',
    '/images/drive/hf18.webp',
    '/images/drive/hf19.webp',
    '/images/drive/hf20.webp',
    '/images/drive/hf21.webp',
    '/images/drive/hf22.webp',
    '/images/drive/hf23.webp',
    '/images/drive/hf24.webp',
    '/images/drive/hf25.webp',
    '/images/drive/hf26.webp',
    '/images/drive/hf27.webp',
  ],
};

/**
 * Home hero background, resolved by season at call time.
 * Summer (May–Sep): warm midnight-sun summer-nights scene.
 * Winter (Oct–Apr): aurora/neon bars scene.
 */
export const heroHomeSeasonal = () =>
  // Summer home hero = the Midsummer-bonfire night scene (a real "Lapland summer
  // night": people, warm twilight). Less washed-out than the old generic lake →
  // better text contrast, and on-theme for a nightlife site. (/summer-nights still
  // uses IMG.summerHero, unchanged.)
  isSummerSeason() ? '/images/drive/summerJuhannus.webp' : IMG.heroHome;
