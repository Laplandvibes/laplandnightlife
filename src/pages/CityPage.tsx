import { useParams, Link } from 'react-router-dom';
import { MapPin, AlertTriangle, ArrowLeft, ArrowRight, ExternalLink, Sparkles, Sun, Camera, Music, BedDouble, CarFront, Beer, PawPrint, Trees, MountainSnow } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import PageSeo, { citySchema } from '../components/PageSeo';
import PageBreadcrumb from '../components/PageBreadcrumb';
import AffiliateCTA from '../components/AffiliateCTA';
import GygWidget from '../components/GygWidget';
import VenueRating from '../components/VenueRating';
import ImageMark, { photoAlt } from '../components/PhotoCredit';
import { CITIES, CITY_BY_SLUG } from '../data/cities';
import { cityMeta, cityTagLabel, localizedCityName, localizeCity, localizeQuickFacts } from '../data/cityI18n';
import { getCrossLinks, NEARBY } from '../data/cityCrossLinks';
import { useLang, useLocalePath, type Lang } from '../i18n/useLang';
import { sisterHref } from '../lib/sisterHref';
import { COPY } from '../locales/copy';
import { Erotinrivi, erotinOsat } from '../shared/Erotin';

const SHADOW = {
  textShadow:
    '0 2px 4px rgba(0,0,0,0.85), 0 4px 10px rgba(0,0,0,0.7), 0 8px 24px rgba(0,0,0,0.55)',
};

// GYG ranks by query relevance. "<City> Lapland" let the word "Lapland" pull
// Rovaniemi/Kemi bestsellers onto every city page (Vesa saw icebreaker cruises
// on /city/ivalo). Anchor each city to its own area; default = bare city name.
// Sister-site icons for the network cross-link cards.
const SISTER_ICON: Record<string, LucideIcon> = {
  LaplandStays: BedDouble,
  LaplandTransport: CarFront,
  LaplandBars: Beer,
  LaplandHuskySafaris: PawPrint,
  LaplandNature: Trees,
  LaplandSkiResorts: MountainSnow,
};

/**
 * GetYourGuide location page per city, for the "what is bookable tonight"
 * button and the widget's "See all experiences" link.
 *
 * 🔴🔴 8.10.2026: both links used to take the free text below as a PATH:
 * `/go/activities/Ivalo Inari` → getyourguide.com/fi-fi/Ivalo%20Inari/ = 404
 * "Menitkö hukkaan?" (measured 4.10. in a browser), and cities without a
 * GYG_CITY_Q row sent their bare name ("Muonio"). Since 4.10. the Worker reads
 * such a path as search words (LV-GYG-TOPIC), a safety net, not a link pattern.
 *
 * Location ids: GYG catalogue (_gyg-catalog/catalog.json, 30.7.2026). A city
 * the catalogue crawled is used as is; Oulu and Sodankylä use the location id
 * of GYG products listed there (oulu-l95579, sodankyla-l192678). Ivalo = the
 * municipality page the Worker resolves "Ivalo Inari" to (read 4.10.: 132
 * activities). Kittilä = Levi, its fell resort. 🔴 Muonio has no GYG location
 * in our data, so it gets the Lapland page; open until someone reads a Muonio
 * id off GetYourGuide in a browser. Never type an id from memory: a wrong one
 * answers 200 with a page somewhere else in the world.
 */
const GYG_CITY_PATH: Record<string, string> = {
  oulu: 'oulu-l95579',
  rovaniemi: 'rovaniemi-l2653',
  levi: 'levi-sirkka-l150197',
  saariselka: 'saariselka-l181615',
  inari: 'inari-l245909',
  kemi: 'kemi-l98127',
  yllas: 'yllas-l87669',
  ruka: 'ruka-l192178',
  'pyha-luosto': 'pyha-luosto-national-park-l161152',
  sodankyla: 'sodankyla-l192678',
  kittila: 'levi-sirkka-l150197',
  ivalo: 'inari-municipality-l164594',
  muonio: 'lapland-finland-l2652',
  salla: 'salla-l208811',
};

/** Query for the embedded GYG widget only (data-gyg-q), never a link path. */
const GYG_CITY_Q: Record<string, string> = {
  ivalo: 'Ivalo Inari',
  inari: 'Inari Ivalo',
  saariselka: 'Saariselkä Ivalo',
  yllas: 'Ylläs Äkäslompolo',
  'pyha-luosto': 'Pyhä Luosto',
  kittila: 'Levi Kittilä',
  ruka: 'Ruka Kuusamo',
};


