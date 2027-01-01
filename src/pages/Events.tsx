import AffiliateCTA from '../components/AffiliateCTA';
import EventCard from '../components/EventCard';
import GygWidget from '../components/GygWidget';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import TicketmasterCard from '../components/TicketmasterCard';
import { Kehotus } from '../components/Tietokortit';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { formatDays, labelSep } from '../data/eventDates';
import { EVENTS, PENDING, pastFlags, todayLocalIso } from '../data/events';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

export default function Events() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].events;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const path = to('/events');

  // Tulevat ensin aikajärjestyksessä (Vesa 9.9.2026). Menneet ovat sivun lopussa yhdessä avattavassa rivissä.
  const menneet = pastFlags(todayLocalIso(new Date()));
  const kuukaudet = EVENTS[lang]
    .map((m, mi) => ({ ...m, tulevat: m.items.filter((_, ii) => !menneet[mi]?.[ii]) }))
    .filter((m) => m.tulevat.length > 0);
  const ohi = EVENTS[lang].flatMap((m, mi) => m.items.filter((_, ii) => menneet[mi]?.[ii]));

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva={IMG.pillarEvents} kohta="50% 60%" johdanto={c.heroIntro} />

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus"><TicketmasterCard sid="events_tickets_top" otsikko={h2.liputTm} /></div>
      </section>

      {kuukaudet.map((m) => (
        <section key={`${m.year}-${m.monthKey}`} className="ev-osio yo-kuukausi" style={taustat('jaa', 'jaa')}>
          <div className="ev-sisus">
            <OsionOtsikko otsikko={<>{c.months[m.monthKey]} <span className="yo-vuosi">{m.year}</span></>} />
            <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
              {m.tulevat.map((e) => (
                <EventCard key={e.id} tapahtuma={e} linkki={e.id === 'new-year' ? to('/new-year') : undefined} linkkiteksti={e.id === 'new-year' ? ilmanNuolta(c.newYearLink) : undefined} />
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus grid gap-5">
          {PENDING.length > 0 && (
            <div className="sk-paneeli">
              <h2>{h2.odottaa}</h2>
              <p className="text-[16.5px] leading-relaxed">{c.pendingBody}</p>
              <ul className="sk-pallot sk-pallot--3">
                {PENDING.map((p) => (
                  <li key={p.id}>
                    <b>{p.t[lang].name}</b>, {p.t[lang].city}<br />
                    {c.lastEdition}{labelSep(lang)}{formatDays(lang, p.lastStart, p.lastEnd)}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div className="sk-paneeli flex flex-col items-start gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
            <div>
              <h2>{h2.liput}</h2>
              <p className="max-w-[80ch] text-[16.5px] leading-relaxed">{c.ticketsBody}</p>
            </div>
            <a href="https://go.laplandvibes.com/go/ticketmaster?sid=events_tickets_fi" target="_blank" rel="sponsored nofollow noopener" className="ev-linkki shrink-0">
              {ilmanNuolta(c.ticketsCta)}<Nuoli suunta="ulos" />
            </a>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket} johdanto={c.gygBody} />
          <GygWidget query="Lapland festivals tours" seeAllPath="lapland-finland-l2652/northern-lights-tc310" campaign="events_pillar" count={6} picksOnly />
        </div>
      </section>

      <Kehotus otsikko={h2.majoitus} teksti={c.ctaBody}>
        <AffiliateCTA partner="hotels" sid="events_cta" destination="Lapland" className="ev-nappi ev-nappi--teko">{ilmanNuolta(c.ctaBtn)}<Nuoli suunta="ulos" /></AffiliateCTA>
      </Kehotus>

      {ohi.length > 0 && (
        <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
          <div className="ev-sisus">
            <div className="sk-ukk" style={{ gridTemplateColumns: 'minmax(0, 1fr)' }}>
              <details>
                <summary><span>{c.pastLabel}</span><i aria-hidden="true" /></summary>
                <div>
                  <ul className="sk-pallot">{ohi.map((e) => <li key={e.id}><b>{e.name}</b>, {e.city}, {e.date}</li>)}</ul>
                </div>
              </details>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
