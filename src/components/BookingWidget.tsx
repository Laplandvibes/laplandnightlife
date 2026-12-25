import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { buildAffiliateHref } from './AffiliateCTA';
import { buildTripFlightUrl, buildTripFlightHome } from '../lib/tripcom';
import { CITIES } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';
import { useLang } from '../i18n/useLang';
import { kentat, kohdeHakuun, LAHTOKENTTA } from '../lib/majoitushaku';
import { COPY } from '../locales/copy';
import { Nuoli } from './evOsat';

/**
 * [LV-FUNNEL 2026-08-21] Lomakesuppilon eventit Umamiin — paikallinen apuri,
 * ei jaettua importtia (vendoroitu sync on refresh-only). Ei saa koskaan
 * rikkoa lomaketta. Standardi: memory _procedural/lv_form_funnel_events.md.
 */
function track(event: string, data?: Record<string, unknown>) {
  try {
    (window as unknown as { umami?: { track: (e: string, d?: unknown) => void } }).umami?.track(event, data);
  } catch { /* ignore */ }
}

type Tab = 'hotels' | 'flights' | 'cars';

/** Päivä kävijän omassa kalenterissa muodossa 2027-01-31. */
const pvm = (d: Date) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const PLUS = (n: number, alku = pvm(new Date())) => {
  const d = new Date(`${alku}T12:00:00`);
  d.setDate(d.getDate() + n);
  return pvm(d);
};
const OITA = 4;

