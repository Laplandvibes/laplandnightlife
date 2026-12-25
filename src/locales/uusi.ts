import { useLang, type Lang } from '../i18n/useLang';

/**
 * Uuden ilmeen omat tekstit 12 kielellä: "Auki tänä iltana" -työkalu, paikkakortin rivit ja valikon nappi.
 * {a} = aikaväli, {d} = päivämäärä. Suomi ja englanti ovat tiedostossa loput.json, käännökset loput-<kieli>.json.
 */
export interface UudetTekstit {
  avaaValikko: string;
  suljeValikko: string;
  ilta: string;
  ohje: string;
  paikkakunta: string;
  kello: string;
  nyt: string;
  auki: string;
  aukiNyt: string;
  kiinni: string;
  kiinniTanaan: string;
  tavallisesti: string;
  pyha: string;
  tarkista: string;
  lahde: string;
  lahdeArviot: string;
  aukiTanaan: string;
  osoite: string;
  reitti: string;
  kartalta: string;
  myohaisin: string;
  tarkistaPaikasta: string;
  jokaPaiva: string;
  keikkailtoina: string;
}

const UUSI: Record<Lang, UudetTekstit> = {
  en: {
    avaaValikko: 'Open menu', suljeValikko: 'Close menu',
    ilta: 'Open tonight', ohje: 'Pick a town and move the clock to see what is open then.', paikkakunta: 'Town', kello: 'Time', nyt: 'Now',
    aukiNyt: 'Open now', auki: 'Open', kiinni: 'Closed', kiinniTanaan: 'Closed today', tavallisesti: 'Usually {a}',
    pyha: 'Public holiday, check the hours', tarkista: 'Check the hours with the venue',
    lahde: 'Opening hours from Google and the venues, updated {d}', lahdeArviot: 'Ratings from Google. Opening hours from Google and the venues, updated {d}',
    aukiTanaan: 'Open today', osoite: 'Address', reitti: 'Directions',
    kartalta: 'Find on the map', myohaisin: 'Latest bar open until', tarkistaPaikasta: 'Check with the venue', jokaPaiva: 'Daily', keikkailtoina: 'Gig nights, doors at 21:00',
  },
  fi: {
    avaaValikko: 'Avaa valikko', suljeValikko: 'Sulje valikko',
    ilta: 'Auki tänä iltana', ohje: 'Valitse paikkakunta ja siirrä kelloa. Näet, mitkä paikat ovat silloin auki.', paikkakunta: 'Paikkakunta', kello: 'Kellonaika', nyt: 'Nyt',
    aukiNyt: 'Auki nyt', auki: 'Auki', kiinni: 'Kiinni', kiinniTanaan: 'Kiinni tänään', tavallisesti: 'Tavallisesti {a}',
    pyha: 'Juhlapyhä, tarkista aukiolo', tarkista: 'Tarkista aukiolo paikasta',
    lahde: 'Aukioloajat Googlesta ja paikkojen omilta sivuilta, päivitetty {d}', lahdeArviot: 'Arviot Googlesta. Aukioloajat Googlesta ja paikkojen omilta sivuilta, päivitetty {d}',
    aukiTanaan: 'Auki tänään', osoite: 'Osoite', reitti: 'Reittiohjeet',
    kartalta: 'Etsi kartalta', myohaisin: 'Myöhäisin baari auki', tarkistaPaikasta: 'Tarkista paikasta', jokaPaiva: 'Joka päivä', keikkailtoina: 'Keikkailtoina, ovet klo 21.00',
  },
  de: {
    avaaValikko: 'Menü öffnen', suljeValikko: 'Menü schließen',
    ilta: 'Heute Abend geöffnet', ohje: 'Wählen Sie einen Ort und verschieben Sie die Uhrzeit. So sehen Sie, was dann geöffnet hat.', paikkakunta: 'Ort', kello: 'Uhrzeit', nyt: 'Jetzt',
    aukiNyt: 'Jetzt geöffnet', auki: 'Geöffnet', kiinni: 'Geschlossen', kiinniTanaan: 'Heute geschlossen', tavallisesti: 'Normalerweise {a}',
    pyha: 'Feiertag, bitte Öffnungszeiten prüfen', tarkista: 'Öffnungszeiten bitte im Lokal erfragen',
    lahde: 'Öffnungszeiten laut Google und den Lokalen, Stand {d}', lahdeArviot: 'Bewertungen laut Google. Öffnungszeiten laut Google und den Lokalen, Stand {d}',
    aukiTanaan: 'Heute geöffnet', osoite: 'Adresse', reitti: 'Route',
    kartalta: 'Auf der Karte suchen', myohaisin: 'Am längsten geöffnet', tarkistaPaikasta: 'Im Lokal nachfragen', jokaPaiva: 'Täglich', keikkailtoina: 'An Konzertabenden, Einlass ab 21:00 Uhr',
  },
  ja: {
    avaaValikko: 'メニューを開く', suljeValikko: 'メニューを閉じる',
    ilta: '今夜の営業', ohje: '町を選んで時刻を動かすと、その時間に開いている店がわかります。', paikkakunta: '町', kello: '時刻', nyt: 'いま',
    aukiNyt: 'いま営業中', auki: '営業中', kiinni: '閉店', kiinniTanaan: '本日休業', tavallisesti: '通常{a}',
    pyha: '祝日のため、営業時間をご確認ください', tarkista: '営業時間は店にご確認ください',
    lahde: '営業時間はGoogleと各店の情報、{d}更新', lahdeArviot: '評価はGoogle、営業時間はGoogleと各店の情報、{d}更新',
    aukiTanaan: '本日の営業', osoite: '住所', reitti: 'ルート',
    kartalta: '地図で探す', myohaisin: 'いちばん遅くまで営業', tarkistaPaikasta: '店にご確認ください', jokaPaiva: '毎日', keikkailtoina: 'ライブのある夜、開場21:00',
  },
  es: {
    avaaValikko: 'Abrir menú', suljeValikko: 'Cerrar menú',
    ilta: 'Abierto esta noche', ohje: 'Elija una localidad y mueva la hora para ver qué está abierto en ese momento.', paikkakunta: 'Localidad', kello: 'Hora', nyt: 'Ahora',
    aukiNyt: 'Abierto ahora', auki: 'Abierto', kiinni: 'Cerrado', kiinniTanaan: 'Cerrado hoy', tavallisesti: 'Normalmente {a}',
    pyha: 'Festivo, consulte el horario', tarkista: 'Consulte el horario en el local',
    lahde: 'Horarios de Google y de los locales, actualizados el {d}', lahdeArviot: 'Valoraciones de Google. Horarios de Google y de los locales, actualizados el {d}',
    aukiTanaan: 'Abierto hoy', osoite: 'Dirección', reitti: 'Cómo llegar',
    kartalta: 'Buscar en el mapa', myohaisin: 'Cierra más tarde', tarkistaPaikasta: 'Consulte en el local', jokaPaiva: 'Todos los días', keikkailtoina: 'Noches de concierto, puertas a las 21:00',
  },
  'pt-BR': {
    avaaValikko: 'Abrir menu', suljeValikko: 'Fechar menu',
    ilta: 'Aberto hoje à noite', ohje: 'Escolha uma localidade e mova o horário para ver o que está aberto naquele momento.', paikkakunta: 'Localidade', kello: 'Horário', nyt: 'Agora',
    aukiNyt: 'Aberto agora', auki: 'Aberto', kiinni: 'Fechado', kiinniTanaan: 'Fechado hoje', tavallisesti: 'Normalmente {a}',
    pyha: 'Feriado, confira o horário', tarkista: 'Confirme o horário com o local',
    lahde: 'Horários do Google e dos locais, atualizados em {d}', lahdeArviot: 'Avaliações do Google. Horários do Google e dos locais, atualizados em {d}',
    aukiTanaan: 'Aberto hoje', osoite: 'Endereço', reitti: 'Como chegar',
    kartalta: 'Buscar no mapa', myohaisin: 'Fecha mais tarde', tarkistaPaikasta: 'Confirme com o local', jokaPaiva: 'Todos os dias', keikkailtoina: 'Noites de show, portas às 21:00',
  },
  'zh-CN': {
    avaaValikko: '打开菜单', suljeValikko: '关闭菜单',
    ilta: '今晚营业', ohje: '选择城镇并移动时间，即可查看届时营业的店铺。', paikkakunta: '城镇', kello: '时间', nyt: '现在',
    aukiNyt: '正在营业', auki: '营业中', kiinni: '已打烊', kiinniTanaan: '今日休息', tavallisesti: '通常 {a}',
    pyha: '节假日，请确认营业时间', tarkista: '请向店家确认营业时间',
    lahde: '营业时间来自 Google 和店家，{d}更新', lahdeArviot: '评分来自 Google，营业时间来自 Google 和店家，{d}更新',
    aukiTanaan: '今日营业', osoite: '地址', reitti: '路线',
    kartalta: '在地图上查找', myohaisin: '营业到最晚', tarkistaPaikasta: '请向店家确认', jokaPaiva: '每天', keikkailtoina: '演出之夜，21:00 入场',
  },
  ko: {
    avaaValikko: '메뉴 열기', suljeValikko: '메뉴 닫기',
    ilta: '오늘 밤 영업', ohje: '지역을 고르고 시간을 옮기면 그때 문을 여는 곳이 보입니다.', paikkakunta: '지역', kello: '시각', nyt: '지금',
    aukiNyt: '지금 영업 중', auki: '영업 중', kiinni: '영업 종료', kiinniTanaan: '오늘 휴무', tavallisesti: '평소 {a}',
    pyha: '공휴일, 영업시간을 확인하세요', tarkista: '영업시간은 가게에 확인하세요',
    lahde: '영업시간 출처: Google 및 각 업소, {d} 업데이트', lahdeArviot: '평점 출처: Google. 영업시간 출처: Google 및 각 업소, {d} 업데이트',
    aukiTanaan: '오늘 영업', osoite: '주소', reitti: '길찾기',
    kartalta: '지도에서 찾기', myohaisin: '가장 늦게까지 영업', tarkistaPaikasta: '가게에 확인하세요', jokaPaiva: '매일', keikkailtoina: '공연이 있는 밤, 21:00 입장',
  },
  fr: {
    avaaValikko: 'Ouvrir le menu', suljeValikko: 'Fermer le menu',
    ilta: 'Ouvert ce soir', ohje: 'Choisissez une localité et déplacez l’heure pour voir ce qui est ouvert à ce moment-là.', paikkakunta: 'Localité', kello: 'Heure', nyt: 'Maintenant',
    aukiNyt: 'Ouvert maintenant', auki: 'Ouvert', kiinni: 'Fermé', kiinniTanaan: 'Fermé aujourd’hui', tavallisesti: 'D’habitude {a}',
    pyha: 'Jour férié, vérifiez les horaires', tarkista: 'Vérifiez les horaires auprès de l’établissement',
    lahde: 'Horaires d’après Google et les établissements, mis à jour le {d}', lahdeArviot: 'Notes d’après Google. Horaires d’après Google et les établissements, mis à jour le {d}',
    aukiTanaan: 'Ouvert aujourd’hui', osoite: 'Adresse', reitti: 'Itinéraire',
    kartalta: 'Chercher sur la carte', myohaisin: 'Ferme le plus tard', tarkistaPaikasta: 'À vérifier sur place', jokaPaiva: 'Tous les jours', keikkailtoina: 'Soirs de concert, ouverture des portes à 21 h',
  },
  it: {
    avaaValikko: 'Apri menu', suljeValikko: 'Chiudi menu',
    ilta: 'Aperto stasera', ohje: 'Scelga una località e sposti l’orario per vedere cosa è aperto in quel momento.', paikkakunta: 'Località', kello: 'Orario', nyt: 'Adesso',
    aukiNyt: 'Aperto ora', auki: 'Aperto', kiinni: 'Chiuso', kiinniTanaan: 'Chiuso oggi', tavallisesti: 'Di solito {a}',
    pyha: 'Giorno festivo, verifichi gli orari', tarkista: 'Verifichi gli orari con il locale',
    lahde: 'Orari da Google e dai locali, ultimo aggiornamento {d}', lahdeArviot: 'Valutazioni da Google. Orari da Google e dai locali, ultimo aggiornamento {d}',
    aukiTanaan: 'Aperto oggi', osoite: 'Indirizzo', reitti: 'Indicazioni',
    kartalta: 'Cerca sulla mappa', myohaisin: 'Chiude più tardi', tarkistaPaikasta: 'Verifichi con il locale', jokaPaiva: 'Tutti i giorni', keikkailtoina: 'Sere di concerto, apertura porte alle 21:00',
  },
  nl: {
    avaaValikko: 'Menu openen', suljeValikko: 'Menu sluiten',
    ilta: 'Vanavond open', ohje: 'Kies een plaats en verschuif de tijd om te zien wat er dan open is.', paikkakunta: 'Plaats', kello: 'Tijd', nyt: 'Nu',
    aukiNyt: 'Nu open', auki: 'Open', kiinni: 'Gesloten', kiinniTanaan: 'Vandaag gesloten', tavallisesti: 'Meestal {a}',
    pyha: 'Feestdag, controleer de openingstijden', tarkista: 'Controleer de openingstijden bij de zaak',
    lahde: 'Openingstijden van Google en de zaken zelf, bijgewerkt op {d}', lahdeArviot: 'Beoordelingen van Google. Openingstijden van Google en de zaken zelf, bijgewerkt op {d}',
    aukiTanaan: 'Vandaag open', osoite: 'Adres', reitti: 'Route',
    kartalta: 'Zoek op de kaart', myohaisin: 'Langst open', tarkistaPaikasta: 'Vraag het bij de bar', jokaPaiva: 'Dagelijks', keikkailtoina: 'Concertavonden, deuren open om 21:00',
  },
  sv: {
    avaaValikko: 'Öppna meny', suljeValikko: 'Stäng meny',
    ilta: 'Öppet i kväll', ohje: 'Välj ort och flytta klockan, så ser du vilka ställen som har öppet då.', paikkakunta: 'Ort', kello: 'Klockslag', nyt: 'Nu',
    aukiNyt: 'Öppet nu', auki: 'Öppet', kiinni: 'Stängt', kiinniTanaan: 'Stängt i dag', tavallisesti: 'Vanligtvis {a}',
    pyha: 'Helgdag, kontrollera öppettiderna', tarkista: 'Kontrollera öppettiderna med stället',
    lahde: 'Öppettider från Google och ställena, uppdaterade {d}', lahdeArviot: 'Betyg från Google. Öppettider från Google och ställena, uppdaterade {d}',
    aukiTanaan: 'Öppet i dag', osoite: 'Adress', reitti: 'Vägbeskrivning',
    kartalta: 'Sök på kartan', myohaisin: 'Öppet längst', tarkistaPaikasta: 'Kolla med stället', jokaPaiva: 'Varje dag', keikkailtoina: 'Spelningskvällar, insläpp 21:00',
  },
};

export const uudetTekstit = (lang: Lang): UudetTekstit => UUSI[lang] ?? UUSI.en;
export const useUudet = (): UudetTekstit => uudetTekstit(useLang());

const BCP: Record<Lang, string> = {
  en: 'en-GB', fi: 'fi-FI', de: 'de-DE', ja: 'ja-JP', es: 'es-ES', 'pt-BR': 'pt-BR',
  'zh-CN': 'zh-CN', ko: 'ko-KR', fr: 'fr-FR', it: 'it-IT', nl: 'nl-NL', sv: 'sv-SE',
};
export const kielikoodi = (lang: Lang): string => BCP[lang] ?? 'en-GB';

/** Päivämäärä lukijan muodossa, esimerkiksi 21.12.2026. */
export const paivays = (lang: Lang, iso: string): string =>
  new Date(iso).toLocaleDateString(kielikoodi(lang), { timeZone: 'Europe/Helsinki', day: 'numeric', month: 'numeric', year: 'numeric' });
