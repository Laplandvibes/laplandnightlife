import type { City } from './cities';
import { LANG_PREFIX, type Lang } from '../i18n/useLang';
import { sisterHref } from '../lib/sisterHref';

/** Sister-LV-site ecosystem cross-links derived per city tag.
 *  Drives the "More in Lapland" section on each city page. */
export interface CrossLink {
  site: string;
  url: string;
  label: string;
  why: string;
  /** Category accent (hex) — same palette as shared EcosystemMenu dots. */
  accent: string;
}

/* Labelit ja perustelut lokalisoituina — kortit rakentuivat kovakoodatuista
 * englantilaisista literaaleista ilman i18n-kytkentää, joten ne olivat
 * englanniksi kaikilla 12 kielellä (auditti 4.8.). Kaksoispistemuoto
 * ("Rovaniemi: baarit …") välttää paikannimien sijataivutuksen. */
type CLDict = {
  ski: (c: string) => string; skiWhy: string;
  nature: (c: string) => string; natureWhy: string;
  husky: (c: string) => string; huskyWhy: string;
  stays: (c: string) => string; staysWhy: string;
  transport: (c: string) => string; transportWhy: string;
  bars: (c: string) => string; barsWhy: string;
};

const CL: Record<Lang, CLDict> = {
  en: {
    ski: (c) => `Ski ${c}: slopes, lifts, ski schools`, skiWhy: 'Slopes, lifts and ski schools.',
    nature: (c) => `${c} national-park access`, natureWhy: 'Trails and viewpoints.',
    husky: (c) => `Husky safaris near ${c}`, huskyWhy: 'Short rides and long trips.',
    stays: (c) => `Where to sleep in ${c}`, staysWhy: 'Hotels, cabins and glass igloos.',
    transport: (c) => `How to get to ${c}`, transportWhy: 'Airport buses, trains, car hire and taxis.',
    bars: (c) => `${c} bars: cocktails & craft beer`, barsWhy: 'Bars for the start of the evening.',
  },
  fi: {
    ski: (c) => `${c}: rinteet, hissit ja hiihtokoulut`, skiWhy: 'Rinteet, hissit ja hiihtokoulut.',
    nature: (c) => `${c}: kansallispuistot ja reitit`, natureWhy: 'Reitit ja näköalapaikat.',
    husky: (c) => `${c}: huskysafarit lähistöllä`, huskyWhy: 'Lyhyitä ajeluita ja pitkiä retkiä.',
    stays: (c) => `${c}: majoitus`, staysWhy: 'Hotelleja, mökkejä ja lasi-igluja.',
    transport: (c) => `${c}: näin pääset perille`, transportWhy: 'Lentokenttäbussit, junat, vuokra-autot ja taksit.',
    bars: (c) => `${c}: baarit, cocktailit ja pienpanimo-oluet`, barsWhy: 'Baareja illan alkuun.',
  },
  de: {
    ski: (c) => `${c}: Pisten, Lifte, Skischulen`, skiWhy: 'Pisten, Lifte und Skischulen.',
    nature: (c) => `${c}: Nationalparks und Routen`, natureWhy: 'Wege und Aussichtspunkte.',
    husky: (c) => `${c}: Husky-Safaris in der Nähe`, huskyWhy: 'Kurze Fahrten und lange Touren.',
    stays: (c) => `${c}: Unterkünfte`, staysWhy: 'Hotels, Hütten und Glasiglus.',
    transport: (c) => `${c}: Anreise`, transportWhy: 'Flughafenbusse, Züge, Mietwagen und Taxis.',
    bars: (c) => `${c}: Bars, Cocktails und Craft-Bier`, barsWhy: 'Bars für den Anfang des Abends.',
  },
  ja: {
    ski: (c) => `${c}：スロープ・リフト・スキースクール`, skiWhy: 'スロープ、リフト、スキースクール。',
    nature: (c) => `${c}：国立公園とルート`, natureWhy: 'ルートと展望スポット。',
    husky: (c) => `${c}：近郊のハスキーサファリ`, huskyWhy: '短い犬ぞり体験と長いツアー。',
    stays: (c) => `${c}：宿泊`, staysWhy: 'ホテル、キャビン、ガラスイグルー。',
    transport: (c) => `${c}：アクセス`, transportWhy: '空港バス、列車、レンタカー、タクシー。',
    bars: (c) => `${c}：バー、カクテル、クラフトビール`, barsWhy: '夜の始まりに合うバー。',
  },
  es: {
    ski: (c) => `${c}: pistas, remontes y escuelas de esquí`, skiWhy: 'Pistas, remontes y escuelas de esquí.',
    nature: (c) => `${c}: parques nacionales y rutas`, natureWhy: 'Rutas y miradores.',
    husky: (c) => `${c}: safaris con huskies cerca`, huskyWhy: 'Paseos cortos y excursiones largas.',
    stays: (c) => `${c}: alojamiento`, staysWhy: 'Hoteles, cabañas e iglús de cristal.',
    transport: (c) => `${c}: cómo llegar`, transportWhy: 'Autobuses del aeropuerto, trenes, coches de alquiler y taxis.',
    bars: (c) => `${c}: bares, cócteles y cerveza artesanal`, barsWhy: 'Bares para empezar la noche.',
  },
  'pt-BR': {
    ski: (c) => `${c}: pistas, teleféricos e escolas de esqui`, skiWhy: 'Pistas, teleféricos e escolas de esqui.',
    nature: (c) => `${c}: parques nacionais e trilhas`, natureWhy: 'Trilhas e mirantes.',
    husky: (c) => `${c}: safáris de husky por perto`, huskyWhy: 'Voltas curtas e passeios longos.',
    stays: (c) => `${c}: onde ficar`, staysWhy: 'Hotéis, cabanas e iglus de vidro.',
    transport: (c) => `${c}: como chegar`, transportWhy: 'Ônibus do aeroporto, trens, carros de aluguel e táxis.',
    bars: (c) => `${c}: bares, coquetéis e cerveja artesanal`, barsWhy: 'Bares para começar a noite.',
  },
  'zh-CN': {
    ski: (c) => `${c}：雪道、缆车与滑雪学校`, skiWhy: '雪道、缆车和滑雪学校。',
    nature: (c) => `${c}：国家公园与路线`, natureWhy: '路线和观景点。',
    husky: (c) => `${c}：附近的哈士奇雪橇`, huskyWhy: '短途雪橇体验和长途行程。',
    stays: (c) => `${c}：住宿`, staysWhy: '酒店、木屋和玻璃冰屋。',
    transport: (c) => `${c}：交通指南`, transportWhy: '机场巴士、火车、租车和出租车。',
    bars: (c) => `${c}：酒吧、鸡尾酒与精酿啤酒`, barsWhy: '适合开启夜晚的酒吧。',
  },
  ko: {
    ski: (c) => `${c}: 슬로프·리프트·스키 스쿨`, skiWhy: '슬로프, 리프트, 스키 스쿨 정보입니다.',
    nature: (c) => `${c}: 국립공원과 코스`, natureWhy: '코스와 전망 명소 정보입니다.',
    husky: (c) => `${c}: 인근 허스키 사파리`, huskyWhy: '짧은 체험과 긴 투어가 있습니다.',
    stays: (c) => `${c}: 숙소`, staysWhy: '호텔, 오두막, 유리 이글루가 있습니다.',
    transport: (c) => `${c}: 가는 방법`, transportWhy: '공항버스, 기차, 렌터카, 택시 정보입니다.',
    bars: (c) => `${c}: 바, 칵테일, 크래프트 맥주`, barsWhy: '저녁을 시작하기 좋은 바입니다.',
  },
  fr: {
    ski: (c) => `${c} : pistes, remontées et écoles de ski`, skiWhy: 'Pistes, remontées et écoles de ski.',
    nature: (c) => `${c} : parcs nationaux et itinéraires`, natureWhy: 'Sentiers et points de vue.',
    husky: (c) => `${c} : safaris en husky à proximité`, huskyWhy: 'Courtes balades et longues sorties.',
    stays: (c) => `${c} : hébergement`, staysWhy: 'Hôtels, chalets et igloos de verre.',
    transport: (c) => `${c} : comment y aller`, transportWhy: 'Bus d’aéroport, trains, voitures de location et taxis.',
    bars: (c) => `${c} : bars, cocktails et bières artisanales`, barsWhy: 'Des bars pour commencer la soirée.',
  },
  it: {
    ski: (c) => `${c}: piste, impianti e scuole di sci`, skiWhy: 'Piste, impianti e scuole di sci.',
    nature: (c) => `${c}: parchi nazionali e sentieri`, natureWhy: 'Sentieri e punti panoramici.',
    husky: (c) => `${c}: safari con husky nelle vicinanze`, huskyWhy: 'Giri brevi ed escursioni lunghe.',
    stays: (c) => `${c}: dove dormire`, staysWhy: 'Hotel, baite e igloo di vetro.',
    transport: (c) => `${c}: come arrivare`, transportWhy: "Autobus per l'aeroporto, treni, auto a noleggio e taxi.",
    bars: (c) => `${c}: bar, cocktail e birra artigianale`, barsWhy: 'Bar per iniziare la serata.',
  },
  nl: {
    ski: (c) => `${c}: pistes, liften en skischolen`, skiWhy: 'Pistes, liften en skischolen.',
    nature: (c) => `${c}: nationale parken en routes`, natureWhy: 'Routes en uitzichtpunten.',
    husky: (c) => `${c}: huskysafari's in de buurt`, huskyWhy: 'Korte ritten en lange tochten.',
    stays: (c) => `${c}: overnachten`, staysWhy: 'Hotels, huisjes en glazen iglo’s.',
    transport: (c) => `${c}: bereikbaarheid`, transportWhy: 'Luchthavenbussen, treinen, huurauto’s en taxi’s.',
    bars: (c) => `${c}: bars, cocktails en craft beer`, barsWhy: 'Bars voor het begin van de avond.',
  },
  sv: {
    ski: (c) => `${c}: pister, liftar och skidskolor`, skiWhy: 'Pister, liftar och skidskolor.',
    nature: (c) => `${c}: nationalparker och leder`, natureWhy: 'Leder och utsiktsplatser.',
    husky: (c) => `${c}: huskysafarier i närheten`, huskyWhy: 'Korta åkturer och långa utflykter.',
    stays: (c) => `${c}: boende`, staysWhy: 'Hotell, stugor och glasigloor.',
    transport: (c) => `${c}: så tar du dig dit`, transportWhy: 'Flygbussar, tåg, hyrbilar och taxi.',
    bars: (c) => `${c}: barer, cocktails och hantverksöl`, barsWhy: 'Barer att börja kvällen på.',
  },
};

