import GygWidget from '../components/GygWidget';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { Tietokortit } from '../components/Tietokortit';
import { OsionOtsikko, taustat } from '../components/evOsat';
import { IMG, PAIKKAKUVAT } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { pilkuin } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

export default function Photography() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].photo;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const path = to('/photography');

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva={IMG.pillarPhotography} kohta="62% 50%" johdanto={c.heroIntro} />

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.asetukset} />
          <Tietokortit
            palstat={4}
            rivit={[
              { h: c.s1H, p: c.s1Body, kuva: IMG.mannyt },
              { h: c.s2H, p: c.s2Body, kuva: IMG.pillarNightclubs },
              { h: c.s3H, p: c.s3Body, kuva: IMG.auroraKuuset },
              { h: c.s4H, p: c.s4Body, kuva: IMG.primeWindow },
            ]}
          />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.paikat} />
          <Tietokortit
            palstat={3}
            rivit={[
              { h: c.pv1H, yla: pilkuin(c.pv1City, lang), p: c.pv1Shot, kuva: IMG.iglukyla },
              { h: c.pv2H, yla: pilkuin(c.pv2City, lang), p: c.pv2Shot, kuva: IMG.primeFilm },
              { h: c.pv3H, yla: pilkuin(c.pv3City, lang), p: c.pv3Shot, kuva: IMG.kemiMerijaa },
              { h: c.pv4H, yla: pilkuin(c.pv4City, lang), p: c.pv4Shot, kuva: IMG.koskikatu },
              { h: c.pv5H, yla: pilkuin(c.pv5City, lang), p: c.pv5Shot, kuva: PAIKKAKUVAT['levi|Hullu Poro Areena'] },
              { h: c.pv6H, yla: pilkuin(c.pv6City, lang), p: c.pv6Shot, kuva: '/images/card/city-oulu.webp' },
            ]}
          />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli">
            <h2>{h2.tavat}</h2>
            <ul className="sk-pallot sk-pallot--2">
              <li><b>{c.e1L}</b><br />{c.e1}</li>
              <li><b>{c.e2L}</b><br />{c.e2}</li>
              <li><b>{c.e3L}</b><br />{c.e3}</li>
              <li><b>{c.e4L}</b><br />{c.e4}</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket} johdanto={c.gygBody} />
          <GygWidget query="Lapland photography aurora tour" seeAllPath="lapland-finland-l2652/northern-lights-tc310" campaign="photography_pillar" count={6} topic="kuvaus" />
        </div>
      </section>
    </div>
  );
}
