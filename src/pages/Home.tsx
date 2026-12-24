import ProductRail, { type RailLang } from '../shared/ads/ProductRail'
import makiaRail from '../shared/ads/rails/makia'
import makiaPicks from '../shared/ads/data/makiaPicks'
import { Link } from 'react-router-dom';
import { Music, AlertTriangle, Phone, Calendar, ArrowRight } from 'lucide-react';
import Hero from '../components/Hero';
import BookingSection from '../components/BookingSection';
import PrimeTime from '../components/PrimeTime';
import CityCard from '../components/CityCard';
import GygWidget from '../components/GygWidget';
import AiraloAd from '../components/AiraloAd';
import Newsletter from '../components/Newsletter';
import FAQ from '../components/FAQ';
import PageSeo from '../components/PageSeo';
import HomeAdSlots, { MainPartnerBanner } from '../shared/HomeAdSlots';
import { AD_SLOTS } from '../data/adSlots';
import { CITIES } from '../data/cities';
import { localizeCity } from '../data/cityI18n';
import { IMG } from '../data/images';
import { upcomingEvents } from '../data/events';
import { eventImage, eventFocus } from '../data/eventImages';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';

import { AppPromoHero } from '../components/AppPromo';
import ImageMark, { photoAlt, PhotoCreditList } from '../components/PhotoCredit';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';
import { fraasiLapset } from '../shared/cjk/otsikko';

// Text-shadow for copy that sits over a photo (same recipe as PrimeTime).
const OVERLAY_SHADOW = { textShadow: '0 2px 4px rgba(0,0,0,0.85), 0 4px 10px rgba(0,0,0,0.7)' };

// Localized lead for the "before you go" connectivity strip that frames the
// Airalo ad. Kept inline (not in copy.ts) so the ad placement is self-contained.
const CONNECT_LEAD: Record<Lang, { eyebrow: string; h: string }> = {
  en: { eyebrow: 'Before you go', h: 'Sort your data before the night starts' },
  fi: { eyebrow: 'Ennen lähtöä', h: 'Hoida netti kuntoon ennen kuin ilta alkaa' },
  de: { eyebrow: 'Vor der Reise', h: 'Regeln Sie Ihre Datenverbindung, bevor die Nacht beginnt' },
  ja: { eyebrow: '出発前に', h: '夜が始まる前に、データの準備を' },
  es: { eyebrow: 'Antes de salir', h: 'Resuelva sus datos antes de que empiece la noche' },
  'pt-BR': { eyebrow: 'Antes de ir', h: 'Resolva sua internet antes de a noite começar' },
  'zh-CN': { eyebrow: '出发之前', h: '夜生活开始前，先把流量准备好' },
  ko: { eyebrow: '떠나기 전에', h: '밤이 시작되기 전에 데이터부터 챙기세요' },
  fr: { eyebrow: 'Avant de partir', h: 'Réglez vos données mobiles avant que la nuit commence' },
  it: { eyebrow: 'Prima di partire', h: 'Sistemi la connessione dati prima che inizi la notte' },
  nl: { eyebrow: 'Voordat u gaat', h: 'Regel uw data voordat de nacht begint' },
  sv: { eyebrow: 'Innan du åker', h: 'Fixa datan innan natten börjar' },
};

