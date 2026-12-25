import PageSeo from '../components/PageSeo';
import { useLang } from '../i18n/useLang';
import { useSeo } from '../locales/seo';
import CookieContent from '../shared/Legal/CookieContent';

/** Lakisivun teksti on verkoston yhteinen (shared/Legal). Valkoinen paneeli tulee luokasta yo-laki. */
export default function CookiePolicy() {
  const lang = useLang();
  const seo = useSeo();
  return (
    <div className="yo-laki">
      <PageSeo title={seo.title} description={seo.description} path="/cookie-policy" />
      <CookieContent siteId="laplandnightlife" siteName="LaplandNightlife" lang={lang} />
    </div>
  );
}
