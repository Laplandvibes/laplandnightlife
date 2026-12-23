import type { CSSProperties } from 'react';

// Uusi logo (Vesa 20.12.2026): kuva public/brand, virallinen kopio kansiosta Shared/brandi. Leveys / korkeus; koko ja keskilinja: index.css LV-LOGO.
const WM_STYLE = { '--lv-wm-s': 10.095 } as CSSProperties;

interface LogoProps {
  className?: string;
  /** Navin sanamerkki: koko puhelin- ja tablettinavissa vapaan tilan mukaan (index.css LV-NAV-SANAMERKKI). */
  nav?: boolean;
}

/**
 * #LAPLANDNIGHTLIFE: verkoston sanamerkki samassa muodossa kuin #LAPLANDVIBES (CLAUDE.md, NETWORK RULE):
 * pinkki #, valkoinen LAPLAND, pinkki brändisana, Bebas Neue, tracking-wide. Aiempi #Lapland·Nightlife
 * (violetti erotin, valkoinen brändisana) oli dokumentoimaton poikkeama.
 */
export default function Logo({ className = '', nav = false }: LogoProps) {
  return (
    <span translate="no"
      className={`notranslate font-heading text-2xl xl:text-3xl tracking-wide leading-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] ${nav ? ' lv-wm' : ''} ${className}`}
      data-lv-sanamerkki={nav ? '' : undefined}
      style={nav ? WM_STYLE : undefined}
    >
      {/* Virallinen logo kuvana, aina yhdellä rivillä (Vesa 20.12.2026). Teksti ruudunlukijalle ja hakukoneelle. */}
      <img src="/brand/laplandnightlife-tummalle.svg" alt="" width={1441} height={143} className="lv-merkki" draggable={false} />
      <span className="sr-only">#LAPLANDNIGHTLIFE</span>
    </span>
  );
}
