import type { ReactNode } from 'react';
import { useSeo } from '../locales/seo';
import Kuva, { ylakuvanKoko } from './Kuva';
import PageBreadcrumb from './PageBreadcrumb';

/**
 * Alasivun yläosa (SAANNOT 101, 113, 117, 121): puhelimella kuva ylhäällä ja teksti sen alla, tietokoneella valkoinen
 * pyöristetty kortti, jossa teksti on vasemmalla ja puhdas valokuva oikealla. H1 tulee lukituista otsikoista.
 */
export default function PageHero({ kuva, kohta, johdanto, children }: { kuva: string; kohta?: string; johdanto?: ReactNode; children?: ReactNode }) {
  const seo = useSeo();
  return (
    <section className="sk-hero">
      <div className="ev-sisus">
        <div className="sk-hero-kortti">
          <div className="sk-hero-kuva">
            <Kuva src={kuva} kohta={kohta} eager sizes={ylakuvanKoko(kuva)} />
          </div>
          <div className="sk-levy">
            <div className="sk-murut"><PageBreadcrumb /></div>
            <h1>{seo.h1}</h1>
            {johdanto && <p className="sk-levy-johdanto">{johdanto}</p>}
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
