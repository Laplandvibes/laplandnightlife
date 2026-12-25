import { photoKey } from '../data/photoCredits';
import type { Lang } from '../i18n/useLang';
import en from './alt/en.json';

/**
 * Kuvien kuvaukset ruudunlukijalle kielittäin (src/locales/alt/<kieli>.json, avain = kuvan polku). Vain sivun kieli ladataan,
 * samalla kuin otsikot (locales/seo.ts lataaSeo). Englanniksi avoimen lisenssin kuvan kuvaus on tekijätiedoissa (data/photoCredits.ts).
 */
type Kartta = Record<string, string>;
// version-images.mjs kirjoittaa ?v=-version myös avaimiin, joten ne normalisoidaan.
const siivoa = (k: Kartta): Kartta => Object.fromEntries(Object.entries(k).map(([a, b]) => [photoKey(a), b]));

const TEKSTIT: Partial<Record<Lang, Kartta>> = { en: siivoa(en as Kartta) };
const LATAAJAT: Partial<Record<Lang, () => Promise<{ default: unknown }>>> = {
  fi: () => import('./alt/fi.json'),
  de: () => import('./alt/de.json'),
  ja: () => import('./alt/ja.json'),
  es: () => import('./alt/es.json'),
  'pt-BR': () => import('./alt/pt-BR.json'),
  'zh-CN': () => import('./alt/zh-CN.json'),
  ko: () => import('./alt/ko.json'),
  fr: () => import('./alt/fr.json'),
  it: () => import('./alt/it.json'),
  nl: () => import('./alt/nl.json'),
  sv: () => import('./alt/sv.json'),
};

export async function lataaAlt(lang: Lang): Promise<void> {
  const lataa = LATAAJAT[lang];
  if (TEKSTIT[lang] || !lataa) return;
  TEKSTIT[lang] = siivoa((await lataa()).default as Kartta);
}

export const altTeksti = (src: string | null | undefined, lang: Lang): string | undefined => TEKSTIT[lang]?.[photoKey(src)] ?? TEKSTIT.en?.[photoKey(src)];
