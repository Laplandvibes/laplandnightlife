import { Link } from 'react-router-dom';
import AffiliateCTA from '../components/AffiliateCTA';
import GygWidget from '../components/GygWidget';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { Kehotus, Tietokortit } from '../components/Tietokortit';
import { Kysymykset, Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { IMG } from '../data/images';
import { LANG_PREFIX, useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

/* Uudenvuodenaatto Lapissa. Tiedot järjestäjien omista ohjelmista 23.12.2026 (12 paikkakuntaa, 12 kieltä).
   Joka vuosi 17.–23.12.: lue ohjelmat, pelastuslaitoksen kiellot (pelastustoimi.fi/lappi) ja Alkon 1.1. ajat uudelleen,
   päivitä kortit ja vaihda copyn `checked`-rivi. */

/** Kortin järjestys ja kaupunkisivu, jolle kortti linkittää (null = ei omaa sivua). */
const PAIKAT: { id: string; slug: string | null }[] = [
  { id: 'rovaniemi', slug: 'rovaniemi' },
  { id: 'levi', slug: 'levi' },
  { id: 'kittila', slug: 'kittila' },
  { id: 'yllas', slug: 'yllas' },
  { id: 'pyha', slug: 'pyha-luosto' },
  { id: 'ruka', slug: 'ruka' },
  { id: 'saariselka', slug: 'saariselka' },
  { id: 'kemi', slug: 'kemi' },
  { id: 'tornio', slug: null },
  { id: 'posio', slug: null },
  { id: 'muonio', slug: 'muonio' },
  { id: 'oulu', slug: 'oulu' },
];

type Paikka = { name: string; when: string; body: string; note: string };

export default function NewYear() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].newYear;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const path = to('/new-year');
  // Hubin uudenvuoden juttu lukijan omalla kielellä.
  const juttu = `https://laplandvibes.com/${LANG_PREFIX[lang] ? `${LANG_PREFIX[lang]}/` : ''}blog/new-year-in-lapland/`;
  const tekstit = c.towns as Record<string, Paikka | undefined>;
  const paikat = PAIKAT.flatMap((p) => { const t = tekstit[p.id]; return t ? [{ ...p, ...t }] : []; });

  const jsonLd = [
    articleSchema(seo.title, seo.description, path),
    pillarBreadcrumb(seo.h1, path),
    { '@type': 'FAQPage', mainEntity: c.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) },
  ];

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={jsonLd} />
      <PageHero kuva={IMG.eventNewYear} johdanto={c.heroIntro}>
        <p className="sk-pieni">{c.checked}</p>
        <p className="text-[16.5px] leading-relaxed">
          {c.articleLead}{' '}
          <a href={juttu} target="_blank" rel="noopener" className="sk-linkki">{ilmanNuolta(c.articleLink)}</a>
        </p>
      </PageHero>

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.ilotulitus ?? c.fwH} johdanto={c.fwBody} />
          <Tietokortit
            palstat={3}
            rivit={paikat.map((p) => ({
              h: p.name,
              yla: p.when,
              p: <><p>{p.body}</p><p className="sk-pieni mt-2">{p.note}</p></>,
              ala: p.slug ? <Link to={to(`/city/${p.slug}`)} className="ev-linkki">{ilmanNuolta(c.cityLink(p.name))}<Nuoli /></Link> : undefined,
            }))}
          />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.baarit ?? c.barsH} johdanto={c.barsBody} />
          <Tietokortit palstat={4} rivit={c.bars.map((b) => ({ h: b.h, p: b.body }))} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli">
            <h2>{h2.pimea ?? c.darkH}</h2>
            <p className="max-w-[76ch] text-[17px] leading-relaxed">{c.darkBody}</p>
            <div className="yo-jako mt-7">
              <div>
                <table className="yo-taulu yo-taulu--2">
                  <caption className="sr-only">{c.sunCaption}</caption>
                  <thead><tr><th scope="col">{c.sunPlace}</th><th scope="col">{c.sunTimes}</th></tr></thead>
                  <tbody>{c.sun.map((s) => <tr key={s.place}><th scope="row">{s.place}</th><td data-nimi={c.sunTimes}>{s.times}</td></tr>)}</tbody>
                </table>
                <p className="yo-lahde">{c.sunSource}</p>
              </div>
              <div className="grid content-start gap-6">
                <div>
                  <h3 className="text-[19px] font-[720]">{c.coldH}</h3>
                  <p className="mt-1.5 text-[16.5px] leading-relaxed">{c.coldBody}</p>
                </div>
                <div>
                  <h3 className="text-[19px] font-[720]">{c.auroraH}</h3>
                  <p className="mt-1.5 text-[16.5px] leading-relaxed">{c.auroraBody} <Link to={to('/aurora-bars')} className="sk-linkki">{ilmanNuolta(c.auroraLink)}</Link></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.saannot ?? c.rulesH} />
          <Tietokortit palstat={4} rivit={c.rules.map((r) => ({ h: r.h, p: r.body }))} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus yo-jako">
          {[{ h: h2.auki ?? c.openH, rivit: c.open }, { h: h2.kotiin ?? c.homeH, rivit: c.home }].map((o) => (
            <div key={o.h} className="sk-paneeli">
              <h2>{o.h}</h2>
              <div className="grid gap-5">
                {o.rivit.map((r) => (
                  <div key={r.h}>
                    <h3 className="text-[18.5px] font-[720]">{r.h}</h3>
                    <p className="mt-1.5 text-[16.5px] leading-relaxed">{r.body}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.ukk ?? c.faqH} />
          <Kysymykset items={c.faq.map((f) => ({ q: f.q, a: f.a }))} />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket ?? c.gygH} johdanto={c.gygBody} />
          <GygWidget query="Rovaniemi New Year" seeAllPath="rovaniemi-l2653" campaign="newyear_pillar" count={6} />
        </div>
      </section>

      <Kehotus otsikko={h2.majoitus ?? c.ctaH} teksti={c.ctaBody}>
        <AffiliateCTA partner="hotels" sid="newyear_rovaniemi" destination="Rovaniemi" className="ev-nappi ev-nappi--teko">{ilmanNuolta(c.ctaRov)}<Nuoli suunta="ulos" /></AffiliateCTA>
        <AffiliateCTA partner="hotels" sid="newyear_levi" destination="Levi" className="ev-nappi ev-nappi--toinen">{ilmanNuolta(c.ctaLevi)}<Nuoli suunta="ulos" /></AffiliateCTA>
        <Link to={to('/events')} className="ev-nappi ev-nappi--toinen">{ilmanNuolta(c.eventsLink)}<Nuoli /></Link>
      </Kehotus>
    </div>
  );
}
