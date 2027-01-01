import { type Lang } from '../i18n/useLang';
import { sisterHref } from '../lib/sisterHref';
import { IMG } from './images';
import { nimiLauseessa, taivuta } from './paikannimet';

/** Verkoston muut sivustot paikkakuntasivun lopussa. Linkki vie saman paikkakunnan sivulle, jos sivustolla on sellainen. */
export interface CrossLink {
  url: string;
  label: string;
  why: string;
  kuva: string;
}

type Aihe = 'ski' | 'nature' | 'husky' | 'stays' | 'transport' | 'bars';
/** `paikka` = nimi lauseessa, `slug` suomen taivutusta varten. `lappi` = linkki vie sivuston etusivulle, joten kortti puhuu koko Lapista. */
type Sanat = Record<Aihe, { paikka: (n: string, slug: string) => string; lappi: string; why: string }>;

const T: Record<Lang, Sanat> = {
  en: {
    ski: { paikka: (n) => `Slopes and lifts in ${n}`, lappi: 'Slopes and lifts in Lapland', why: 'Slopes, lifts and ski schools.' },
    nature: { paikka: (n) => `Nature and trails in ${n}`, lappi: 'Nature and trails in Lapland', why: 'Trails and viewpoints.' },
    husky: { paikka: (n) => `Husky safaris in ${n}`, lappi: 'Husky safaris in Lapland', why: 'Short rides and long trips.' },
    stays: { paikka: (n) => `Hotels and cabins in ${n}`, lappi: 'Hotels and cabins in Lapland', why: 'Hotels, cabins and glass igloos.' },
    transport: { paikka: (n) => `How to get to ${n}`, lappi: 'Getting around Lapland', why: 'Airport buses, trains, car hire and taxis.' },
    bars: { paikka: (n) => `Bars and pubs in ${n}`, lappi: 'Bars and pubs in Lapland', why: 'Bars for the start of the evening.' },
  },
  fi: {
    ski: { paikka: (_n, s) => `Rinteet ja hissit ${taivuta(s, 'missa')}`, lappi: 'Rinteet ja hissit Lapissa', why: 'Rinteet, hissit ja hiihtokoulut.' },
    nature: { paikka: (_n, s) => `Luonto ja reitit ${taivuta(s, 'missa')}`, lappi: 'Lapin luonto ja reitit', why: 'Reitit ja näköalapaikat.' },
    husky: { paikka: (_n, s) => `Huskysafarit ${taivuta(s, 'missa')}`, lappi: 'Huskysafarit Lapissa', why: 'Lyhyitä ajeluita ja pitkiä retkiä.' },
    stays: { paikka: (_n, s) => `Majoitus ${taivuta(s, 'missa')}`, lappi: 'Majoitus Lapissa', why: 'Hotelleja, mökkejä ja lasi-igluja.' },
    transport: { paikka: (_n, s) => `Näin pääset ${taivuta(s, 'minne')}`, lappi: 'Näin liikut Lapissa', why: 'Lentokenttäbussit, junat, vuokra-autot ja taksit.' },
    bars: { paikka: (_n, s) => `${taivuta(s, 'gen')} baarit ja pienpanimot`, lappi: 'Lapin baarit ja pienpanimot', why: 'Baareja illan alkuun.' },
  },
  de: {
    ski: { paikka: (n) => `Pisten und Lifte in ${n}`, lappi: 'Pisten und Lifte in Lappland', why: 'Pisten, Lifte und Skischulen.' },
    nature: { paikka: (n) => `Natur und Wege in ${n}`, lappi: 'Natur und Wege in Lappland', why: 'Wege und Aussichtspunkte.' },
    husky: { paikka: (n) => `Husky-Safaris in ${n}`, lappi: 'Husky-Safaris in Lappland', why: 'Kurze Fahrten und lange Touren.' },
    stays: { paikka: (n) => `Hotels und Hütten in ${n}`, lappi: 'Hotels und Hütten in Lappland', why: 'Hotels, Hütten und Glasiglus.' },
    transport: { paikka: (n) => `Anreise nach ${n}`, lappi: 'Unterwegs in Lappland', why: 'Flughafenbusse, Züge, Mietwagen und Taxis.' },
    bars: { paikka: (n) => `Bars und Pubs in ${n}`, lappi: 'Bars und Pubs in Lappland', why: 'Bars für den Anfang des Abends.' },
  },
  ja: {
    ski: { paikka: (n) => `${n}のゲレンデとリフト`, lappi: 'ラップランドのゲレンデとリフト', why: 'ゲレンデ、リフト、スキースクール。' },
    nature: { paikka: (n) => `${n}の自然とトレイル`, lappi: 'ラップランドの自然とトレイル', why: 'トレイルと展望スポット。' },
    husky: { paikka: (n) => `${n}のハスキーサファリ`, lappi: 'ラップランドのハスキーサファリ', why: '短い犬ぞり体験と長いツアー。' },
    stays: { paikka: (n) => `${n}のホテルとキャビン`, lappi: 'ラップランドのホテルとキャビン', why: 'ホテル、キャビン、ガラスイグルー。' },
    transport: { paikka: (n) => `${n}への行き方`, lappi: 'ラップランドの交通', why: '空港バス、列車、レンタカー、タクシー。' },
    bars: { paikka: (n) => `${n}のバーとパブ`, lappi: 'ラップランドのバーとパブ', why: '夜の始まりに合うバー。' },
  },
  es: {
    ski: { paikka: (n) => `Pistas y remontes en ${n}`, lappi: 'Pistas y remontes en Laponia', why: 'Pistas, remontes y escuelas de esquí.' },
    nature: { paikka: (n) => `Naturaleza y rutas en ${n}`, lappi: 'Naturaleza y rutas en Laponia', why: 'Rutas y miradores.' },
    husky: { paikka: (n) => `Safaris con huskies en ${n}`, lappi: 'Safaris con huskies en Laponia', why: 'Paseos cortos y excursiones largas.' },
    stays: { paikka: (n) => `Hoteles y cabañas en ${n}`, lappi: 'Hoteles y cabañas en Laponia', why: 'Hoteles, cabañas e iglús de cristal.' },
    transport: { paikka: (n) => `Cómo llegar a ${n}`, lappi: 'Cómo moverse por Laponia', why: 'Autobuses del aeropuerto, trenes, coches de alquiler y taxis.' },
    bars: { paikka: (n) => `Bares y pubs en ${n}`, lappi: 'Bares y pubs en Laponia', why: 'Bares para empezar la noche.' },
  },
  'pt-BR': {
    ski: { paikka: (n) => `Pistas e teleféricos em ${n}`, lappi: 'Pistas e teleféricos na Lapônia', why: 'Pistas, teleféricos e escolas de esqui.' },
    nature: { paikka: (n) => `Natureza e trilhas em ${n}`, lappi: 'Natureza e trilhas na Lapônia', why: 'Trilhas e mirantes.' },
    husky: { paikka: (n) => `Safáris de husky em ${n}`, lappi: 'Safáris de husky na Lapônia', why: 'Voltas curtas e passeios longos.' },
    stays: { paikka: (n) => `Hotéis e cabanas em ${n}`, lappi: 'Hotéis e cabanas na Lapônia', why: 'Hotéis, cabanas e iglus de vidro.' },
    transport: { paikka: (n) => `Como chegar a ${n}`, lappi: 'Como circular pela Lapônia', why: 'Ônibus do aeroporto, trens, carros de aluguel e táxis.' },
    bars: { paikka: (n) => `Bares e pubs em ${n}`, lappi: 'Bares e pubs na Lapônia', why: 'Bares para começar a noite.' },
  },
  'zh-CN': {
    ski: { paikka: (n) => `${n}的雪道与缆车`, lappi: '拉普兰的雪道与缆车', why: '雪道、缆车和滑雪学校。' },
    nature: { paikka: (n) => `${n}的自然与步道`, lappi: '拉普兰的自然与步道', why: '步道和观景点。' },
    husky: { paikka: (n) => `${n}的哈士奇雪橇`, lappi: '拉普兰的哈士奇雪橇', why: '短途雪橇体验和长途行程。' },
    stays: { paikka: (n) => `${n}的酒店与木屋`, lappi: '拉普兰的酒店与木屋', why: '酒店、木屋和玻璃冰屋。' },
    transport: { paikka: (n) => `如何前往${n}`, lappi: '拉普兰的交通', why: '机场巴士、火车、租车和出租车。' },
    bars: { paikka: (n) => `${n}的酒吧`, lappi: '拉普兰的酒吧', why: '适合开启夜晚的酒吧。' },
  },
  ko: {
    ski: { paikka: (n) => `${n}의 슬로프와 리프트`, lappi: '라플란드의 슬로프와 리프트', why: '슬로프, 리프트, 스키 스쿨 정보입니다.' },
    nature: { paikka: (n) => `${n}의 자연과 코스`, lappi: '라플란드의 자연과 코스', why: '코스와 전망 명소 정보입니다.' },
    husky: { paikka: (n) => `${n}의 허스키 사파리`, lappi: '라플란드의 허스키 사파리', why: '짧은 체험과 긴 투어가 있습니다.' },
    stays: { paikka: (n) => `${n}의 호텔과 오두막`, lappi: '라플란드의 호텔과 오두막', why: '호텔, 오두막, 유리 이글루가 있습니다.' },
    transport: { paikka: (n) => `${n} 가는 방법`, lappi: '라플란드 교통', why: '공항버스, 기차, 렌터카, 택시 정보입니다.' },
    bars: { paikka: (n) => `${n}의 바와 펍`, lappi: '라플란드의 바와 펍', why: '저녁을 시작하기 좋은 바입니다.' },
  },
  fr: {
    ski: { paikka: (n) => `Pistes et remontées à ${n}`, lappi: 'Pistes et remontées en Laponie', why: 'Pistes, remontées et écoles de ski.' },
    nature: { paikka: (n) => `Nature et sentiers à ${n}`, lappi: 'Nature et sentiers en Laponie', why: 'Sentiers et points de vue.' },
    husky: { paikka: (n) => `Safaris en husky à ${n}`, lappi: 'Safaris en husky en Laponie', why: 'Courtes balades et longues sorties.' },
    stays: { paikka: (n) => `Hôtels et chalets à ${n}`, lappi: 'Hôtels et chalets en Laponie', why: 'Hôtels, chalets et igloos de verre.' },
    transport: { paikka: (n) => `Comment aller à ${n}`, lappi: 'Se déplacer en Laponie', why: 'Bus d’aéroport, trains, voitures de location et taxis.' },
    bars: { paikka: (n) => `Bars et pubs à ${n}`, lappi: 'Bars et pubs en Laponie', why: 'Des bars pour commencer la soirée.' },
  },
  it: {
    ski: { paikka: (n) => `Piste e impianti a ${n}`, lappi: 'Piste e impianti in Lapponia', why: 'Piste, impianti e scuole di sci.' },
    nature: { paikka: (n) => `Natura e sentieri a ${n}`, lappi: 'Natura e sentieri in Lapponia', why: 'Sentieri e punti panoramici.' },
    husky: { paikka: (n) => `Safari con husky a ${n}`, lappi: 'Safari con husky in Lapponia', why: 'Giri brevi ed escursioni lunghe.' },
    stays: { paikka: (n) => `Hotel e baite a ${n}`, lappi: 'Hotel e baite in Lapponia', why: 'Hotel, baite e igloo di vetro.' },
    transport: { paikka: (n) => `Come arrivare a ${n}`, lappi: 'Muoversi in Lapponia', why: 'Autobus per l’aeroporto, treni, auto a noleggio e taxi.' },
    bars: { paikka: (n) => `Bar e pub a ${n}`, lappi: 'Bar e pub in Lapponia', why: 'Bar per iniziare la serata.' },
  },
  nl: {
    ski: { paikka: (n) => `Pistes en liften in ${n}`, lappi: 'Pistes en liften in Lapland', why: 'Pistes, liften en skischolen.' },
    nature: { paikka: (n) => `Natuur en routes in ${n}`, lappi: 'Natuur en routes in Lapland', why: 'Routes en uitzichtpunten.' },
    husky: { paikka: (n) => `Huskysafari’s in ${n}`, lappi: 'Huskysafari’s in Lapland', why: 'Korte ritten en lange tochten.' },
    stays: { paikka: (n) => `Hotels en huisjes in ${n}`, lappi: 'Hotels en huisjes in Lapland', why: 'Hotels, huisjes en glazen iglo’s.' },
    transport: { paikka: (n) => `Zo komt u in ${n}`, lappi: 'Reizen door Lapland', why: 'Luchthavenbussen, treinen, huurauto’s en taxi’s.' },
    bars: { paikka: (n) => `Bars en pubs in ${n}`, lappi: 'Bars en pubs in Lapland', why: 'Bars voor het begin van de avond.' },
  },
  sv: {
    ski: { paikka: (n) => `Pister och liftar i ${n}`, lappi: 'Pister och liftar i Lappland', why: 'Pister, liftar och skidskolor.' },
    nature: { paikka: (n) => `Natur och leder i ${n}`, lappi: 'Natur och leder i Lappland', why: 'Leder och utsiktsplatser.' },
    husky: { paikka: (n) => `Huskysafarier i ${n}`, lappi: 'Huskysafarier i Lappland', why: 'Korta åkturer och långa utflykter.' },
    stays: { paikka: (n) => `Hotell och stugor i ${n}`, lappi: 'Hotell och stugor i Lappland', why: 'Hotell, stugor och glasigloor.' },
    transport: { paikka: (n) => `Så tar du dig till ${n}`, lappi: 'Så reser du i Lappland', why: 'Flygbussar, tåg, hyrbilar och taxi.' },
    bars: { paikka: (n) => `Barer och pubar i ${n}`, lappi: 'Barer och pubar i Lappland', why: 'Barer att börja kvällen på.' },
  },
};

