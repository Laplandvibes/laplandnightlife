import { Link } from 'react-router-dom';
import CityCard from '../components/CityCard';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { taustat } from '../components/evOsat';
import { CITIES } from '../data/cities';
import { localizedCityName, localizeCity, localizeQuickFacts } from '../data/cityI18n';
import { useLang, useLocalePath } from '../i18n/useLang';
import { pilkuin } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

/** Taulukon palstat: pikatietojen järjestys on kaikilla paikkakunnilla sama (cities.ts CITY_QUICK_FACTS). */
const PALSTAT = [2, 3, 1];

export default function Cities() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].cities;
  const seo = useSeo();
  const path = to('/cities');
  const nimikkeet = localizeQuickFacts('rovaniemi', lang).map((f) => f.label);

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva="/images/ilta/levi-ilta.webp" kohta="50% 60%" johdanto={c.heroBody} />

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus">
          <ul className="ev-ruudukko ev-laatat">
            {CITIES.map((city, i) => (
              <li key={city.slug} className={i < 2 ? 'ev-leve' : undefined}>
                <CityCard city={localizeCity(city, lang)} otsikko="h2" leve={i < 2} />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli">
            <h2>{seo.h2?.lista ?? c.leadH}</h2>
            <div className="yo-teksti">
              <p>{c.leadP1}</p>
              <p>{c.leadP2}</p>
              <p>{c.leadP3}</p>
            </div>
            <table className="yo-taulu mt-8">
              <thead>
                <tr>
                  <th scope="col">{COPY[lang].nightclubs.tCity}</th>
                  {PALSTAT.map((i) => <th key={i} scope="col">{nimikkeet[i]}</th>)}
                </tr>
              </thead>
              <tbody>
                {CITIES.map((city) => {
                  const tiedot = localizeQuickFacts(city.slug, lang);
                  return (
                    <tr key={city.slug}>
                      <th scope="row"><Link to={to(`/city/${city.slug}`)}>{localizedCityName(city, lang)}</Link></th>
                      {PALSTAT.map((i) => <td key={i} data-nimi={nimikkeet[i]}>{tiedot[i] ? pilkuin(tiedot[i].value, lang) : ''}</td>)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
