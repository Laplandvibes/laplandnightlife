import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import AffiliateCTA from '../components/AffiliateCTA';
import CityCard from '../components/CityCard';
import GygWidget from '../components/GygWidget';
import LinkkiRivit from '../components/LinkkiRivit';
import PageHero from '../components/PageHero';
import PageSeo, { citySchema } from '../components/PageSeo';
import Paikkakortti from '../components/Paikkakortti';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { CITIES, CITY_BY_SLUG } from '../data/cities';
import { localizeCity, localizeQuickFacts } from '../data/cityI18n';
import { IMG, PAIKKAKUVAT } from '../data/images';
import { RETKIA_SIVULLA, retkienLahto } from '../data/gygNightPicks';
import { getCrossLinks, NEARBY } from '../data/cityCrossLinks';
import { nimiLauseessa, taivuta } from '../data/paikannimet';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';
import { paivays, useUudet } from '../locales/uusi';
import { illanTila, myohaisinBaari, paikanRivi } from '../lib/aukiolot';
import { myohaisinTekstina } from '../lib/aukiolotekstit';
import { majoituskohde } from '../lib/majoitushaku';
import { ilmanNuolta, pilkuin } from '../lib/teksti';
import { useAukiolot } from '../lib/useAukiolot';

/**
 * GetYourGuide location page per city, for the "what is bookable tonight"
 * button and the widget's "See all experiences" link.
 *
 * 🔴🔴 8.10.2026: both links used to take the free text below as a PATH:
 * `/go/activities/Ivalo Inari` → getyourguide.com/fi-fi/Ivalo%20Inari/ = 404
 * "Menitkö hukkaan?" (measured 4.10. in a browser), and cities without a
 * GYG_CITY_Q row sent their bare name ("Muonio"). Since 4.10. the Worker reads
 * such a path as search words (LV-GYG-TOPIC), a safety net, not a link pattern.
 *
 * Location ids: GYG catalogue (_gyg-catalog/catalog.json, 30.7.2026). A city
 * the catalogue crawled is used as is; Oulu and Sodankylä use the location id
 * of GYG products listed there (oulu-l95579, sodankyla-l192678). Ivalo = the
 * municipality page the Worker resolves "Ivalo Inari" to (read 4.10.: 132
 * activities). Kittilä = Levi, its fell resort. 🔴 Muonio has no GYG location
 * in our data, so it gets the Lapland page; open until someone reads a Muonio
 * id off GetYourGuide in a browser. Never type an id from memory: a wrong one
 * answers 200 with a page somewhere else in the world.
 */
const GYG_CITY_PATH: Record<string, string> = {
  oulu: 'oulu-l95579',
  rovaniemi: 'rovaniemi-l2653',
  levi: 'levi-sirkka-l150197',
  saariselka: 'saariselka-l181615',
  inari: 'inari-l245909',
  kemi: 'kemi-l98127',
  yllas: 'yllas-l87669',
  ruka: 'ruka-l192178',
  'pyha-luosto': 'pyha-luosto-national-park-l161152',
  sodankyla: 'sodankyla-l192678',
  kittila: 'levi-sirkka-l150197',
  ivalo: 'inari-municipality-l164594',
  muonio: 'lapland-finland-l2652',
  salla: 'ruka-l192178', // Sallan omalla sivulla GetYourGuidessa on vain muualta lähteviä iltaretkiä, lähimmät Rukalta
};

/** Query for the embedded GYG widget only (data-gyg-q), never a link path. */
const GYG_CITY_Q: Record<string, string> = {
  ivalo: 'Ivalo Inari',
  inari: 'Inari Ivalo',
  saariselka: 'Saariselkä Ivalo',
  yllas: 'Ylläs Äkäslompolo',
  'pyha-luosto': 'Pyhä Luosto',
  kittila: 'Levi Kittilä',
  ruka: 'Ruka Kuusamo',
  muonio: 'Levi Kittilä', // pelkkä "Muonio" toi Argentiinan kohteita (1.1.2027)
};

/**
 * Yläosan nappi nimeää, mitä lukija saa, ei kumppania (Vesa 9.9.2026), eikä siinä ole sulkuja (Hero 25.12.2026).
 * Nimi on sen paikan, jonka retkisivu GetYourGuidessa aukeaa: Kittilän nappi vie Levin, Sallan nappi Rukan ja Muonion nappi koko Lapin retkiin.
 */
