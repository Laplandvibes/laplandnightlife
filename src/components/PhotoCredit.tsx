import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { creditFor, type PhotoCredit as Credit } from '../data/photoCredits';
import { useLang, type Lang } from '../i18n/useLang';
import { altTeksti } from '../locales/alt';
import { seoTeksti } from '../locales/seo';
import AffiliateDisclosure from './AffiliateDisclosure';

/**
 * Kuvien tekijät ja lisenssit yhtenä avattavana rivinä sivun lopussa ennen uutiskirjekorttia (SAANNOT 15, 83, 121).
 * Kuvan päällä ei näytetä kuvatekstiä, tekijää eikä lisenssiä. Jokainen `Kuva` ilmoittaa itsensä tähän luetteloon,
 * joten Wikimedia Commonsin CC BY ja CC BY-SA -kuvan tekijä, lisenssi ja linkit ovat aina samalla sivulla.
 * `rel` sisältää `noopener`, ei `noreferrer` (verkoston sääntö).
 */
const LIST_TITLE: Record<Lang, string> = {
  en: 'Photo credits', fi: 'Kuvien tekijät', de: 'Bildnachweise', sv: 'Fotografer', ja: '写真のクレジット',
  es: 'Créditos de las fotos', 'pt-BR': 'Créditos das fotos', 'zh-CN': '图片来源', ko: '사진 출처',
  fr: 'Crédits photo', it: 'Crediti fotografici', nl: 'Fotocredits',
};

type Reg = { add: (k: string) => void; remove: (k: string) => void; keys: string[] };
export const KuvatCtx = createContext<Reg | null>(null);

export function CreditsProvider({ children }: { children: ReactNode }) {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const add = useCallback((k: string) => setCounts((c) => ({ ...c, [k]: (c[k] ?? 0) + 1 })), []);
  const remove = useCallback((k: string) => setCounts((c) => {
    const n = (c[k] ?? 1) - 1;
    const next = { ...c };
    if (n <= 0) delete next[k]; else next[k] = n;
    return next;
  }), []);
  const value = useMemo(() => ({ add, remove, keys: Object.keys(counts) }), [add, remove, counts]);
  return <KuvatCtx.Provider value={value}>{children}</KuvatCtx.Provider>;
}

/** Kuvan kuvaus sivun kielellä, tai annettu varateksti. */
export function photoAlt(src: string | null | undefined, fallback: string, lang: Lang = 'en'): string {
  return (lang === 'en' ? creditFor(src)?.alt : undefined) ?? altTeksti(src, lang) ?? creditFor(src)?.alt ?? fallback;
}

const ETUSIVU = /^\/(?:(?:fi|de|ja|es|br|cn|kr|fr|it|nl|sv)\/?)?$/;
/** Lakisivuilla ja virhesivulla ei ole kumppanilinkkejä. */
const EI_KUMPPANEITA = /\/(?:privacy|terms|cookie-policy)\/?$/;

/** Jakokuva, jonka lisenssi vaatii tekijän mutta jota ei näy sivulla: merkintä tulee saman sivun luetteloon. */
const JAKOKUVA: Record<string, string> = { '/city/kemi': '/images/jako/city-kemi.webp' };

/** Etusivulla rivi on uutiskirjekortin yläpuolella, muilla sivuilla sivun lopussa (App.tsx). */
export function PhotoCreditList({ etusivulla = false }: { etusivulla?: boolean }) {
  const { pathname } = useLocation();
  const lang = useLang();
  const reg = useContext(KuvatCtx);
  if (ETUSIVU.test(pathname) !== etusivulla) return null;
  const nahty = new Set<string>();
  const jako = JAKOKUVA[pathname.replace(/^\/(?:fi|de|ja|es|br|cn|kr|fr|it|nl|sv)(?=\/)/, '').replace(/\/+$/, '')];
  const rivit = [...(reg?.keys ?? []), ...(jako ? [jako] : [])]
    .map((k) => creditFor(k))
    .filter((c): c is Credit => !!c && !nahty.has(c.sourceUrl) && !!nahty.add(c.sourceUrl));
  const kumppanit = !EI_KUMPPANEITA.test(pathname) && !!seoTeksti(pathname).h1; // virhesivulla ei ole kumppanilinkkejä
  if (!rivit.length && !kumppanit) return null;
  const vali = lang === 'ja' || lang === 'zh-CN' ? '、' : ', ';
  return (
    <div className="sk-loppu">
      <div className="ev-sisus">
        {kumppanit && <div className="sk-kumppanit"><AffiliateDisclosure /></div>}
        {rivit.length > 0 && (
          <details className="sk-tekijat">
            <summary>{LIST_TITLE[lang]} ({rivit.length})</summary>
            <ul>
              {rivit.map((c) => (
                <li key={c.sourceUrl}>
                  {c.pictured && <>{(lang !== 'en' && c.pictured[lang]) || c.pictured.en}{vali}</>}
                  <a href={c.sourceUrl} target="_blank" rel="noopener" translate="no">{c.title.replace(/\.\w+$/, '')}</a>
                  {vali}
                  <span translate="no">{c.author}</span>
                  {c.license && (
                    <>
                      {vali}
                      {c.licenseUrl
                        ? <a href={c.licenseUrl} target="_blank" rel="license noopener" translate="no">{c.license}</a>
                        : <span translate="no">{c.license}</span>}
                    </>
                  )}
                </li>
              ))}
            </ul>
          </details>
        )}
      </div>
    </div>
  );
}
