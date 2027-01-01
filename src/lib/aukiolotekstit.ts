import type { Lang } from '../i18n/useLang';
import { kielikoodi, uudetTekstit } from '../locales/uusi';
import { kello, vali } from './aukiolot';

/** Viikko alkaa maanantaista. */
const MAANANTAISTA = [1, 2, 3, 4, 5, 6, 0];
const paivanNimi = (d: number, lang: Lang): string =>
  // 20.12.2026 on sunnuntai
  new Intl.DateTimeFormat(kielikoodi(lang), { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2026, 11, 20 + d))).replace(/\.$/, '');

/** Kellonaika lauseessa: "klo 4.30", "04:30 Uhr", muilla kielillä pelkkä aika. */
export const kloAika = (min: number, lang: Lang, sulkee = false): string => {
  const k = kello(min, lang, sulkee);
  return lang === 'fi' ? `klo\u00a0${k}` : lang === 'de' ? `${k}\u00a0Uhr` : lang === 'sv' ? `kl.\u00a0${k}` : k;
};

/** Päivät lauseessa, kun baari ei ole auki myöhään joka ilta: "pe ja la". Joka ilta = tyhjä. */
export const paivatTekstina = (paivat: number[], lang: Lang): string =>
  paivat.length && paivat.length < 7
    ? new Intl.ListFormat(kielikoodi(lang), { type: 'conjunction' }).format(MAANANTAISTA.filter((d) => paivat.includes(d)).map((d) => paivanNimi(d, lang)))
    : '';

/** Baarin nimi, sulkemisaika ja tarvittaessa päivät: "klo 3.00 pe ja la (Local Pub Panimo)". */
export function myohaisinTekstina(b: { nimi: string; min: number; paivat: number[] } | null, lang: Lang): string {
  if (!b) return uudetTekstit(lang).tarkistaPaikasta;
  const paivat = paivatTekstina(b.paivat, lang);
  // Lyhyt nimi pysyy yhdellä rivillä: "(45 Special)".
  const oma = b.nimi.length > 13 ? b.nimi : b.nimi.replace(/ /g, '\u00a0');
  const nimi = lang === 'ja' || lang === 'zh-CN' ? `（${oma}）` : ` (${oma})`;
  return `${kloAika(b.min, lang, true)}${paivat ? ` ${paivat}` : ''}${nimi}`;
}

/** Viikon ajat riveinä, samat ajat yhdistettynä: [["Joka päivä", "22.00–4.30"]] tai [["ti–to", "16.00–22.30"], ["pe", …]]. Tyhjä = ei tietoa. */
export function viikkoRiveina(w: number[][], lang: Lang): { paivat: string; aika: string }[] {
  const ryhmat: { alku: number; loppu: number; aika: string }[] = [];
  MAANANTAISTA.forEach((d, i) => {
    const aika = w.filter(([p]) => p === d).sort((a, b) => a[1] - b[1]).map(([, a, b]) => vali([a, b], lang)).join(' + ');
    if (!aika) return;
    const edellinen = ryhmat[ryhmat.length - 1];
    if (edellinen && edellinen.aika === aika && edellinen.loppu === i - 1) edellinen.loppu = i;
    else ryhmat.push({ alku: i, loppu: i, aika });
  });
  if (ryhmat.length === 1 && ryhmat[0].alku === 0 && ryhmat[0].loppu === 6) return [{ paivat: uudetTekstit(lang).jokaPaiva, aika: ryhmat[0].aika }];
  return ryhmat.map((r) => {
    const a = paivanNimi(MAANANTAISTA[r.alku], lang);
    const b = paivanNimi(MAANANTAISTA[r.loppu], lang);
    return { paivat: r.alku === r.loppu ? a : `${a}\u2060–\u2060${b}`, aika: r.aika };
  });
}
