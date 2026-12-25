import { illanTila, lyhytOsoite, paikanTiedot, vali, type Tilannekuva } from '../lib/aukiolot';
import { useLang, type Lang } from '../i18n/useLang';
import { kielikoodi, useUudet } from '../locales/uusi';
import { openNowFromSnapshot } from '../shared/openNow/openNow';
import { Nuoli } from './evOsat';

/** Ruudunlukijalle kokonainen lause arviosta. */
const LABEL: Record<Lang, (r: string, n: string) => string> = {
  en: (r, n) => `${r} stars from ${n} Google reviews`,
  fi: (r, n) => `${r} tähteä ${n} Google-arvostelusta`,
  de: (r, n) => `${r} Sterne aus ${n} Google-Bewertungen`,
  ja: (r, n) => `Googleクチコミ${n}件、評価${r}`,
  es: (r, n) => `${r} estrellas de ${n} reseñas de Google`,
  'pt-BR': (r, n) => `${r} estrelas de ${n} avaliações do Google`,
  'zh-CN': (r, n) => `Google 评分 ${r}，共 ${n} 条评价`,
  ko: (r, n) => `구글 리뷰 ${n}개, 평점 ${r}`,
  fr: (r, n) => `${r} étoiles sur ${n} avis Google`,
  it: (r, n) => `${r} stelle su ${n} recensioni Google`,
  nl: (r, n) => `${r} sterren uit ${n} Google-reviews`,
  sv: (r, n) => `${r} stjärnor från ${n} Google-recensioner`,
};

/**
 * Paikkakortti (hyväksytty malli, sääntö 107): tyyppi ja auki-tila ylhäällä, nimi, Googlen arvio, kuvaus, rivit ja nappi.
 * Aukiolo, arvio ja osoite näkyvät vain paikalla, jonka Google-tunnus on varma. Muista ei väitetä mitään.
 * Juhlapyhänä auki-merkkiä ei näytetä, ellei paikka ole ilmoittanut aikaa juuri sille päivälle.
 */
export default function Paikkakortti({ slug, paikka, kuva, nyt }: {
  slug: string;
  paikka: { name: string; type: string; note: string };
  kuva: Tilannekuva;
  nyt: Date;
}) {
  const lang = useLang();
  const t = useUudet();
  const google = paikanTiedot(slug, paikka.name);
  const rivi = kuva.places[google?.placeId ?? ''];
  const tila = illanTila(rivi, kuva, nyt);
  const aukiNyt = tila !== null && tila.laji !== 'pyha' && openNowFromSnapshot(rivi, kuva, nyt) === true;
  const osoite = lyhytOsoite(google?.address);
  const luku = (n: number, desimaalit = 0) => n.toLocaleString(kielikoodi(lang), { minimumFractionDigits: desimaalit, maximumFractionDigits: desimaalit });

  const aika = !tila ? null
    : tila.laji === 'aina' ? t.aukiAina
      : tila.jaksot.length === 0 ? (tila.laji === 'pyha' ? t.tarkista : t.kiinniTanaan)
        : tila.laji === 'pyha' ? t.tavallisesti.replace('{a}', tila.jaksot.map(vali).join(', '))
          : tila.jaksot.map(vali).join(', ');

  return (
    <article className="yo-kortti">
      <div className="yo-kortti-yla">
        <span>{paikka.type}</span>
        {tila?.laji === 'pyha' ? <span className="yo-tila yo-tila--pyha">{t.pyha}</span> : aukiNyt && <span className="yo-tila yo-tila--auki">{t.aukiNyt}</span>}
      </div>
      <h3>{paikka.name}</h3>
      {rivi?.r && rivi.rc ? (
        <p className="yo-arvio" aria-label={LABEL[lang](luku(rivi.r, 1), luku(rivi.rc))}>
          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 1.6l2.6 5.3 5.8.8-4.2 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L1.6 7.7l5.8-.8z" /></svg>
          <b aria-hidden="true">{luku(rivi.r, 1)}</b><span aria-hidden="true">({luku(rivi.rc)})</span>
        </p>
      ) : null}
      <p>{paikka.note}</p>
      {(aika || osoite) && (
        <dl className="yo-tiedot">
          {aika && <div><dt>{t.aukiTanaan}</dt><dd>{aika}</dd></div>}
          {osoite && <div><dt>{t.osoite}</dt><dd translate="no">{osoite}</dd></div>}
        </dl>
      )}
      {google?.mapsUri && (
        <div className="yo-kortti-nappi">
          <a href={google.mapsUri} target="_blank" rel="noopener" className="ev-nappi ev-nappi--toinen" aria-label={`${t.reitti}: ${paikka.name}`}>{t.reitti}<Nuoli suunta="ulos" /></a>
        </div>
      )}
    </article>
  );
}
