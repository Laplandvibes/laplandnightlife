import { Link } from 'react-router-dom';
import AffiliateCTA from '../components/AffiliateCTA';
import GygWidget from '../components/GygWidget';
import Kuva from '../components/Kuva';
import PageHero from '../components/PageHero';
import PageSeo, { articleSchema, pillarBreadcrumb } from '../components/PageSeo';
import { Nuoli, OsionOtsikko, taustat } from '../components/evOsat';
import { eventWhen } from '../data/events';
import { IMG } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { ilmanNuolta, kellonaika, pilkuin } from '../lib/teksti';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';

export default function SummerNights() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].summer;
  const seo = useSeo();
  const h2 = seo.h2 ?? {};
  const path = to('/summer-nights');

  const luvut = [[c.stat1V, c.stat1L], [c.stat2V, c.stat2L], [c.stat3V, c.stat3L], [c.stat4V, c.stat4L]];
  const kello = [
    { aika: '18:00', h: c.t1L, p: c.t1Body },
    { aika: '21:00', h: c.t2L, p: c.t2Body },
    { aika: '00:00', h: c.t3L, p: c.t3Body },
    { aika: '02:00', h: c.t4L, p: c.t4Body },
    { aika: '05:00', h: c.t5L, p: c.t5Body },
  ];
  const paikat = [
    { h: c.cs1City, aika: c.cs1When, p: c.cs1Body, kuva: IMG.summerOulu, to: to('/city/oulu') },
    { h: c.cs2City, aika: c.cs2When, p: c.cs2Body, kuva: IMG.summerRovaniemi, to: to('/city/rovaniemi') },
    { h: c.cs3City, aika: c.cs3When, p: c.cs3Body, kuva: IMG.summerSodankyla, to: to('/city/sodankyla') },
  ];
  // Aika tulee tapahtumakalenterista: seuraava kerta, tai "päivä ei vielä julkinen" ja edellinen kerta.
  const tapahtumat = [
    { h: c.e1H, aika: eventWhen(lang, 'midnight-sun'), p: c.e1Body, kuva: IMG.primeWindow },
    { h: c.e2H, aika: eventWhen(lang, 'msff'), p: c.e2Body, kuva: IMG.primeFilm },
    { h: c.e3H, aika: eventWhen(lang, 'juhannus'), p: c.e3Body, kuva: IMG.primeJuhannus },
    { h: c.e4H, aika: eventWhen(lang, 'air-guitar'), p: c.e4Body, kuva: IMG.summerAirGuitar },
    { h: c.e5H, aika: eventWhen(lang, 'qstock'), p: c.e5Body, kuva: IMG.eventRockFestival },
    { h: c.e6H, aika: eventWhen(lang, 'elojazz'), p: c.e6Body, kuva: IMG.eventJazz },
    { h: c.e7H, aika: eventWhen(lang, 'ijahis-idja'), p: c.e7Body, kuva: IMG.eventIjahisIdja },
    { h: c.e8H, aika: eventWhen(lang, 'simerock'), p: c.e8Body, kuva: IMG.eventCityRock },
  ];
  const viisi = [
    { h: c.l1H, p: c.l1Body, kuva: IMG.summerHero },
    { h: c.l2H, p: c.l2Body, kuva: IMG.summerJazz },
    { h: c.l3H, p: c.l3Body, kuva: IMG.summerCycle },
    { h: c.l4H, p: c.l4Body, kuva: IMG.summerTunturi },
    { h: c.l5H, p: c.l5Body, kuva: IMG.summerSwim },
  ];

  return (
    <div className="sk-sivu">
      <PageSeo title={seo.title} description={seo.description} path={path} jsonLd={[articleSchema(seo.title, seo.description, path), pillarBreadcrumb(seo.h1, path)]} />
      <PageHero kuva={IMG.summerJuhannus} johdanto={c.sub} />

      <section className="ev-osio" style={{ ...taustat('jaa', 'jaa'), paddingTop: 0 }}>
        <div className="ev-sisus">
          <dl className="sk-luvut sk-luvut--ruudut sk-luvut--arvot">
            {luvut.map(([arvo, nimi]) => <div key={nimi}><dt>{pilkuin(nimi, lang)}</dt><dd>{arvo}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <div className="sk-paneeli">
            <h2>{h2.kello}</h2>
            <ol className="yo-kellorivit">
              {kello.map((k) => (
                <li key={k.aika}>
                  <b>{kellonaika(k.aika, lang)}</b>
                  <div><h3>{k.h}</h3><p>{k.p}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.paikat} />
          <div className="ev-kortit ev-kortit--3 ev-kortit--rivit">
            {paikat.map((s) => (
              <Link key={s.h} to={s.to} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={s.kuva} sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 120px" /></div>
                <div className="ev-kortti-sisus">
                  <p className="yo-pvm">{s.aika}</p>
                  <h3>{s.h}</h3>
                  <p className="ev-kortti-teksti">{s.p}</p>
                  <span className="ev-linkki">{ilmanNuolta(c.readCity)}<Nuoli /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.tapahtumat} johdanto={c.evBody}>
            <Link to={to('/events')} className="ev-nappi ev-nappi--toinen">{ilmanNuolta(COPY[lang].home.events.full)}<Nuoli /></Link>
          </OsionOtsikko>
          <div className="ev-kortit ev-kortit--rivit">
            {tapahtumat.map((e) => (
              <article key={e.h} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={e.kuva} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 120px" /></div>
                <div className="ev-kortti-sisus">
                  <p className="yo-pvm">{pilkuin(e.aika, lang)}</p>
                  <h3>{e.h}</h3>
                  <p className="ev-kortti-teksti">{e.p}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.viisi} />
          <div className="ev-kortit ev-kortit--3 ev-kortit--viisi ev-kortit--rivit">
            {viisi.map((l) => (
              <article key={l.h} className="ev-kortti">
                <div className="ev-kortti-kuva"><Kuva src={l.kuva} sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 120px" /></div>
                <div className="ev-kortti-sisus"><h3>{l.h}</h3><p className="ev-kortti-teksti">{l.p}</p></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus">
          <OsionOtsikko otsikko={h2.retket} johdanto={c.gygBody} />
          {/* Hakusanassa paikkakunta ja retken nimi: yleiset sanat toivat talviretkiä (Vesa 7.7.2026). */}
          <GygWidget query="midnight sun Rovaniemi" seeAllPath="rovaniemi-l2653" campaign="summer_pillar" count={6} topic="summer" />
        </div>
      </section>

      <section className="ev-osio" style={taustat('jaa', 'jaa')}>
        <div className="ev-sisus yo-jako">
          <div className="sk-paneeli flex flex-col items-start">
            <h3 className="yo-paneeliotsikko">{c.photoH}</h3>
            <p className="mt-3 text-[17px] leading-relaxed">{c.photoBody}</p>
            <Link to={to('/photography')} className="ev-nappi ev-nappi--toinen mt-5">{ilmanNuolta(c.photoBtn)}<Nuoli /></Link>
          </div>
          <div className="sk-paneeli flex flex-col items-start">
            <h3 className="yo-paneeliotsikko">{c.stayH}</h3>
            <p className="mt-3 text-[17px] leading-relaxed">{c.stayBody}</p>
            <AffiliateCTA partner="hotels" sid="summer_nights_cta" destination="Lapland" className="ev-nappi ev-nappi--teko mt-5">{ilmanNuolta(c.stayBtn)}<Nuoli suunta="ulos" /></AffiliateCTA>
          </div>
        </div>
      </section>
    </div>
  );
}
