import type { ReactNode } from 'react';
import Kuva from './Kuva';
import { taustat } from './evOsat';

export type Tieto = { h: string; p: ReactNode; yla?: ReactNode; ala?: ReactNode; kuva?: string };

/** Lyhyet tiedot kortteina: kuva, otsikko ja teksti, ei kuvakkeita. `yla` on pieni rivi otsikon päällä, `ala` linkki kortin alareunassa. */
export function Tietokortit({ rivit, palstat = 2, otsikko: Otsikko = 'h3' }: { rivit: Tieto[]; palstat?: 2 | 3 | 4; otsikko?: 'h2' | 'h3' }) {
  return (
    <div className={`yo-linkit yo-linkit--${palstat}`}>
      {rivit.map((r) => (
        <article key={r.h} className={`yo-tieto${r.kuva ? ' yo-tieto--kuva' : ''}`}>
          {r.kuva && <div className="yo-linkki-kuva"><Kuva src={r.kuva} sizes="(min-width: 1200px) 470px, (min-width: 700px) 50vw, 120px" /></div>}
          <div className="yo-tieto-sisus">
            {r.yla && <p className="yo-pvm">{r.yla}</p>}
            <Otsikko>{r.h}</Otsikko>
            <div>{typeof r.p === 'string' ? <p>{r.p}</p> : r.p}</div>
            {r.ala && <p className="yo-tieto-ala">{r.ala}</p>}
          </div>
        </article>
      ))}
    </div>
  );
}

/** Lyhyet tiedot yhdessä kortissa: valokuva vasemmalla, otsikot ja lauseet riveinä oikealla. Puhelimella kuva on ylhäällä. */
export function KuvaJaTiedot({ rivit, kuva }: { rivit: { h: string; p: string }[]; kuva: string }) {
  return (
    <div className="yo-kuvatiedot">
      <div className="yo-kuvatiedot-kuva"><Kuva src={kuva} sizes="(min-width: 1024px) 620px, 100vw" /></div>
      <dl>{rivit.map((r) => <div key={r.h}><dt>{r.h}</dt><dd>{r.p}</dd></div>)}</dl>
    </div>
  );
}

/** Sivun viimeinen kehotus: otsikko, lause ja nappi samalla rivillä. */
export function Kehotus({ otsikko, teksti, children }: { otsikko?: string; teksti: ReactNode; children: ReactNode }) {
  return (
    <section className="ev-osio" style={taustat('jaa', 'jaa')}>
      <div className="ev-sisus">
        <div className="sk-paneeli flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-12">
          <div>
            <h2>{otsikko}</h2>
            <p className="text-[17px] leading-relaxed">{teksti}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>
        </div>
      </div>
    </section>
  );
}
