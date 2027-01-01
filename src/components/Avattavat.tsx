import { useEffect, useState, type ReactNode } from 'react';
import Kuva from './Kuva';

const LEVEA = '(min-width: 768px)';

export type Avattava = { h: string; yla?: string; p: ReactNode; ala?: ReactNode; kuva?: string };

/**
 * Pitkien tietojen kortit. Puhelimella rivillä näkyy aika ja nimi, ja loput avautuvat napauttamalla, joten kahdentoista paikan
 * ajat näkee yhdellä silmäyksellä. Tabletilla ja tietokoneella kortit ovat aina auki. Teksti on sivulla kummassakin tapauksessa.
 */
export default function Avattavat({ rivit, palstat = 3 }: { rivit: Avattava[]; palstat?: 2 | 3 | 4 }) {
  const [levea, setLevea] = useState(() => window.matchMedia(LEVEA).matches);
  useEffect(() => {
    const m = window.matchMedia(LEVEA);
    const vaihtui = () => setLevea(m.matches);
    m.addEventListener('change', vaihtui);
    return () => m.removeEventListener('change', vaihtui);
  }, []);
  return (
    <div className={`yo-linkit yo-linkit--${palstat} yo-avattavat`}>
      {rivit.map((r) => (
        <div key={r.h} className="yo-avattava">
        {/* Kuva vain tabletilla ja tietokoneella: puhelimella kortit ovat rivejä, jotka avataan. */}
        {r.kuva && levea && <div className="yo-linkki-kuva"><Kuva src={r.kuva} sizes="(min-width: 1200px) 470px, 50vw" /></div>}
        <details className="yo-tieto" open={levea}>
          <summary tabIndex={levea ? -1 : undefined} onClick={levea ? (e) => e.preventDefault() : undefined}>
            <span>
              {r.yla && <span className="yo-pvm">{r.yla}</span>}
              <h3>{r.h}</h3>
            </span>
            <i aria-hidden="true" />
          </summary>
          <div>{typeof r.p === 'string' ? <p>{r.p}</p> : r.p}</div>
          {r.ala && <p className="yo-tieto-ala">{r.ala}</p>}
        </details>
        </div>
      ))}
    </div>
  );
}
