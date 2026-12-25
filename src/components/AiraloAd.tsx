import { AIRALO, airaloLink } from '../config/partners';
import { useLang, type Lang } from '../i18n/useLang';
import { trackAffiliateClick } from '../lib/analytics';
import AffiliateDisclosure from './AffiliateDisclosure';
import { Nuoli } from './evOsat';

/**
 * Kumppanimainos: Airalo (Travelpayouts), matkapuhelimen eSIM. Airalon oma merkki ja korallinen nappi, kortti kuten muut mainokset.
 * Ei alennusprosentteja eikä hintoja, jotka vanhenisivat. Linkki rel="sponsored nofollow noopener", klikkaus kirjataan kuten ennen.
 */
const T: Record<'mainos' | 'cta' | 'myyja' | 'sub' | 'etu1' | 'etu2' | 'etu3', Record<Lang, string>> = {
  mainos: { en: 'Ad', fi: 'Mainos', de: 'Anzeige', ja: '広告', es: 'Anuncio', 'pt-BR': 'Anúncio', 'zh-CN': '广告', ko: '광고', fr: 'Annonce', it: 'Annuncio', nl: 'Advertentie', sv: 'Annons' },
  cta: { en: 'Get an eSIM', fi: 'Hanki eSIM', de: 'eSIM holen', ja: 'eSIM を入手', es: 'Consigue una eSIM', 'pt-BR': 'Obter um eSIM', 'zh-CN': '获取 eSIM', ko: 'eSIM 받기', fr: 'Obtenir une eSIM', it: 'Ottieni una eSIM', nl: 'Haal een eSIM', sv: 'Skaffa ett eSIM' },
  myyja: { en: 'Sold by Airalo', fi: 'Myynti: Airalo', de: 'Verkauf durch Airalo', ja: '販売：Airalo', es: 'Vendido por Airalo', 'pt-BR': 'Vendido pela Airalo', 'zh-CN': '由 Airalo 销售', ko: 'Airalo 판매', fr: 'Vendu par Airalo', it: 'Venduto da Airalo', nl: 'Verkocht door Airalo', sv: 'Säljs av Airalo' },
  sub: { en: 'Choose a plan for Finland or Europe and install it on your phone. You do not need to change your SIM card. Data works when you land.', fi: 'Valitse Suomen tai Euroopan paketti ja asenna se puhelimeen. SIM-korttia ei tarvitse vaihtaa. Netti toimii, kun laskeudut.', de: 'Wählen Sie einen Tarif für Finnland oder Europa und installieren Sie ihn auf Ihrem Handy. Die SIM-Karte müssen Sie nicht wechseln. Das Internet funktioniert, sobald Sie landen.', ja: 'フィンランドかヨーロッパのプランを選んで、スマートフォンにインストールしてください。SIMカードの交換は必要ありません。到着するとネットにつながります。', es: 'Elija un plan para Finlandia o Europa e instálelo en el móvil. No hace falta cambiar la tarjeta SIM. Tendrá internet al aterrizar.', 'pt-BR': 'Escolha um pacote para a Finlândia ou para a Europa e instale no celular. Não é preciso trocar o chip. A internet já funciona quando você pousa.', 'zh-CN': '选择芬兰或欧洲套餐，安装到手机上。不需要更换 SIM 卡。落地后就能上网。', ko: '핀란드나 유럽 요금제를 골라 휴대전화에 설치하세요. SIM 카드를 바꿀 필요가 없습니다. 착륙하면 인터넷을 쓸 수 있습니다.', fr: 'Choisissez un forfait pour la Finlande ou l’Europe et installez-le sur votre téléphone. Pas besoin de changer de carte SIM. Internet fonctionne dès l’atterrissage.', it: 'Scelga un pacchetto per la Finlandia o per l\'Europa e lo installi sul telefono. Non serve cambiare la SIM. Internet funziona appena atterra.', nl: 'Kies een bundel voor Finland of Europa en installeer die op uw telefoon. U hoeft uw simkaart niet te wisselen. Internet werkt als u landt.', sv: 'Välj ett paket för Finland eller Europa och installera det på telefonen. Du behöver inte byta SIM-kort. Internet fungerar när du landar.' },
  etu1: { en: 'Set up in minutes, before you fly', fi: 'Asennus minuuteissa ennen lentoa', de: 'In Minuten eingerichtet, vor dem Flug', ja: 'フライト前に数分で設定', es: 'Listo en minutos, antes de volar', 'pt-BR': 'Pronto em minutos, antes de voar', 'zh-CN': '出发前几分钟搞定', ko: '비행 전 몇 분이면 설정 완료', fr: 'Prêt en quelques minutes, avant le vol', it: 'Pronto in pochi minuti, prima di volare', nl: 'In minuten klaar, vóór uw vlucht', sv: 'Klart på några minuter, före avresa' },
  etu2: { en: 'Finland & Europe-wide plans', fi: 'Suomen ja koko Euroopan paketit', de: 'Tarife für Finnland & ganz Europa', ja: 'フィンランド＆ヨーロッパ全域プラン', es: 'Planes de Finlandia y toda Europa', 'pt-BR': 'Planos da Finlândia e de toda a Europa', 'zh-CN': '芬兰及全欧洲套餐', ko: '핀란드 및 유럽 전역 요금제', fr: 'Forfaits Finlande et toute l’Europe', it: 'Piani per Finlandia e tutta Europa', nl: 'Bundels voor Finland & heel Europa', sv: 'Paket för Finland och hela Europa' },
  etu3: { en: 'Keep your own number', fi: 'Pidät oman numerosi', de: 'Behalten Sie Ihre eigene Nummer', ja: '自分の番号はそのまま', es: 'Conserve su propio número', 'pt-BR': 'Mantenha seu próprio número', 'zh-CN': '保留你原来的号码', ko: '기존 번호 그대로 사용', fr: 'Gardez votre propre numéro', it: 'Mantenga il Suo numero', nl: 'Houd uw eigen nummer', sv: 'Behåll ditt eget nummer' },
};

