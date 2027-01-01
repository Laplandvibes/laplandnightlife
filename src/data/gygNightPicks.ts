import {
  HUB_PICKS, ACTIVITIES_PICKS, WELLNESS_PICKS, VISIT_PICKS, CHRISTMAS_PICKS, TOURS_PICKS, HUSKY_PICKS, DINING_PICKS, NATURE_PICKS,
  localizePicks, type GygPick, type LocalizedGygPick,
} from '../shared/gyg/picks';
import { isSummerSeason } from './images';

/**
 * Retket, jotka GetYourGuide-osio näyttää kortteina, kun GetYourGuiden oma upotus ei lataudu (lukija ei ole hyväksynyt
 * evästeitä tai mainosesto estää sen).
 *
 * Rivejä ei kirjoiteta käsin: ne poimitaan tunnisteella verkoston listoista (`shared/gyg/picks.ts`, jokainen polku avattu
 * selaimessa), joten otsikot ovat valmiiksi 12 kielellä ja kuolleeksi mitattu tuote putoaa pois (`localizePicks`).
 *
 * Kortit vastaavat osion johdantoa (25.12.2026): etusivulla revontulia, illallinen ja moottorikelkka, yökerhosivulla revontulia,
 * moottorikelkka ja koiravaljakko, kuvaussivulla kuvausretki ensin. Ennen joka sivulla olivat samat neljä revontuliretkeä.
 *
 * Kesällä (touko–heinäkuu) näitä retkiä ei ajeta, joten kortteja ei näytetä. Lumiretket (kelkka, koirat, poro) vain
 * joulukuusta huhtikuuhun, muulloin tilalla ovat revontuliretket.
 */
export type RetkiAihe = 'night' | 'etusivu' | 'klubit' | 'kuvaus' | 'juhla' | 'summer';

const AIHEET: Record<Exclude<RetkiAihe, 'summer'>, string[]> = {
  night: ['492901', '192594', '600186', '805244', '762238', '693623'],
  etusivu: ['492901', '672688', '407158', '805244', '600186', '192594'],
  klubit: ['600186', '407158', '654057', '192594', '492901', '805244'],
  kuvaus: ['762238', '492901', '600186', '805244', '192594'],
  juhla: ['834694', '192594', '407158', '672688', '600186', '492901'],
};

/** Retket, jotka tarvitsevat lunta. */
const LUMI = new Set(['407158', '654057', '805244']);

/** Saman järjestäjän sama retki eri lähtöpaikoista: kortteihin vain toinen. */
const SAMA_RETKI = ['492901', '693623'];

const KAIKKI: GygPick[] = [
  ...HUB_PICKS, ...ACTIVITIES_PICKS, ...WELLNESS_PICKS, ...VISIT_PICKS, ...CHRISTMAS_PICKS, ...TOURS_PICKS, ...HUSKY_PICKS, ...DINING_PICKS, ...NATURE_PICKS,
];
/** Neljän retken nimi puuttuu yhteisestä listasta muilla kielillä kuin englanniksi. Käännös sanoo saman kuin englannin nimi, ei enempää. */
const NIMET: Record<string, GygPick['titles']> = {
  407158: {
    fi: 'Revontuliretki moottorikelkalla', sv: 'Norrskensjakt med snöskoter', de: 'Polarlichtjagd mit dem Schneemobil', es: 'Caza de auroras en moto de nieve', fr: 'Chasse aux aurores en motoneige', it: 'Caccia all’aurora in motoslitta',
    nl: 'Noorderlichtjacht per sneeuwscooter', 'pt-BR': 'Caça à aurora de moto de neve', ja: 'スノーモービルで行くオーロラハンティング', ko: '스노우모빌 오로라 헌팅', 'zh-CN': '雪地摩托追极光',
  },
  672688: {
    fi: 'Yksityinen illallinen lasi-iglussa revontulten alla', sv: 'Privat middag i glasigloo under norrskenet', de: 'Privates Abendessen im Glasiglu unter dem Polarlicht', es: 'Cena privada en iglú de cristal bajo la aurora boreal', fr: 'Dîner privé en igloo de verre sous les aurores boréales', it: 'Cena privata in igloo di vetro sotto l’aurora boreale',
    nl: 'Privédiner in een glazen iglo onder het noorderlicht', 'pt-BR': 'Jantar privativo em iglu de vidro sob a aurora boreal', ja: 'オーロラの下、ガラスイグルーでの貸切ディナー', ko: '오로라 아래 유리 이글루 프라이빗 디너', 'zh-CN': '极光下的玻璃冰屋私人晚餐',
  },
  834694: {
    fi: 'Illallinen erämaassa, keittiömestarin ilta', sv: 'Middag i vildmarken, kockens kväll', de: 'Abendessen in der Wildnis, Abend des Küchenchefs', es: 'Cena en plena naturaleza, velada especial del chef', fr: 'Dîner en pleine nature, soirée du chef', it: 'Cena nella natura selvaggia, serata dello chef',
    nl: 'Diner in de wildernis, avond van de chef-kok', 'pt-BR': 'Jantar na natureza selvagem, noite especial do chef', ja: '大自然の中のディナー、シェフの特別な夜', ko: '야생에서의 저녁 식사, 셰프의 특별한 저녁', 'zh-CN': '野外晚餐，主厨特别之夜',
  },
  1205230: {
    fi: 'Kolmen ruokalajin villiruokaillallinen Kuusamossa', sv: 'Trerättersmiddag på vild mat i Kuusamo', de: 'Drei-Gänge-Menü mit Wildkost aus Kuusamo', es: 'Cena de tres platos con alimentos silvestres de Kuusamo', fr: 'Dîner de trois plats, produits sauvages de Kuusamo', it: 'Cena di tre portate con ingredienti selvatici di Kuusamo',
    nl: 'Driegangendiner met wild voedsel uit Kuusamo', 'pt-BR': 'Jantar de três pratos com ingredientes silvestres de Kuusamo', ja: 'クーサモの野生の食材を使った3コースディナー', ko: '쿠사모 야생 식재료 3코스 저녁 식사', 'zh-CN': '库萨莫野生食材三道菜晚餐',
  },
};

