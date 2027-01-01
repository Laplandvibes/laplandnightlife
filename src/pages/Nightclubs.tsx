import { Fragment } from 'react';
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
import { paivays, useUudet } from '../locales/uusi';
import { viikkorytmi } from '../lib/aukiolot';
import { viikkoRiveina } from '../lib/aukiolotekstit';
import { useAukiolot } from '../lib/useAukiolot';

/** Yökerhot ja paikat, joissa tanssitaan. Ajat lasketaan aukiolotiedoista, ei kirjoiteta tähän. */
const LISTA: { nimi: string; slug: string }[] = [
  { nimi: 'Hullu Poro Areena', slug: 'levi' },
  { nimi: 'Ihku', slug: 'levi' },
  { nimi: 'Roy Club', slug: 'rovaniemi' },
  { nimi: '45 Special', slug: 'oulu' },
  { nimi: 'Kaarlenholvi', slug: 'oulu' },
  { nimi: 'Teerenpesä', slug: 'saariselka' },
  { nimi: 'Restaurant Zone', slug: 'ruka' },
  { nimi: 'Pirtukellari Night Club', slug: 'yllas' },
  { nimi: 'Nightclub Karhu', slug: 'pyha-luosto' },
];

export default function Nightclubs() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nightclubs;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const uudet = useUudet();
  const { kuva, nyt } = useAukiolot();
  // Areena on auki vain keikkailtoina (hulluporo.fi, luettu 25.12.2026).
  const ajat = (v: { nimi: string; slug: string }) => (v.nimi === 'Hullu Poro Areena' ? [] : viikkoRiveina(viikkorytmi(v.slug, v.nimi, kuva, nyt), lang));
  const rivit = LISTA.map((v) => ({ ...v, ajat: ajat(v), kaupunki: localizedCityName(CITY_BY_SLUG[v.slug], lang) }));
  const path = to('/nightclubs');

  const tasot = [
    { h: h2.t1, missa: c.tier1Where, p: c.tier1Body, kuva: IMG.hulluPoro },
    { h: h2.t2, missa: c.tier2Where, p: c.tier2Body, kuva: IMG.pubScene },
    { h: h2.t3, missa: c.tier3Where, p: c.tier3Body, kuva: IMG.riekonlinna },
    { h: h2.t4, missa: c.tier4Where, p: c.tier4Body, kuva: '/images/card/city-saariselka.webp' },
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
          <OsionOtsikko otsikko={h2.luettelo} />
          <div className="yo-taulukortti">
            <table className="yo-taulu yo-taulu--nimi">
              <thead><tr><th scope="col">{c.tVenue}</th><th scope="col" className="yo-levea">{c.tCity}</th><th scope="col" className="yo-oikea">{c.tOpen}</th></tr></thead>
              <tbody>
                {rivit.map((v) => (
                  <tr key={v.nimi}>
                    <th scope="row"><span>{v.nimi}</span><Link to={to(`/city/${v.slug}`)} className="yo-ala yo-puhelin">{v.kaupunki}</Link></th>
                    <td className="yo-levea"><Link to={to(`/city/${v.slug}`)}>{v.kaupunki}</Link></td>
                    {v.ajat.length > 0
                      ? <td className="yo-oikea"><span className="yo-ajat">{v.ajat.map((r) => <Fragment key={r.paivat}><span>{r.paivat}</span><b className="yo-klo">{r.aika}</b></Fragment>)}</span></td>
                      : <td className="yo-oikea yo-tyhja">{v.nimi === 'Hullu Poro Areena' ? uudet.keikkailtoina : uudet.tarkistaPaikasta}</td>}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="yo-lahde">{uudet.lahde.replace('{d}', paivays(lang, kuva.generatedAt))}</p>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket} johdanto={c.gygBody} />
          <GygWidget query="Rovaniemi Levi tours nightlife" seeAllPath="lapland-finland-l2652" campaign="nightclubs_pillar" count={6} topic="klubit" />
        </div>
      </section>

      <Kehotus otsikko={h2.majoitus} teksti={c.ctaBody}>
        <AffiliateCTA partner="hotels" sid="nightclubs_cta" destination="Rovaniemi" className="ev-nappi ev-nappi--teko">{ilmanNuolta(c.ctaBtn)}<Nuoli suunta="ulos" /></AffiliateCTA>
      </Kehotus>
    </div>
  );
}
