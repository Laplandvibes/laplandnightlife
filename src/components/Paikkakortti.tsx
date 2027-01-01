import { illanTila, karttalinkki, onAukiNyt, paikanOsoite, paikanRivi, vali, type Tilannekuva } from '../lib/aukiolot';
import { useLang, type Lang } from '../i18n/useLang';
import { kielikoodi, useUudet } from '../locales/uusi';
import { PAIKKAKUVAN_KOHTA, PAIKKAKUVAT } from '../data/images';
import Arvosana from './Arvosana';
import Kuva from './Kuva';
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

/** Kortissa näkyvä määrä ja lähde, samat sanat kuin laplandbars.comissa. */
const MAARA: Record<Lang, (n: string) => string> = {
  en: (n) => `${n} reviews on Google`,
  fi: (n) => `${n} arvostelua Googlessa`,
  de: (n) => `${n} Google-Bewertungen`,
  ja: (n) => `Googleのクチコミ${n}件`,
  es: (n) => `${n} reseñas en Google`,
  'pt-BR': (n) => `${n} avaliações no Google`,
  'zh-CN': (n) => `${n} 条 Google 评价`,
  ko: (n) => `Google 리뷰 ${n}개`,
  fr: (n) => `${n} avis sur Google`,
  it: (n) => `${n} recensioni su Google`,
  nl: (n) => `${n} Google-reviews`,
  sv: (n) => `${n} Google-recensioner`,
};

/**
 * Paikkakortti (hyväksytty malli, sääntö 107): kuva, tyyppi ja auki-tila, nimi, Googlen arvio, kuvaus, rivit ja nappi.
 * Aukiolo ja arvio näkyvät vain, kun paikka on tunnistettu varmasti tai aika on sen omalta sivulta. Muista ei väitetä mitään.
 * Juhlapyhänä auki-merkkiä ei näytetä, ellei paikka ole ilmoittanut aikaa juuri sille päivälle.
 */
export default function Paikkakortti({ slug, paikka, kuva, nyt, kuvat }: {
  slug: string;
  paikka: { name: string; type: string; note: string };
  kuva: Tilannekuva;
  nyt: Date;
  /** Näytetäänkö valokuva: vain, kun jokaisella saman paikkakunnan baarilla on kuva. */
  kuvat: boolean;
}) {
  const lang = useLang();
  const t = useUudet();
  const rivi = paikanRivi(slug, paikka.name, kuva);
  const tila = illanTila(slug, paikka.name, kuva, nyt);
  const osoite = paikanOsoite(slug, paikka.name);
  const kartta = karttalinkki(slug, paikka.name);
  const avain = `${slug}|${paikka.name}`;
  const valokuva = kuvat ? PAIKKAKUVAT[avain] : undefined;
  const luku = (n: number, desimaalit = 0) => n.toLocaleString(kielikoodi(lang), { minimumFractionDigits: desimaalit, maximumFractionDigits: desimaalit });
  const ajat = tila?.jaksot.map((j) => vali(j, lang)).join(', ');

  const aika = !tila ? null
    : !ajat ? (tila.laji === 'pyha' ? t.tarkista : t.kiinniTanaan)
      : tila.laji === 'pyha' ? t.tavallisesti.replace('{a}', ajat)
        : ajat;

  return (
    <article className={valokuva ? 'yo-kortti yo-kortti--kuva' : 'yo-kortti'}>
      {valokuva && <div className="yo-kortti-kuva"><Kuva src={valokuva} kohta={PAIKKAKUVAN_KOHTA[avain]} sizes="(min-width: 1200px) 470px, (min-width: 700px) 50vw, 100vw" /></div>}
      <div className="yo-kortti-yla">
        <span>{paikka.type}</span>
        {onAukiNyt(tila, nyt) && <span className="yo-tila yo-tila--auki">{t.aukiNyt}</span>}
      </div>
      <h3>{paikka.name}</h3>
      {rivi?.r && rivi.rc ? (
        <Arvosana arvo={luku(rivi.r, 1)} maara={MAARA[lang](luku(rivi.rc))} href={kartta.haku ? null : kartta.href} nimi={LABEL[lang](luku(rivi.r, 1), luku(rivi.rc))} />
      ) : null}
      <p>{paikka.note}</p>
      {(aika || osoite) && (
        <dl className="yo-tiedot">
          {aika && <div><dt>{t.aukiTanaan}</dt><dd>{aika}{tila?.laji === 'pyha' && ajat && <span className="yo-tila--pyha">{t.pyha}</span>}</dd></div>}
          {osoite && <div><dt>{t.osoite}</dt><dd translate="no">{osoite}</dd></div>}
        </dl>
      )}
      <div className="yo-kortti-nappi">
        <a href={kartta.href} target="_blank" rel="noopener" className="ev-nappi ev-nappi--toinen" aria-label={`${kartta.haku ? t.kartalta : t.reitti}, ${paikka.name}`}>{kartta.haku ? t.kartalta : t.reitti}<Nuoli suunta="ulos" /></a>
      </div>
    </article>
  );
}