// Category colours mirrored from shared/EcosystemMenu CAT_RGB so the network
// reads colour-coded everywhere, not as a wall of identical dark cards.
export const ACCENT = {
  stay: '#F9A8D4',      // vibe pink
  activity: '#A5F3FC',  // arctic cyan
  food: '#FED7AA',      // orange
  transport: '#BAE6FD', // sky blue
  guide: '#A7F3D0',     // aurora green
  ski: '#BAE6FD',       // aurora blue
} as const;

/** Our town -> the LaplandBars town page(s) covering it (laplandbars-new/src/data/barCities.ts
 *  BAR_CITIES). Pyhä and Luosto are two pages there and one here. Towns missing from this map have
 *  no page on LaplandBars. */
const BARS_CITY: Record<string, { slug: string; name: string }[]> = {
  rovaniemi: [{ slug: 'rovaniemi', name: 'Rovaniemi' }],
  levi: [{ slug: 'levi', name: 'Levi' }],
  yllas: [{ slug: 'yllas', name: 'Ylläs' }],
  saariselka: [{ slug: 'saariselka', name: 'Saariselkä' }],
  ruka: [{ slug: 'ruka', name: 'Ruka' }],
  'pyha-luosto': [{ slug: 'pyha', name: 'Pyhä' }, { slug: 'luosto', name: 'Luosto' }],
  salla: [{ slug: 'salla', name: 'Salla' }],
};

