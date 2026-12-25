import BookingWidget from './BookingWidget';
import { OsionOtsikko, taustat } from './evOsat';
import { VENUE_COUNT } from '../data/cities';
import { useLang } from '../i18n/useLang';
import { COPY } from '../locales/copy';

/** Majoitus, lennot ja autot samassa hakulomakkeessa, vieressä kolme lyhyttä tietoa matkasta. */
export default function BookingSection({ otsikko }: { otsikko?: string }) {
  const lang = useLang();
  const c = COPY[lang].booking;
  return (
    <section className="ev-osio" style={taustat('jaa', 'lumi')}>
      <div className="ev-sisus">
        <OsionOtsikko otsikko={otsikko ?? c.h} johdanto={c.body} />
        <div className="ev-paneeli grid lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
          <div className="p-[18px] sm:p-7 lg:p-9"><BookingWidget /></div>
          <div className="flex flex-col justify-center border-t border-[#D5E2F0] bg-[#EFF5FC] p-[22px] sm:p-7 lg:border-l lg:border-t-0 lg:p-9">
            {[
              { h: c.s1H(String(VENUE_COUNT)), p: c.s1Body },
              { h: c.s2H, p: c.s2Body },
              { h: c.s3H, p: c.s3Body },
            ].map((r, i) => (
              <div key={r.h} className={i ? 'mt-5 border-t border-[#D5E2F0] pt-5' : ''}>
                <h3 className="text-[18.5px] font-[720] leading-snug">{r.h}</h3>
                <p className="mt-1.5 text-[16px] leading-relaxed">{r.p}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
