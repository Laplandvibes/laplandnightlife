import AffiliateCTA from '../components/AffiliateCTA';
import { AppPromoAurora } from '../components/AppPromo';
import GygWidget from '../components/GygWidget';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { Kehotus, Tietokortit } from '../components/Tietokortit';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanKaksoispistetta, ilmanNuolta, pilkuin } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

export default function AuroraBars() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].aurora;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const path = to('/aurora-bars');

  const paikat = [
    { h: h2.v1 ?? c.v1H, missa: c.v1Where, p: c.v1Body, tyyppi: c.v1Type },
    { h: h2.v2 ?? c.v2H, missa: c.v2Where, p: c.v2Body, tyyppi: c.v2Type },
    { h: h2.v3 ?? c.v3H, missa: c.v3Where, p: c.v3Body, tyyppi: c.v3Type },
    { h: h2.v4 ?? c.v4H, missa: c.v4Where, p: c.v4Body, tyyppi: c.v4Type },
    { h: h2.v5 ?? c.v5H, missa: c.v5Where, p: c.v5Body, tyyppi: c.v5Type },
    { h: h2.v6 ?? c.v6H, missa: c.v6Where, p: c.v6Body, tyyppi: c.v6Type },
  ];
  const ilta = [
    { h: c.plan1L, p: c.plan1 },
    { h: c.plan2L, p: c.plan2 },
    { h: c.plan3L, p: c.plan3 },
    { h: c.plan4L, p: c.plan4 },
  ].map((r) => ({ ...r, h: ilmanKaksoispistetta(r.h) }));

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva={IMG.pillarAuroraBars} johdanto={c.heroIntro} />

      {/* Sovelluksen revontuliyksikkö heti yläosan perässä (Vesa 20.10.2026): nappi avaa tämän yön revontulinäkymän. */}
      <section className="ev-osio sk-sovellus" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus"><AppPromoAurora placement="aurora_bars_intro" /></div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="yo-kortit">
            {paikat.map((v) => (
              <article key={v.h} className="yo-kortti yo-kortti--teksti">
                <div className="yo-kortti-yla"><span>{pilkuin(v.tyyppi, lang)}</span></div>
                <h2>{v.h}</h2>
                <p className="yo-missa">{pilkuin(v.missa, lang)}</p>
                <p>{v.p}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.ilta ?? c.planH} />
          <Tietokortit rivit={ilta} palstat={4} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket ?? c.gygH} johdanto={c.gygBody} />
          <GygWidget query="Lapland aurora hunt igloo" seeAllPath="lapland-finland-l2652/northern-lights-tc310" campaign="aurora_pillar" count={6} />
        </div>
      </section>

      <Kehotus otsikko={h2.majoitus ?? c.ctaH} teksti={c.ctaBody}>
        <AffiliateCTA partner="hotels" sid="aurora_bars_cta" destination="Saariselkä" className="ev-nappi ev-nappi--teko">{ilmanNuolta(c.ctaBtn)}<Nuoli suunta="ulos" /></AffiliateCTA>
      </Kehotus>
    </div>
  );
}
