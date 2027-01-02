/**
 * Avoimella lisenssillä käytettyjen valokuvien tekijätiedot JA lisenssikuitti.
 *
 * Vesa 4.10.2026: *"tee ne kaikki"* = verkoston tekoälykuvat aidoiksi valokuviksi.
 * Tämä sivusto oli lähes kokonaan tekoälykuvitusta (kaupunkiherot, tapahtumakortit,
 * kesäöiden kortit). Jokainen alla oleva tiedosto on Wikimedia Commonsin valokuva,
 * tarkistettu 4.10.2026:
 *   - Paikka ja aihe Commonsin kuvauksesta, luokista ja päiväyksestä (pikkukuva ja
 *     tiedostonimi eivät kerro aihetta, ohje 01-kuvat §6 3c).
 *   - Lisenssi ei NC eikä ND; tekijä ja lisenssi Commonsin rajapinnasta, tiedoston
 *     sha1 = rajapinnan sha1.
 *   - Ei käytössä toisella LV-sivustolla: _kuvavaihto-20261004/claim.mjs (varauskirja,
 *     git grep 29 repoon, 64×36-pikselivertailu) + saman kuvaussession sisarruudut
 *     katsottu käsin (Bufflerin Saariselkä-revontulet hylätty: weddingsin sarja).
 *
 * 🔴 Tiedostoa EI rajata eikä muokata: vain pienennys + WebP/AVIF. Rajaus tapahtuu
 * selaimessa (background-size: cover / object-cover). CC BY-SA -kuvan rajattu tiedosto
 * olisi muokattu teos (01-kuvat §6.6). Siksi `PillarHero` ei myöskään saturoi
 * krediteillistä kuvaa (filter: saturate oli tekoälykuvitusta varten).
 *
 * 🔴 Krediitti piirtyy kuvan päälle kuvan polun perusteella (`ImageMark`), ei
 * kutsupaikassa: sama tiedosto on usealla pinnalla, ja yhdestä unohtunut merkintä olisi
 * lisenssirikkomus juuri siellä. Linkin sisällä olevassa kortissa merkintä on pelkkää
 * tekstiä; linkit ovat sivun lopun kuvaluettelossa (`PhotoCreditList`).
 *
 * 🔴 BY-SA-kuva EI saa mennä jakokorttiin (lv_permanent_rules §34.2): korttien lähteet
 * `scripts/routes.json` ogCard.hero osoittavat CC0/PD-kuviin.
 *
 * Kuitti: lähde (Commons-tiedostosivu), tunniste (tiedostonimi), lisenssi, hakupäivä, 0 €.
 */
export type PhotoCredit = {
  /** Tekijä sanasta sanaan kuten Commonsissa. */
  author: string;
  license: string;
  /** Tyhjä vain public domain -kuvalla (ei lisenssitekstiä linkitettäväksi). */
  licenseUrl: string;
  /** Commonsin tiedostosivu. */
  sourceUrl: string;
  /** Tiedoston nimi Commonsissa. */
  title: string;
  /** Mitä kuvassa oikeasti on (alt). */
  alt: string;
  taken: string;
  changes: string;
  fetched: string;
  cost: '0 €';
  /**
   * Missä kuva on otettu, kun se EI ole kortin tai sivun nimeämä paikka (6.12.2026). Näkyy krediitin
   * yläpuolella sivun kielellä ("Kuvassa: Tromssa, Norja"), jotta toisen paikan kuva ei esiinny
   * kortin tapahtumapaikan kuvana (muistin _kuvavaihto OHJE §2 b). Puuttuva kieli = englanti.
   */
  pictured?: { en: string } & Partial<Record<'fi' | 'sv' | 'de' | 'es' | 'fr' | 'it' | 'nl' | 'pt-BR' | 'ja' | 'ko' | 'zh-CN', string>>;
};

