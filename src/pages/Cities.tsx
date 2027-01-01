import { Link } from 'react-router-dom';
import CityCard from '../components/CityCard';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { OsionOtsikko, taustat } from '../components/evOsat';
import { CITIES } from '../data/cities';
import { localizedCityName, localizeCity, localizeQuickFacts } from '../data/cityI18n';
import { useLang, useLocalePath } from '../i18n/useLang';
import { kello, myohaisinBaari } from '../lib/aukiolot';
import { paivatTekstina } from '../lib/aukiolotekstit';
import { pilkuin } from '../lib/teksti';
import { useAukiolot } from '../lib/useAukiolot';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';
import { paivays, useUudet } from '../locales/uusi';

/** Pikatietojen järjestys on kaikilla paikkakunnilla sama (cities.ts CITY_QUICK_FACTS). */
const LENTOASEMA = 1;
const KAUSI = 2;

export default function Cities() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].cities;
  const seo = useSeo();
  const path = to('/cities');
  const uudet = useUudet();
  const { kuva, nyt } = useAukiolot();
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
          <OsionOtsikko otsikko={uudet.myohaisin} />
          <div className="yo-taulukortti">
            <table className="yo-taulu">
              <thead>
                <tr>
                  <th scope="col">{COPY[lang].nightclubs.tCity}</th>
                  <th scope="col" className="yo-levea">{nimikkeet[KAUSI]}</th>
                  <th scope="col" className="yo-levea">{nimikkeet[LENTOASEMA]}</th>
                  <th scope="col" className="text-right">{COPY[lang].nightclubs.tOpen}</th>
                </tr>
              </thead>
              <tbody>
                {CITIES.map((city) => {
                  const tiedot = localizeQuickFacts(city.slug, lang);
                  const baari = myohaisinBaari(city.slug, city.venues.map((v) => v.name), kuva, nyt);
                  const kausi = pilkuin(tiedot[KAUSI].value, lang);
                  const paivat = baari ? paivatTekstina(baari.paivat, lang) : '';
                  return (
                    <tr key={city.slug}>
                      <th scope="row"><Link to={to(`/city/${city.slug}`)}>{localizedCityName(city, lang)}</Link><span className="yo-ala yo-puhelin">{kausi}</span></th>
                      <td className="yo-levea">{kausi}</td>
                      <td className="yo-levea">{pilkuin(tiedot[LENTOASEMA].value, lang)}</td>
                      {baari
                        ? <td className="text-right"><b className="yo-klo whitespace-nowrap">{paivat && <span className="font-medium text-[#334155]">{paivat} </span>}{kello(baari.min, lang, true)}</b><span className="yo-ala">{baari.nimi}</span></td>
                        : <td className="yo-tyhja text-right">{uudet.tarkistaPaikasta}</td>}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <p className="yo-lahde">{uudet.lahde.replace('{d}', paivays(lang, kuva.generatedAt))}</p>
          <div className="sk-paneeli mt-6">
            <h2>{seo.h2?.lista}</h2>
            <div className="yo-teksti yo-teksti--palstat">
              <p>{c.leadP1}</p>
              <p>{c.leadP2}</p>
              <p>{c.leadP3}</p>
              <p>{c.leadP4}</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
