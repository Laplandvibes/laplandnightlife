import Breadcrumbs from '../shared/Breadcrumbs';
import { useLang, useLocalePath } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { CITIES } from '../data/cities';
import { localizedCityName } from '../data/cityI18n';

/** Murupolku yläosan kortissa otsikon yläpuolella. Etusivulla se ei näy (shared/Breadcrumbs). */
export default function PageBreadcrumb() {
  const lang = useLang();
  const c = COPY[lang].nav;
  const to = useLocalePath();
  const labelMap: Record<string, string> = {
    '/cities': c.cities,
    '/nightclubs': c.nightclubs,
    '/aurora-bars': c.auroraBars,
    '/events': c.events,
    '/new-year': c.newYear,
    '/photography': c.photography,
    '/summer-nights': c.summer,
    '/tips': c.tips,
    ...Object.fromEntries(CITIES.map((city) => [`/city/${city.slug}`, localizedCityName(city, lang)])),
  };
  return (
    <Breadcrumbs
      lang={lang}
      to={to}
      labelMap={labelMap}
      className="text-[#334155]"
      accentClassName="hover:text-[#002F6C]"
      containerClassName="p-0"
    />
  );
}
