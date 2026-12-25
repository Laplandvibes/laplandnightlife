import { useLang, type Lang } from '../i18n/useLang';
import { Nuoli } from './evOsat';

/**
 * Lipunmyynti Ticketmasterin omalla logolla (Vesa 9.9.2026). Logo on kumppanin omasta lähteestä eikä sitä väritetä.
 * Lukijapalvelu: kumppaniohjelma sallii vain etusivulinkin, joten teksti kertoo, minne linkki vie, eikä lupaa lippua
 * tiettyyn tapahtumaan.
 */
const COPY: Record<Lang, { eyebrow: string; h: string; body: string; cta: string }> = {
  en: { eyebrow: 'Where the tickets are', h: 'Finland’s arena and festival tickets', body: 'You can find big concerts and festivals on Ticketmaster by name. Small festivals often sell their own tickets, so check their website first.', cta: 'Open Ticketmaster Finland' },
  fi: { eyebrow: 'Mistä liput ostetaan', h: 'Suomen areena- ja festivaaliliput', body: 'Suuret keikat ja festivaalit löydät Ticketmasterista tapahtuman nimellä. Pienet festivaalit myyvät liput usein itse, joten katso ensin niiden oma sivu.', cta: 'Avaa Ticketmaster Suomi' },
  de: { eyebrow: 'Wo es die Tickets gibt', h: 'Arena- und Festivaltickets in Finnland', body: 'Große Konzerte und Festivals finden Sie bei Ticketmaster unter dem Namen der Veranstaltung. Kleine Festivals verkaufen ihre Tickets oft selbst, sehen Sie also zuerst auf deren Website nach.', cta: 'Ticketmaster Finnland öffnen' },
  ja: { eyebrow: 'チケットの購入先', h: 'フィンランドのアリーナ・フェス チケット', body: '大きなライブやフェスティバルは、Ticketmasterでイベント名を検索すると見つかります。小さなフェスティバルは自分たちでチケットを売ることが多いので、まず公式サイトを確認してください。', cta: 'Ticketmaster Finlandを開く' },
  es: { eyebrow: 'Dónde están las entradas', h: 'Entradas de arenas y festivales en Finlandia', body: 'Busque los grandes conciertos y festivales en Ticketmaster por el nombre del evento. Los festivales pequeños suelen vender ellos mismos las entradas, así que mire primero su web.', cta: 'Abrir Ticketmaster Finlandia' },
  'pt-BR': { eyebrow: 'Onde ficam os ingressos', h: 'Ingressos de arenas e festivais na Finlândia', body: 'Os grandes shows e festivais estão na Ticketmaster, pelo nome do evento. Os festivais pequenos muitas vezes vendem os próprios ingressos, então olhe primeiro o site deles.', cta: 'Abrir Ticketmaster Finlândia' },
  'zh-CN': { eyebrow: '在哪里买票', h: '芬兰场馆与音乐节门票', body: '大型演出和音乐节可以在 Ticketmaster 上按活动名称搜索。小型音乐节往往自己售票，请先看它们的官网。', cta: '打开 Ticketmaster Finland' },
  ko: { eyebrow: '티켓은 어디에서', h: '핀란드 아레나·페스티벌 티켓', body: '큰 공연과 페스티벌은 Ticketmaster에서 행사 이름으로 찾을 수 있습니다. 작은 페스티벌은 티켓을 직접 판매하는 경우가 많으니 먼저 해당 페스티벌의 사이트를 확인하세요.', cta: 'Ticketmaster Finland 열기' },
  fr: { eyebrow: 'Où sont les billets', h: 'Billets d’arénas et de festivals en Finlande', body: 'Vous trouverez les grands concerts et festivals sur Ticketmaster en cherchant leur nom. Les petits festivals vendent souvent leurs billets eux-mêmes, regardez donc d’abord leur site.', cta: 'Ouvrir Ticketmaster Finlande' },
  it: { eyebrow: 'Dove sono i biglietti', h: 'Biglietti per arene e festival in Finlandia', body: "Cerchi i grandi concerti e festival su Ticketmaster con il nome dell'evento. I piccoli festival spesso vendono i biglietti da soli, quindi guardi prima il loro sito.", cta: 'Apra Ticketmaster Finlandia' },
  nl: { eyebrow: 'Waar de kaarten zijn', h: 'Arena- en festivalkaarten in Finland', body: 'Grote concerten en festivals vindt u op Ticketmaster onder de naam van het evenement. Kleine festivals verkopen hun kaarten vaak zelf, dus kijk eerst op hun eigen website.', cta: 'Ticketmaster Finland openen' },
  sv: { eyebrow: 'Var biljetterna finns', h: 'Arena- och festivalbiljetter i Finland', body: 'Stora konserter och festivaler hittar du på Ticketmaster under evenemangets namn. Små festivaler säljer ofta biljetterna själva, så titta först på deras egen webbplats.', cta: 'Öppna Ticketmaster Finland' },
};

export default function TicketmasterCard({ sid, otsikko }: { sid: string; otsikko?: string }) {
  const lang = useLang();
  const t = COPY[lang];
  return (
    <div className="sk-paneeli flex flex-col gap-5 md:flex-row md:items-center md:gap-10">
      <img
        src="/images/partners/ticketmaster/ticketmaster-black.svg"
        alt="Ticketmaster"
        width={176}
        height={25}
        loading="lazy"
        className="h-6 w-auto shrink-0 self-start md:h-7 md:self-center"
      />
      <div className="min-w-0 flex-1">
        <h2>{otsikko ?? t.h}</h2>
        <p className="text-[16.5px] leading-relaxed">{t.body}</p>
      </div>
      <a href={`https://go.laplandvibes.com/go/ticketmaster?sid=${sid}`} target="_blank" rel="sponsored nofollow noopener" className="ev-nappi shrink-0">
        {t.cta}<Nuoli suunta="ulos" />
      </a>
    </div>
  );
}