/** 🔴 Nappi nimeää sen mitä lukija SAA, ei kumppania. Vesa 2026-09-09:
 *  *"täällä mainostetaan GetYourGuidea eikä jotain palvelua jota asiakas saa"*.
 *  Kirjoitettu kunkin kielen omasta rakenteesta, ei suomen käännöksenä. */
const TONIGHT_CTA: Record<Lang, (n: string) => string> = {
  en: (n) => `See what is bookable in ${n} tonight`,
  fi: (n) => `Katso mitä ${n} tarjoaa tänä iltana`,
  de: (n) => `Sehen Sie, was heute Abend in ${n} buchbar ist`,
  ja: (n) => `${n}の今夜予約できる体験を見る`,
  es: (n) => `Vea qué se puede reservar esta noche en ${n}`,
  'pt-BR': (n) => `Veja o que dá para reservar hoje à noite em ${n}`,
  'zh-CN': (n) => `看看${n}今晚可预订的体验`,
  ko: (n) => `오늘 밤 ${n}에서 예약 가능한 체험 보기`,
  fr: (n) => `Voyez ce qui est réservable ce soir à ${n}`,
  it: (n) => `Scopra cosa si può prenotare stasera a ${n}`,
  nl: (n) => `Bekijk wat vanavond te boeken is in ${n}`,
  sv: (n) => `Se vad som går att boka i ${n} i kväll`,
};