/**
 * Saman paikkakunnan sivu muilla sivustoilla (sivukartoista 25.12.2026, sama polku kaikilla 12 kielellä).
 * Paikka, jota ei ole tässä, saa linkin sivuston etusivulle ja nimen, joka puhuu koko Lapista.
 */
const SIVUT: Record<Exclude<Aihe, 'bars'>, { juuri: string; sivu: Record<string, string> }> = {
  ski: {
    juuri: 'https://laplandskiresorts.com',
    sivu: { levi: '/resort/levi/', yllas: '/resort/yllas/', ruka: '/resort/ruka/', saariselka: '/resort/saariselka/', salla: '/resort/salla/', pyha: '/resort/pyha/', luosto: '/resort/luosto/' },
  },
  nature: { juuri: 'https://laplandnature.com', sivu: {} },
  husky: {
    juuri: 'https://laplandhuskysafaris.com',
    sivu: { rovaniemi: '/husky-safari-rovaniemi/', levi: '/husky-safari-levi/', saariselka: '/husky-safari-saariselka/', ruka: '/husky-safari-ruka/' },
  },
  stays: {
    juuri: 'https://laplandstays.com',
    sivu: {
      rovaniemi: '/destinations/rovaniemi/', levi: '/destinations/levi/', saariselka: '/destinations/saariselka/', inari: '/destinations/inari/', yllas: '/destinations/yllas/',
      ruka: '/destinations/ruka/', 'pyha-luosto': '/destinations/pyha-luosto/', sodankyla: '/cabins/sodankyla/', kittila: '/cabins/kittila/', muonio: '/cabins/muonio/', salla: '/cabins/salla/',
    },
  },
  transport: {
    juuri: 'https://laplandtransport.com',
    sivu: {
      oulu: '/city/oulu/', rovaniemi: '/city/rovaniemi/', levi: '/city/levi/', saariselka: '/city/saariselka/', kemi: '/city/kemi/', yllas: '/city/yllas/', kittila: '/city/kittila/', ivalo: '/city/ivalo/',
    },
  },
};

