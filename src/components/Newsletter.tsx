import UutiskirjeKortti from '../shared/uutiskirje/UutiskirjeKortti';
import { useLang } from '../i18n/useLang';
import { trackNewsletterSignup } from '../lib/analytics';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '../lib/supabase';

/**
 * Verkoston yhteinen uutiskirjekortti (Vesa 23.12.2026: sama kaikilla sivustoilla, sääntö 118). Sivusto valitsee vain johdannon aiheen ja yläreunan värin, joka on sama kuin yllä olevassa tummassa osiossa.
 * Otsikko, nappi, kuva, suostumus ja mitat tulevat yhteisestä osasta (lv-ops shared/uutiskirje), eikä niitä muuteta täällä.
 * Lähdetunnus `laplandnightlife` pysyy samana, jotta tilausluvut jatkuvat. Kortti on sivun viimeinen osio. Ei lupauksia hälytyksistä.
 */
const JOHDANTO = {
  en: 'Gigs, clubs and long evenings in the fells. I tell you where to start a Lapland night and where it carries on.',
  fi: 'Keikat, klubit ja pitkät tunturi-illat. Kerron, mistä Lapin yö kannattaa aloittaa ja minne se jatkuu.',
  de: 'Livekonzerte, Clubs und die langen Abende in den Fjälls. Ich erzähle Ihnen, wo Sie in Lappland am besten in die Nacht starten und wohin es danach weitergeht.',
  ja: 'ライブにクラブ、そしてフェルで過ごす長い夜。ラップランドの夜をどこから始めて、そのあとどこへ流れていくかをお話しします。',
  es: 'Conciertos, discotecas y largas veladas en la montaña: le cuento por dónde conviene arrancar la noche en Laponia y adónde sigue después.',
  'pt-BR': 'Shows, baladas e as longas noites nos montes. Conto para você por onde vale a pena começar a noitada na Lapônia e para onde ela segue depois.',
  'zh-CN': '现场演出、夜店，还有漫长的山地之夜。我告诉你拉普兰的夜该从哪里开始，下半场又去哪里。',
  ko: '공연과 클럽, 펠에서 보내는 긴 저녁. 라플란드의 밤은 어디서 시작하면 좋은지, 그다음엔 어디로 이어지는지 알려드립니다.',
  fr: 'Des concerts, des clubs et de longues soirées dans les fjälls. Je vous dis par où commencer une nuit en Laponie, et où elle se poursuit.',
  it: 'Concerti dal vivo, club e le lunghe serate sui fjäll. Le racconto da dove conviene iniziare una notte in Lapponia e dove proseguirla.',
  nl: 'Optredens, clubs en lange avonden in de fjälls. Ik vertel u waar u de nacht in Lapland het best begint en waar die daarna verdergaat.',
  sv: 'Spelningar, klubbar och långa kvällar uppe i fjällen. Jag berättar var du ska börja natten i Lappland och vart den sedan tar vägen.',
};

export default function Newsletter() {
  const lang = useLang();
  return (
    <UutiskirjeKortti
      siteId="laplandnightlife"
      source="laplandnightlife"
      lang={lang}
      intro={JOHDANTO}
      topColor="var(--color-night)"
      supabaseUrl={SUPABASE_URL}
      supabaseAnonKey={SUPABASE_ANON_KEY}
      onSubscribed={trackNewsletterSignup}
    />
  );
}
