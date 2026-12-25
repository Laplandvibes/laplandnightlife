import { useId, useMemo, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { CITIES } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';
import { useLang, useLocalePath } from '../i18n/useLang';
import { seoKohde } from '../locales/seo';
import { kielikoodi, paivays, useUudet } from '../locales/uusi';
import { illanTila, iltaNyt, kello, onIltapaikka, paikanTiedot, vali, ILTA_ALKAA, ILTA_LOPPUU, type IllanTila } from '../lib/aukiolot';
import { useAukiolot } from '../lib/useAukiolot';
import { Nuoli } from './evOsat';

const ASKEL = 15;
const OLETUS = 21 * 60;
const PITUUS = ILTA_LOPPUU - ILTA_ALKAA;
/** Kohta janalla prosentteina. */
const kohta = (min: number) => Math.min(100, Math.max(0, ((min - ILTA_ALKAA) / PITUUS) * 100));

/** auki = null: juhlapyhä, jolloin auki- tai kiinni-merkkiä ei näytetä. */
type Rivi = { nimi: string; tila: Exclude<IllanTila, null>; auki: boolean | null; sulku: number };

/**
 * "Auki tänä iltana": kävijä valitsee paikkakunnan ja siirtää kelloa, ja näkee, mitkä paikat ovat silloin auki ja mihin asti.
 * Ajat tulevat Googlesta viikoittaisen tilannekuvan kautta. Paikka, jonka aikoja ei tiedetä, on listan alla ilman aikaa.
 * Juhlapyhänä auki- tai kiinni-merkkiä ei näytetä, ellei paikka ole ilmoittanut aikaa juuri sille päivälle.
 */
export default function AukiIllalla() {
  const lang = useLang();
  const to = useLocalePath();
  const t = useUudet();
  const otsikko = useId();
  const { kuva, nyt } = useAukiolot();
  const [slug, setSlug] = useState('rovaniemi');
  const [valittu, setValittu] = useState<number | null>(null);

  const paikkakunnat = useMemo(
    () => CITIES.map((c) => ({
      city: c,
      paikat: c.venues.map((v) => ({ nimi: v.name, rivi: kuva.places[paikanTiedot(c.slug, v.name)?.placeId ?? ''] })),
    })).filter((c) => c.paikat.some((p) => onIltapaikka(p.rivi))),
    [kuva],
  );

  const ilta = iltaNyt(nyt);
  const iltaMenossa = ilta.min >= ILTA_ALKAA;
  const aika = valittu ?? (iltaMenossa ? Math.floor(ilta.min / ASKEL) * ASKEL : OLETUS);

  const nykyinen = paikkakunnat.find((c) => c.city.slug === slug) ?? paikkakunnat[0];
  if (!nykyinen) return null;

  const rivit: Rivi[] = [];
  const tuntemattomat: string[] = [];
  for (const p of nykyinen.paikat) {
    const tila = illanTila(p.rivi, kuva, nyt);
    if (!tila) { tuntemattomat.push(p.nimi); continue; }
    const auki = tila.laji === 'pyha' ? null : tila.laji === 'aina' || tila.jaksot.some(([a, b]) => aika >= a && aika < b);
    const sulku = tila.laji === 'aina' ? 9999 : Math.max(0, ...tila.jaksot.map(([, b]) => b));
    rivit.push({ nimi: p.nimi, tila, auki, sulku });
  }
  rivit.sort((a, b) => b.sulku - a.sulku);
  if (!rivit.length && !tuntemattomat.length) return null;

  const tiedossa = rivit.filter((r) => r.auki !== null);
  const pyha = tiedossa.length < rivit.length;
  const nimi = seoKohde(lang, `/city/${nykyinen.city.slug}`).h1;
  const paiva = new Date(`${ilta.pvm}T12:00:00Z`).toLocaleDateString(kielikoodi(lang), { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'numeric' });

  return (
    <section className="yo-ilta" aria-labelledby={otsikko}>
      <header className="yo-ilta-yla">
        <h2 id={otsikko}>{t.ilta}</h2>
        <p>{paiva}</p>
      </header>

      <div className="yo-paikat" role="group" aria-label={t.paikkakunta}>
        {paikkakunnat.map(({ city }) => (
          <button key={city.slug} type="button" aria-pressed={city.slug === nykyinen.city.slug} onClick={() => setSlug(city.slug)}>
            {localizedCityName(city, lang)}
          </button>
        ))}
      </div>

      <div className="yo-kello">
        <output aria-live="polite">{kello(aika)}</output>
        {pyha ? <span className="yo-pyha">{t.pyha}</span> : <span>{t.auki} {tiedossa.filter((r) => r.auki).length}/{tiedossa.length}</span>}
        {iltaMenossa && valittu !== null && (
          <button type="button" onClick={() => setValittu(null)}>{t.nyt}</button>
        )}
      </div>
      <div className="yo-liuku" style={{ '--kohta': `${kohta(aika)}%` } as CSSProperties}>
        <input
          type="range"
          min={ILTA_ALKAA}
          max={ILTA_LOPPUU}
          step={ASKEL}
          value={aika}
          onChange={(e) => setValittu(Number(e.target.value))}
          aria-label={t.kello}
          aria-valuetext={kello(aika)}
        />
        <div className="yo-asteikko" aria-hidden="true">
          {[18, 21, 24, 27, 30].map((h) => <span key={h}>{kello(h * 60)}</span>)}
        </div>
      </div>

      <ul className="yo-rivit" style={{ '--kohta': `${kohta(aika)}%` } as CSSProperties}>
        {rivit.map((r) => (
          <li key={r.nimi} className={r.auki ? 'yo-auki' : undefined}>
            <span className="yo-nimi">{r.nimi}</span>
            <span className="yo-aika">
              {r.tila.laji === 'aina' ? t.aukiAina
                : r.tila.laji === 'pyha' ? (r.tila.jaksot.length ? t.tavallisesti.replace('{a}', r.tila.jaksot.map(vali).join(', ')) : t.tarkista)
                  : r.tila.jaksot.length === 0 ? t.kiinniTanaan
                    : r.tila.jaksot.map(vali).join(', ')}
            </span>
            <span className={`yo-jana${r.tila.laji === 'pyha' ? ' yo-jana--ehka' : ''}`} aria-hidden="true">
              {(r.tila.laji === 'aina' ? [[ILTA_ALKAA, ILTA_LOPPUU]] : r.tila.jaksot)
                .filter(([, b]) => b > ILTA_ALKAA)
                .map(([a, b]) => (
                  <i key={a} style={{ left: `${kohta(a)}%`, width: `${kohta(b) - kohta(a)}%` }} />
                ))}
            </span>
            <span className="sr-only">{r.auki === null ? t.pyha : r.auki ? t.auki : t.kiinni}</span>
          </li>
        ))}
      </ul>

      {tuntemattomat.length > 0 && (
        <p className="yo-muut"><b>{tuntemattomat.join(', ')}</b> {t.tarkista}</p>
      )}

      <footer className="yo-ilta-ala">
        <Link to={to(`/city/${nykyinen.city.slug}`)} className="ev-linkki">{nimi}<Nuoli /></Link>
        <p>{t.lahde.replace('{d}', paivays(lang, kuva.generatedAt))}</p>
      </footer>
    </section>
  );
}