/** Mitä aiheita paikkakunnan sivulla on. Pyhän ja Luoston rinteet ja baarit ovat muilla sivustoilla kahdella sivulla. */
const AIHEET: Record<string, readonly (readonly [Aihe, string?])[]> = {
  oulu: [['stays'], ['transport']],
  rovaniemi: [['husky'], ['stays'], ['transport'], ['bars']],
  levi: [['ski'], ['husky'], ['stays'], ['transport'], ['bars']],
  saariselka: [['ski'], ['nature'], ['husky'], ['stays'], ['transport'], ['bars']],
  inari: [['nature'], ['husky'], ['stays'], ['transport']],
  kemi: [['nature'], ['stays'], ['transport']],
  yllas: [['ski'], ['nature'], ['husky'], ['stays'], ['transport'], ['bars']],
  ruka: [['ski'], ['husky'], ['stays'], ['transport'], ['bars']],
  'pyha-luosto': [['ski', 'pyha'], ['ski', 'luosto'], ['stays'], ['transport'], ['bars', 'pyha'], ['bars', 'luosto']],
  sodankyla: [['nature'], ['stays'], ['transport']],
  kittila: [['nature'], ['husky'], ['stays'], ['transport']],
  ivalo: [['nature'], ['husky'], ['stays'], ['transport']],
  muonio: [['nature'], ['husky'], ['stays'], ['transport']],
  salla: [['ski'], ['nature'], ['stays'], ['transport'], ['bars']],
};

