import { useEffect, useRef, useState } from 'react';
import { nightPicks, type RetkiAihe } from '../data/gygNightPicks';
import { IMG } from '../data/images';
import { useLang } from '../i18n/useLang';
import { gygHref, gygIdOf } from '../shared/gyg/picks';
import AffiliateCTA from './AffiliateCTA';
import Kuva from './Kuva';
import { Nuoli } from './evOsat';

/** GetYourGuiden upotuksen kieli. Ilman tätä upotus näkyy suomeksi sivun kielestä riippumatta. */
const GYG_LOCALE: Record<string, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES',
  'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

const SEE_ALL: Record<string, string> = {
  en: 'See all tours on GetYourGuide',
  fi: 'Katso kaikki retket GetYourGuidessa',
  de: 'Alle Touren bei GetYourGuide ansehen',
  ja: 'GetYourGuideですべてのツアーを見る',
  es: 'Ver todas las excursiones en GetYourGuide',
  'pt-BR': 'Ver todos os passeios no GetYourGuide',
  'zh-CN': '在 GetYourGuide 查看全部行程',
  ko: 'GetYourGuide에서 모든 투어 보기',
  fr: 'Voir toutes les excursions sur GetYourGuide',
  it: 'Veda tutte le escursioni su GetYourGuide',
  nl: 'Bekijk alle tours op GetYourGuide',
  sv: 'Se alla turer på GetYourGuide',
};

/** Retkikortin linkki: GetYourGuiden sivulla valitaan päivä ja nähdään hinta. */
const AJAT: Record<string, string> = {
  en: 'See available times', fi: 'Katso vapaat ajat', sv: 'Se lediga tider', de: 'Freie Termine ansehen', es: 'Ver disponibilidad', fr: 'Voir les disponibilités',
  it: 'Veda le disponibilità', nl: 'Bekijk beschikbare tijden', 'pt-BR': 'Ver horários disponíveis', ja: '空き状況を見る', ko: '예약 가능 시간 보기', 'zh-CN': '查看可订时间',
};

/** Retken kuva tuotteen tunnisteella. Kuva näyttää retken aiheen, ei järjestäjää. */
const KUVAT: Record<string, string> = {
  492901: IMG.koivut, 693623: IMG.auroraJarvi, 600186: IMG.auroraLevi, 762238: IMG.auroraInarijarvi, 192594: IMG.sauna, 675809: IMG.sauna, 540471: IMG.sauna2, 1167518: IMG.sauna2,
  672688: IMG.auroraKuuset, 407158: IMG.kelkka, 805244: IMG.pororeki, 654057: IMG.husky, 834694: IMG.illallinen, 1205230: IMG.lohi,
};

/** Näkymätön lähdemaininta ruudunlukijalle sivun kielellä. */
const POWERED_BY: Record<string, string> = {
  en: 'Powered by GetYourGuide', fi: 'Palvelun tarjoaa GetYourGuide', sv: 'Tillhandahålls av GetYourGuide',
  de: 'Bereitgestellt von GetYourGuide', es: 'Ofrecido por GetYourGuide', fr: 'Proposé par GetYourGuide',
  it: 'Offerto da GetYourGuide', nl: 'Aangeboden door GetYourGuide', 'pt-BR': 'Oferecido pela GetYourGuide',
  ja: 'GetYourGuide提供', ko: 'GetYourGuide 제공', 'zh-CN': '由 GetYourGuide 提供',
};

interface GygWidgetProps {
  /** Upotuksen hakusana (data-gyg-q). Ei koskaan linkin osoite. */
  query: string;
  /**
   * GetYourGuiden polku "Katso kaikki" -linkkiin: paikkakunta (`rovaniemi-l2653`) tai luokka
   * (`lapland-finland-l2652/northern-lights-tc310`) GYG-luettelosta. Ei hakua eikä käsin keksittyä polkua (8.10.2026).
   */
  seeAllPath: string;
  count?: number;
  campaign?: string;
  currency?: string;
  /** Kaupunkisivun tunniste: retket ensin siltä paikkakunnalta. */
  place?: string;
  /** Mitä retkiä kortteihin valitaan. `summer` = kesäiltojen sivu: ei kortteja, vain linkki. */
  topic?: RetkiAihe;
  /** Vain oma retkilista, ei upotusta (tapahtumasivu, 18.12.2026). */
  picksOnly?: boolean;
  /** Kertoo sivulle, kun upotus on tullut listan tilalle: sen retkiä emme valitse, joten otsikko ei saa luvata niistä mitään. */
  onUpotus?: (nakyy: boolean) => void;
}

