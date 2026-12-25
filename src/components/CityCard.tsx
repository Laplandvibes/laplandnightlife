import { Link } from 'react-router-dom';
import type { City } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { Nuoli } from './evOsat';
import Kuva from './Kuva';

/** Paikkakuntakortti: kuva, nimi ja yksi lause. Koko kortti on linkki. */
export default function CityCard({ city, otsikko: Otsikko = 'h3', leve = false, sizes }: { city: City; otsikko?: 'h2' | 'h3'; leve?: boolean; sizes?: string }) {
  const lang = useLang();
  const to = useLocalePath();
  return (
    <Link to={to(`/city/${city.slug}`)} className="ev-kortti">
      <div className="ev-kortti-kuva">
        <Kuva src={city.img} kohta={city.kohta} sizes={sizes ?? (leve ? '(min-width: 1024px) 370px, 100vw' : '(min-width: 1024px) 350px, 50vw')} />
      </div>
      <div className="ev-kortti-teksti">
        <Otsikko>{localizedCityName(city, lang)}</Otsikko>
        <p>{city.blurb}</p>
        <span className="ev-linkki">{COPY[lang].cities.explore}<Nuoli /></span>
      </div>
    </Link>
  );
}
