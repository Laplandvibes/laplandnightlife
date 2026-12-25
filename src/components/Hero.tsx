import { Link } from 'react-router-dom';
import { IMG, isSummerSeason } from '../data/images';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { useSeo } from '../locales/seo';
import AukiIllalla from './AukiIllalla';
import Kuva from './Kuva';
import { Nuoli } from './evOsat';

/** Napissa ei ole tekstin omaa nuolta, nuoli piirretään. */
const ilmanNuolta = (s: string) => s.replace(/\s*[→>]\s*$/, '');

/**
 * Etusivun yläosa: iltakuva koko leveydellä, H1 tekstinä, yksi johdanto, kaksi nappia ja sivuston oma työkalu
 * "Auki tänä iltana" ensimmäisellä ruudulla. Puhelimella järjestys on kuva, otsikko, työkalu ja napit.
 */
export default function Hero() {
  const lang = useLang();
  const to = useLocalePath();
  const home = COPY[lang].home;
  const kesa = isSummerSeason();
  return (
    <section className="sk-hero sk-hero--iso">
      <div className="sk-hero-kuva" data-lv-tp-tausta="hero">
        <Kuva src={kesa ? IMG.summerHero : IMG.heroHome} eager sizes="100vw" />
      </div>
      <div className="ev-sisus yo-alku">
        <div className="sk-levy">
          <h1>{useSeo().h1}</h1>
          <p className="sk-levy-johdanto">{kesa ? home.hero.subSummer : home.hero.sub}</p>
        </div>
        <AukiIllalla />
        <div className="sk-teko">
          <Link to={to('/cities')} className="ev-nappi ev-nappi--teko">{ilmanNuolta(home.cities.all)}<Nuoli /></Link>
          <Link to={to('/events')} className="ev-nappi sk-nappi-reuna">{ilmanNuolta(home.events.full)}<Nuoli /></Link>
        </div>
      </div>
    </section>
  );
}
