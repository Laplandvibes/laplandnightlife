import { CITIES } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';
import type { Lang } from '../i18n/useLang';

/**
 * Majoituskumppanin haku ja lentohaku tuntevat paikat vain omilla nimillään. Käännetty nimi ("ロヴァニエミ", "Kittilän kirkonkylä",
 * "Koko Suomen Lappi") avasi kumppanin etusivun, ja kävijän päivät ja vieraat katosivat. Kokeiltu jokaisella paikalla 25.12.2026.
 */
const OMA_NIMI: Record<string, string> = { 'pyha-luosto': 'Luosto', kittila: 'Kittilä' };

/** Paikkakunnan nimi kumppanin haussa. */
export const majoituskohde = (slug: string): string => OMA_NIMI[slug] ?? CITIES.find((c) => c.slug === slug)?.name ?? 'Lapland';

/** Kävijän kirjoittama tai valitsema paikka kumppanin nimellä. `kokoLappi` = lomakkeen oletusteksti tällä kielellä. */
export function kohdeHakuun(teksti: string, lang: Lang, kokoLappi: string): string {
  const t = teksti.trim().toLowerCase();
  if (!t || t === kokoLappi.trim().toLowerCase()) return 'Lapland';
  const c = CITIES.find((x) => [x.name, x.slug, localizedCityName(x, lang)].some((n) => n.toLowerCase() === t));
  return c ? majoituskohde(c.slug) : teksti.trim();
}

/** Lapin kentät ja Oulu. `lahella` = keskukset, joihin kentältä mennään. */
const KENTAT: { koodi: string; slug?: string; lahella: string[] }[] = [
  { koodi: 'RVN', slug: 'rovaniemi', lahella: [] },
  { koodi: 'KTT', lahella: ['levi', 'yllas'] },
  { koodi: 'IVL', slug: 'ivalo', lahella: ['saariselka', 'inari'] },
  { koodi: 'KAO', lahella: ['ruka'] },
  { koodi: 'KEM', slug: 'kemi', lahella: [] },
  { koodi: 'OUL', slug: 'oulu', lahella: [] },
];
/** Kentät, joiden nimellä ei ole omaa paikkakuntasivua. */
const MUU_NIMI: Record<string, { en: string } & Partial<Record<Lang, string>>> = {
  KTT: { en: 'Kittilä', ja: 'キッティラ', ko: '키틸래', 'zh-CN': '基蒂莱' },
  KAO: { en: 'Kuusamo', ja: 'クーサモ', ko: '쿠사모', 'zh-CN': '库萨莫' },
};

/** Valikon rivit: "Kittilä (Levi, Ylläs)". Kävijän ei tarvitse tietää kentän koodia. */
export function kentat(lang: Lang): { koodi: string; nimi: string }[] {
  const nimi = (slug: string) => { const c = CITIES.find((x) => x.slug === slug); return c ? localizedCityName(c, lang) : slug; };
  const itaAasia = lang === 'ja' || lang === 'zh-CN';
  return KENTAT.map((k) => {
    const oma = k.slug ? nimi(k.slug) : MUU_NIMI[k.koodi][lang] ?? MUU_NIMI[k.koodi].en;
    const lista = k.lahella.map(nimi).join(itaAasia ? '、' : ', ');
    return { koodi: k.koodi, nimi: !lista ? oma : itaAasia ? `${oma}（${lista}）` : `${oma} (${lista})` };
  });
}

/** Oletuslähtökenttä kielen mukaan (kaupungin IATA-koodi). Kävijä voi vaihtaa sen. */
export const LAHTOKENTTA: Record<Lang, string> = {
  en: 'LON', fi: 'HEL', sv: 'STO', de: 'FRA', nl: 'AMS', fr: 'PAR', it: 'MIL', es: 'MAD', 'pt-BR': 'SAO', ja: 'TYO', ko: 'SEL', 'zh-CN': 'BJS',
};
