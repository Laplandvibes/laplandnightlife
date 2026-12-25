import { useEffect, useState, type CSSProperties } from 'react';
import { createPortal } from 'react-dom';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import EcosystemMenu from '../shared/EcosystemMenu';
import LanguageSwitcher from '../i18n/LanguageSwitcher';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { useUudet } from '../locales/uusi';
import '../shared/uusiIlme/ylapalkki.css';
import './ylaosa.css';

/* Valkoinen yläpalkki ja sininen vasen pää kuten verkoston muilla uuden ilmeen sivustoilla. Sanamerkki on virallinen tiedosto
   (public/brand, 1441 x 143). Leveys em-yksiköissä, koko puhelimella ja tabletilla vapaan tilan mukaan (index.css LV-NAV-SANAMERKKI). */
const SANAMERKKI_SUHDE = 5.82;
const WM_STYLE = { '--lv-wm-k': SANAMERKKI_SUHDE } as CSSProperties;

/** Sama sivu loppukauttaviivasta riippumatta: sisääntulo on `/x/`, linkki voi olla `/x`. */
const samaSivu = (a: string, b: string) => a.replace(/\/+$/, '') === b.replace(/\/+$/, '');

export default function Navbar() {
  const [auki, setAuki] = useState(false);
  const [vieritetty, setVieritetty] = useState(false);
  const { pathname } = useLocation();
  const lang = useLang();
  const to = useLocalePath();
  const c = COPY[lang].nav;
  const t = useUudet();

  const linkit = [
    { nimi: c.cities, to: to('/cities') },
    { nimi: c.nightclubs, to: to('/nightclubs') },
    { nimi: c.auroraBars, to: to('/aurora-bars') },
    { nimi: c.events, to: to('/events') },
    { nimi: c.photography, to: to('/photography') },
    { nimi: c.summer, to: to('/summer-nights') },
    { nimi: c.tips, to: to('/tips') },
  ];
  const puhelimen = [...linkit, { nimi: c.newYear, to: to('/new-year') }];

  useEffect(() => {
    const kun = () => setVieritetty(window.scrollY > 40);
    kun();
    window.addEventListener('scroll', kun, { passive: true });
    return () => window.removeEventListener('scroll', kun);
  }, []);
  useEffect(() => { setAuki(false); }, [pathname]);
  // Puhelimen valikko: sivu ei vieri takana ja Esc sulkee.
  useEffect(() => {
    if (!auki) return;
    const ennen = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const kun = (e: KeyboardEvent) => { if (e.key === 'Escape') setAuki(false); };
    document.addEventListener('keydown', kun);
    return () => { document.body.style.overflow = ennen; document.removeEventListener('keydown', kun); };
  }, [auki]);

  return (
    <header className={`yp${vieritetty ? ' yp--vieritetty' : ''} fixed top-0 inset-x-0 z-50`}>
      <div className="lv-navrivi max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6 h-16">
        <div className="lv-navvasen flex items-center gap-2 sm:gap-5 min-w-0">
          <EcosystemMenu lang={lang} currentDomain="laplandnightlife.com" variant="light" />
          <div className="lv-wm-paikka">
            <Link to={to('/')} className="flex items-center shrink-0 xl:mr-2 min-h-11 no-underline" onClick={() => window.scrollTo({ top: 0 })}>
              <span translate="no" className="notranslate lv-wm text-3xl leading-none inline-block" data-lv-sanamerkki="" style={WM_STYLE}>
                <img src="/brand/laplandnightlife-tummalle.svg" alt="" width={1441} height={143} style={{ width: `${SANAMERKKI_SUHDE}em`, maxWidth: 'none', height: 'auto', display: 'inline-block', verticalAlign: 'middle' }} />
                <span className="sr-only">#LAPLANDNIGHTLIFE</span>
              </span>
            </Link>
          </div>
        </div>

        <nav className="hidden xl:flex items-center gap-0.5">
          {linkit.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={samaSivu(pathname, l.to) ? 'page' : undefined}
              className={`inline-flex min-h-9 items-center whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium no-underline transition-colors ${samaSivu(pathname, l.to) ? 'yp-linkki yp-nyt' : 'yp-linkki'}`}
            >
              {l.nimi}
            </Link>
          ))}
          <div className="ml-1.5"><LanguageSwitcher tone="light" /></div>
        </nav>

        <div className="xl:hidden flex items-center gap-2 shrink-0">
          <LanguageSwitcher tone="light" />
          <button
            type="button"
            className="yp-nappi shrink-0 flex h-11 w-11 items-center justify-center rounded-full transition-colors"
            onClick={() => setAuki(!auki)}
            aria-label={auki ? t.suljeValikko : t.avaaValikko}
            aria-expanded={auki}
          >
            {auki ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {auki && createPortal(
        <>
          <button
            type="button"
            aria-label={t.suljeValikko}
            onClick={() => setAuki(false)}
            className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] hidden bg-[#002F6C]/40 md:block"
          />
          <nav className="xl:hidden fixed inset-x-0 top-[67px] bottom-0 z-[45] yp-peite overflow-y-auto overscroll-contain py-3 pb-10 md:left-auto md:w-[400px] md:border-l md:border-[#B4C7DD]">
            {puhelimen.map((l) => (
              <Link
                key={l.to}
                to={l.to}
                aria-current={samaSivu(pathname, l.to) ? 'page' : undefined}
                className={`flex min-h-14 items-center border-l-[3px] pl-[17px] pr-4 text-[18px] font-semibold text-[#0F172A] no-underline ${samaSivu(pathname, l.to) ? 'border-[#DB2777] bg-[#EAF2FB]' : 'border-transparent'}`}
              >
                {l.nimi}
              </Link>
            ))}
          </nav>
        </>,
        document.body,
      )}
    </header>
  );
}
