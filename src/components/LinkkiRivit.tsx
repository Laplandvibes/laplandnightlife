import { Link } from 'react-router-dom';
import Kuva from './Kuva';
import { Nuoli } from './evOsat';

export type LinkkiRivi = { h: string; p?: string; to?: string; href?: string; kuva?: string };

/** Kuva, otsikko, yksi lause ja nuoli. Oma sivu avautuu samaan ikkunaan, verkoston muu sivusto uuteen. Rivi ilman osoitetta on pelkkä tieto ilman nuolta. */
export default function LinkkiRivit({ rivit, palstat = 3 }: { rivit: LinkkiRivi[]; palstat?: 2 | 3 | 4 }) {
  return (
    <div className={`yo-linkit yo-linkit--${palstat}`}>
      {rivit.map((r) => {
        const sisus = (
          <>
            {r.kuva && <div className="yo-linkki-kuva"><Kuva src={r.kuva} sizes="(min-width: 1200px) 470px, (min-width: 700px) 50vw, 120px" /></div>}
            <div className="yo-linkki-sisus">
              <h3>{r.h}</h3>
              {(r.href || r.to) && <Nuoli suunta={r.href ? 'ulos' : 'oikea'} />}
              {r.p && <p>{r.p}</p>}
            </div>
          </>
        );
        const luokka = `yo-linkki${r.kuva ? ' yo-linkki--kuva' : ''}`;
        if (r.href) return <a key={r.href} href={r.href} target="_blank" rel="noopener" className={luokka}>{sisus}</a>;
        if (r.to) return <Link key={r.h} to={r.to} className={luokka}>{sisus}</Link>;
        return <div key={r.h} className={luokka}>{sisus}</div>;
      })}
    </div>
  );
}
