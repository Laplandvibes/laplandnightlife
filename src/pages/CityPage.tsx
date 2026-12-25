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
import { localizedCityName, localizeCity, localizeQuickFacts } from '../data/cityI18n';
import { getCrossLinks, NEARBY } from '../data/cityCrossLinks';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';
import { paivays, useUudet } from '../locales/uusi';
import { paikanTiedot } from '../lib/aukiolot';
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
  salla: 'salla-l208811',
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
};

/** 🔴 Nappi nimeää sen mitä lukija SAA, ei kumppania. Vesa 2026-09-09:
 *  *"täällä mainostetaan GetYourGuidea eikä jotain palvelua jota asiakas saa"*.
 *  Kirjoitettu kunkin kielen omasta rakenteesta, ei suomen käännöksenä. */
const TONIGHT_CTA: Record<Lang, (n: string) => string> = {
  en: (n) => `See evening tours in ${n}`,
  fi: (n) => `Katso illan retket (${n})`,
  de: (n) => `Abendtouren in ${n} ansehen`,
  ja: (n) => `${n}の夜のツアーを見る`,
  es: (n) => `Ver las excursiones de esta noche (${n})`,
  'pt-BR': (n) => `Ver passeios noturnos em ${n}`,
  'zh-CN': (n) => `查看晚间行程（${n}）`,
  ko: (n) => `${n} 저녁 투어 보기`,
  fr: (n) => `Voir les sorties du soir à ${n}`,
  it: (n) => `Veda le escursioni di stasera (${n})`,
  nl: (n) => `Bekijk de tours van vanavond in ${n}`,
  sv: (n) => `Se kvällens turer i ${n}`,
};


export default function CityPage() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].cityPage;
  const seo = useSeo();
  const uudet = useUudet();
  const { kuva, nyt } = useAukiolot();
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
  const nimi = localizedCityName(baseCity, lang);
  const h2 = seo.h2 ?? {};
  const tiedot = localizeQuickFacts(city.slug, lang);
  const lahella = (NEARBY[city.slug] ?? [])
    .map((s) => CITIES.find((cc) => cc.slug === s))
    .filter((cc): cc is NonNullable<typeof cc> => Boolean(cc))
    .map((cc) => localizeCity(cc, lang));
  const verkosto = getCrossLinks(city, lang);
  const ajatTiedossa = city.venues.some((v) => kuva.places[paikanTiedot(city.slug, v.name)?.placeId ?? '']);
  const gygPolku = GYG_CITY_PATH[city.slug] ?? 'lapland-finland-l2652';

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={to(`/city/${city.slug}`)} jsonLd={citySchema(city.name, city.slug, city.intro)} />

      <PageHero kuva={city.img} kohta={city.kohta} johdanto={<strong>{city.pageTagline}</strong>}>
        <p className="sk-levy-johdanto">{city.intro}</p>
        <div className="sk-teko">
          <AffiliateCTA partner="activities" sid={`city_${city.slug}_top_tours`} destination={gygPolku} className="ev-nappi ev-nappi--teko">
            {TONIGHT_CTA[lang](nimi)}<Nuoli suunta="ulos" />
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
          <OsionOtsikko otsikko={h2.baarit ?? c.verifiedH(nimi)} />
          <div className={`yo-kortit${city.venues.length === 4 || city.venues.length === 7 ? ' yo-kortit--4' : city.venues.length === 2 ? ' yo-kortit--2' : ''}`}>
            {city.venues.map((v) => <Paikkakortti key={v.name} slug={city.slug} paikka={v} kuva={kuva} nyt={nyt} />)}
          </div>
          {ajatTiedossa && <p className="yo-lahde">{uudet.lahdeArviot.replace('{d}', paivays(lang, kuva.generatedAt))}</p>}
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus yo-jako yo-jako--retket">
          <div className="sk-paneeli">
            <h2>{h2.tieto ?? c.intel}</h2>
            <ul className="sk-pallot">{city.knowList.map((k) => <li key={k}>{k}</li>)}</ul>
          </div>
          <div className="sk-paneeli">
            <h2>{h2.retket ?? c.gygH(nimi)}</h2>
            <p className="mb-4 text-[16.5px] leading-relaxed">{c.gygBody}</p>
            <GygWidget query={GYG_CITY_Q[city.slug] ?? city.name} seeAllPath={gygPolku} campaign={`city_${city.slug}`} count={4} place={city.slug} kapea />
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.oppaat ?? c.deeperH(nimi)} />
          <LinkkiRivit
            palstat={4}
            rivit={[
              { h: c.pillar1, p: c.pillar1Why, to: to('/aurora-bars') },
              { h: c.pillar2, p: c.pillar2Why, to: to('/nightclubs') },
              { h: c.pillar3, p: c.pillar3Why, to: to('/summer-nights') },
              { h: c.pillar4, p: c.pillar4Why, to: to('/photography') },
            ]}
          />
        </div>
      </section>

      {lahella.length > 0 && (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.lahella ?? c.nearbyH(nimi)} />
            <div className="ev-ruudukko">{lahella.map((cc) => <CityCard key={cc.slug} city={cc} />)}</div>
          </div>
        </section>
      )}

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h2>{h2.majoitus ?? c.stayH(nimi)}</h2>
              <p className="text-[17px] leading-relaxed">{c.stayBody}</p>
            </div>
            <AffiliateCTA partner="hotels" sid={`city_${city.slug}_cta`} destination={city.name} className="ev-nappi ev-nappi--teko shrink-0">
              {ilmanNuolta(c.stayBtn(nimi))}<Nuoli suunta="ulos" />
            </AffiliateCTA>
          </div>
        </div>
      </section>

      {verkosto.length > 0 && (
        <section className="ev-osio" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.verkosto ?? c.sisterH(nimi)} johdanto={c.sisterBody} />
            <LinkkiRivit rivit={verkosto.map((l) => ({ h: l.label, p: l.why, href: l.url }))} />
          </div>
        </section>
      )}
    </div>
  );
}