const tunniste = (p: GygPick): string => /-t(\d+)$/.exec(p.path)?.[1] ?? '';
const HAKU = new Map(KAIKKI.map((p) => { const id = tunniste(p); return [id, NIMET[id] ? { ...p, titles: { ...NIMET[id], ...p.titles } } : p]; }));

/** Paikkakuntasivun illat: oman paikkakunnan retket ensin, sitten lähimmät. */
const PAIKAT: Record<string, string[]> = {
  rovaniemi: ['492901', '192594', '672688', '540471'],
  levi: ['600186', '407158', '675809', '693623'],
  kittila: ['600186', '407158', '675809', '693623'],
  yllas: ['600186', '693623', '675809', '407158'],
  muonio: ['600186', '693623', '407158', '675809'],
  saariselka: ['762238', '805244', '834694', '492901'],
  ivalo: ['762238', '805244', '834694', '492901'],
  inari: ['762238', '834694', '805244', '492901'],
  ruka: ['1205230', '1167518', '492901', '192594'],
  salla: ['1205230', '1167518', '492901', '192594'],
};

/** Lähtöpaikat ajomatkan mukaan, lähin ensin (OSRM, 1.1.2027). Paikkakunnan omat retket tulevat aina ennen muita. */
const LAHIN_ENSIN: Record<string, string[]> = {
  oulu: ['Rovaniemi', 'Ruka', 'Levi', 'Saariselkä'],
  rovaniemi: ['Rovaniemi', 'Levi', 'Ruka', 'Saariselkä'],
  levi: ['Levi', 'Rovaniemi', 'Saariselkä', 'Ruka'],
  saariselka: ['Saariselkä', 'Levi', 'Rovaniemi', 'Ruka'],
  inari: ['Saariselkä', 'Levi', 'Rovaniemi', 'Ruka'],
  kemi: ['Rovaniemi', 'Ruka', 'Levi', 'Saariselkä'],
  yllas: ['Levi', 'Rovaniemi', 'Saariselkä', 'Ruka'],
  ruka: ['Ruka', 'Rovaniemi', 'Levi', 'Saariselkä'],
  'pyha-luosto': ['Rovaniemi', 'Levi', 'Saariselkä', 'Ruka'],
  sodankyla: ['Levi', 'Rovaniemi', 'Saariselkä', 'Ruka'],
  kittila: ['Levi', 'Rovaniemi', 'Saariselkä', 'Ruka'],
  ivalo: ['Saariselkä', 'Levi', 'Rovaniemi', 'Ruka'],
  muonio: ['Levi', 'Rovaniemi', 'Saariselkä', 'Ruka'],
  salla: ['Ruka', 'Rovaniemi', 'Levi', 'Saariselkä'],
};
/** Paikkakunnat, joilta listan retkiä lähtee. Muilta ei ole yhtään retkeä listassa. */
const OMA_LAHTO: Record<string, string> = { rovaniemi: 'Rovaniemi', levi: 'Levi', saariselka: 'Saariselkä', ruka: 'Ruka' };

/** Montako retkeä paikkakuntasivulla näkyy. */
export const RETKIA_SIVULLA = 4;
/** oma = kaikki lähtevät paikkakunnalta, seka = osa, muualta = ei yksikään, tyhja = ei kortteja (kesä). */
export type RetkienLahto = 'oma' | 'seka' | 'muualta' | 'tyhja';

const talvella = (): boolean => {
  const kk = new Date().getMonth() + 1;
  return kk === 12 || kk <= 4;
};

/** Lukijan kielellä näytettävät retket. `summer` (kesäiltojen sivu) = ei kortteja, vain linkki. */
export function nightPicks(lang: string, city?: string, aihe: RetkiAihe = 'night'): LocalizedGygPick[] {
  if (aihe === 'summer' || isSummerSeason()) return [];
  const talvi = talvella();
  const jarjestys = [...new Set([...((city && PAIKAT[city]) || []), ...AIHEET[aihe], ...AIHEET.night])];
  const lahin = (city && LAHIN_ENSIN[city]) || [];
  const matka = (p: GygPick): number => { const i = lahin.indexOf(p.place); return i < 0 ? lahin.length : i; };
  const rivit = localizePicks(
    jarjestys.filter((id) => talvi || !LUMI.has(id)).map((id) => HAKU.get(id)).filter((p): p is GygPick => !!p).sort((a, b) => matka(a) - matka(b)),
    lang,
  );
  const oma = rivit.find((r) => SAMA_RETKI.some((id) => r.path.endsWith(`-t${id}`)));
  return rivit.filter((r) => r === oma || !SAMA_RETKI.some((id) => r.path.endsWith(`-t${id}`)));
}

/** Mistä paikkakuntasivun retket lähtevät. Otsikko saa luvata paikkakunnan retkiä vain, kun se pitää paikkansa koko listalle. */
export function retkienLahto(lang: string, city: string): RetkienLahto {
  const rivit = nightPicks(lang, city).slice(0, RETKIA_SIVULLA);
  if (!rivit.length) return 'tyhja';
  const omia = rivit.filter((r) => r.source.place === OMA_LAHTO[city]).length;
  return omia === rivit.length ? 'oma' : omia ? 'seka' : 'muualta';
}
