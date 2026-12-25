import { useEffect, useState } from 'react';
import { haeAukiolot, VARASTO, type Tilannekuva } from './aukiolot';

/** Aukiolojen tilannekuva ja kello, joka päivittyy minuutin välein. */
export function useAukiolot(): { kuva: Tilannekuva; nyt: Date } {
  const [kuva, setKuva] = useState<Tilannekuva>(VARASTO);
  const [nyt, setNyt] = useState(() => new Date());
  useEffect(() => {
    let elossa = true;
    void haeAukiolot().then((k) => { if (elossa) setKuva(k); });
    const ajastin = window.setInterval(() => setNyt(new Date()), 60_000);
    return () => { elossa = false; window.clearInterval(ajastin); };
  }, []);
  return { kuva, nyt };
}
