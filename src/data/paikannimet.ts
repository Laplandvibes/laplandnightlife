import type { Lang } from '../i18n/useLang';

/**
 * Paikkakuntien nimet lauseen sisällä. Suomeksi nimi taipuu (Levin, Levillä, Leville, Levistä, Leviltä), muilla kielillä nimi on
 * muodossa, joka sopii preposition perään. Korteissa ja valikoissa on localizedCityName (data/cityI18n.ts).
 * Pyhä ja Luosto ovat täällä yksi paikka, mutta LaplandBarsissa kaksi, joten kummallakin on myös oma nimi.
 */
type Muodot = { gen: string; missa: string; minne: string; mista: string };

const FI: Record<string, Muodot> = {
  oulu: { gen: 'Oulun', missa: 'Oulussa', minne: 'Ouluun', mista: 'Oulusta' },
  rovaniemi: { gen: 'Rovaniemen', missa: 'Rovaniemellä', minne: 'Rovaniemelle', mista: 'Rovaniemeltä' },
  levi: { gen: 'Levin', missa: 'Levillä', minne: 'Leville', mista: 'Leviltä' },
  saariselka: { gen: 'Saariselän', missa: 'Saariselällä', minne: 'Saariselälle', mista: 'Saariselältä' },
  inari: { gen: 'Inarin', missa: 'Inarissa', minne: 'Inariin', mista: 'Inarista' },
  kemi: { gen: 'Kemin', missa: 'Kemissä', minne: 'Kemiin', mista: 'Kemistä' },
  yllas: { gen: 'Ylläksen', missa: 'Ylläksellä', minne: 'Ylläkselle', mista: 'Ylläkseltä' },
  ruka: { gen: 'Rukan', missa: 'Rukalla', minne: 'Rukalle', mista: 'Rukalta' },
  'pyha-luosto': { gen: 'Pyhän ja Luoston', missa: 'Pyhällä ja Luostolla', minne: 'Pyhälle ja Luostolle', mista: 'Pyhältä ja Luostolta' },
  sodankyla: { gen: 'Sodankylän', missa: 'Sodankylässä', minne: 'Sodankylään', mista: 'Sodankylästä' },
  kittila: { gen: 'Kittilän', missa: 'Kittilässä', minne: 'Kittilään', mista: 'Kittilästä' },
  ivalo: { gen: 'Ivalon', missa: 'Ivalossa', minne: 'Ivaloon', mista: 'Ivalosta' },
  muonio: { gen: 'Muonion', missa: 'Muoniossa', minne: 'Muonioon', mista: 'Muoniosta' },
  salla: { gen: 'Sallan', missa: 'Sallassa', minne: 'Sallaan', mista: 'Sallasta' },
  pyha: { gen: 'Pyhän', missa: 'Pyhällä', minne: 'Pyhälle', mista: 'Pyhältä' },
  luosto: { gen: 'Luoston', missa: 'Luostolla', minne: 'Luostolle', mista: 'Luostolta' },
};

const NIMI: Record<string, string> = {
  oulu: 'Oulu', rovaniemi: 'Rovaniemi', levi: 'Levi', saariselka: 'Saariselkä', inari: 'Inari', kemi: 'Kemi', yllas: 'Ylläs', ruka: 'Ruka', 'pyha-luosto': 'Pyhä and Luosto', sodankyla: 'Sodankylä', kittila: 'Kittilä', ivalo: 'Ivalo', muonio: 'Muonio', salla: 'Salla', pyha: 'Pyhä', luosto: 'Luosto',
};

const ERI: Partial<Record<Lang, Record<string, string>>> = {
  de: { 'pyha-luosto': 'Pyhä und Luosto' },
  es: { 'pyha-luosto': 'Pyhä y Luosto' },
  'pt-BR': { 'pyha-luosto': 'Pyhä e Luosto' },
  fr: { 'pyha-luosto': 'Pyhä et Luosto' },
  it: { 'pyha-luosto': 'Pyhä e Luosto' },
  nl: { 'pyha-luosto': 'Pyhä en Luosto' },
  sv: { 'pyha-luosto': 'Pyhä och Luosto', oulu: 'Uleåborg' },
  ja: { oulu: 'オウル', rovaniemi: 'ロヴァニエミ', levi: 'レヴィ', saariselka: 'サーリセルカ', inari: 'イナリ', kemi: 'ケミ', yllas: 'ユッラス', ruka: 'ルカ', 'pyha-luosto': 'ピュハとルオスト', sodankyla: 'ソダンキュラ', kittila: 'キッティラ', ivalo: 'イヴァロ', muonio: 'ムオニオ', salla: 'サッラ', pyha: 'ピュハ', luosto: 'ルオスト' },
  'zh-CN': { oulu: '奥卢', rovaniemi: '罗瓦涅米', levi: '莱维', saariselka: '萨利色尔卡', inari: '伊纳里', kemi: '凯米', yllas: '于拉斯', ruka: '鲁卡', 'pyha-luosto': '皮哈与卢奥斯托', sodankyla: '索丹屈莱', kittila: '基蒂莱', ivalo: '伊瓦洛', muonio: '穆奥尼奥', salla: '萨拉', pyha: '皮哈', luosto: '卢奥斯托' },
  ko: { oulu: '오울루', rovaniemi: '로바니에미', levi: '레비', saariselka: '사리셀카', inari: '이나리', kemi: '케미', yllas: '윌래스', ruka: '루카', 'pyha-luosto': '퓌해와 루오스토', sodankyla: '소단퀼래', kittila: '키틸래', ivalo: '이발로', muonio: '무오니오', salla: '살라', pyha: '퓌해', luosto: '루오스토' },
};

/** Nimi preposition perään: "in Levi", "a Levi", "Pyhä und Luosto". */
export const nimiLauseessa = (slug: string, lang: Lang): string => ERI[lang]?.[slug] ?? NIMI[slug] ?? slug;

/** Suomen taivutusmuoto: gen = Levin, missa = Levillä, minne = Leville, mista = Leviltä. */
export const taivuta = (slug: string, muoto: keyof Muodot): string => FI[slug]?.[muoto] ?? slug;
