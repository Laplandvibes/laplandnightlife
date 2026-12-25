import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { buildAffiliateHref } from './AffiliateCTA';
import { buildTripFlightUrl, buildTripFlightHome } from '../lib/tripcom';
import { useLang } from '../i18n/useLang';
import { Nuoli } from './evOsat';
import { COPY } from '../locales/copy';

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

const TODAY = new Date();
const PLUS = (d: number) => {
  const x = new Date(TODAY);
  x.setDate(x.getDate() + d);
  return x.toISOString().slice(0, 10);
};

export default function BookingWidget() {
  const lang = useLang();
  const c = COPY[lang].booking;

  const [tab, setTab] = useState<Tab>('hotels');
  const [destination, setDestination] = useState<string>(c.destinationDefault);
  const [guests, setGuests] = useState('2');
  const [checkin, setCheckin] = useState(PLUS(14));
  const [checkout, setCheckout] = useState(PLUS(18));
  const [origin, setOrigin] = useState('LON');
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
        destination,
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
      const dest = destination.trim().toLowerCase();
      const iataMap: Record<string, string> = {
        rovaniemi: 'rvn',
        ivalo: 'ivl',
        kittilä: 'ktt', kittila: 'ktt', levi: 'ktt',
        kemi: 'kem',
        kuusamo: 'kao', ruka: 'kao',
        oulu: 'oul',
        helsinki: 'hel',
      };
      const toIata = iataMap[dest];
      if (origin && toIata) {
        href = buildTripFlightUrl({
          from: origin,
          to: toIata,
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
  const kentta = (avain: string, nimi: string, sisus: (k: string) => ReactNode) => (
    <div>
      <label htmlFor={`${id}-${avain}`}>{nimi}</label>
      {sisus(`${id}-${avain}`)}
    </div>
  );
  const paiva = (avain: string, nimi: string, arvo: string, aseta: (v: string) => void) =>
    kentta(avain, nimi, (k) => <input id={k} type="date" value={arvo} onFocus={trackStart} onChange={(e) => aseta(e.target.value)} />);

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
            {kentta('kohde', c.destination, (k) => (
              <input id={k} value={destination} onFocus={trackStart} onChange={(e) => setDestination(e.target.value)} placeholder={c.placeholderDest} />
            ))}
            {kentta('vieraat', c.guests, (k) => (
              <select id={k} value={guests} onFocus={trackStart} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">{c.g1}</option>
                <option value="2">{c.g2}</option>
                <option value="3">{c.g3}</option>
                <option value="4">{c.g4}</option>
              </select>
            ))}
            {paiva('tulo', c.checkin, checkin, setCheckin)}
            {paiva('lahto', c.checkout, checkout, setCheckout)}
          </>
        )}
        {tab === 'flights' && (
          <>
            {kentta('mista', c.from, (k) => (
              <input id={k} value={origin} onFocus={trackStart} onChange={(e) => setOrigin(e.target.value.toUpperCase())} maxLength={3} />
            ))}
            {kentta('minne', c.to, (k) => (
              <input id={k} value={destination} onFocus={trackStart} onChange={(e) => setDestination(e.target.value)} placeholder={c.placeholderTo} />
            ))}
            {paiva('meno', c.depart, checkin, setCheckin)}
            {paiva('paluu', c.return, checkout, setCheckout)}
          </>
        )}
        {tab === 'cars' && (
          <>
            {kentta('nouto', c.pickup, (k) => (
              <input id={k} value={pickup} onFocus={trackStart} onChange={(e) => setPickup(e.target.value.toUpperCase())} maxLength={3} placeholder={c.placeholderPickup} />
            ))}
            {kentta('kuljettajat', c.drivers, (k) => (
              <select id={k} value={guests} onFocus={trackStart} onChange={(e) => setGuests(e.target.value)}>
                <option value="1">{c.d1}</option>
                <option value="2">{c.d2}</option>
              </select>
            ))}
            {paiva('noutopaiva', c.pickupDate, checkin, setCheckin)}
            {paiva('palautus', c.dropoff, checkout, setCheckout)}
          </>
        )}
      </div>

      <button type="submit" className="ev-nappi ev-nappi--teko mt-5 w-full">
        {tab === 'hotels' ? <><span className="sm:hidden">{c.searchHotelsShort}</span><span className="hidden sm:inline">{c.searchHotels}</span></> : tab === 'flights' ? c.searchFlights : c.searchCars}
        <Nuoli suunta="ulos" />
      </button>
      <p className="yo-haku-alaviite">{tab === 'flights' ? c.poweredTrip : c.poweredExpedia}</p>
    </form>
  );
}
