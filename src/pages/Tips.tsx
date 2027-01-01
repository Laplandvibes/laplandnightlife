import { Link } from 'react-router-dom';
import { IMG } from '../data/images';
import LinkkiRivit from '../components/LinkkiRivit';
import PageHero from '../components/PageHero';
import PageSeo from '../components/PageSeo';
import { KuvaJaTiedot } from '../components/Tietokortit';
import { OsionOtsikko, taustat } from '../components/evOsat';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta } from '../lib/teksti';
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

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.seitseman} />
          <div>
            <LinkkiRivit
              palstat={4}
              rivit={[
                { h: c.t1H, p: c.t1Body, to: to('/nightclubs'), kuva: IMG.pillarNightclubs },
                { h: c.t2H, p: c.t2Body, to: to('/aurora-bars'), kuva: IMG.iglukyla },
                { h: c.t3H, p: c.t3Body, to: to('/city/rovaniemi'), kuva: IMG.baarikyltit },
                { h: c.t4H, p: c.t4Body, to: to('/city/rovaniemi'), kuva: IMG.koskikatu },
                { h: c.t5H, p: c.t5Body, kuva: IMG.leviIlta },
                { h: c.t6H, p: c.t6Body, kuva: IMG.salmiakki },
                { h: c.t7H, p: c.t7Body, to: to('/events'), kuva: IMG.eventRukaFis },
              ]}
            />
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.lait} />
          <KuvaJaTiedot
            kuva={IMG.pubScene}
            rivit={[
              { h: c.r1H, p: c.r1Body },
              { h: c.r2H, p: c.r2Body },
              { h: c.r3H, p: c.r3Body },
              { h: c.r4H, p: c.r4Body },
            ]}
          />
          <p className="yo-lahde">{c.footer} <Link to={to('/terms')} className="sk-linkki">{ilmanNuolta(c.footerLink)}</Link></p>
        </div>
      </section>
    </div>
  );
}
