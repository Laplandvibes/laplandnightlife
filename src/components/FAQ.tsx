import { Link } from 'react-router-dom';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { Kysymykset, Nuoli, OsionOtsikko, taustat } from './evOsat';

/** Jokaisesta vastauksesta linkki sivulle, joka kertoo aiheesta enemmän. Linkin nimi on valikon teksti. */
const REITIT = { nightclubs: '/nightclubs', auroraBars: '/aurora-bars', cities: '/cities', summer: '/summer-nights' } as const;
const LINKIT: (keyof typeof REITIT)[][] = [['nightclubs'], ['auroraBars'], ['cities'], ['summer'], ['cities', 'nightclubs']];

export default function FAQ({ otsikko, rivit }: { otsikko?: string; rivit: { q: string; a: string }[] }) {
  const lang = useLang();
  const to = useLocalePath();
  const nav = COPY[lang].nav;
  return (
    <section className="ev-osio" style={taustat('lumi', 'jaa')}>
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko} />
        <Kysymykset
          items={rivit.map((r, i) => ({
            q: r.q,
            a: (
              <>
                <p>{r.a}</p>
                <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1">
                  {(LINKIT[i] ?? []).map((k) => (
                    <Link key={k} to={to(REITIT[k])} className="inline-flex min-h-[44px] items-center gap-2">{nav[k]}<Nuoli /></Link>
                  ))}
                </p>
              </>
            ),
          }))}
        />
      </div>
    </section>
  );
}