const RETKET: Record<Lang, { paikka: (n: string) => string; lappi: string }> = {
  en: { paikka: (n) => `See evening tours in ${n}`, lappi: 'See evening tours in Lapland' },
  fi: { paikka: (n) => `Katso ${n} iltaretket`, lappi: 'Katso Lapin iltaretket' },
  de: { paikka: (n) => `Abendtouren in ${n} ansehen`, lappi: 'Abendtouren in Lappland ansehen' },
  ja: { paikka: (n) => `${n}の夜のツアーを見る`, lappi: 'ラップランドの夜のツアーを見る' },
  es: { paikka: (n) => `Ver excursiones nocturnas en ${n}`, lappi: 'Ver excursiones nocturnas en Laponia' },
  'pt-BR': { paikka: (n) => `Ver passeios noturnos em ${n}`, lappi: 'Ver passeios noturnos na Lapônia' },
  'zh-CN': { paikka: (n) => `查看${n}的晚间行程`, lappi: '查看拉普兰的晚间行程' },
  ko: { paikka: (n) => `${n} 저녁 투어 보기`, lappi: '라플란드 저녁 투어 보기' },
  fr: { paikka: (n) => `Voir les sorties du soir à ${n}`, lappi: 'Voir les sorties du soir en Laponie' },
  it: { paikka: (n) => `Veda le escursioni serali a ${n}`, lappi: 'Veda le escursioni serali in Lapponia' },
  nl: { paikka: (n) => `Bekijk avondtours in ${n}`, lappi: 'Bekijk avondtours in Lapland' },
  sv: { paikka: (n) => `Se kvällsturer i ${n}`, lappi: 'Se kvällsturer i Lappland' },
};
const RETKIPAIKKA: Record<string, string> = { kittila: 'levi', salla: 'ruka', muonio: 'lappi' };

/**
 * Retkiosion otsikko (Hero 1.1.2027). "Tämän illan retket Levillä" (seo.ts) on totta vain, kun jokainen retki lähtee Leviltä.
 * Muuten otsikko kertoo, että retket lähtevät muualta. Oulu ei ole Lapissa, joten siellä ei sanota "muualla".
 * GetYourGuiden oman upotuksen retkiä emme valitse, joten sen otsikko kertoo vain, mistä retket varataan.
 */
const RETKIOTSIKKO: Record<Lang, { seka: (n: string) => string; muualta: string; lapissa: string; upotus: string }> = {
  en: { seka: (n) => `Evening tours in ${n} and elsewhere in Lapland`, muualta: 'Evening tours elsewhere in Lapland', lapissa: 'Evening tours in Lapland', upotus: 'Tours on GetYourGuide' },
  fi: { seka: (n) => `Iltaretkiä ${n} ja muualla Lapissa`, muualta: 'Iltaretkiä muualla Lapissa', lapissa: 'Iltaretkiä Lapissa', upotus: 'Retkiä GetYourGuidessa' },
  de: { seka: (n) => `Abendtouren in ${n} und anderswo in Lappland`, muualta: 'Abendtouren anderswo in Lappland', lapissa: 'Abendtouren in Lappland', upotus: 'Touren bei GetYourGuide' },
  ja: { seka: (n) => `${n}とラップランド各地の夜のツアー`, muualta: 'ラップランドの他の地域の夜のツアー', lapissa: 'ラップランドの夜のツアー', upotus: 'GetYourGuideのツアー' },
  es: { seka: (n) => `Excursiones nocturnas en ${n} y otros lugares de Laponia`, muualta: 'Excursiones nocturnas en otros lugares de Laponia', lapissa: 'Excursiones nocturnas en Laponia', upotus: 'Excursiones en GetYourGuide' },
  'pt-BR': { seka: (n) => `Passeios noturnos em ${n} e em outros lugares da Lapônia`, muualta: 'Passeios noturnos em outros lugares da Lapônia', lapissa: 'Passeios noturnos na Lapônia', upotus: 'Passeios no GetYourGuide' },
  'zh-CN': { seka: (n) => `${n}及拉普兰其他地区的晚间行程`, muualta: '拉普兰其他地区的晚间行程', lapissa: '拉普兰的晚间行程', upotus: 'GetYourGuide 上的行程' },
  ko: { seka: (n) => `${n} 및 라플란드 다른 지역의 저녁 투어`, muualta: '라플란드 다른 지역의 저녁 투어', lapissa: '라플란드 저녁 투어', upotus: 'GetYourGuide 투어' },
  fr: { seka: (n) => `Sorties du soir à ${n} et ailleurs en Laponie`, muualta: 'Sorties du soir ailleurs en Laponie', lapissa: 'Sorties du soir en Laponie', upotus: 'Excursions sur GetYourGuide' },
  it: { seka: (n) => `Escursioni serali a ${n} e in altre località della Lapponia`, muualta: 'Escursioni serali in altre località della Lapponia', lapissa: 'Escursioni serali in Lapponia', upotus: 'Escursioni su GetYourGuide' },
  nl: { seka: (n) => `Avondtours in ${n} en elders in Lapland`, muualta: 'Avondtours elders in Lapland', lapissa: 'Avondtours in Lapland', upotus: 'Tours op GetYourGuide' },
  sv: { seka: (n) => `Kvällsturer i ${n} och på andra orter i Lappland`, muualta: 'Kvällsturer på andra orter i Lappland', lapissa: 'Kvällsturer i Lappland', upotus: 'Turer på GetYourGuide' },
};