export function getCrossLinks(city: City, lang: Lang = 'en'): CrossLink[] {
  const t = CL[lang] ?? CL.en;
  const links: CrossLink[] = [];

  // Ski-resort cities → ski-resort spoke
  if (city.tag === 'Ski resort' || ['levi', 'yllas', 'ruka', 'pyha-luosto', 'saariselka', 'salla'].includes(city.slug)) {
    links.push({
      site: 'LaplandSkiResorts',
      url: sisterHref('https://laplandskiresorts.com', lang),
      label: t.ski(city.name),
      why: t.skiWhy,
      accent: ACCENT.ski,
    });
  }

  // Wilderness / cultural-anchor → nature spoke
  if (city.tag === 'Wilderness premium' || city.tag === 'Cultural anchor' || ['muonio', 'salla', 'pyha-luosto', 'saariselka'].includes(city.slug)) {
    links.push({
      site: 'LaplandNature',
      url: sisterHref('https://laplandnature.com', lang),
      label: t.nature(city.name),
      why: t.natureWhy,
      accent: ACCENT.guide,
    });
  }

  // Husky safaris are everywhere — anchor cities especially
  if (['rovaniemi', 'levi', 'saariselka', 'yllas', 'kittila', 'ivalo', 'inari'].includes(city.slug)) {
    links.push({
      site: 'LaplandHuskySafaris',
      url: sisterHref('https://laplandhuskysafaris.com', lang),
      label: t.husky(city.name),
      why: t.huskyWhy,
      accent: ACCENT.activity,
    });
  }

  // Always present:
  links.push(
    {
      site: 'LaplandStays',
      url: sisterHref('https://laplandstays.com', lang),
      label: t.stays(city.name),
      why: t.staysWhy,
      accent: ACCENT.stay,
    },
    {
      site: 'LaplandTransport',
      url: sisterHref('https://laplandtransport.com', lang),
      label: t.transport(city.name),
      why: t.transportWhy,
      accent: ACCENT.transport,
    },
  );

  // LaplandBars has its own page for these towns only; elsewhere the card would land on its
  // front page and promise a town the site does not cover, so there is no card.
  for (const b of BARS_CITY[city.slug] ?? []) {
    links.push({
      site: 'LaplandBars',
      url: `https://laplandbars.com${LANG_PREFIX[lang] ? `/${LANG_PREFIX[lang]}` : ''}/city/${b.slug}/`,
      label: t.bars(b.name),
      why: t.barsWhy,
      accent: ACCENT.food,
    });
  }

  return links;
}

/** Adjacent / nearby cities by region + drive time.
 *  Drives the "Nearby in the North" section on each city page. */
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
