import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import AiraloAd from '../components/AiraloAd';
import { AppPromoHero } from '../components/AppPromo';
import BookingSection from '../components/BookingSection';
import CityCard from '../components/CityCard';
import EventCard from '../components/EventCard';
import FAQ from '../components/FAQ';
import GygWidget from '../components/GygWidget';
import Hero from '../components/Hero';
import Kuva from '../components/Kuva';
import LinkkiRivit from '../components/LinkkiRivit';
import Newsletter from '../components/Newsletter';
import PageSeo from '../components/PageSeo';
import { PhotoCreditList } from '../components/PhotoCredit';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { AD_SLOTS } from '../data/adSlots';
import { CITIES } from '../data/cities';
import { localizeCity } from '../data/cityI18n';
import { upcomingEvents } from '../data/events';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

/** Mainospaikkojen koodi ladataan vain, kun paikka on myyty, ja tuoterivi vasta muun sivun jälkeen. */
const HomeAdSlots = lazy(() => import('../shared/HomeAdSlots'));
const PartnerSlot = lazy(() => import('../shared/PartnerSlot'));
const Tuoterivi = lazy(() => import('../components/Tuoterivi'));

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].home;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};

  const kysymykset = [
    { q: c.faq1Q, a: c.faq1A },
    { q: c.faq2Q, a: c.faq2A },
    { q: c.faq3Q, a: c.faq3A },
    { q: c.faq4Q, a: c.faq4A },
    { q: c.faq5Q, a: c.faq5A },
  ];
  const jsonLd = [
    {
      '@type': 'FAQPage',
      mainEntity: kysymykset.map((k) => ({ '@type': 'Question', name: k.q, acceptedAnswer: { '@type': 'Answer', text: k.a } })),
    },
  ];

  const s = c.scenes;
  const skenet = [
    { h: s.c1H, rivit: [s.c1Body, s.c1Desc], kuva: IMG.pubScene, to: to('/city/oulu') },
    { h: s.c2H, rivit: [s.c2Body, s.c2Desc], kuva: IMG.hulluPoro, to: to('/city/levi') },
    { h: s.c3H, rivit: [s.c3Body, s.c3Desc], kuva: IMG.pillarAuroraBars, to: to('/aurora-bars') },
    { h: s.c4H, rivit: [s.c4Body, s.c4Desc], kuva: IMG.primeFilm, to: to('/city/sodankyla') },
  ];
  const tapahtumat = upcomingEvents(lang, 6);
  const paakumppani = AD_SLOTS.mainPartner ?? AD_SLOTS.sponsors?.[0] ?? null;
  const kortitMyyty = [...(AD_SLOTS.cards ?? []), ...(AD_SLOTS.sponsors ?? []).slice(1)].some(Boolean);

  return (
    <>
      <PageSeo title={seo.title} description={seo.description} path={to('/')} jsonLd={jsonLd} />

      <div className="sk-alku-jatkuu">
        <Hero />
        <section className="ev-osio sk-eka-osio" style={taustat('jaa', 'lumi')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.skenet} johdanto={s.body} />
            <div className="ev-kortit ev-kortit--rivit">
              {skenet.map((k) => (
                <Link key={k.h} to={k.to} className="ev-kortti">
                  <div className="ev-kortti-kuva"><Kuva src={k.kuva} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 120px" /></div>
                  <div className="ev-kortti-sisus">
                    <h3>{k.h}</h3>
                    <p className="ev-kortti-teksti">{k.rivit.join('. ')}.</p>
                    <span className="ev-linkki">{s.go}<Nuoli /></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* Myyty pääkumppani näkyy heti ylhäällä. Tyhjää paikkaa ei näytetä kävijälle. */}
      {paakumppani && (
        <div className="ev-osio" style={taustat('lumi', 'lumi')}>
          <div className="ev-sisus"><Suspense fallback={null}><PartnerSlot partner={paakumppani} variant="banner" locale={lang} surface="light" /></Suspense></div>
        </div>
      )}
      {kortitMyyty && <Suspense fallback={null}><HomeAdSlots config={AD_SLOTS} locale={lang} surface="light" /></Suspense>}

      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.paikat} johdanto={COPY[lang].cities.heroBody} />
          {/* Puhelimella kahdeksan ensimmäistä ja nappi luetteloon, tietokoneella kaikki 14. */}
          <ul className="ev-ruudukko ev-laatat ev-laatat--kaikki yo-kahdeksan">
            {CITIES.map((city, i) => (
              <li key={city.slug} className={i < 2 ? 'ev-leve' : undefined}>
                <CityCard city={localizeCity(city, lang)} sizes="(min-width: 1024px) 370px, 50vw" />
              </li>
            ))}
          </ul>
          <Link to={to('/cities')} className="ev-nappi ev-nappi--toinen yo-kahdeksan-nappi">{ilmanNuolta(c.cities.all)}<Nuoli /></Link>
        </div>
      </section>

      {tapahtumat.length >= 2 && (
        <section className="ev-osio" style={taustat('jaa', 'lumi')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={h2.tapahtumat}>
              <Link to={to('/events')} className="ev-nappi ev-nappi--toinen">{ilmanNuolta(c.events.full)}<Nuoli /></Link>
            </OsionOtsikko>
            <div className="ev-kortit ev-kortit--3 ev-kortit--rivit sk-lyhyt">
              {tapahtumat.map((e) => <EventCard key={e.id} tapahtuma={e} linkki={to(e.id === 'new-year' ? '/new-year' : '/events')} />)}
            </div>
          </div>
        </section>
      )}

      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket} johdanto={c.tours.body} />
          <GygWidget query="Rovaniemi nightlife aurora" seeAllPath="rovaniemi-l2653" campaign="home_tours_top" count={6} topic="etusivu" />
        </div>
      </section>

      <BookingSection otsikko={h2.varaus} />

      <section className="ev-osio" style={taustat('lumi', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.vinkit}>
            <Link to={to('/tips')} className="ev-nappi ev-nappi--toinen">{ilmanNuolta(c.tips.all)}<Nuoli /></Link>
          </OsionOtsikko>
          <LinkkiRivit
            palstat={4}
            rivit={[
              { h: c.tips.t1H, p: c.tips.t1Body, to: to('/tips'), kuva: IMG.pillarNightclubs },
              { h: c.tips.t2H, p: c.tips.t2Body, to: to('/city/rovaniemi'), kuva: IMG.baarikyltit },
              { h: c.tips.t3H, p: c.tips.t3Body, to: to('/tips'), kuva: IMG.taksi },
              { h: c.tips.t4H, p: c.tips.t4Body, to: to('/summer-nights'), kuva: IMG.eventRukaFis },
            ]}
          />
        </div>
      </section>

      <section className="ev-osio sk-sovellus" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus"><AppPromoHero /></div>
      </section>

      <section className="ev-osio sk-ads" style={taustat('jaa', 'lumi')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.yhteys} />
          <AiraloAd sid="home_connectivity" otsikko={h2.airalo} />
          <div className="mt-10 empty:hidden"><Suspense fallback={null}><Tuoterivi /></Suspense></div>
        </div>
      </section>

      <FAQ otsikko={h2.ukk} rivit={kysymykset} />
      <PhotoCreditList etusivulla />
      <Newsletter />
    </>
  );
}
