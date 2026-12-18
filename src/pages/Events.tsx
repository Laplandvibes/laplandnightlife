import { Link } from 'react-router-dom';
import { Calendar } from 'lucide-react';
import PageSeo, { pillarBreadcrumb, articleSchema } from '../components/PageSeo';
import PillarHero from '../components/PillarHero';
import GygWidget from '../components/GygWidget';
import AffiliateCTA from '../components/AffiliateCTA';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { eventImage, eventFocus } from '../data/eventImages';
import ImageMark, { photoAlt } from '../components/PhotoCredit';
import TicketmasterCard from '../components/TicketmasterCard';
import {
  EVENTS, EVENT_COUNT, PENDING, todayLocalIso, pastFlags,
} from '../data/events';
import { formatDays, labelSep } from '../data/eventDates';
import { Erotinrivi } from '../shared/Erotin';

export default function Events() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].events;
  // useLocalePath maps ALL non-EN prefixes correctly — the old inline mapping
  // handled br/cn but forgot ko→kr, producing a bad client-side canonical.
  const path = to('/events');
  const data = EVENTS[lang];

  const today = todayLocalIso(new Date());
  const past = pastFlags(today);

  /* 🔴🔴 TULEVAT ENSIN (Vesa 2026-09-09: *"tapahtumataulu pitää tottakai olla
     ylösalaisin, seuraavaksi tuleva ylimpänä. nyt joutuu scrollaa jo menneet
     tapahtumat ennen kuin näkee uudet"*).

     Kalenteri oli tammikuusta joulukuuhun, joten syyskuussa lukija joutui
     ohittamaan yhdeksän kuukautta mennyttä ennen ensimmäistä asiaa johon voi
     ostaa lipun. Kuukausijärjestys EI ole sama asia kuin hyödyllinen järjestys.

     Kuukaudet, joissa on vähintään yksi tuleva tapahtuma, nousevat ylös omassa
     aikajärjestyksessään; kokonaan menneet jäävät alle. Alkuperäinen indeksi
     kulkee mukana, koska `past` on indeksoitu sillä. */
  const ordered = data
    .map((m, mi) => ({ m, mi, upcoming: m.items.some((_, ii) => !past[mi]?.[ii]) }))
    .sort((a, b) => (a.upcoming === b.upcoming ? a.mi - b.mi : a.upcoming ? -1 : 1));
  const firstPast = ordered.findIndex((x) => !x.upcoming);
  // First entry that has not finished yet — the one a reader can still act on.
  const next = (() => {
    for (let mi = 0; mi < data.length; mi++) {
      for (let ii = 0; ii < data[mi].items.length; ii++) {
        if (!past[mi]?.[ii]) return data[mi]?.items[ii];
      }
    }
    return undefined;
  })();

  return (
    <>
      <PageSeo
        title={c.seoTitle}
        description={c.seoDesc}
        path={path}
        jsonLd={[
          articleSchema(c.seoTitle, c.seoDesc, path),
          pillarBreadcrumb(c.heroTitle, path),
        ]}
      />

      <PillarHero
        icon={Calendar}
        eyebrow={c.heroEyebrow(String(EVENT_COUNT))}
        title={c.heroTitle}
        subtitle={c.heroSub}
        intro={c.heroIntro}
        bgImage={IMG.pillarEvents}
        accentVia="via-white/15"
      />

      {/* 🔴 Lipunmyynti sivun YLAOSAAN (Vesa 9.9.: "sivun ylaosaan tottakai").
          Se oli kalenterin ALAPUOLELLA tekstilohkona, eli lukija loysi sen vasta
          selattuaan kaikki kuukaudet lapi. */}
      <section className="px-4 sm:px-6 lg:px-8 pt-12">
        <div className="max-w-5xl mx-auto">
          <TicketmasterCard sid="events_tickets_top" />
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto space-y-12">
          {next && (
            <Erotinrivi className="text-sm text-white/70 max-lg:mx-auto max-lg:w-fit max-lg:text-left" osat={[
              <><span className="text-[0.65rem] uppercase tracking-[0.18em] text-pink font-bold mr-2">{c.nextUp}</span><span className="text-white font-semibold">{next.name}</span></>,
              <span className="text-white/50">{next.date}</span>,
              <span className="text-white/50">{next.city}</span>,
            ]} />
          )}

          {ordered.map(({ m, mi }, oi) => (
            <div key={`${m.year}-${m.monthKey}`}>
              {oi === firstPast && firstPast > 0 && (
                <div className="flex items-center gap-4 mb-8 mt-4">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="text-[0.65rem] uppercase tracking-[0.25em] text-white/40 font-bold">
                    {c.pastLabel}
                  </span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>
              )}
              <div className="flex items-center justify-center gap-3 mb-5 border-b border-white/10 pb-3 lg:justify-start">
                <h2 className="font-heading text-3xl text-white tracking-wide">{c.months[m.monthKey]}</h2>
                <span className="text-xs uppercase tracking-wider text-pink/70 font-semibold">{m.year}</span>
              </div>
              {/* Kahdessa sarakkeessa (640–1023 px) pariton viimeinen kortti keskelle muiden levyisenä, ei venytetä
                  (gate:tabletti laaja 9.11.2026). Työpöytä ennallaan. */}
              <div className="grid sm:grid-cols-2 gap-4 sm:max-lg:[&>*:last-child:nth-child(odd)]:col-span-2 sm:max-lg:[&>*:last-child:nth-child(odd)]:justify-self-center sm:max-lg:[&>*:last-child:nth-child(odd)]:w-[calc(50%_-_8px)]">
                {m.items.map((e, ii) => {
                  const isPast = past[mi]?.[ii] ?? false;
                  /* Kuva haetaan tapahtuman tunnisteella, joka ei käänny: 12 kieltä
                     eivät voi olla eri mieltä siitä, mikä kuva kuuluu tapahtumaan. */
                  const img = eventImage(e.id);
                  return (
                    <div
                      key={e.id}
                      className={
                        'overflow-hidden rounded-xl border transition-all ' +
                        (isPast
                          ? 'bg-night-light/20 border-white/5 opacity-60'
                          : 'bg-night-light/40 border-white/10 hover:border-pink/30 hover:-translate-y-0.5')
                      }
                    >
                      {img && (
                        <div className="relative h-36 sm:h-40">
                          <div
                            className="absolute inset-0 bg-cover"
                            style={{ backgroundImage: `url(${img})`, backgroundPosition: eventFocus(e.id) }}
                            role="img"
                            aria-label={photoAlt(img, e.name, lang)}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-night-light/90 via-night-light/20 to-transparent" />
                          <ImageMark src={img} />
                        </div>
                      )}
                      <div className="p-5">
                      <p className={`text-[0.65rem] uppercase tracking-[0.18em] font-bold mb-1 ${isPast ? 'text-white/45' : 'text-pink'}`}>
                        <Erotinrivi as="span" osat={[e.date, <>{e.city}{isPast && (
                          <span className="ml-2 border border-white/20 rounded px-1.5 py-0.5 text-white/55 tracking-normal">
                            {c.pastLabel}
                          </span>
                        )}</>]} />
                      </p>
                      <h3 className={`font-heading text-xl tracking-wide mb-2 ${isPast ? 'text-white/70' : 'text-white'}`}>{e.name}</h3>
                      <p className={`text-sm leading-relaxed ${isPast ? 'text-white/50' : 'text-white/70'}`}>{e.body}</p>
                      {e.id === 'new-year' && (
                        <Link to={to('/new-year')} className="inline-block mt-2 text-xs uppercase tracking-[0.18em] text-pink font-bold hover:text-pink-dark">
                          {c.newYearLink}
                        </Link>
                      )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Tapahtumat, jotka palaavat mutta joiden seuraavaa päivää järjestäjä ei ole vielä
              julkaissut. Ne eivät ole kuukausilistassa, koska kuukausi olisi arvaus; edellinen
              päivä kerrotaan, jotta lukija tietää mihin vuodenaikaan tapahtuma osuu. */}
          {PENDING.length > 0 && (
            <div className="border-t border-white/10 pt-8">
              <h2 className="font-heading text-2xl text-white tracking-wide mb-2 text-center lg:text-left">{c.pendingH}</h2>
              <p className="text-sm text-white/70 leading-relaxed mb-5 max-w-3xl mx-auto w-fit lg:mx-0 lg:w-auto">{c.pendingBody}</p>
              <ul className="grid sm:grid-cols-2 gap-3">
                {PENDING.map((p) => {
                  const tx = p.t[lang];
                  return (
                    <li key={p.id} className="bg-night-light/30 border border-white/10 rounded-xl px-5 py-4">
                      <p className="font-heading text-lg text-white tracking-wide">{tx.name}</p>
                      <Erotinrivi className="text-sm text-white/70" osat={[tx.city, <>{c.lastEdition}{labelSep(lang)}{formatDays(lang, p.lastStart, p.lastEnd)}</>]} />
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          {/* Ticketmaster FI — Vesa's documented exception (CLAUDE.md 2026-08-17):
              TP provides ONLY a ready-made front-page link for this programme, so
              no per-event deep link is possible. Reader-service, not a revenue
              play (0,40 €/online sale) — which is why this is one modest block,
              not a CTA on every event card. Qstock exclusivity verified from
              qstock.fi's own ticket-info page 2026-08-23. */}
          <div className="bg-night-light/40 border border-white/10 rounded-xl p-6 sm:p-7">
            <h2 className="font-heading text-2xl text-white tracking-wide mb-2">{c.ticketsH}</h2>
            <p className="text-sm text-white/70 leading-relaxed mb-4 max-w-3xl">{c.ticketsBody}</p>
            <a
              href="https://go.laplandvibes.com/go/ticketmaster?sid=events_tickets_fi"
              target="_blank"
              rel="sponsored nofollow noopener"
              className="lv-tap inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-pink hover:text-white transition-colors"
            >
              {c.ticketsCta} →
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-night-light/30 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.25em] text-pink font-bold mb-3">{c.gygEyebrow}</p>
            <h2 className="font-heading text-3xl sm:text-4xl text-white tracking-wide mb-2">{c.gygH}</h2>
            <p className="text-white/80 max-w-xl mx-auto max-lg:w-fit max-lg:text-left">{c.gygBody}</p>
          </div>
          <GygWidget query="Lapland festivals tours" seeAllPath="lapland-finland-l2652/northern-lights-tc310" campaign="events_pillar" count={6} picksOnly />
        </div>
      </section>

      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-heading text-3xl text-white tracking-wide mb-3">{c.ctaH}</h2>
          <p className="text-white/65 mb-6 max-lg:mx-auto max-lg:w-fit max-lg:text-left">{c.ctaBody}</p>
          <AffiliateCTA partner="hotels" sid="events_cta" destination="Lapland" className="inline-flex items-center gap-2 bg-[#DB2777] hover:bg-[#BE185D] text-white font-bold py-4 px-8 rounded-xl text-sm uppercase tracking-wider transition-all hover:-translate-y-0.5">
            {c.ctaBtn}
          </AffiliateCTA>
        </div>
      </section>
    </>
  );
}
