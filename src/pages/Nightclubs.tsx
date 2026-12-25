import { Link } from 'react-router-dom';
import AffiliateCTA from '../components/AffiliateCTA';
import GygWidget from '../components/GygWidget';
import Kuva from '../components/Kuva';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { Kehotus } from '../components/Tietokortit';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { CITY_BY_SLUG } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta, pilkuin } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';
import { UPLIFT, type OpenKey } from '../locales/upliftI18n';

/** Käsin valittu lista. Aukioloteksti on upliftI18n:ssä kaikilla kielillä. */
const LISTA: { nimi: string; slug: string; auki: OpenKey }[] = [
  { nimi: 'Hullu Poro Areena', slug: 'levi', auki: 'gigNights' },
  { nimi: 'Roy Club', slug: 'rovaniemi', auki: 'dailyLate' },
  { nimi: '45 Special', slug: 'oulu', auki: 'wedSat' },
  { nimi: 'St Michael', slug: 'oulu', auki: 'wedSat' },
  { nimi: 'Kaarlenholvi', slug: 'oulu', auki: 'friSatDisco' },
  { nimi: 'Restaurant Zone', slug: 'ruka', auki: 'dailySeason' },
];

export default function Nightclubs() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nightclubs;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const auki = UPLIFT[lang].open;
  const path = to('/nightclubs');

  const tasot = [
    { h: h2.t1 ?? c.tier1H, missa: c.tier1Where, p: c.tier1Body, kuva: '/images/ilta/hullu-poro-areena.webp' },
    { h: h2.t2 ?? c.tier2H, missa: c.tier2Where, p: c.tier2Body, kuva: IMG.pubScene },
    { h: h2.t3 ?? c.tier3H, missa: c.tier3Where, p: c.tier3Body, kuva: '/images/ilta/riekonlinna.webp' },
    { h: h2.t4 ?? c.tier4H, missa: c.tier4Where, p: c.tier4Body, kuva: '/images/card/city-saariselka.webp' },
  ];

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva={IMG.pillarNightclubs} johdanto={c.heroIntro} />

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus">
          <div className="ev-kortit">
            {tasot.map((t) => (
              <article key={t.h} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={t.kuva} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 100vw" /></div>
                <div className="ev-kortti-sisus">
                  <h2>{t.h}</h2>
                  <p className="yo-kaupunki">{pilkuin(t.missa, lang)}</p>
                  <p className="ev-kortti-teksti">{t.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli">
            <h2>{h2.luettelo ?? c.listH}</h2>
            <table className="yo-taulu yo-taulu--3">
              <thead><tr><th scope="col">{c.tVenue}</th><th scope="col">{c.tCity}</th><th scope="col">{c.tOpen}</th></tr></thead>
              <tbody>
                {LISTA.map((v) => (
                  <tr key={v.nimi}>
                    <th scope="row">{v.nimi}</th>
                    <td data-nimi={c.tCity}><Link to={to(`/city/${v.slug}`)} className="sk-linkki">{localizedCityName(CITY_BY_SLUG[v.slug], lang)}</Link></td>
                    <td data-nimi={c.tOpen}>{pilkuin(auki[v.auki], lang)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket ?? c.gygH} johdanto={c.gygBody} />
          <GygWidget query="Rovaniemi Levi tours nightlife" seeAllPath="lapland-finland-l2652" campaign="nightclubs_pillar" count={6} />
        </div>
      </section>

      <Kehotus otsikko={h2.majoitus ?? c.ctaH} teksti={c.ctaBody}>
        <AffiliateCTA partner="hotels" sid="nightclubs_cta" destination="Rovaniemi" className="ev-nappi ev-nappi--teko">{ilmanNuolta(c.ctaBtn)}<Nuoli suunta="ulos" /></AffiliateCTA>
      </Kehotus>
    </div>
  );
}
