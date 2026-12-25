import { Link } from 'react-router-dom';
import { Nuoli } from './evOsat';

export type LinkkiRivi = { h: string; p?: string; to?: string; href?: string };

/** Otsikko, yksi lause ja nuoli. Oma sivu avautuu samaan ikkunaan, verkoston muu sivusto uuteen. Rivi ilman osoitetta on pelkkä tieto ilman nuolta. */
export default function LinkkiRivit({ rivit, palstat = 3 }: { rivit: LinkkiRivi[]; palstat?: 2 | 3 | 4 }) {
  return (
    <div className={`yo-linkit yo-linkit--${palstat}`}>
      {rivit.map((r) => {
        const sisus = (
          <>
            <h3>{r.h}</h3>
            {(r.href || r.to) && <Nuoli suunta={r.href ? 'ulos' : 'oikea'} />}
            {r.p && <p>{r.p}</p>}
          </>
        );
        if (r.href) return <a key={r.href} href={r.href} target="_blank" rel="noopener" className="yo-linkki">{sisus}</a>;
        if (r.to) return <Link key={r.h} to={r.to} className="yo-linkki">{sisus}</Link>;
        return <div key={r.h} className="yo-linkki">{sisus}</div>;
      })}
    </div>
  );
}
