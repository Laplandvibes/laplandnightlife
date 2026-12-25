import { useLang } from '../i18n/useLang';
import ProductRail, { type RailLang } from '../shared/ads/ProductRail';
import makiaPicks from '../shared/ads/data/makiaPicks';
import makiaRail from '../shared/ads/rails/makia';

/** Makian vaatteet etusivulla. Osa ei piirrä mitään, jos tuotteet ovat loppuneet tai kieleltä puuttuu teksti. */
export default function Tuoterivi() {
  return <ProductRail partner={makiaRail} snapshot={makiaPicks} lang={useLang() as RailLang} sid="home_helsinki_wear" variant="light" />;
}