/** Airalon korallin tumma sävy, valkoinen teksti sen päällä on luettava (5,2:1). */
const AIRALO_NAPPI = '#C8344E';

export default function AiraloAd({ sid = 'connectivity_esim', otsikko }: { sid?: string; otsikko?: string }) {
  const lang = useLang();
  const href = airaloLink(sid);
  return (
    <aside className="ev-paneeli" aria-label={`${T.mainos[lang]}: Airalo`}>
      <div className="grid gap-6 p-[22px] sm:p-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-center lg:gap-12 lg:p-10">
        <div>
          <p className="flex items-center gap-3 text-[14px] font-semibold text-[#334155]">
            <span className="flex items-center gap-2 text-[20px] font-bold tracking-tight text-[#0F172A]" translate="no">
              <img src={AIRALO.logo} alt="" width={32} height={32} loading="lazy" decoding="async" className="h-8 w-8" />
              Airalo
            </span>
            {T.mainos[lang]}
          </p>
          <h3 className="mt-4 text-[clamp(22px,18px+1vw,30px)] font-[740] leading-[1.18] tracking-[-.02em]">{otsikko}</h3>
          <p className="mt-3 max-w-[62ch] text-[17px] leading-relaxed">{T.sub[lang]}</p>
        </div>
        <div>
          <ul className="sk-pallot">
            {[T.etu1[lang], T.etu2[lang], T.etu3[lang]].map((e) => <li key={e}>{e}</li>)}
          </ul>
          <a
            href={href}
            target="_blank"
            rel="sponsored nofollow noopener"
            onClick={() => trackAffiliateClick(AIRALO.slug, `airalo:${sid}`, href)}
            className="ev-nappi mt-6 w-full sm:w-auto"
            style={{ backgroundColor: AIRALO_NAPPI, boxShadow: '0 14px 26px -16px rgb(200 52 78 / .85)' }}
          >
            {T.cta[lang]}<Nuoli suunta="ulos" />
          </a>
          <p className="mt-3 text-[14px] text-[#334155]">{T.myyja[lang]}</p>
        </div>
      </div>
      <div className="border-t border-[#D5E2F0] bg-[#EFF5FC] px-[22px] py-3 sm:px-8 lg:px-10"><AffiliateDisclosure /></div>
    </aside>
  );
}
