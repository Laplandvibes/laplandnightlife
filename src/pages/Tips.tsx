import { Link } from 'react-router-dom';
import LinkkiRivit from '../components/LinkkiRivit';
import PageHero from '../components/PageHero';
import PageSeo from '../components/PageSeo';
import { Tietokortit } from '../components/Tietokortit';
import { OsionOtsikko, taustat } from '../components/evOsat';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

export default function Tips() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].tips;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={to('/tips')} />
      <PageHero kuva="/images/ilta/rovaniemi-taksi.webp" kohta="50% 55%" johdanto={c.heroIntro} />

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.seitseman ?? c.sevenH} />
          <div className="yo-seitseman">
            <LinkkiRivit
              palstat={4}
              rivit={[
                { h: c.t1H, p: c.t1Body, to: to('/nightclubs') },
                { h: c.t2H, p: c.t2Body, to: to('/aurora-bars') },
                { h: c.t3H, p: c.t3Body, to: to('/city/rovaniemi') },
                { h: c.t4H, p: c.t4Body, to: to('/city/rovaniemi') },
                { h: c.t5H, p: c.t5Body, to: to('/city/rovaniemi') },
                { h: c.t6H, p: c.t6Body, to: to('/cities') },
                { h: c.t7H, p: c.t7Body, to: to('/summer-nights') },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.lait ?? c.readH} />
          <Tietokortit
            palstat={4}
            rivit={[
              { h: c.r1H, p: c.r1Body },
              { h: c.r2H, p: c.r2Body },
              { h: c.r3H, p: c.r3Body },
              { h: c.r4H, p: c.r4Body },
            ]}
          />
          <p className="yo-lahde">{c.footer} <Link to={to('/terms')} className="sk-linkki">{c.footerLink}</Link></p>
        </div>
      </section>
    </div>
  );
}
