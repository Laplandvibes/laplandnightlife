import { useLang } from '../i18n/useLang';
import { MAINOSMERKINTA } from '../shared/mainosmerkinta';

/** Lyhyt merkintä mainoslinkeistä sivun lopussa (SAANNOT 63 ja 144). Palkkio selitetään käyttöehdoissa. */
export default function AffiliateDisclosure({ className = '' }: { className?: string }) {
  const lang = useLang();
  return <p role="note" className={`text-[14px] leading-relaxed text-[#334155] ${className}`}>{MAINOSMERKINTA[lang].sivulla}</p>;
}