/** Kortin kuva aiheittain. Pyhän ja Luoston sivulla on kaksi rinne- ja kaksi baarikorttia, joten Luostolla on oma kuva. */
const KUVAT: Record<Aihe, string> = { ski: IMG.eventRukaFis, nature: IMG.poro, husky: IMG.husky, stays: IMG.mokit, transport: IMG.yojuna, bars: IMG.oluthuone };
const LUOSTO: Partial<Record<Aihe, string>> = { ski: IMG.luosto, bars: IMG.pubScene };

export function getCrossLinks(slug: string, lang: Lang): CrossLink[] {
  const t = T[lang] ?? T.en;
  return (AIHEET[slug] ?? []).map(([aihe, oma]) => {
    const s = oma ?? slug;
    const kuva = (oma === 'luosto' && LUOSTO[aihe]) || KUVAT[aihe];
    const nimi = () => t[aihe].paikka(nimiLauseessa(s, lang), s);
    if (aihe === 'bars') return { url: sisterHref(`https://laplandbars.com/city/${s}/`, lang), label: nimi(), why: t.bars.why, kuva };
    const { juuri, sivu } = SIVUT[aihe];
    return { url: sisterHref(`${juuri}${sivu[s] ?? '/'}`, lang), label: sivu[s] ? nimi() : t[aihe].lappi, why: t[aihe].why, kuva };
  });
}

/** Lähimmät muut paikkakunnat, enintään neljä. */
export const NEARBY: Record<string, string[]> = {
  oulu: ['kemi', 'ruka'],
  rovaniemi: ['kemi', 'levi', 'sodankyla', 'pyha-luosto'],
  levi: ['kittila', 'yllas', 'muonio', 'rovaniemi'],
  saariselka: ['inari', 'ivalo', 'sodankyla'],
  inari: ['ivalo', 'saariselka'],
  kemi: ['rovaniemi', 'oulu'],
  yllas: ['kittila', 'levi', 'muonio'],
  ruka: ['oulu', 'rovaniemi'],
  'pyha-luosto': ['sodankyla', 'rovaniemi'],
  sodankyla: ['pyha-luosto', 'rovaniemi', 'saariselka'],
  kittila: ['levi', 'yllas', 'muonio'],
  ivalo: ['saariselka', 'inari'],
  muonio: ['yllas', 'levi', 'kittila'],
  salla: ['ruka'],
};
