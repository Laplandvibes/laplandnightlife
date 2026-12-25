import { useEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';
import { trackPageView } from '../lib/analytics';

const ODOTUS_MS = 3000;
const lue = (avain: string): number => {
  try { return Number(sessionStorage.getItem(avain)) || 0; } catch { return 0; }
};
/** Onko sivu avattu alusta (ei päivitys eikä paluu)? Silloin vanha kohta ei koske tätä käyntiä. */
const uusiKaynti = (): boolean =>
  (performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'navigate';
let ensimmainen = true;

/**
 * Uusi sivu alkaa ylhäältä. Takaisin-napilla palaava lukija löytää kohdan, josta lähti (SAANNOT 135): kohta muistetaan
 * istunnon ajan, ja se palautetaan, kun sivu on taas tarpeeksi korkea. #osio hoituu osassa shared/OsioonVieritys.
 */
export default function Vieritys() {
  const { pathname, hash, key } = useLocation();
  const tapa = useNavigationType();

  useEffect(() => { trackPageView(pathname); }, [pathname]);

  useEffect(() => {
    history.scrollRestoration = 'manual';
    const avain = `lv-kohta-${key}-${pathname}`;
    const palaa = tapa === 'POP' && !(ensimmainen && uusiKaynti());
    ensimmainen = false;
    let kehys = 0;
    const kohta = palaa ? lue(avain) : 0;
    if (kohta > 0) {
      const loppu = performance.now() + ODOTUS_MS;
      const vie = () => {
        if (document.documentElement.scrollHeight >= kohta + window.innerHeight || performance.now() > loppu) window.scrollTo({ top: kohta, behavior: 'instant' });
        else kehys = requestAnimationFrame(vie);
      };
      vie();
    } else if (!hash) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
    // Osoite vaihtuu ennen kuin uusi sivu piirtyy, joten vanhan sivun kohtaa ei kirjoiteta enää uuden sivun aikana.
    const talleta = () => {
      if (((history.state as { key?: string } | null)?.key ?? 'default') !== key) return;
      try { sessionStorage.setItem(avain, String(Math.round(window.scrollY))); } catch { /* yksityinen ikkuna */ }
    };
    window.addEventListener('scroll', talleta, { passive: true });
    return () => { cancelAnimationFrame(kehys); window.removeEventListener('scroll', talleta); };
  // Vain uusi historiarivi siirtää sivua.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return null;
}
