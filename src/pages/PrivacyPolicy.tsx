import PageSeo from '../components/PageSeo';
import { useLang } from '../i18n/useLang';
import { useSeo } from '../locales/seo';
import PrivacyContent from '../shared/Legal/PrivacyContent';

/** Lakisivun teksti on verkoston yhteinen (shared/Legal). Valkoinen paneeli tulee luokasta yo-laki. */
export default function PrivacyPolicy() {
  const lang = useLang();
  const seo = useSeo();
  return (
    <div className="yo-laki">
      <PageSeo title={seo.title} description={seo.description} path="/privacy" />
      <PrivacyContent siteName="LaplandNightlife" lang={lang} />
    </div>
  );
}
