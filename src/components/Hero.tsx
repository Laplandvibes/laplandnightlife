import { Link } from 'react-router-dom';
import { heroHomeSeasonal, isSummerSeason } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import ImageMark, { photoAlt } from './PhotoCredit';

/** Musta varjo vain tietokoneella, jossa teksti on valokuvan päällä (verkoston värilinja: varjo musta, ei hehkua). */
const LG_SHADOW = 'lg:[text-shadow:0_2px_12px_rgba(0,0,0,0.55)]';

/** "Katso kaikki 14 kaupunkia →" ⇒ napissa ilman nuolta (nappi on jo toiminto). */
const ilmanNuolta = (s: string) => s.replace(/\s*[→>]\s*$/, '');

/**
 * Etusivun hero, verkoston malli (feedback_hero_kuva_puhtaana_otsikko_alle, skiresorts 3.10.2026):
 * alle 1024 px kuva omana kaistanaan ILMAN tummennusta ja teksti sen alla sivun pohjalla; 1024 px:stä
 * ylöspäin kuva koko heron taustana ja teksti vasemmalla yhden vaakaliukuman päällä.
 *
 * Vesa 6.12.2026: *"tämä etusivun hero osio aivan paaska"*. Ennen tätä hero oli tekstiseinä kuvan päällä
 * joka leveydellä (merkki, otsikko, kursiivi-iskulause, kolmen rivin ingressi ja neljän osan tietorivi),
 * kuvan keskellä soikea tummennus ja puhelimella lisäksi tasainen 40 %:n peite: kuvasta ei puhelimella
 * näkynyt juuri mitään. Nyt otsikko, yksi ingressi ja kaksi nappia; merkki "#LaplandNightlife" toisti
 * yläpalkin logoa ja jäi pois, samoin tietorivi (kaupunkien määrä on napissa).
 */
export default function Hero() {
  const lang = useLang();
  const to = useLocalePath();
  const home = COPY[lang].home;
  const c = home.hero;
  const heroImage = heroHomeSeasonal();
  const isSummer = isSummerSeason();
  const tagline = isSummer ? c.taglineSummer ?? c.tagline : c.tagline;

  return (
    <section className="relative bg-night lg:min-h-[min(100svh,960px)] lg:flex lg:items-center overflow-hidden">
      {/* Kuvakerros: alle lg:n oma kaista (yläpalkin alta alkaen), lg+:ssa koko heron tausta.
          data-lv-tp-tausta: lg+:n teksti kuvan päällä on hyväksytty asettelu (tekstipäällekkäisyysportti). */}
      <div
        className="relative mt-16 h-[42svh] min-h-[240px] sm:h-[380px] md:h-[440px] lg:mt-0 lg:absolute lg:inset-0 lg:h-auto lg:min-h-0"
        data-lv-tp-tausta="hero"
      >
        <div
          className="absolute inset-0 bg-cover bg-no-repeat [background-position:var(--fx,50%)_var(--fy,50%)] lg:[background-position:var(--fx-lg,50%)_var(--fy-lg,50%)]"
          style={{ backgroundImage: `url(${heroImage})` }}
          role="img"
          aria-label={photoAlt(heroImage, isSummer ? 'A midsummer bonfire on a Lapland lake under the midnight sun' : 'Lapland nightlife on a winter night', lang)}
        />
        {/* Tummennus vain tekstin alle (feedback_image_overlay_only_under_text): lg+:ssa vasemman palstan alle,
            oikea puoli koskematon. Ylälaidan kaista pitää läpinäkyvän yläpalkin luettavana. */}
        <div
          className="hidden lg:block absolute inset-0 pointer-events-none"
          style={{ background: 'linear-gradient(90deg, rgba(15,23,42,0.88) 0%, rgba(15,23,42,0.78) calc(max(48px, 50% - 592px) + 380px), rgba(15,23,42,0) calc(max(48px, 50% - 592px) + 820px))' }}
        />
        <div className="hidden lg:block absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-night/75 to-transparent pointer-events-none" />
        <ImageMark src={heroImage} />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 pt-8 sm:pt-10 pb-14 lg:pt-28 lg:pb-24">
        <div className="max-w-xl lg:max-w-2xl mx-auto lg:mx-0 flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1 className={`font-heading text-6xl sm:text-7xl text-white leading-[0.92] tracking-wide mb-6 [text-wrap:balance] ${LG_SHADOW}`}>
            {c.h1Line1} {c.h1Line2}
          </h1>
          <p className={`text-lg sm:text-xl xl:text-2xl text-white/90 leading-relaxed mb-9 max-w-xl lg:max-w-2xl max-lg:text-left [text-wrap:pretty] ${LG_SHADOW}`}>
            {tagline}
          </p>
          {/* Alle 640 px napit pinossa saman levyisinä. Ei pinkkiä: pinkki on vain varausnapissa. */}
          <div className="flex flex-col items-stretch w-full max-w-xs sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start gap-3 sm:gap-4">
            <Link
              to={to('/cities')}
              className="lv-tap px-7 py-3.5 rounded-xl bg-white text-[#0F172A] font-bold text-sm text-center no-underline transition-colors hover:bg-[#E2E8F0]"
            >
              {ilmanNuolta(home.cities.all)}
            </Link>
            <Link
              to={to('/events')}
              className="lv-tap px-7 py-3.5 rounded-xl border-2 border-white/45 bg-[rgba(15,23,42,0.55)] text-white font-bold text-sm text-center no-underline transition-colors hover:border-white hover:bg-[rgba(15,23,42,0.8)]"
            >
              {ilmanNuolta(home.events.full)}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
