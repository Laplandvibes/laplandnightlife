import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Clock, ExternalLink, MapPin } from 'lucide-react';
import { useLang } from '../i18n/useLang';
import AffiliateCTA from './AffiliateCTA';
import { gygHref, gygIdOf } from '../shared/gyg/picks';
import { nightPicks } from '../data/gygNightPicks';

// Map the page language → GetYourGuide widget locale code, so the embedded tour
// cards render in the visitor's language. Without this the GYG SDK geo-defaults
// to Finnish (the partner's home market), regardless of the page language.
const GYG_LOCALE: Record<string, string> = {
  en: 'en-US', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES',
  'pt-BR': 'pt-BR', 'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};

const SEE_ALL: Record<string, string> = {
  en: 'See all experiences on GetYourGuide',
  fi: 'Katso kaikki elämykset GetYourGuidessa',
  de: 'Alle Erlebnisse auf GetYourGuide ansehen',
  ja: 'GetYourGuideですべての体験を見る',
  es: 'Ver todas las experiencias en GetYourGuide',
  'pt-BR': 'Veja todas as experiências no GetYourGuide',
  'zh-CN': '在 GetYourGuide 查看所有体验',
  ko: 'GetYourGuide에서 모든 체험 보기',
  fr: 'Voir toutes les expériences sur GetYourGuide',
  it: 'Vedi tutte le esperienze su GetYourGuide',
  nl: 'Bekijk alle ervaringen op GetYourGuide',
  sv: 'Se alla upplevelser på GetYourGuide',
};

/** Näkymätön lähdemaininta ruudunlukijalle sivun kielellä (gate:a11y-nimet 24.10.2026). */
const POWERED_BY: Record<string, string> = {
  en: 'Powered by GetYourGuide', fi: 'Palvelun tarjoaa GetYourGuide', sv: 'Tillhandahålls av GetYourGuide',
  de: 'Bereitgestellt von GetYourGuide', es: 'Ofrecido por GetYourGuide', fr: 'Proposé par GetYourGuide',
  it: 'Offerto da GetYourGuide', nl: 'Aangeboden door GetYourGuide', 'pt-BR': 'Oferecido pela GetYourGuide',
  ja: 'GetYourGuide提供', ko: 'GetYourGuide 제공', 'zh-CN': '由 GetYourGuide 提供',
};


/** Varapaneelin korttien napin teksti. */
const CHECK: Record<string, string> = {
  en: 'Check availability', fi: 'Katso saatavuus', de: 'Verfügbarkeit prüfen', ja: '空き状況を見る',
  es: 'Ver disponibilidad', 'pt-BR': 'Ver disponibilidade', 'zh-CN': '查看可订日期', ko: '예약 가능 여부 확인',
  fr: 'Voir les disponibilités', it: 'Vedi disponibilità', nl: 'Bekijk beschikbaarheid', sv: 'Se tillgänglighet',
};

interface GygWidgetProps {
  /** Query for the embedded widget only (its own API, data-gyg-q). Never sent to the Worker. */
  query: string;
  /**
   * GetYourGuide path behind the "See all experiences" link: a location
   * (`rovaniemi-l2653`) or a category (`lapland-finland-l2652/northern-lights-tc310`),
   * taken from the GYG catalogue — never hand-written, never a search.
   *
   * 🔴🔴 8.10.2026: this link used to be `/go/activities/s?q=<query>`. The
   * Worker forwarded `s` as a path: getyourguide.com/fi-fi/s/ with no query,
   * measured 4.10. in a browser = Crete boat trips (Balos). Since 4.10. the
   * Worker treats a path with no -l/-t/-tc id as search words (LV-GYG-TOPIC),
   * but that is a safety net, not a link pattern; GYG search itself has been
   * dead since 23.8.
   */
  seeAllPath: string;
  /** Number of items to render (default 6). */
  count?: number;
  /** Optional campaign tag — appears in CJ click attribution. */
  campaign?: string;
  /** Currency code shown on prices (default EUR). */
  currency?: string;
  /** Kaupunkisivun tunniste (`rovaniemi`, `levi`, `saariselka`): varakortit ensin siltä paikkakunnalta. */
  place?: string;
  /** `summer` = kesäöiden sivu: varapaneelissa ei revontuliretkiä, vain linkki. */
  topic?: 'night' | 'summer';
  /** true = alysta oma laatikko pois; widget on jo raamitetussa paneelissa.
   *  Ilman tata syntyy KAKSI raamia sisakkain ja ote nayttaa loysalta. */
  bare?: boolean;
  /** true = vain omat, käsin valitut kortit, ei upotusta. Upotus vaihtaa sisältöään itse: tapahtumasivulla se näytti 18.12.2026
   *  karhujen katseluretken (t964455), joka ei sovi otsikkoon ja voi olla maksavan kumppanin (Bear Kuusamo) kilpailijan. */
  picksOnly?: boolean;
}

/**
 * GetYourGuide activities widget. Picked up by the Integration Analyzer
 * script in `index.html` (data-gyg-partner-id="VRMKD7N"), which loads only
 * after the visitor accepts cookies (consent-gated loader, 8.10.2026).
 *
 * 🔴🔴 6.12.2026 (Vesa: *"getyourguide widget ei näy"*): the check used to give up
 * after 12 s. A reader who accepted cookies later than that got the iframe
 * loaded INSIDE a box already collapsed to 0 px, so the section stayed on the
 * fallback for the whole page view (measured live: accept at 3 s = widget
 * visible, accept at 15 s = iframe present, box `h-0`). Now a MutationObserver
 * watches the box for the whole life of the component: whenever the iframe
 * appears, the widget is shown.
 *
 * Without consent (or with an ad blocker) the embed never mounts. The fallback
 * is then the same kind of bookable evening tours as plain cards through the
 * Worker, not an empty photo panel: GetYourGuide's photos come only through
 * the widget (the affiliate programme gives us links, not pictures), so the
 * cards carry no image and no price (gygFreshPrice: prices older than 7 days
 * are not shown).
 */
export default function GygWidget({
  query,
  seeAllPath,
  count = 6,
  campaign = 'laplandnightlife',
  currency = 'EUR',
  place,
  topic = 'night',
  bare = false,
  picksOnly = false,
}: GygWidgetProps) {
  const ref = useRef<HTMLDivElement>(null);
  const lang = useLang();
  const [embedMissing, setBlocked] = useState(false);
  const blocked = picksOnly || embedMissing;
  const sidBase = campaign.replace(/[^a-z0-9_]/g, '_');
  const picks = nightPicks(lang, place, topic).slice(0, Math.min(count, 4));

  useEffect(() => {
    if (picksOnly) return;
    const w = window as unknown as { GYG?: { trigger?: () => void } };
    if (typeof w.GYG?.trigger === 'function') w.GYG.trigger();
    const box = ref.current;
    if (!box) return;
    const hasFrame = () => !!box.querySelector('iframe');
    // The iframe can arrive at any time: on load (consent given earlier), seconds
    // after the reader clicks "Accept", or never (declined, ad blocker).
    const mo = new MutationObserver(() => { if (hasFrame()) setBlocked(false); });
    mo.observe(box, { childList: true, subtree: true });
    // After 2.5 s without an iframe, show the fallback; the observer above still
    // swaps the widget in if it turns up later. State only changes in callbacks.
    const t = setTimeout(() => setBlocked(!hasFrame()), 2500);
    return () => {
      mo.disconnect();
      clearTimeout(t);
    };
  }, [query, lang, picksOnly]);

  return (
    <div className={blocked || bare ? '' : 'bg-night-light/40 border border-cream/25 rounded-2xl p-4 sm:p-6'}>
      {/* Embed target — kept mounted (just hidden when blocked) so the SDK can populate it. */}
      {!picksOnly && <div
        ref={ref}
        className={blocked ? 'h-0 overflow-hidden' : ''}
        key={`gyg-${lang}-${query}`}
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
      </div>}

      {blocked ? (
        <div>
          {picks.length > 0 && (
            <ul className={`grid gap-3 sm:gap-4 ${bare ? 'sm:grid-cols-2 lg:grid-cols-1' : picks.length >= 4 ? 'sm:grid-cols-2 lg:grid-cols-4' : picks.length === 3 ? 'sm:grid-cols-2 lg:grid-cols-3' : 'sm:grid-cols-2'}`}>
              {picks.map((p) => (
                <li key={p.path} className="flex">
                  {/* Puhelimella rivi (paikka ja kesto, nimi, nuoli), jotta neljä retkeä mahtuu
                      yhteen näytölliseen; tabletista ylöspäin kortti, jonka nappi on aina alareunassa.
                      Kaupunkisivun 340 px:n sivupalstassa (`bare`, lg) sama rivi kuin puhelimella: neljä palstaa
                      rinnakkain hajotti nimet tavuiksi (löytyi 19.12.2026). */}
                  <a
                    href={gygHref(p, lang, `${sidBase}_pick_${gygIdOf(p.path) ?? 'x'}`)}
                    target="_blank"
                    rel="sponsored nofollow noopener"
                    className={`lv-tap group flex w-full items-center gap-3 rounded-2xl border border-white/12 bg-white/[0.05] p-4 text-left no-underline transition-colors hover:border-white/30 hover:bg-white/[0.08] sm:flex-col sm:items-stretch sm:gap-0 sm:p-5${bare ? ' lg:flex-row lg:items-center lg:gap-3 lg:p-4' : ''}`}
                  >
                    <div className="flex min-w-0 flex-1 flex-col">
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold uppercase tracking-wider text-white/70">
                        <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                          <MapPin size={13} className="text-[#BAE6FD]" aria-hidden="true" />
                          {p.place}
                        </span>
                        {p.duration && (
                          <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
                            <Clock size={13} className="text-[#BAE6FD]" aria-hidden="true" />
                            {p.duration}
                          </span>
                        )}
                      </div>
                      {/* h3: japanin ja kiinan otsikko saa fraasirajat (shared/cjk), muuten 3時間-kortti katkesi ツ / アー. */}
                      <h3 className={`mt-1.5 font-body text-base font-bold leading-snug text-white normal-case tracking-normal [text-wrap:pretty] sm:mt-3 sm:mb-5${bare ? ' lg:mt-1.5 lg:mb-0' : ''}`}>{p.title}</h3>
                    </div>
                    <span className={`mt-auto hidden items-center justify-center gap-2 rounded-full bg-[#DB2777] px-4 py-2.5 text-sm font-bold text-white transition-colors group-hover:bg-[#BE185D] sm:inline-flex${bare ? ' lg:hidden' : ''}`}>
                      {CHECK[lang] ?? CHECK.en}
                      <ArrowUpRight size={15} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={20} className={`shrink-0 text-[#BAE6FD] sm:hidden${bare ? ' lg:block' : ''}`} aria-label={CHECK[lang] ?? CHECK.en} />
                  </a>
                </li>
              ))}
            </ul>
          )}
          <div className="mt-6 text-center">
            <AffiliateCTA
              partner="activities"
              sid={`${sidBase}_fallback`}
              destination={seeAllPath}
              className="lv-tap inline-flex items-center gap-1.5 text-sm font-semibold text-[#BAE6FD] hover:text-white transition-colors"
            >
              {SEE_ALL[lang] ?? SEE_ALL.en} <ExternalLink size={14} aria-hidden="true" />
            </AffiliateCTA>
          </div>
        </div>
      ) : (
        <div className="mt-4 text-center">
          <AffiliateCTA
            partner="activities"
            sid={`${sidBase}_see_all`}
            destination={seeAllPath}
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] font-bold text-white/70 hover:text-pink transition-colors"
          >
            {SEE_ALL[lang] ?? SEE_ALL.en} <ExternalLink size={12} />
          </AffiliateCTA>
        </div>
      )}
    </div>
  );
}
