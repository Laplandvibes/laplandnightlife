import PageSeo from '../components/PageSeo';
import { useLang } from '../i18n/useLang';
import { useSeo } from '../locales/seo';
import TermsContent from '../shared/Legal/TermsContent';

/** Lakisivun teksti on verkoston yhteinen (shared/Legal). Valkoinen paneeli tulee luokasta yo-laki. */
export default function Terms() {
  const lang = useLang();
  const seo = useSeo();
  return (
    <div className="yo-laki">
      <PageSeo title={seo.title} description={seo.description} path="/terms" />
      <TermsContent siteName="LaplandNightlife" lang={lang} />
    </div>
  );
}
