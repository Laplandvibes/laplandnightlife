import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import React, { useEffect, useReducer, lazy, Suspense, type ReactNode } from 'react';
import Navbar from './components/Navbar';
import SharedFooter from './components/Footer';
import Evastelippu from './shared/evasteet/Evastelippu';
import { EVASTEET } from './evasteasetukset';
import NewsletterPopup from './components/NewsletterPopup';
const Home = lazy(() => import('./pages/Home'))
const Cities = lazy(() => import('./pages/Cities'))
const CityPage = lazy(() => import('./pages/CityPage'))
const Nightclubs = lazy(() => import('./pages/Nightclubs'))
const AuroraBars = lazy(() => import('./pages/AuroraBars'))
const Events = lazy(() => import('./pages/Events'))
const Photography = lazy(() => import('./pages/Photography'))
const SummerNights = lazy(() => import('./pages/SummerNights'))
const Tips = lazy(() => import('./pages/Tips'))
const NewYear = lazy(() => import('./pages/NewYear'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const Terms = lazy(() => import('./pages/Terms'))
const CookiePolicy = lazy(() => import('./pages/CookiePolicy'))
const NotFound = lazy(() => import('./pages/NotFound'))
import { trackPageView } from './lib/analytics';
import { useHtmlLang, useLocalePath, useLang } from './i18n/useLang';
import { COPY, loadCopy, isCopyLoaded } from './locales/copy';
import { isCityOverlayLoaded, loadCityOverlays } from './data/cityI18n';
import { lataaSeo, onSeoLadattu } from './locales/seo';
import OsioonVieritys from './shared/OsioonVieritys';
import LocaleAutoRedirect from './i18n/LocaleAutoRedirect';
import { AppPromoNudge } from './components/AppPromo';
import { CreditsProvider, PhotoCreditList } from './components/PhotoCredit';

/**
 * Non-EN copy + city overlays live in per-language lazy chunks (see
 * locales/copy.ts + data/cityI18n.ts). Gate the UI until both chunks for
 * the active language are registered, so every consumer keeps reading
 * synchronously. EN is bundled eagerly — English visitors never wait.
 */
/**
 * 🔴 The app layout's landmark, EXCEPT on /terms.
 *
 * shared/Legal/TermsContent opens its own <main>; nesting it inside this one is
 * invalid HTML and gives a screen reader two "main" regions. Its siblings
 * PrivacyContent/CookieContent open a <div>, so only /terms is affected.
 * Measured from the rendered DOM 2026-08-13 (12 network sites) -- the raw HTML
 * has zero <main> elements, so this is invisible to grep.
 *
 * Do NOT "simplify" this back to a plain <main>.
 */
function MainOrDiv({ children }: { children?: ReactNode }) {
  const { pathname } = useLocation();
  const Tag = /(^|\/)terms\/?$/.test(pathname) ? 'div' : 'main';
  return <Tag className="lv-light">{children}</Tag>;
}

function CopyGate({ children }: { children: React.ReactNode }) {
  const lang = useLang();
  const [, bump] = useReducer((x: number) => x + 1, 0);
  const ready = isCopyLoaded(lang) && isCityOverlayLoaded(lang) && onSeoLadattu(lang);
  useEffect(() => {
    let alive = true;
    if (!ready) Promise.all([loadCopy(lang), loadCityOverlays(lang), lataaSeo(lang)]).then(() => { if (alive) bump(); });
    return () => { alive = false; };
  }, [lang, ready]);
  if (!ready) return <div className="min-h-screen bg-[#F1F6FC]" />;
  return <>{children}</>;
}

function LocaleSync() {
  const lang = useHtmlLang();
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return null;
}

function usePillarLinks() {
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nav;
  return [
    { name: c.cities, href: to('/cities') },
    { name: c.nightclubs, href: to('/nightclubs') },
    { name: c.auroraBars, href: to('/aurora-bars') },
    { name: c.events, href: to('/events') },
    { name: c.photography, href: to('/photography') },
    { name: c.summer, href: to('/summer-nights') },
    { name: c.newYear, href: to('/new-year') },
    { name: c.tips, href: to('/tips') },
  ];
}

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    trackPageView(pathname);
  }, [pathname]);
  return null;
}

function FooterWithLocale() {
  const pillarLinks = usePillarLinks();
  return <SharedFooter pillarLinks={pillarLinks} />;
}

function AppLayout() {
  return (
    <div className="min-h-screen bg-[#F1F6FC] text-[#0F172A]">
      <ScrollToTop />
      <OsioonVieritys />
      <LocaleAutoRedirect />
      <LocaleSync />
      <CopyGate>
      <Navbar />
      <CreditsProvider>
      <MainOrDiv>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
          {(() => {
            const LOCALE_PREFIXES = ['', 'fi', 'de', 'ja', 'es', 'br', 'cn', 'kr', 'fr', 'it', 'nl', 'sv'];
            const ROUTE_DEFS: { path: string; element: React.ReactElement }[] = [
              { path: '', element: <Home /> },
              { path: 'cities', element: <Cities /> },
              { path: 'city/:slug', element: <CityPage /> },
              { path: 'nightclubs', element: <Nightclubs /> },
              { path: 'aurora-bars', element: <AuroraBars /> },
              { path: 'events', element: <Events /> },
              { path: 'new-year', element: <NewYear /> },
              { path: 'photography', element: <Photography /> },
              { path: 'summer-nights', element: <SummerNights /> },
              { path: 'tips', element: <Tips /> },
              { path: 'privacy', element: <PrivacyPolicy /> },
              { path: 'terms', element: <Terms /> },
              { path: 'cookie-policy', element: <CookiePolicy /> },
            ];
            const routes: React.ReactElement[] = [];
            for (const prefix of LOCALE_PREFIXES) {
              for (const { path, element } of ROUTE_DEFS) {
                const full =
                  path === ''
                    ? prefix === '' ? '/' : `/${prefix}`
                    : prefix === '' ? `/${path}` : `/${prefix}/${path}`;
                routes.push(<Route key={full} path={full} element={element} />);
              }
            }
            routes.push(<Route key="*" path="*" element={<NotFound />} />);
            return routes;
          })()}
        </Routes>
        </Suspense>
        {/* Kumppanilinkeistä kertova lause ja kuvien tekijät yhtenä rivinä sivun lopussa. */}
        <PhotoCreditList />
      </MainOrDiv>
      </CreditsProvider>
      <FooterWithLocale />
      </CopyGate>
      <Evastelippu asetukset={EVASTEET} />
      <NewsletterPopup />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    {/* App promo: engagement-triggered, never on arrival. */}
      <AppPromoNudge />
      </BrowserRouter>
  );
}