export const PHOTO_CREDITS: Record<string, PhotoCredit> = {
  "/images/card/city-levi.webp": {
    author: "Arkke", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Levi_Center_2.jpg", title: "Levi Center 2.jpg",
    alt: "The pedestrian street in Levi village centre at dusk in March, ski slopes behind",
    taken: "2023-03-01 18:23:59", changes: "Pienennetty 4000×3000 → .webp 2560x1920, .avif 2560x1920; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-saariselka.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Saariselk%C3%A4_Inn_and_Panimo_Pub_in_Saariselk%C3%A4,_Inari,_Lapland,_Finland,_2021_September.jpg", title: "Saariselkä Inn and Panimo Pub in Saariselkä, Inari, Lapland, Finland, 2021 September.jpg",
    alt: "Saariselkä Inn and Local Pub Panimo in Saariselkä village in September",
    taken: "2021-09-18 11:28:02", changes: "Pienennetty 3000×1822 → .webp 2560x1555, .avif 2560x1555; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-yllas.webp": {
    author: "Tatiana Bashinskaya", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lapland,_Finland_-_panoramio_(9).jpg", title: "Lapland, Finland - panoramio (9).jpg",
    alt: "Skiers and gondola lifts against a low January sun on Ylläs fell",
    taken: "5 January 2013", changes: "Pienennetty 4256×2832 → .webp 2560x1703, .avif 2560x1703; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-oulu.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kirkkokatu_Oulu_20131221_02.JPG", title: "Kirkkokatu Oulu 20131221 02.JPG",
    alt: "Kirkkokatu on the Rotuaari pedestrian street in Oulu under December lights",
    taken: "21 December 2013, 06:39:2", changes: "Pienennetty 4325×3215 → .webp 2560x1903, .avif 2560x1903; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-inari.webp": {
    author: "Kat1100", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Inari-sreetscene_20200203141555.jpg", title: "Inari-sreetscene 20200203141555.jpg",
    alt: "The snowy main road through Inari village in February",
    taken: "2020-02-03 14:15:55", changes: "Pienennetty 3264×1836 → .webp 2560x1440, .avif 2560x1440; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-ruka.webp": {
    author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ruka_Village_(8361909910).jpg", title: "Ruka Village (8361909910).jpg",
    alt: "Ruka village centre in the January blue hour, seen from the lookout tower",
    taken: "2013-01-04 12:41", changes: "Pienennetty 1600×1067 → .webp 1600x1067, .avif 1600x1067; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/venue-street-bar.webp": {
    author: "Htm", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kittil%C3%A4_kirkonkyl%C3%A4_1.jpg", title: "Kittilä kirkonkylä 1.jpg",
    alt: "The main street of Kittilä village on a sunny March day",
    taken: "2013-03-30", changes: "Pienennetty 4064×2709 → .webp 2560x1706, .avif 2560x1706; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/card/city-muonio.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Aurora_arch_over_Pallastunturi_in_Muonio,_Finland,_2019_January.jpg", title: "Aurora arch over Pallastunturi in Muonio, Finland, 2019 January.jpg",
    alt: "An aurora arch over the Pallastunturi fells in Muonio on a January night",
    taken: "2019-01-20", changes: "Pienennetty 4000×1491 → .webp 2560x954, .avif 2560x954; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/hero/koskikatu-night.webp": {
    author: "Hansjoerg Eberle", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Rovaniemi,_Finland_-_panoramio_(15).jpg", title: "Rovaniemi, Finland - panoramio (15).jpg",
    alt: "Bar terraces on Koskikatu in central Rovaniemi at night",
    taken: "2 November 2015", changes: "Pienennetty 5184×3456 → .webp 2560x1707; ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
  },
  "/images/drive/pillarAuroraBars.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Gentle_but_wide_green_aurora_display_over_Tuikku,_Kittil%C3%A4,_Lapland,_Finland,_2023_September.jpg", title: "Gentle but wide green aurora display over Tuikku, Kittilä, Lapland, Finland, 2023 September.jpg",
    alt: "Northern lights over the fell-top restaurant Tuikku on Levi",
    taken: "2023-09-15", changes: "Pienennetty 4200×2801 → .webp 2560x1707; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/pillarNightclubs.webp": {
    author: "Santeri Viinamäki", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nightclub_20170423.jpg", title: "Nightclub 20170423.jpg",
    alt: "People on a dance floor under blue lights in a Finnish nightclub",
    taken: "2017-04-23 00:41:04", changes: "Pienennetty 4640×2610 → .webp 2560x1440; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/pillarEvents.webp": {
    author: "Binta.jabbi", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Qstock2023_fiilikset_teemuliikanen-59.jpg", title: "Qstock2023 fiilikset teemuliikanen-59.jpg",
    alt: "Sparklers above a stage and the crowd at Qstock festival in Oulu",
    taken: "2023-09-05", changes: "Pienennetty 6048×4024 → .webp 2560x1703; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/pillarPhotography.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lunar_eclipse_and_light_pillars_as_seen_from_S%C3%A4rkij%C3%A4rvi_in_Muonio,_Lapland,_Finland,_2019_January_-_2.jpg", title: "Lunar eclipse and light pillars as seen from Särkijärvi in Muonio, Lapland, Finland, 2019 January - 2.jpg",
    alt: "Light pillars and a lunar eclipse over lake Särkijärvi in Muonio, January night",
    taken: "2019-01-21", changes: "Pienennetty 5000×2221 → .webp 2560x1137; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerHero.webp": {
    author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sunset_in_Kuusamo,_Finland_2022.jpg", title: "Sunset in Kuusamo, Finland 2022.jpg",
    alt: "A lake glowing through birches, seen from a cabin porch at half past midnight in Kuusamo in July",
    taken: "2022-07-09 00:33:07", changes: "Pienennetty 6198×4032 → .webp 2560x1665; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/pubScene.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kirkkokatu_10_Oulu_20111224.JPG", title: "Kirkkokatu 10 Oulu 20111224.JPG",
    alt: "Pub Oluthuone Leskinen on the Rotuaari pedestrian street in Oulu at night",
    taken: "24 December 2011", changes: "Pienennetty 3000×2369 → .webp 1600x1263; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventLeviFis.webp": {
    author: "Hansjoerg Eberle", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kittil%C3%A4,_Finland_-_panoramio_(54).jpg", title: "Kittilä, Finland - panoramio (54).jpg",
    alt: "A snow cannon making snow on a Levi slope in early November",
    taken: "5 November 2015", changes: "Pienennetty 5184×3456 → .webp 1600x1067; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventRukaFis.webp": {
    author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ruka_(25484194716).jpg", title: "Ruka (25484194716).jpg",
    alt: "A lit cross-country ski track at night in Ruka, ski slopes behind",
    taken: "2016-02-27 18:40", changes: "Pienennetty 3072×1728 → .webp 1600x900; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventNewYear.webp": {
    author: "Estormiz", license: "Public domain", licenseUrl: "",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:New_year_fireworks_Oulu_2008.JPG", title: "New year fireworks Oulu 2008.JPG",
    alt: "New Year's Eve fireworks in Oulu",
    taken: "31 December 2007", changes: "Pienennetty 2048×1797 → .webp 1600x1404; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
    pictured: {
      en: 'Pictured: Oulu, 31 December 2007', fi: 'Kuvassa: Oulu 31.12.2007', sv: 'På bilden: Uleåborg 31.12.2007',
      de: 'Im Bild: Oulu, 31.12.2007', es: 'En la foto: Oulu, 31 de diciembre de 2007', 'pt-BR': 'Na foto: Oulu, 31 de dezembro de 2007',
      fr: 'Sur la photo : Oulu, 31 décembre 2007', it: 'Nella foto: Oulu, 31 dicembre 2007', nl: 'Op de foto: Oulu, 31 december 2007',
      ja: '撮影地：オウル（2007年12月31日）', ko: '촬영지: Oulu, 2007년 12월 31일', 'zh-CN': '拍摄地：奥卢，2007 年 12 月 31 日',
    },
  },
  "/images/drive/eventFilmFestival.webp": {
    author: "Kimberli Mäkäräinen", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sk%C3%A1bmagovat_2024_Muot%C3%A2teatter_olgoseini.jpg", title: "Skábmagovat 2024 Muotâteatter olgoseini.jpg",
    alt: "The lit snow wall of the Skábmagovat film festival snow theatre in Inari",
    taken: "2024-01-26 19:35:45", changes: "Pienennetty 3121×2099 → .webp 1600x1076; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventIjahisIdja.webp": {
    author: "Tevfik Teker", license: "CC BY 3.0", licenseUrl: "https://creativecommons.org/licenses/by/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sajos_-_panoramio.jpg", title: "Sajos - panoramio.jpg",
    alt: "Sajos, the Sámi cultural centre in Inari, on a June evening",
    taken: "15 June 2013", changes: "Pienennetty 3888×2592 → .webp 1600x1067; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventCityRock.webp": {
    author: "Xepheid", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Ounaspaviljonki1.JPG", title: "Ounaspaviljonki1.JPG",
    alt: "The Ounaspaviljonki outdoor stage by the river in Rovaniemi",
    taken: "2014-08-16 15:56:39", changes: "Pienennetty 2272×1704 → .webp 1600x1200; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventJazz.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kauppurienkatu_Oulu_20150722.jpg", title: "Kauppurienkatu Oulu 20150722.jpg",
    alt: "The Rotuaari pedestrian street in Oulu in July",
    taken: "22 July 2015", changes: "Pienennetty 3300×1859 → .webp 1600x901; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerAirGuitar.webp": {
    author: "Juuso Haarala / AGWC", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:AGWC_crowd_and_media.jpg", title: "AGWC crowd and media.jpg",
    alt: "The crowd and photographers at the Air Guitar World Championships in Oulu, 2019",
    taken: "2019-08-23", changes: "Pienennetty 3543×2365 → .webp 1600x1068; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/eventRockFestival.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Fireworks_in_Qstock_20120729.JPG", title: "Fireworks in Qstock 20120729.JPG",
    alt: "Fireworks closing the Qstock festival in Oulu",
    taken: "29 July 2012", changes: "Pienennetty 2452×2348 → .webp 1600x1532; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/primeWindow.webp": {
    author: "Catrin1000", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Polaarp%C3%A4ev.jpg", title: "Polaarpäev.jpg",
    alt: "The sun just above the horizon over a still lake five minutes after midnight",
    taken: "2011-06-13 00:05", changes: "Pienennetty 3648×2736 → .webp 1600x1200; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/primeFilm.webp": {
    author: "Pallarim (Finnish Wikipedia)", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Jono_Rosetta-elokuvaan_Sodankyl%C3%A4ss%C3%A4_2005.jpg", title: "Jono Rosetta-elokuvaan Sodankylässä 2005.jpg",
    alt: "A queue outside a screening at the Midnight Sun Film Festival in Sodankylä, 2005",
    taken: "2005-06-17", changes: "Pienennetty 1046×592 → .webp 1046x592; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/primeJuhannus.webp": {
    author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Midsummer_in_Kilpisj%C3%A4rvi,_Lapland_(52222783881).jpg", title: "Midsummer in Kilpisjärvi, Lapland (52222783881).jpg",
    alt: "A Midsummer bonfire by lake Kilpisjärvi under the evening sun",
    taken: "2022-06-24 21:09", changes: "Pienennetty 6123×4082 → .webp 1600x1067; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerOulu.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kuusisaari_Oulu_20220522.jpg", title: "Kuusisaari Oulu 20220522.jpg",
    alt: "The beach at Kuusisaari island in Oulu in late May",
    taken: "22 May 2022", changes: "Pienennetty 4500×2533 → .webp 1600x901; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerRovaniemi.webp": {
    author: "Leonhard Lenz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Koskikatu_Rovaniemi_2022-09-15_05.jpg", title: "Koskikatu Rovaniemi 2022-09-15 05.jpg",
    alt: "Koskikatu pedestrian street in central Rovaniemi",
    taken: "2022-09-15 16:33:33", changes: "Pienennetty 8384×5612 → .webp 1600x1071; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerSodankyla.webp": {
    author: "BishkekRocks", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sodankyl%C3%A4_vanha_kirkko.JPG", title: "Sodankylä vanha kirkko.JPG",
    alt: "The old church of Sodankylä in August",
    taken: "2007-08-29", changes: "Pienennetty 2304×1728 → .webp 1600x1200; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerJuhannus.webp": {
    author: "Ninara", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Midsummer_in_Kilpisj%C3%A4rvi,_Lapland_(52222783091).jpg", title: "Midsummer in Kilpisjärvi, Lapland (52222783091).jpg",
    alt: "A Midsummer bonfire burning by lake Kilpisjärvi, fells across the water",
    taken: "2022-06-24 21:04", changes: "Pienennetty 5368×3894 → .webp 2560x1857; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerJazz.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kauppurienkatu_Oulu_20160626.jpg", title: "Kauppurienkatu Oulu 20160626.jpg",
    alt: "Restaurant terraces on Kauppurienkatu in Oulu in June",
    taken: "26 June 2016", changes: "Pienennetty 4500×3169 → .webp 1600x1127; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerCycle.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Hupisaaret_Bridge_Oulu_20150517.jpg", title: "Hupisaaret Bridge Oulu 20150517.jpg",
    alt: "A white footbridge in Hupisaaret park, Oulu",
    taken: "17 May 2015", changes: "Pienennetty 3500×2332 → .webp 1600x1066; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  "/images/drive/summerSwim.webp": {
    author: "Xepheid", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Vaaranlampi_20200620.jpg", title: "Vaaranlampi 20200620.jpg",
    alt: "Vaaranlampi pond in Rovaniemi on a June night",
    taken: "2020-06-20 23:10:33", changes: "Pienennetty 4128×3096 → .webp 1600x1200; ei rajausta, ei muita muutoksia.", fetched: '2026-10-04', cost: '0 €',
  },
  // ── 6.12.2026: kalenterin kuvattomat tapahtumat (Vesa: "monet kuvat ei näy"). Haettu Commonsin
  //    rajapinnasta, sha1 = rajapinnan sha1, claim.mjs check VAPAA + saman päivän sisarruudut katsottu.
  "/images/drive/eventArcticRally.webp": {
    author: "Vakie81", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Kimi-tunturi10-ss8-03.png", title: "Kimi-tunturi10-ss8-03.png",
    alt: "A rally car on a snowy special stage at Arctic Lapland Rally 2010 near Rovaniemi",
    taken: "30 January 2010", changes: "Pienennetty 1920×994 → .webp 1600x828; ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
  },
  "/images/drive/eventSamiDay.webp": {
    author: "Kimberli Mäkäräinen", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Helsingin_p%C3%A4%C3%A4rautatieasema_saamelaisten_kansallisp%C3%A4iv%C3%A4n%C3%A4_2024.jpg", title: "Helsingin päärautatieasema saamelaisten kansallispäivänä 2024.jpg",
    alt: "The Sámi flag flying above Helsinki Central Station on Sámi National Day 2024",
    taken: "6 February 2024", changes: "Pienennetty 3000×4000 → .webp 1200x1600; ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
    pictured: {
      en: 'Pictured: Helsinki, 6 February 2024', fi: 'Kuvassa: Helsinki 6.2.2024', sv: 'På bilden: Helsingfors 6.2.2024',
      de: 'Im Bild: Helsinki, 6.2.2024', es: 'En la foto: Helsinki, 6 de febrero de 2024', 'pt-BR': 'Na foto: Helsinque, 6 de fevereiro de 2024',
      fr: 'Sur la photo : Helsinki, 6 février 2024', it: 'Nella foto: Helsinki, 6 febbraio 2024', nl: 'Op de foto: Helsinki, 6 februari 2024',
      ja: '撮影地：ヘルシンキ（2024年2月6日）', ko: '촬영지: Helsinki, 2024년 2월 6일', 'zh-CN': '拍摄地：赫尔辛基，2024 年 2 月 6 日',
    },
  },
  "/images/drive/eventPorocup.webp": {
    author: "anjči from London, UK", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Reindeer_race,_Troms%C3%B8_Norway.jpg", title: "Reindeer race, Tromsø Norway.jpg",
    alt: "A reindeer race on Sámi National Day 2011 in Tromsø, Norway",
    taken: "6 February 2011", changes: "Muunnettu .webp-muotoon 1286x854 (alkuperäinen koko); ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
    pictured: {
      en: 'Pictured: Tromsø, Norway', fi: 'Kuvassa: Tromssa, Norja', sv: 'På bilden: Tromsø, Norge',
      de: 'Im Bild: Tromsø, Norwegen', es: 'En la foto: Tromsø (Noruega)', 'pt-BR': 'Na foto: Tromsø, Noruega',
      fr: 'Sur la photo : Tromsø, Norvège', it: 'Nella foto: Tromsø, Norvegia', nl: 'Op de foto: Tromsø, Noorwegen',
      ja: '撮影地：ノルウェーのトロムソ', ko: '촬영지: 노르웨이 Tromsø', 'zh-CN': '拍摄地：挪威特罗姆瑟',
    },
  },
  "/images/drive/eventKuninkuusajot.webp": {
    author: "Skogsfrun", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Renkapp_talvatis.jpg", title: "Renkapp talvatis.jpg",
    alt: "A reindeer race on frozen lake Talvatis at the Jokkmokk winter market in Sweden, 2017",
    taken: "3 February 2017", changes: "Muunnettu .webp-muotoon 1000x727 (alkuperäinen koko); ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
    pictured: {
      en: 'Pictured: Jokkmokk, Sweden', fi: 'Kuvassa: Jokkmokk, Ruotsi', sv: 'På bilden: Jokkmokk',
      de: 'Im Bild: Jokkmokk, Schweden', es: 'En la foto: Jokkmokk (Suecia)', 'pt-BR': 'Na foto: Jokkmokk, Suécia',
      fr: 'Sur la photo : Jokkmokk, Suède', it: 'Nella foto: Jokkmokk, Svezia', nl: 'Op de foto: Jokkmokk, Zweden',
      ja: '撮影地：スウェーデンのヨックモック', ko: '촬영지: 스웨덴 Jokkmokk', 'zh-CN': '拍摄地：瑞典约克莫克',
    },
  },
  "/images/drive/eventOuluMusic.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Madetoja_Hall_Oulu_20110503.JPG", title: "Madetoja Hall Oulu 20110503.JPG",
    alt: "The wooden ceiling and stage of Madetoja Hall in the Oulu Music Centre",
    taken: "3 May 2011", changes: "Pienennetty 3900×2602 → .webp 1600x1067; ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
  },
  "/images/drive/eventInariviikot.webp": {
    author: "VogelainenMikael", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Inari,_Finland_-_panoramio_(17).jpg", title: "Inari, Finland - panoramio (17).jpg",
    alt: "A floatplane on the shore of Lake Inari in July, the sun low over the lake",
    taken: "8 July 2014", changes: "Pienennetty 2816×2112 → .webp 1600x1200; ei rajausta, ei muita muutoksia.", fetched: '2026-12-06', cost: '0 €',
  },
  "/images/ilta/kemi-sampo.webp": {
    author: "Lionster", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sampo_lapland.jpg", title: "Sampo lapland.jpg",
    alt: "Icebreaker Sampo in the ice at night, the deck lights are on",
    taken: "2017-02-16 20:46:49", changes: "Pienennetty 3264×2448 → 1600×1200; ei rajausta, ei muita muutoksia. sha1 dbae524a3b8cd733b8e9f5139c1d2b15f5f2e04c.", fetched: '2026-12-25', cost: '0 €',
  },
  // Kemin jakokortin kuva. Ei näy sivulla, mutta CC BY vaatii tekijän: rivi tulee Kemin sivun luetteloon (PhotoCredit.tsx JAKOKUVA).
  "/images/jako/city-kemi.webp": {
    author: "arcticroute.com", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:A_Finnish_icebreaker.jpg", title: "A Finnish icebreaker.jpg",
    alt: "The bow of icebreaker Sampo on the sea ice",
    taken: "2005-03-12 13:45", changes: "Rajattu jakokortin muotoon (1704×599). sha1 3245de5f98f1483f22f0c6db96c2a624c8d00270.", fetched: '2026-12-25', cost: '0 €',
    pictured: { en: 'Share image, cropped', fi: 'Jakokuva, rajattu', sv: 'Delningsbild, beskuren', de: 'Vorschaubild, zugeschnitten', es: 'Imagen para compartir, recortada', fr: 'Image de partage, recadrée', it: 'Immagine di condivisione, ritagliata', nl: 'Deelafbeelding, bijgesneden', 'pt-BR': 'Imagem de compartilhamento, recortada', ja: '共有用画像、トリミング済み', ko: '공유용 이미지, 잘라냄', 'zh-CN': '分享图，已裁剪' },
  },
  // Panorama Sky Barin kortti: näkymä samalta tunturilta, ei baarin sisältä. Sama kuvaaja kuvasi Hotel Levi Panoraman neljä minuuttia aiemmin.
  "/images/ilta/levi-kyla-ylhaalta.webp": {
    author: "DanielMichaelPerry", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Sirkka_from_Levi,_Finland.jpg", title: "Sirkka from Levi, Finland.jpg",
    alt: "Levi village from the fell at dusk in January, lights in the houses and a lit ski slope",
    taken: "2023-01-13 15:08:23", changes: "Pienennetty 4032×3024 → 1600×1200; ei rajausta, ei muita muutoksia. sha1 703dca8adafbbeba2f9e0687f7094d105fd85842.", fetched: '2027-01-01', cost: '0 €',
  },
  // Kemin jääbaarin kortit: yleinen talvikuva Kemin edustalta, koska jääbaarista ei ole vapaata kuvaa.
  "/images/ilta/kemi-merijaa.webp": {
    author: "Eduard47", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:2017-03-23_Touristen_im_Eis_warten_auf_Eisbrecher_SAMPO.jpg", title: "2017-03-23 Touristen im Eis warten auf Eisbrecher SAMPO.jpg",
    alt: "Snowmobiles and three people on the sea ice off Kemi in March",
    taken: "2017-03-23 17:17:02", changes: "Pienennetty 4752×3168 → 1600×1067; ei rajausta, ei muita muutoksia. sha1 38b0481244ee29810978bb3948fe5fe045cbbf93.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/ilta/salla-keselmajarvi.webp": {
    author: "MKFI", license: "Public domain", licenseUrl: "",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Keselm%C3%A4j%C3%A4rvi.JPG", title: "Keselmäjärvi.JPG",
    alt: "Frozen Lake Keselmäjärvi in Salla in March, tracks in the snow",
    taken: "2016-03-14", changes: "Pienennetty 5184×3456 → 1600×1067; ei rajausta, ei muita muutoksia. sha1 dbb998326629c07bde231f1960b3e3baa31fc29a.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/ilta/lappi-mannyt.webp": {
    author: "Vincent Guth", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lapland,_Finland_(Unsplash).jpg", title: "Lapland, Finland (Unsplash).jpg",
    alt: "Frosty pines and a faint aurora under a starry sky in Finnish Lapland",
    taken: "2016-12-19", changes: "Pienennetty 6682×4459 → 1600×1068; ei rajausta, ei muita muutoksia. sha1 9a899c297a352c1664d0b7ec44d5fbc0c8c048fd.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/ilta/pyha-rinne.webp": {
    author: "kallerna", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:N%C3%A4kym%C3%A4_Pyh%C3%A4tunturilta.jpg", title: "Näkymä Pyhätunturilta.jpg",
    alt: "View down a ski slope on Pyhätunturi in winter, a drag lift and the forest below",
    taken: "2010", changes: "Pienennetty 2400×3515 → 1600×2343; ei rajausta, ei muita muutoksia. sha1 18132dfd2287d55230424bfc890998254a626860.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/ilta/tunturi-ilta.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Nocturnal_view_to_Saana_from_Tsahkalj%C3%A4rvi_kota_hut_site,_Enonteki%C3%B6,_Lapland,_Finland,_2026_August.jpg", title: "Nocturnal view to Saana from Tsahkaljärvi kota hut site, Enontekiö, Lapland, Finland, 2026 August.jpg",
    alt: "Saana fell in Kilpisjärvi on an August night, a kota hut and a cabin in front",
    taken: "2026-08-04", changes: "Pienennetty 5000×3333 → 1600×1067; ei rajausta, ei muita muutoksia. sha1 6d872713bdde8f7229d22a8e2f5c5dd8ac0f3c52.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/ilta/revontulet-koivut.webp": {
    author: "Vincent Guth", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/",
    sourceUrl: "https://commons.wikimedia.org/wiki/File:Lapland,_Finland_(Unsplash_XrwVIFy6rTw).jpg", title: "Lapland, Finland (Unsplash XrwVIFy6rTw).jpg",
    alt: "Green northern lights above frosty birches in Finnish Lapland",
    taken: "2016-12-21", changes: "Pienennetty 7360×4912 → 1600×1068; ei rajausta, ei muita muutoksia. sha1 5290bf2a78a5eac730fb85c8950943922dc55d36.", fetched: '2026-12-25', cost: '0 €',
  },
  // Levin baarien omat kuvat: samat tiedostot ja tekijätiedot kuin laplandbars.comissa (Hero 25.12.2026).
  "/images/venues/hullu-poro-areena.webp": {
    author: "hulluporo.fi", license: "", licenseUrl: "", sourceUrl: "https://www.hulluporo.fi/en/restaurants/hullu-poro-areena/", title: "Hullu Poro Areena",
    alt: "A gig crowd on the dance floor of Hullu Poro Areena in Levi", taken: "", changes: "Pienennetty 800×500.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/venues/bar-ihku.webp": {
    author: "barihku.fi", license: "", licenseUrl: "", sourceUrl: "https://barihku.fi/levi", title: "Bar Ihku",
    alt: "Karaoke singers on stage at Bar Ihku in Levi", taken: "", changes: "Pienennetty 800×500.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/venues/v-inkkari.webp": {
    author: "levi.fi", license: "", licenseUrl: "", sourceUrl: "https://www.levi.fi/en/services/restaurant-vinkkari/", title: "V'inkkari",
    alt: "A crowd outside V'inkkari at the foot of the slope in Levi in spring", taken: "", changes: "Pienennetty 800×500.", fetched: '2026-12-25', cost: '0 €',
  },
  "/images/retki/aurora-levi.webp": {
    author: "Daniel Shipilov", license: "Pexels", licenseUrl: "https://www.pexels.com/license/", sourceUrl: "https://www.pexels.com/photo/36099392/", title: "Pexels 36099392",
    alt: "Green northern lights above a village and a snowy forest", taken: "2026-02-09", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/aurora-jarvi.webp": {
    author: "Peter Meyer", license: "Pexels", licenseUrl: "https://www.pexels.com/license/", sourceUrl: "https://www.pexels.com/photo/aurora-borealis-over-plains-in-snow-at-night-20519070/", title: "Pexels 20519070",
    alt: "Northern lights above a snowy open field at night", taken: "2024-01-23", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/aurora-kuuset.webp": {
    author: "Kristian Bechthold", license: "Pexels", licenseUrl: "https://www.pexels.com/license/", sourceUrl: "https://www.pexels.com/photo/27894816/", title: "Pexels 27894816",
    alt: "Northern lights behind snowy spruce trees", taken: "2023-11-03", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/aurora-inarijarvi.webp": {
    author: "Ximonic (Simo Räsänen)", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Northern_lights_as_striated_and_diffuse_band_above_Juutuanvuono,_Inari,_Lapland,_Finland,_2018_March.jpg", title: "Northern lights as striated and diffuse band above Juutuanvuono, Inari, Lapland, Finland, 2018 March.jpg",
    alt: "Northern lights above the frozen Lake Inari in March", taken: "2018-03-25", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/pororeki.webp": {
    author: "Manfred Werner - Tsui", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Reindeer_farm,_Inari,_Suomi_-_Finland_2013-03-10_g.jpg", title: "Reindeer farm, Inari, Suomi - Finland 2013-03-10 g.jpg",
    alt: "A harnessed reindeer and sleds on the snow in Inari", taken: "2013-03-10", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/kelkka.webp": {
    author: "Heather Sunderland", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Snowmobiling_to_Russian_border_02.jpg", title: "Snowmobiling to Russian border 02.jpg",
    alt: "A snowmobile on a forest trail between snowy trees", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/husky.webp": {
    author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Husky_Ride_(5517379867).jpg", title: "Husky Ride (5517379867).jpg",
    alt: "A husky team pulling a sled across a snowy field near Ruka", taken: "2011-03-11", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/iglukyla.webp": {
    author: "Tarja Mitrovic", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Kakslauttanen_Igloo_village.jpg", title: "Kakslauttanen Igloo village.jpg",
    alt: "Lit glass igloos in the snow at Kakslauttanen in the evening", taken: "2012", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/luosto.webp": {
    author: "Lentokuva Vallas Oy / Museovirasto, RHO", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0/", sourceUrl: "https://www.finna.fi/Record/museovirasto.75d842ac-bed5-47fc-85e3-9b839528fd9f", title: "Luosto",
    alt: "Luosto village and ski slopes from the air in winter", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/lumikyla.webp": {
    author: "Estormiz", license: "CC0", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Lainio_Snow_Village_Kittil%C3%A4_20190417_01.jpg", title: "Lainio Snow Village Kittilä 20190417 01.jpg",
    alt: "Snow walls and the arched entrance of SnowVillage in Lainio", taken: "2019-04-17", changes: "Rajattu ja pienennetty.", fetched: '2027-01-02', cost: '0 €',
  },
  "/images/retki/pajakyla.webp": {
    author: "Moskenes", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Santa_Claus_Village_04.jpg", title: "Santa Claus Village 04.jpg",
    alt: "A snowy log building and spruces in Santa Claus Village in Rovaniemi", taken: "2025-02-10", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/mokit.webp": {
    author: "Timo Newton-Syms", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Ruka_Cottage_(8328888743).jpg", title: "Ruka Cottage (8328888743).jpg",
    alt: "Log cabins deep in snow in Ruka in the evening", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/yojuna.webp": {
    author: "Kabelleger / David Gubler", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:VR-Yhtym%C3%A4_Dr16_night_train_near_Kolari.jpg", title: "VR-Yhtymä Dr16 night train near Kolari.jpg",
    alt: "The night train from Helsinki in a snowy forest near Kolari", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/poro-metsassa.webp": {
    author: "Francesco Ungaro", license: "Pexels", licenseUrl: "https://www.pexels.com/license/", sourceUrl: "https://www.pexels.com/photo/6939342/", title: "Pexels 6939342",
    alt: "A reindeer in a snowy forest", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/salmiakki.webp": {
    author: "Marcin Floryan", license: "CC BY-SA 2.5", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.5/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Swedish_salty_liquorice.jpg", title: "Swedish salty liquorice.jpg",
    alt: "Black salty liquorice candies dusted with white ammonium chloride", taken: "", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
  "/images/retki/posio.webp": {
    author: "Matkailuneuvonta", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", sourceUrl: "https://commons.wikimedia.org/wiki/File:Skiing_at_Riisitunturi_National_Park.JPG", title: "Skiing at Riisitunturi National Park.JPG",
    alt: "Skiers among snow-laden trees on Riisitunturi in Posio", taken: "2008-03-07", changes: "Pienennetty, ei rajausta.", fetched: '2027-01-01', cost: '0 €',
  },
};

/** Polku ilman `?v=`-versiota ja origin-etuliitettä (version-images.mjs lisää version distissä). */
export function photoKey(src?: string | null): string {
  if (!src) return '';
  return src.replace(/^https?:\/\/[^/]+/, '').replace(/\?.*$/, '');
}

/** 🔴 Avaimet normalisoidaan myös: version-images.mjs kirjoittaa `?v=` JS-nipun
 *  merkkijonoihin, joten distissä taulun avain on `…webp?v=abc`. */
const BY_KEY: Record<string, PhotoCredit> = Object.fromEntries(
  Object.entries(PHOTO_CREDITS).map(([k, v]) => [photoKey(k), v]),
);

export function creditFor(src?: string | null): PhotoCredit | undefined {
  return BY_KEY[photoKey(src)];
}
