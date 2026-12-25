import { Link } from 'react-router-dom';
import { Nuoli } from './evOsat';

export type LinkkiRivi = { h: string; p?: string; to?: string; href?: string };

/** Otsikko, yksi lause ja nuoli. Oma sivu avautuu samaan ikkunaan, verkoston muu sivusto uuteen. */
export default function LinkkiRivit({ rivit, palstat = 3 }: { rivit: LinkkiRivi[]; palstat?: 2 | 3 | 4 }) {
  return (
    <div className={`yo-linkit yo-linkit--${palstat}`}>
      {rivit.map((r) => {
        const sisus = (
          <>
            <div>
              <h3>{r.h}</h3>
              {r.p && <p>{r.p}</p>}
            </div>
            <Nuoli suunta={r.href ? 'ulos' : 'oikea'} />
          </>
        );
        return r.href
          ? <a key={r.href} href={r.href} target="_blank" rel="noopener" className="yo-linkki">{sisus}</a>
          : <Link key={r.h} to={r.to ?? '/'} className="yo-linkki">{sisus}</Link>;
      })}
    </div>
  );
}
