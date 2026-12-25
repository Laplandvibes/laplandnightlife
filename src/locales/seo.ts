import { useLocation } from 'react-router-dom';
import type { Lang } from '../i18n/useLang';
import { lataaAlt } from './alt';
import en from './seo/en.json';

/**
 * Sivun title, kuvaus, H1 ja väliotsikot yhdestä paikasta (lukitut otsikot, SEO-asiantuntija ja Kielilokalisoija 25.12.2026).
 * Samat tiedostot (src/locales/seo/<kieli>.json, avain = polku ilman kieltä) lukevat selain ja esirenderöinti
 * (scripts/seo-meta.mjs), joten HTML ja selain eivät voi antaa eri otsikkoa. Tiedostoja ei muuteta käsin.
 * Englanti on pääpaketissa, muut kielet ladataan samalla kuin copy.<kieli>.ts (App.tsx, CopyGate).
 */
export interface SeoTeksti {
  title: string;
  description: string;
  h1: string;
  h2?: Record<string, string>;
}
type Kartta = Record<string, SeoTeksti>;

const TEKSTIT: Partial<Record<Lang, Kartta>> = { en: en as Kartta };
const LATAAJAT: Partial<Record<Lang, () => Promise<{ default: unknown }>>> = {
  fi: () => import('./seo/fi.json'),
  de: () => import('./seo/de.json'),
  ja: () => import('./seo/ja.json'),
  es: () => import('./seo/es.json'),
  'pt-BR': () => import('./seo/pt-BR.json'),
  'zh-CN': () => import('./seo/zh-CN.json'),
  ko: () => import('./seo/ko.json'),
  fr: () => import('./seo/fr.json'),
  it: () => import('./seo/it.json'),
  nl: () => import('./seo/nl.json'),
  sv: () => import('./seo/sv.json'),
};

export const onSeoLadattu = (lang: Lang): boolean => !!TEKSTIT[lang];

export async function lataaSeo(lang: Lang): Promise<void> {
  const lataa = LATAAJAT[lang];
  if (TEKSTIT[lang] || !lataa) return;
  const [seo] = await Promise.all([lataa(), lataaAlt(lang)]);
  TEKSTIT[lang] = seo.default as Kartta;
}

const KIELI: Record<string, Lang> = {
  fi: 'fi', de: 'de', ja: 'ja', es: 'es', br: 'pt-BR', cn: 'zh-CN', kr: 'ko', fr: 'fr', it: 'it', nl: 'nl', sv: 'sv',
};

const TYHJA: SeoTeksti = { title: '', description: '', h1: '' };

/** Sivun tekstit osoitteesta. */
export function seoTeksti(pathname: string): SeoTeksti {
  const osat = pathname.split('/').filter(Boolean);
  const lang = KIELI[osat[0] ?? ''];
  if (lang) osat.shift();
  const polku = `/${osat.join('/')}`;
  return TEKSTIT[lang ?? 'en']?.[polku] ?? (en as Kartta)[polku] ?? TYHJA;
}

/** Toisen sivun tekstit samalla kielellä, esimerkiksi linkkitekstiksi kohteen H1. */
export function seoKohde(lang: Lang, polku: string): SeoTeksti {
  return TEKSTIT[lang]?.[polku] ?? (en as Kartta)[polku] ?? TYHJA;
}

export function useSeo(): SeoTeksti {
  return seoTeksti(useLocation().pathname);
}