/**
 * GetYourGuiden retket. Oma retkilista näkyy heti, joten kohdassa ei ole hetkeäkään tyhjää eikä harmaita latauslaatikoita.
 * GetYourGuiden upotus latautuu näkymättömänä (vasta evästeluvan jälkeen, partner VRMKD7N) ja vaihtuu listan tilalle, kun
 * sen kehys on saanut korkeuden. Jos upotus ei tule, lista ja linkit toimivat ennallaan saman seurannan kautta.
 */
export default function GygWidget({
  query, seeAllPath, count = 6, campaign = 'laplandnightlife', currency = 'EUR', place, topic = 'night', picksOnly = false, onUpotus,
}: GygWidgetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lang = useLang();
  const [upotusValmis, setUpotusValmis] = useState(false);
  const sidBase = campaign.replace(/[^a-z0-9_]/g, '_');
  const retket = nightPicks(lang, place, topic).slice(0, Math.min(count, 4));

  useEffect(() => {
    if (picksOnly) return;
    const w = window as unknown as { GYG?: { trigger?: () => void } };
    if (typeof w.GYG?.trigger === 'function') w.GYG.trigger();
    const laatikko = ref.current;
    if (!laatikko) return;
    const onSisalto = () => (laatikko.querySelector('iframe')?.offsetHeight ?? 0) > 260;
    const katso = () => { if (onSisalto()) setUpotusValmis(true); };
    katso();
    const mo = new MutationObserver(katso);
    mo.observe(laatikko, { childList: true, subtree: true, attributes: true, attributeFilter: ['style', 'height'] });
    return () => { mo.disconnect(); setUpotusValmis(false); };
  }, [query, lang, picksOnly]);

  useEffect(() => { onUpotus?.(upotusValmis); }, [upotusValmis, onUpotus]);

  const kaikki = (sid: string) => (
    <AffiliateCTA partner="activities" sid={sid} destination={seeAllPath} className={retket.length || upotusValmis ? 'ev-nappi ev-nappi--toinen' : 'ev-nappi'}>
      {SEE_ALL[lang] ?? SEE_ALL.en}<Nuoli suunta="ulos" />
    </AffiliateCTA>
  );

  const lista = retket.length > 0 && (
    <div className="ev-kortit ev-kortit--rivit">
      {retket.map((p) => {
        const id = gygIdOf(p.path) ?? 'x';
        return (
          <a key={p.path} href={gygHref(p, lang, `${sidBase}_pick_${id}`)} target="_blank" rel="sponsored nofollow noopener" className="ev-kortti">
            <div className="ev-kortti-kuva"><Kuva src={KUVAT[id] ?? IMG.mannyt} sizes="(min-width: 1024px) 350px, (min-width: 640px) 50vw, 120px" /></div>
            <div className="ev-kortti-sisus">
              <h3>{p.title}</h3>
              <p className="yo-kaupunki">{[p.place, p.duration].filter(Boolean).join(lang === 'ja' || lang === 'zh-CN' ? '、' : ', ')}</p>
              <span className="ev-linkki mt-auto">{AJAT[lang] ?? AJAT.en}<Nuoli suunta="ulos" /></span>
            </div>
          </a>
        );
      })}
    </div>
  );

  return (
    <div className="relative" data-lv-sales-surface="gyg-activities">
      {!picksOnly && (
        <div
          ref={ref}
          key={`gyg-${lang}-${query}`}
          className={upotusValmis ? 'min-h-[160px]' : 'invisible pointer-events-none absolute inset-x-0 top-0 overflow-hidden'}
          data-gyg-href="https://widget.getyourguide.com/default/activities.frame"
          data-gyg-locale-code={GYG_LOCALE[lang] ?? 'en-US'}
          data-gyg-widget="activities"
          data-gyg-number-of-items={String(count)}
          data-gyg-currency={currency}
          data-gyg-cmp={campaign}
          data-gyg-partner-id="VRMKD7N"
          data-gyg-q={query}
        >
          <span className="sr-only">{POWERED_BY[lang] ?? POWERED_BY.en}</span>
        </div>
      )}
      {upotusValmis ? (
        <div className="mt-5 flex justify-center">{kaikki(`${sidBase}_see_all`)}</div>
      ) : (
        <>
          {lista}
          <div className={lista ? 'mt-5' : ''}>{kaikki(`${sidBase}_${lista ? 'see_all' : 'fallback'}`)}</div>
        </>
      )}
    </div>
  );
}
