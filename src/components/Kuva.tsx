import { useEffect, useContext, type CSSProperties } from 'react';
import KOOT from '../data/kuvakoot.json';
import { photoKey } from '../data/photoCredits';
import { useLang } from '../i18n/useLang';
import { KuvatCtx, photoAlt } from './PhotoCredit';

type Koko = { w: number; h: number; l: number[] };
const TAULU = KOOT as Record<string, Koko>;

/** Kuvan polku ilman päätettä ja versiota: kokojen taulun avain ja tiedostonimien alku. */
export const kuvanRunko = (src: string): string => photoKey(src).replace(/\.\w+$/, '');

/** Alasivun yläkuvan `sizes`: leveä panoraamakuva täyttää korkean laatikon, joten se tarvitsee leveämmän tiedoston. Sama laskenta: scripts/esilataa-ylakuvat.mjs. */
export function ylakuvanKoko(src: string): string {
  const k = TAULU[kuvanRunko(src)];
  const suhde = k ? k.w / k.h : 1.5;
  return `(min-width: 1024px) ${Math.max(790, Math.round(445 * suhde))}px, ${suhde > 1.8 ? Math.round(69 * suhde) : 100}vw`;
}

/**
 * Valokuva oikeassa koossa (AVIF, varalla WebP). Ilmoittaa itsensä sivun lopun "Kuvien tekijät" -riviin, joten
 * CC BY -merkintä ei voi unohtua. Kuvan päälle ei tule tekstiä (sääntö 121).
 */
export default function Kuva({
  src,
  alt,
  koriste = false,
  sizes = '(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw',
  eager = false,
  className = '',
  kohta,
}: {
  src: string;
  /** Varateksti kuvalle, jolla ei ole omaa kuvausta. */
  alt?: string;
  /** Koristekuva: viereinen otsikko kertoo saman asian. */
  koriste?: boolean;
  sizes?: string;
  eager?: boolean;
  className?: string;
  /** object-position, esimerkiksi '50% 30%'. */
  kohta?: string;
}) {
  const lang = useLang();
  const avain = photoKey(src);
  const ctx = useContext(KuvatCtx);
  const add = ctx?.add;
  const remove = ctx?.remove;
  useEffect(() => {
    if (!add || !remove) return;
    add(avain);
    return () => remove(avain);
  }, [avain, add, remove]);

  const runko = kuvanRunko(src);
  const koko = TAULU[runko];
  const style: CSSProperties | undefined = kohta ? { objectPosition: kohta } : undefined;
  const teksti = koriste ? '' : photoAlt(src, alt ?? '', lang);
  const yhteiset = {
    alt: teksti,
    loading: eager ? ('eager' as const) : ('lazy' as const),
    decoding: 'async' as const,
    fetchPriority: eager ? ('high' as const) : undefined,
    className,
    style,
  };
  if (!koko) return <img src={src} {...yhteiset} />;
  const webp = koko.l.filter((w) => w === 800 || w === 1600 || w === 2560 || w === koko.w);
  return (
    <picture>
      <source type="image/avif" srcSet={koko.l.map((w) => `${runko}-${w}.avif ${w}w`).join(', ')} sizes={sizes} />
      <img
        src={`${runko}-${webp[0]}.webp`}
        srcSet={webp.map((w) => `${runko}-${w}.webp ${w}w`).join(', ')}
        sizes={sizes}
        width={koko.w}
        height={koko.h}
        {...yhteiset}
      />
    </picture>
  );
}