function retkiotsikko(slug: string, lang: Lang, oma: string | undefined, upotus: boolean): string | undefined {
  const o = RETKIOTSIKKO[lang];
  const lahto = retkienLahto(lang, slug);
  if (upotus || lahto === 'tyhja') return o.upotus;
  if (lahto === 'oma') return oma;
  if (lahto === 'seka') return o.seka(lang === 'fi' ? taivuta(slug, 'missa') : nimiLauseessa(slug, lang));
  return slug === 'oulu' ? o.lapissa : o.muualta;
}

function retkinappi(slug: string, lang: Lang): string {
  const kohde = RETKIPAIKKA[slug] ?? slug;
  if (kohde === 'lappi') return RETKET[lang].lappi;
  return RETKET[lang].paikka(lang === 'fi' ? taivuta(kohde, 'gen') : nimiLauseessa(kohde, lang));
}

const MAJOITUS: Record<Lang, (n: string) => string> = {
  en: (n) => `See places to stay in ${n}`,
  fi: (n) => `Katso majoitus ${n}`,
  de: (n) => `Unterkünfte in ${n} ansehen`,
  ja: (n) => `${n}の宿を見る`,
  es: (n) => `Ver alojamientos en ${n}`,
  'pt-BR': (n) => `Ver hospedagem em ${n}`,
  'zh-CN': (n) => `查看${n}的住宿`,
  ko: (n) => `${n} 숙소 보기`,
  fr: (n) => `Voir les hébergements à ${n}`,
  it: (n) => `Veda gli alloggi a ${n}`,
  nl: (n) => `Bekijk verblijven in ${n}`,
  sv: (n) => `Se boende i ${n}`,
};

