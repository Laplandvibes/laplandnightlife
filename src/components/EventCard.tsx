import { Link } from 'react-router-dom';
import { eventFocus, eventImage } from '../data/eventImages';
import { Nuoli } from './evOsat';
import Kuva from './Kuva';

/** Tapahtumakortti: kuva, päivä ja paikka, nimi ja lyhyt kuvaus. `linkki` puuttuu = kortti ei ole linkki. */
export default function EventCard({ tapahtuma: e, linkki, linkkiteksti, otsikko: Otsikko = 'h3' }: {
  tapahtuma: { id: string; name: string; date: string; city: string; body: string };
  linkki?: string;
  linkkiteksti?: string;
  otsikko?: 'h3' | 'h4';
}) {
  const kuva = eventImage(e.id);
  const sisus = (
    <>
      {kuva && <div className="ev-kortti-kuva"><Kuva src={kuva} kohta={eventFocus(e.id)} sizes="(min-width: 1024px) 470px, (min-width: 640px) 50vw, 120px" /></div>}
      <div className="ev-kortti-sisus">
        <p className="yo-pvm">{e.date}</p>
        <Otsikko>{e.name}</Otsikko>
        <p className="yo-kaupunki">{e.city}</p>
        <p className="ev-kortti-teksti">{e.body}</p>
        {linkkiteksti && <span className="ev-linkki">{linkkiteksti}<Nuoli /></span>}
      </div>
    </>
  );
  return linkki ? <Link to={linkki} className="ev-kortti">{sisus}</Link> : <article className="ev-kortti">{sisus}</article>;
}