export default function Home() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].home;
  const connect = CONNECT_LEAD[lang];

  const homeJsonLd = [
    {
      '@type': 'FAQPage',
      mainEntity: [
        { '@type': 'Question', name: c.faq1Q, acceptedAnswer: { '@type': 'Answer', text: c.faq1A } },
        { '@type': 'Question', name: c.faq2Q, acceptedAnswer: { '@type': 'Answer', text: c.faq2A } },
        { '@type': 'Question', name: c.faq3Q, acceptedAnswer: { '@type': 'Answer', text: c.faq3A } },
        { '@type': 'Question', name: c.faq4Q, acceptedAnswer: { '@type': 'Answer', text: c.faq4A } },
        { '@type': 'Question', name: c.faq5Q, acceptedAnswer: { '@type': 'Answer', text: c.faq5A } },
      ],
    },
  ];

  const homeCities = CITIES.slice(0, 8).map((c) => localizeCity(c, lang));

  /* Sama kalenterilahde kuin PrimeTimessa, mutta kolme SEURAAVAA (skip = 3),
     jotta etusivu ei toista itseaan. Kovakoodatut e1/e2/e3-kentat olivat
     syyskuussa 2/3 menneita eivatka voineet vanheta itsestaan; ne poistettiin
     copysta, kun kalenteriin tuli vuosi 2027. */
  const events = upcomingEvents(lang, 3, 3).map((e) => ({
    name: e.name, when: e.date, desc: e.body, img: eventImage(e.id), focus: eventFocus(e.id),
  }));

  const tips = [
    { h: c.tips.t1H, icon: AlertTriangle, body: c.tips.t1Body, to: to('/tips') },
    { h: c.tips.t2H, icon: Music, body: c.tips.t2Body, to: to('/city/rovaniemi') },
    { h: c.tips.t3H, icon: Phone, body: c.tips.t3Body, to: to('/tips') },
    { h: c.tips.t4H, icon: Calendar, body: c.tips.t4Body, to: to('/summer-nights') },
  ];

  const scenes = [
    { tag: c.scenes.c1Tag, h: c.scenes.c1H, body: c.scenes.c1Body, desc: c.scenes.c1Desc, img: IMG.pubScene, accent: '#EC4899', to: to('/city/oulu') },
    { tag: c.scenes.c2Tag, h: c.scenes.c2H, body: c.scenes.c2Body, desc: c.scenes.c2Desc, img: IMG.sceneLevi, accent: '#38BDF8', to: to('/city/levi') },
    { tag: c.scenes.c3Tag, h: c.scenes.c3H, body: c.scenes.c3Body, desc: c.scenes.c3Desc, img: IMG.pillarAuroraBars, accent: '#A78BFA', to: to('/aurora-bars') },
    { tag: c.scenes.c4Tag, h: c.scenes.c4H, body: c.scenes.c4Body, desc: c.scenes.c4Desc, img: IMG.pillarSummer, accent: '#FACC15', to: to('/city/sodankyla') },
  ];

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={to('/')}
        jsonLd={homeJsonLd}
      />

      <Hero />
      {/* App launch block, directly under the site's own opening. At the foot
          of the page it measured 81 % down a 33 000 px front page, and an
          announcement nobody scrolls to is not an announcement. */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AppPromoHero />
      </div>

      {/* PÄÄKUMPPANI-banneri heti heron alla — sivun paras mainospaikka,
          tyhjänä kompakti house-ad → LV Media -portaali */}
      <MainPartnerBanner config={AD_SLOTS} locale={lang} />

      <PrimeTime />

      {/* Kumppaniosio heti 1. sisältöosion jälkeen: kakkospääkumppani +
          6 premium-paikkaa (jaettu malli — pääkumppanit eivät näy vierekkäin) */}
      <HomeAdSlots config={AD_SLOTS} locale={lang} className="border-t border-white/5" />
      {/* Oikea tuoterivi tyhjän house-ad-kortin tilalle (Vesa 4.9.). */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <ProductRail partner={makiaRail} snapshot={makiaPicks} lang={lang as RailLang} sid="home_helsinki_wear" variant="dark" />
      </div>

      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <Erotinrivi pino className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3 lg:justify-center" osat={erotinOsat(c.tours.eyebrow)} />
            <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wide mb-3">{c.tours.h}</h2>
            <p className="text-white/85 max-w-xl mx-auto max-lg:w-fit max-lg:text-left [text-wrap:pretty] [&:has(>wbr)]:[word-break:keep-all] [&:lang(ko)]:[word-break:keep-all]">{fraasiLapset(c.tours.body)}</p>
          </div>
          <GygWidget query="Rovaniemi nightlife aurora" seeAllPath="rovaniemi-l2653" campaign="home_tours_top" count={6} />
        </div>
      </section>

      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="font-heading text-4xl sm:text-5xl text-white mb-4 tracking-wide">
            {c.scenes.h}
          </h2>
          <p className="text-white/85 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto max-lg:w-fit max-lg:text-left mb-10 sm:mb-12">
            {c.scenes.body}
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {scenes.map((sc) => (
              <Link
                key={sc.h}
                to={sc.to}
                className="group relative flex flex-col min-h-[260px] overflow-hidden rounded-2xl border border-white/10 hover:border-white/30 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_50px_-20px_rgba(0,0,0,0.6)] text-left"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                  style={{ backgroundImage: `url(${sc.img})` }}
                  role="img"
                  aria-label={photoAlt(sc.img, sc.h, lang)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-night from-4% via-night/55 via-[42%] to-transparent pointer-events-none" />
                <ImageMark src={sc.img} linked={false} />
                <div className="relative mt-auto p-5">
                  {/* Tumma pilli (23.9.2026): 10 px aksenttiväri kuvan päällä jäi 1440 px:llä
                      kolmessa kortissa 1,0–1,1:1:een pahimmillaan (korttiteksti-portti).
                      Umpinainen yö takana: pinkki 5,1:1, violetti 6,6:1, sininen ja keltainen yli. */}
                  <p className="text-[0.62rem] uppercase tracking-[0.2em] font-bold mb-1.5 text-white">
                    <span className="inline-block rounded-full border border-white/15 bg-night px-2.5 py-0.5"><Erotinrivi as="span" osat={erotinOsat(sc.tag)} /></span>
                  </p>
                  {/* Tasakorkeat lohkot: eri pituinen copy siirsi tekstin alun eri
                      korkeudelle joka kortissa (Vesa 9.9.). */}
                  <h3 className="font-heading text-2xl text-white tracking-wide mb-1 line-clamp-1" style={OVERLAY_SHADOW}>{sc.h}</h3>
                  <p className="text-sm text-white font-semibold mb-0.5 line-clamp-1" style={OVERLAY_SHADOW}>{sc.body}</p>
                  <p className="text-xs text-white/75 mb-3 leading-snug line-clamp-2 min-h-[2.4em]" style={OVERLAY_SHADOW}>{sc.desc}</p>
                  {/* Tumma pilli myös linkkiriville (4.10.2026): valokuvan kirkas alareuna (Leskisen valaistu
                      julkisivu) laski 10 px aksenttivärin 4,0:1:een (korttiteksti-portti). */}
                  <span className="text-[0.62rem] uppercase tracking-[0.18em] font-bold inline-flex items-center gap-1 rounded-full bg-night px-2.5 py-0.5 text-white" style={OVERLAY_SHADOW}>
                    {c.scenes.go} <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <BookingSection />

      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8 sm:mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{connect.eyebrow}</p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide text-balance">{connect.h}</h2>
          </div>
          <AiraloAd sid="home_connectivity" />
        </div>
      </section>

      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.cities.eyebrow}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wide mb-3">{c.cities.h}</h2>
            <p className="text-white/85 max-w-2xl mx-auto max-lg:w-fit max-lg:text-left">{c.cities.body}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {homeCities.map((city) => <CityCard key={city.slug} city={city} />)}
          </div>
          <div className="text-center mt-10">
            <Link to={to('/cities')} className="lv-tap inline-flex items-center gap-2 text-pink hover:text-pink-dark font-semibold uppercase tracking-wider text-sm">
              {c.cities.all}
            </Link>
          </div>
        </div>
      </section>

      {events.length >= 2 && (
      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-night-light/30 border-t border-white/5 overflow-hidden">
        <div className="absolute top-1/2 -right-20 w-[400px] h-[400px] bg-pink/10 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.events.eyebrow}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wide">{c.events.h}</h2>
          </div>
          {/* Sarakemaara seuraa tapahtumien maaraa: osio nakyy jo kahdella
              tapahtumalla, ja kiintea kolmen sarakkeen ruudukko jatti silloin
              245-389 px tyhjaa oikealle (verkoston asetteluportti 12.9.2026). */}
          <div className={`grid gap-4 ${events.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3 md:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 md:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center md:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_0.5rem)]' : 'md:grid-cols-2'}`}>
            {events.map((e) => (
              <Link
                key={e.name}
                to={to('/events')}
                className="group relative flex flex-col min-h-[320px] overflow-hidden rounded-2xl border border-white/10 hover:border-pink/40 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]"
              >
                {e.img ? (
                  <div
                    className="absolute inset-0 bg-cover group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${e.img})`, backgroundPosition: e.focus }}
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-night-light via-night to-night" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-night from-3% via-night/52 via-[42%] to-transparent pointer-events-none" />
                {e.img && <ImageMark src={e.img} linked={false} />}
                {/* Date as a top pill (own dark backing) so it stays legible on any
                    image regardless of how tall the body copy below runs. */}
                <div className="relative p-5">
                  <span
                    className="inline-block text-[0.6rem] uppercase tracking-[0.2em] font-bold text-white bg-black/45 backdrop-blur-md border border-white/25 rounded-full px-2.5 py-1"
                    style={OVERLAY_SHADOW}
                  >
                    {e.when}
                  </span>
                </div>
                {/* pb-11: kuvakrediitti (oikea alakulma, kahdella rivillä kun "Kuvassa: …" on mukana)
                    ei peitä kuvauksen viimeistä riviä (6.12.2026). */}
                <div className="relative mt-auto p-6 pt-0 pb-11">
                  <h3 className="font-heading text-2xl text-white tracking-wide mb-2 group-hover:text-pink transition-colors" style={OVERLAY_SHADOW}>{e.name}</h3>
                  <p className="text-sm text-white/90 leading-relaxed line-clamp-4" style={OVERLAY_SHADOW}>{e.desc}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to={to('/events')} className="lv-tap inline-flex items-center gap-2 text-pink hover:text-pink-dark font-semibold uppercase tracking-wider text-sm">
              {c.events.full}
            </Link>
          </div>
        </div>
      </section>
      )}

      <section className="relative py-16 sm:py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.tips.eyebrow}</p>
            <h2 className="font-heading text-4xl sm:text-5xl text-white tracking-wide">{c.tips.h}</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-3">
            {tips.map((t) => (
              <Link key={t.h} to={t.to} className="group flex items-start gap-3.5 bg-night-light/40 border border-white/10 rounded-xl p-4 hover:border-pink/40 transition-all">
                <span className="shrink-0 grid place-items-center w-9 h-9 rounded-lg bg-pink/10 text-pink">
                  <t.icon size={18} />
                </span>
                <div className="min-w-0">
                  <h3 className="font-heading text-base text-white tracking-wide mb-0.5 group-hover:text-pink transition-colors">{t.h}</h3>
                  <p className="text-[0.8rem] text-white/80 leading-snug">{t.body}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to={to('/tips')} className="lv-tap inline-flex items-center gap-2 text-pink hover:text-pink-dark font-semibold uppercase tracking-wider text-sm">
              {c.tips.all}
            </Link>
          </div>
        </div>
      </section>

      <FAQ />

      <PhotoCreditList etusivulla />
      <Newsletter />
    </>
  );
}