export default function CityPage() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].cityPage;
  const seo = useSeo();
  const uudet = useUudet();
  const { kuva, nyt } = useAukiolot();
  const [upotus, setUpotus] = useState(false);
  const { slug } = useParams<{ slug: string }>();
  const baseCity = slug ? CITY_BY_SLUG[slug] : undefined;

  if (!baseCity) {
    return (
      <section className="sk-ehdot">
        <div className="ev-sisus">
          <div className="sk-ehdot-kortti">
            <h1>{c.notFoundH}</h1>
            <p>{c.notFoundBody}</p>
            <Link to={to('/cities')} className="ev-nappi mt-6" style={{ color: '#fff', textDecoration: 'none' }}>{ilmanNuolta(c.notFoundLink)}<Nuoli /></Link>
          </div>
        </div>
      </section>
    );
  }

  const city = localizeCity(baseCity, lang);
  const h2 = seo.h2 ?? {};
  const faktat = localizeQuickFacts(city.slug, lang);
  // Asukasluku tai vuodepaikat, lentoasema, myöhäisin baari (aukioloajoista) ja paras kausi.
  const tiedot = [
    ...faktat.slice(0, 2),
    { label: uudet.myohaisin, value: myohaisinTekstina(myohaisinBaari(city.slug, city.venues.map((v) => v.name), kuva, nyt), lang) },
    ...faktat.slice(2),
  ];
  const lahella = (NEARBY[city.slug] ?? [])
    .map((s) => CITIES.find((cc) => cc.slug === s))
    .filter((cc): cc is NonNullable<typeof cc> => Boolean(cc))
    .map((cc) => localizeCity(cc, lang));
  const verkosto = getCrossLinks(city.slug, lang);
  const ajatTiedossa = city.venues.some((v) => illanTila(city.slug, v.name, kuva, nyt));
  const arviot = city.venues.some((v) => paikanRivi(city.slug, v.name, kuva)?.r);
  // Kuvat joko kaikissa korteissa tai ei missään, jotta yksi kortti ei jää vajaaksi.
  const kuvat = city.venues.every((v) => PAIKKAKUVAT[`${city.slug}|${v.name}`]);
  const baarit = city.venues.map((v) => <Paikkakortti key={v.name} slug={city.slug} paikka={v} kuva={kuva} nyt={nyt} kuvat={kuvat} />);
  // Ainoa baari on samalla rivillä Hyvä tietää -paneelin kanssa, joten rivi on täysi.
  const yksiBaari = baarit.length === 1;
  const hyvaTietaa = (
    <div className="sk-paneeli">
      <h2>{h2.tieto}</h2>
      <ul className={yksiBaari ? 'sk-pallot' : 'sk-pallot sk-pallot--2'}>{city.knowList.map((k) => <li key={k}>{k}</li>)}</ul>
    </div>
  );
  const gygPolku = GYG_CITY_PATH[city.slug] ?? 'lapland-finland-l2652';

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={to(`/city/${city.slug}`)} jsonLd={citySchema(city.name, city.slug, city.intro)} />

      <PageHero kuva={city.img} kohta={city.kohta} johdanto={<strong>{city.pageTagline}</strong>}>
        <p className="sk-levy-johdanto">{city.intro}</p>
        <div className="sk-teko">
          <AffiliateCTA partner="activities" sid={`city_${city.slug}_top_tours`} destination={gygPolku} className="ev-nappi ev-nappi--teko">
            {retkinappi(city.slug, lang)}<Nuoli suunta="ulos" />
          </AffiliateCTA>
        </div>
      </PageHero>

      {tiedot.length > 0 && (
        <section className="ev-osio" style={{ paddingTop: 0 }}>
          <div className="ev-sisus">
            <dl className="sk-luvut sk-luvut--ruudut">
              {tiedot.map((f) => (
                <div key={f.label}><dt>{f.label}</dt><dd>{pilkuin(f.value, lang)}</dd></div>
              ))}
            </dl>
          </div>
        </section>
      )}

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.baarit} />
          {yksiBaari ? <div className="yo-jako">{baarit}{hyvaTietaa}</div> : <div className={`yo-kortit yo-kortit--${baarit.length}`}>{baarit}</div>}
          {(ajatTiedossa || arviot) && <p className="yo-lahde">{(arviot ? uudet.lahdeArviot : uudet.lahde).replace('{d}', paivays(lang, kuva.generatedAt))}</p>}
        </div>
      </section>

      {!yksiBaari && (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">{hyvaTietaa}</div>
        </section>
      )}

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={retkiotsikko(city.slug, lang, h2.retket, upotus)} johdanto={c.gygBody} />
          <GygWidget query={GYG_CITY_Q[city.slug] ?? city.name} seeAllPath={gygPolku} campaign={`city_${city.slug}`} count={RETKIA_SIVULLA} place={city.slug} onUpotus={setUpotus} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.oppaat} />
          <LinkkiRivit
            palstat={4}
            rivit={[
              { h: c.pillar1, p: c.pillar1Why, to: to('/aurora-bars'), kuva: IMG.pillarAuroraBars },
              { h: c.pillar2, p: c.pillar2Why, to: to('/nightclubs'), kuva: IMG.pillarNightclubs },
              { h: c.pillar3, p: c.pillar3Why, to: to('/summer-nights'), kuva: IMG.primeWindow },
              { h: c.pillar4, p: c.pillar4Why, to: to('/photography'), kuva: IMG.pillarPhotography },
            ]}
          />
        </div>
      </section>

      {lahella.length > 0 && (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.lahella} />
            <div className="ev-ruudukko">{lahella.map((cc) => <CityCard key={cc.slug} city={cc} />)}</div>
          </div>
        </section>
      )}

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h2>{h2.majoitus}</h2>
              <p className="text-[17px] leading-relaxed">{c.stayBody}</p>
            </div>
            <AffiliateCTA partner="hotels" sid={`city_${city.slug}_cta`} destination={majoituskohde(city.slug)} className="ev-nappi ev-nappi--teko shrink-0">
              {MAJOITUS[lang](lang === 'fi' ? taivuta(city.slug, 'mista') : nimiLauseessa(city.slug, lang))}<Nuoli suunta="ulos" />
            </AffiliateCTA>
          </div>
        </div>
      </section>

      {verkosto.length > 0 && (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.verkosto} johdanto={c.sisterBody} />
            <LinkkiRivit rivit={verkosto.map((l) => ({ h: l.label, p: l.why, href: l.url, kuva: l.kuva }))} />
          </div>
        </section>
      )}
    </div>
  );
}