export default function BookingWidget() {
  const lang = useLang();
  const c = COPY[lang].booking;

  const [tab, setTab] = useState<Tab>('hotels');
  const [destination, setDestination] = useState<string>(c.destinationDefault);
  const [guests, setGuests] = useState('2');
  const [checkin, setCheckin] = useState(PLUS(14));
  const [checkout, setCheckout] = useState(PLUS(14 + OITA));
  const [origin, setOrigin] = useState(LAHTOKENTTA[lang]);
  const [minne, setMinne] = useState('RVN');
  const [pickup, setPickup] = useState('RVN');
  // [LV-FUNNEL] view = widget vieritetty näkyviin (kerran), start = 1. fokus,
  // blocked kerran per submit-yritys. 🔴 "Submit" on uloslähtö kumppanille
  // (window.open affiliate-Workeriin/Trip.comiin) ILMAN fetchiä: palvelin-
  // vahvistusta ei ole, joten success/error-eventtejä ei voi rehellisesti
  // lähettää — suppilo päättyy submitiin. data.tab kertoo aktiivisen paneelin.
  const funnelData = { lang };
  const widgetRef = useRef<HTMLFormElement | null>(null);
  const startTracked = useRef(false);
  const blockedTracked = useRef(false);
  useEffect(() => {
    const el = widgetRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((en) => en.isIntersecting)) {
        track('booking_view', funnelData);
        io.disconnect();
      }
    }, { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const trackStart = () => {
    if (startTracked.current) return;
    startTracked.current = true;
    track('booking_start', funnelData);
  };

  /** Uusi alkupäivä siirtää loppupäivää yhtä monella yöllä, joten haku ei koskaan lähde väärin päin olevilla päivillä. */
  const asetaAlku = (v: string) => {
    if (v && checkout <= v) {
      const oita = Math.round((Date.parse(checkout) - Date.parse(checkin)) / 864e5);
      setCheckout(PLUS(oita > 0 ? oita : OITA, v));
    }
    setCheckin(v);
  };

  function submit(e: FormEvent) {
    e.preventDefault();
    let href = '';
    if (tab === 'hotels') {
      // lang decides the hotels locale, and the go/hotels Worker sends fi_FI to
      // Sembo and everything else to Trip.com — without it this widget sent
      // Finnish visitors past Sembo (Vesa 2026-07-26).
      href = buildAffiliateHref({
        partner: 'hotels',
        sid: 'hero_hotels_search',
        destination: kohdeHakuun(destination, lang, c.destinationDefault),
        query: { checkin, checkout, adults: guests },
        lang,
      });
    } else if (tab === 'cars') {
      href = buildAffiliateHref({
        partner: 'cars',
        sid: 'hero_cars_search',
        destination: pickup,
        query: { pickup_date: checkin, dropoff_date: checkout },
        lang,
      });
    } else {
      if (origin.trim()) {
        href = buildTripFlightUrl({
          from: origin.trim(),
          to: minne,
          depart: checkin,
          returnDate: checkout,
          sid: 'hero_flight_search',
          lang,
        });
      } else {
        href = buildTripFlightHome('hero_flight_search_generic', lang);
      }
    }
    // [LV-FUNNEL] submit = uloslähtö juuri ennen window.openia.
    track('booking_submit', { ...funnelData, tab });
    window.open(href, '_blank', 'noopener');
  }

  const id = useId();
  /** Kenttä nimineen: label osoittaa kenttään, joten ruudunlukija ja napautus toimivat. */
  const kentta = (avain: string, nimi: string, sisus: (k: string) => ReactNode, leve = false) => (
    <div className={leve ? 'yo-haku-leve' : undefined}>
      <label htmlFor={`${id}-${avain}`}>{nimi}</label>
      {sisus(`${id}-${avain}`)}
    </div>
  );
  const paiva = (avain: string, nimi: string, arvo: string, aseta: (v: string) => void, aikaisin: string) =>
    kentta(avain, nimi, (k) => <input id={k} type="date" min={aikaisin} value={arvo} onFocus={trackStart} onChange={(e) => aseta(e.target.value)} />);
  const tanaan = PLUS(0);
  const alku = (avain: string, nimi: string) => paiva(avain, nimi, checkin, asetaAlku, tanaan);
  const loppu = (avain: string, nimi: string) => paiva(avain, nimi, checkout, setCheckout, PLUS(1, checkin || tanaan));
  /** Lapin kentät nimillään. Kävijän ei tarvitse tietää koodia. */
  const lentokentta = (avain: string, nimi: string, arvo: string, aseta: (v: string) => void, leve = false) =>
    kentta(avain, nimi, (k) => (
      <select id={k} value={arvo} onFocus={trackStart} onChange={(e) => aseta(e.target.value)}>
        {kentat(lang).map((x) => <option key={x.koodi} value={x.koodi}>{x.nimi}</option>)}
      </select>
    ), leve);

  return (
    <form
      ref={widgetRef}
      onSubmit={submit}
      // [LV-FUNNEL] Kentillä ei nyt ole native-rajoitteita, mutta jos niitä
      // lisätään, invalid-capture kirjaa pysäytyksen (kentillä ei nameja,
      // joten syy on kenttätyyppi).
      onInvalidCapture={(e) => {
        if (blockedTracked.current) return;
        blockedTracked.current = true;
        window.setTimeout(() => { blockedTracked.current = false; }, 400);
        const el = e.target as HTMLInputElement;
        track('booking_blocked', { ...funnelData, tab, reason: el.type === 'date' ? 'dates' : 'field' });
      }}
      className="w-full"
    >
      <div className="yo-haku-valilehdet">
        {([['hotels', c.tabHotels, c.tabHotelsShort], ['flights', c.tabFlights, c.tabFlights], ['cars', c.tabCars, c.tabCarsShort]] as const).map(([avain, nimi, lyhyt]) => (
          <button key={avain} type="button" aria-pressed={tab === avain} onClick={() => setTab(avain)}>
            <span className="sm:hidden">{lyhyt}</span>
            <span className="hidden sm:inline">{nimi}</span>
          </button>
        ))}
      </div>

      <div className="yo-haku-kentat">
        {tab === 'hotels' && (
          <>
            {/* Sivuston paikkakunnat ehdotuksina, oma teksti kelpaa myös. Napautus valitsee vanhan tekstin, joten sen päälle voi kirjoittaa. */}
            {kentta('kohde', c.destination, (k) => (
              <input id={k} list={`${id}-paikat`} autoComplete="off" value={destination} onFocus={(e) => { trackStart(); e.target.select(); }} onChange={(e) => setDestination(e.target.value)} placeholder={c.placeholderDest} />
            ))}
            {kentta('vieraat', c.guests, (k) => (
              <select id={k} value={guests} onFocus={trackStart} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">{c.g1}</option>
                <option value="2">{c.g2}</option>
                <option value="3">{c.g3}</option>
                <option value="4">{c.g4}</option>
              </select>
            ))}
            {alku('tulo', c.checkin)}
            {loppu('lahto', c.checkout)}
          </>
        )}
        {tab === 'flights' && (
          <>
            {kentta('mista', c.from, (k) => (
              <input id={k} value={origin} onFocus={trackStart} onChange={(e) => setOrigin(e.target.value.toUpperCase())} maxLength={3} />
            ))}
            {lentokentta('minne', c.to, minne, setMinne)}
            {alku('meno', c.depart)}
            {loppu('paluu', c.return)}
          </>
        )}
        {tab === 'cars' && (
          <>
            {lentokentta('nouto', c.pickup, pickup, setPickup, true)}
            {alku('noutopaiva', c.pickupDate)}
            {loppu('palautus', c.dropoff)}
          </>
        )}
      </div>

      <datalist id={`${id}-paikat`}>
        {CITIES.map((x) => <option key={x.slug} value={localizedCityName(x, lang)} />)}
      </datalist>

      <button type="submit" className="ev-nappi ev-nappi--teko mt-5 w-full">
        {tab === 'hotels' ? <><span className="sm:hidden">{c.searchHotelsShort}</span><span className="hidden sm:inline">{c.searchHotels}</span></> : tab === 'flights' ? c.searchFlights : c.searchCars}
        <Nuoli suunta="ulos" />
      </button>
      <p className="yo-haku-alaviite">{tab === 'flights' ? c.poweredTrip : c.poweredExpedia}</p>
    </form>
  );
}
