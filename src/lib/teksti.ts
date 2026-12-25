import type { Lang } from '../i18n/useLang';

/** Tietojen välipiste pilkuksi: "RVN · 10 min" on sivulla "RVN, 10 min" (ei välipisteitä, SAANNOT 21). */
export const pilkuin = (s: string, lang: Lang): string =>
  s.replace(/\s*·\s*/g, lang === 'ja' || lang === 'zh-CN' ? '、' : ', ');

/** Napissa ja linkissä nuoli piirretään, joten tekstin oma nuoli jätetään pois. */
export const ilmanNuolta = (s: string): string => s.replace(/\s*[→>]\s*$/, '');

/** Otsikon lopussa ei ole kaksoispistettä. */
export const ilmanKaksoispistetta = (s: string): string => s.replace(/\s*[:：]\s*$/, '');