export default function CityPage() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].cityPage;

  const { slug } = useParams<{ slug: string }>();
  const baseCity = slug ? CITY_BY_SLUG[slug] : undefined;

  if (!baseCity) {
    return (
      <section className="min-h-screen pt-32 px-4 text-center">
        <h1 className="font-heading text-5xl text-white mb-4">{c.notFoundH}</h1>
        <p className="text-white/70 mb-6">{c.notFoundBody}</p>
        <Link to={to('/cities')} className="text-pink underline">{c.notFoundLink}</Link>
      </section>
    );
  }

  const city = localizeCity(baseCity, lang);

  const PILLAR_LINKS = [
    { to: to('/aurora-bars'), label: c.pillar1, icon: Sparkles, why: c.pillar1Why },
    { to: to('/nightclubs'), label: c.pillar2, icon: Music, why: c.pillar2Why },
    { to: to('/summer-nights'), label: c.pillar3, icon: Sun, why: c.pillar3Why },
    { to: to('/photography'), label: c.pillar4, icon: Camera, why: c.pillar4Why },
  ];

  // Otsikko ja kuvaus samasta lähteestä kuin esirenderöity HTML (cityMeta + metaDescription-kenttä).
  const meta = cityMeta(baseCity, lang);
  const quickFacts = localizeQuickFacts(city.slug, lang);
  const crossLinks = getCrossLinks(city, lang);
  const nearbySlugs = NEARBY[city.slug] ?? [];
  const nearbyCities = nearbySlugs
    .map((s) => CITIES.find((cc) => cc.slug === s))
    .filter((cc): cc is NonNullable<typeof cc> => Boolean(cc))
    .map((cc) => localizeCity(cc, lang));

  // useLocalePath maps pt-BR/zh-CN/ko to /br /cn /kr — raw `/${lang}/…`
  // produced double-prefixed client-side canonicals on those three locales.
  const path = to(`/city/${city.slug}`);

  return (
    <>
      <PageSeo
        title={meta.title}
        description={meta.description}
        path={path}
        ogImage={`https://laplandnightlife.com${city.img}`}
        jsonLd={citySchema(city.name, city.slug, city.intro)}
      />

      <section className="relative min-h-[56vh] md:min-h-[62vh] pt-28 py-16 md:py-20 px-4 sm:px-6 lg:px-8 flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${city.img})` }}
          role="img"
          aria-label={photoAlt(city.img, `${city.name}: Lapland nightlife`, lang)}
        />
        {/* Left-weighted scrim darkens the upper-left headline zone over bright
            city photos; top fade + bottom fade keep the rest readable.
            🔴 23.9.2026 vahvennettu (oli from-night/70 via-night/25 to-transparent):
            heroteksti-portti mittasi 14 kaupungista 3 leveydellä tagline-rivin ja
            otsikon kirkasta kuvaa vasten 59 kertaa rajan alle (pahin Ivalo 375 px
            1,90:1), tekstivarjosta huolimatta — varjo ei ole tausta. Puhelimessa
            teksti ulottuu oikeaan laitaan asti, joten siellä peite on tasaisempi. */}
        <div className="absolute inset-0 bg-gradient-to-r from-night/82 via-night/66 via-55% to-night/50 lg:via-night/55 lg:via-45% lg:to-night/12 pointer-events-none" />
        <div className="absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-night/35 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-night via-night/55 to-transparent pointer-events-none" />
        <ImageMark src={city.img} />

        <div className="relative w-full max-w-5xl mx-auto text-center lg:text-left">
          <Link
            to={to('/cities')}
            className="lv-tap inline-flex items-center gap-2 text-white hover:text-pink mb-5 text-xs sm:text-sm uppercase tracking-wider font-bold"
            style={SHADOW}
          >
            <ArrowLeft size={14} /> {c.back}
          </Link>
          {/* 🔴 Pieni pinkki teksti ei erotu valokuvasta millään peitteellä: #EC4899
              vaatii 4,5:1:een lähes mustan taustan (luminanssi ≤ 0,016). Siksi tumma
              pilli (5,06:1 aina, kuvasta riippumatta) — väri ja muoto pysyvät. */}
          <p className="text-[0.7rem] sm:text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">
            <span className="inline-block rounded-full border border-pink/45 bg-night px-3 py-1">
              <Erotinrivi as="span" osat={[cityTagLabel(city.tag, lang), city.region]} />
            </span>
          </p>
          <h1
            className="font-heading text-5xl sm:text-7xl md:text-8xl text-white tracking-wide leading-[0.95] mb-4"
            style={SHADOW}
          >
            {city.name}
          </h1>
          <p
            className="text-white italic text-xl sm:text-2xl md:text-3xl max-w-2xl mx-auto max-lg:w-fit max-lg:text-left lg:mx-0 leading-tight font-medium"
            style={SHADOW}
          >
            {city.pageTagline}
          </p>
        </div>
      </section>

      <PageBreadcrumb />

      {quickFacts.length > 0 && (
        <section className="py-8 px-4 sm:px-6 lg:px-8 border-t border-white/5 bg-night-light/40">
          <div className="max-w-5xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {quickFacts.map((f) => (
              <div
                key={f.label}
                className="bg-night-light/60 border border-white/10 rounded-xl p-3 sm:p-4 text-center sm:text-left"
              >
                <p className="text-[0.6rem] sm:text-[0.65rem] uppercase tracking-[0.18em] text-pink font-bold mb-1">
                  {f.label}
                </p>
                <Erotinrivi className="font-heading text-base sm:text-lg text-white tracking-wide leading-tight" osat={erotinOsat(f.value)} />
              </div>
            ))}
          </div>
          {/* 🔴 Ensimmäisellä ruudulla ei ollut mitään toiminnallista: hero + neljä
              lukua. Tässä on ainoa varattava asia näkyvissä ennen kuin lukija on
              vierittänyt riviäkään — mitattu ennen: ensimmäinen retkilinkki oli
              2 897 px:ssä. */}
          <div className="max-w-5xl mx-auto mt-6 text-center">
            <AffiliateCTA
              partner="activities"
              sid={`city_${city.slug}_top_tours`}
              destination={GYG_CITY_PATH[city.slug] ?? 'lapland-finland-l2652'}
              className="inline-flex items-center gap-2 border border-pink/50 hover:border-pink hover:bg-pink/10 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider transition-all"
            >
              {TONIGHT_CTA[lang](city.name)} <ArrowRight size={14} />
            </AffiliateCTA>
          </div>
        </section>
      )}

      {/* Ingressi omana leveytenään: konteksti ennen mitään myyntiä. */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto">
          <p className="text-white/85 text-base sm:text-lg leading-relaxed">{city.intro}</p>
        </div>
      </section>

      {/* 🔴🔴 RETKET SISÄLLÖN RINNALLE (Vesa 2026-09-09: *"eikö kaupunkisivulla
          kannattaisi olla sivuun kiinnitetty tuo GetYourGuide widget … nyt se on
          sivun alaosissa ja ei kukaan sinne klikkaa"*).

          Mitattu ennen: /city/ivalo oli 6 339 px korkea ja ensimmäinen GYG-linkki
          oli **2 897 px:ssä** eli 3,2 ruudun vierityksen päässä. Verkoston
          affiliate-konversioita oli 7, joista nightlifesta 0.

          Työpöydällä retket ovat `sticky`-sivupalstassa ja kulkevat mukana koko
          sisällön ajan. 🔴 Mobiilissa EI kiinnitetä: alalaidassa on jo
          appimainospalkki, ja kaksi kiinnitettyä palkkia päällekkäin on huono.
          Siellä retket vain nousevat virrassa ylemmäs (`order-1`), heti
          ingressin jälkeen. */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-6xl mx-auto lg:grid lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10 lg:items-start">
          <aside className="order-1 lg:order-2 mb-12 lg:mb-0 lg:sticky lg:top-24">
            {/* 🔴 Yksi raami, ei kaksi. GygWidget piirtaa oman laatikkonsa, joten
                se saa `bare`-lipun paneelin sisalla — kaksi sisakkaista reunusta
                nayttaa loysalta (Vesa 9.9.: *"raamit paremmiksi, firm ote"*). */}
            <div className="overflow-hidden rounded-2xl border border-cream/30 bg-night-light/60 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] ring-1 ring-inset ring-cream/10">
              <div className="border-b border-cream/20 bg-gradient-to-b from-cream/[0.06] to-transparent px-5 py-4">
                <p className="text-[0.6rem] uppercase tracking-[0.25em] text-pink font-bold mb-1.5">{c.gygEyebrow}</p>
                <h2 className="font-heading text-xl sm:text-2xl text-white tracking-wide leading-tight">{c.gygH(city.name)}</h2>
              </div>
              <div className="px-5 pt-4 pb-5">
                <p className="text-sm text-white/65 leading-relaxed mb-4">{c.gygBody}</p>
                <GygWidget query={GYG_CITY_Q[city.slug] ?? city.name} seeAllPath={GYG_CITY_PATH[city.slug] ?? 'lapland-finland-l2652'} campaign={`city_${city.slug}`} count={4} place={city.slug} bare />
              </div>
            </div>
          </aside>

          <div className="order-2 lg:order-1 flex flex-col gap-12">
            <div>
              <div className="mb-8 text-center lg:text-left">
                <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.verifiedEyebrow}</p>
                <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide">
                  {c.verifiedH(city.name)}
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {city.venues.map((v) => (
                  <div
                    key={v.name}
                    className="bg-night-light/40 border border-white/10 rounded-xl p-5 hover:border-pink/30 hover:-translate-y-0.5 transition-all"
                  >
                    <p className="text-[0.6rem] uppercase tracking-[0.2em] text-pink font-bold mb-1">{v.type}</p>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <h3 className="font-heading text-xl text-white tracking-wide">{v.name}</h3>
                      <span className="shrink-0 mt-0.5">
                        <VenueRating name={v.name} citySlug={city.slug} lang={lang} />
                      </span>
                    </div>
                    <p className="text-sm text-white/70 leading-relaxed">{v.note}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-center gap-3 mb-6 lg:justify-start">
                <AlertTriangle className="text-neon-yellow" size={20} />
                <h2 className="font-heading text-3xl text-white tracking-wide">{c.intel}</h2>
              </div>
              <ul className="space-y-3">
                {city.knowList.map((k, i) => (
                  <li key={i} className="flex gap-3 bg-night-light/40 border border-white/10 rounded-lg p-4">
                    <span className="text-pink font-heading text-xl leading-none">·</span>
                    <span className="text-sm text-white/80 leading-relaxed">{k}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.deeperEyebrow}</p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide">
              {c.deeperH(city.name)}
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {PILLAR_LINKS.map((p) => (
              <Link
                key={p.to}
                to={p.to}
                className="group bg-night-light/40 border border-white/10 rounded-xl p-5 hover:border-pink/40 hover:-translate-y-0.5 transition-all"
              >
                <p.icon size={22} className="text-pink mb-3" strokeWidth={1.6} />
                <p className="font-heading text-lg text-white tracking-wide mb-1.5 group-hover:text-pink transition-colors">
                  {p.label}
                </p>
                <p className="text-xs text-white/80 leading-relaxed mb-3">{p.why}</p>
                <span className="text-[0.65rem] uppercase tracking-[0.18em] text-pink font-bold inline-flex items-center gap-1">
                  {c.read} <ArrowRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {crossLinks.length > 0 && (
        <section className="relative py-16 px-4 sm:px-6 lg:px-8 bg-night-light/30 border-t border-white/5 overflow-hidden">
          {/* Ambient warmth — this section was a wall of identical dark cards
              (Vesa 2026-07-06: "väriä ja valoa"). */}
          <div className="absolute -top-24 left-1/4 w-[560px] h-[240px] bg-amber-400/10 rounded-full blur-[110px] pointer-events-none" />
          <div className="absolute -bottom-24 right-1/5 w-[460px] h-[220px] bg-pink/10 rounded-full blur-[110px] pointer-events-none" />
          <div className="relative max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-neon-yellow font-bold mb-3">{c.sisterEyebrow}</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide mb-2">
                {c.sisterH(city.name)}
              </h2>
              <p className="text-white/80 max-w-xl mx-auto max-lg:w-fit max-lg:text-left">
                {c.sisterBody}
              </p>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {crossLinks.map((l) => {
                const Icon = SISTER_ICON[l.site] ?? ExternalLink;
                return (
                  <a
                    key={l.url}
                    href={sisterHref(l.url, lang)}
                    target="_blank"
                    rel="noopener"
                    className="group relative overflow-hidden bg-night-light/40 border rounded-xl p-5 hover:-translate-y-1 transition-all flex flex-col"
                    style={{ borderColor: 'rgba(255,255,255,0.16)' }}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-[3px]"
                      style={{ background: 'linear-gradient(90deg, rgba(255,255,255,0.35), transparent)' }}
                      aria-hidden="true"
                    />
                    <span
                      className="absolute -top-10 -left-10 w-40 h-40 rounded-full blur-3xl opacity-50 group-hover:opacity-100 transition-opacity pointer-events-none"
                      style={{ background: 'rgba(148,163,184,0.10)' }}
                      aria-hidden="true"
                    />
                    <div className="relative flex items-start justify-between mb-3">
                      <span
                        className="inline-flex items-center justify-center w-9 h-9 rounded-lg"
                        style={{ background: 'rgba(255,255,255,0.08)', color: l.accent }}
                      >
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <ExternalLink size={13} className="text-white/60" />
                    </div>
                    <p className="relative text-[0.6rem] uppercase tracking-[0.18em] font-bold mb-1.5 text-white/70">{l.site}</p>
                    <p className="relative font-heading text-base text-white tracking-wide mb-2 leading-snug">
                      {l.label}
                    </p>
                    <p className="relative text-xs text-white/80 leading-relaxed">{l.why}</p>
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {nearbyCities.length > 0 && (
        <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-8">
              <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.nearbyEyebrow}</p>
              <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide">
                {c.nearbyH(city.name)}
              </h2>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {nearbyCities.map((cc) => (
                <Link
                  key={cc.slug}
                  to={to(`/city/${cc.slug}`)}
                  className="group relative overflow-hidden rounded-xl border border-white/10 hover:border-pink/40 transition-all hover:-translate-y-0.5"
                >
                  <div
                    className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700"
                    style={{ backgroundImage: `url(${cc.img})` }}
                    aria-hidden="true"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-night from-3% via-night/50 via-[45%] to-transparent" />
                  <ImageMark src={cc.img} linked={false} />
                  <div className="relative p-4 min-h-[160px] flex flex-col justify-end">
                    <p className="inline-block w-fit rounded-full bg-[rgba(15,23,42,0.82)] px-2 py-0.5 text-[0.6rem] uppercase tracking-[0.18em] text-white font-bold mb-1">
                      {cityTagLabel(cc.tag, lang)}
                    </p>
                    <h3 className="font-heading text-xl text-white tracking-wide mb-1" style={SHADOW}>
                      {localizedCityName(cc, lang)}
                    </h3>
                    <p className="text-xs text-white/80 line-clamp-2" style={SHADOW}>{cc.blurb}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <MapPin className="text-pink mx-auto mb-3" size={26} />
          <h2 className="font-heading text-3xl text-white tracking-wide mb-3">{c.stayH(city.name)}</h2>
          <p className="text-white/65 mb-6 max-w-xl mx-auto max-lg:w-fit max-lg:text-left">
            {c.stayBody}
          </p>
          <AffiliateCTA
            partner="hotels"
            sid={`city_${city.slug}_cta`}
            destination={city.name}
            className="inline-flex items-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white font-bold py-4 px-8 rounded-xl text-sm uppercase tracking-wider transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/40"
          >
            {c.stayBtn(city.name)}
          </AffiliateCTA>
        </div>
      </section>
    </>
  );
}
