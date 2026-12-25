import { useLang, type Lang } from '../i18n/useLang';

/**
 * Uuden ilmeen omat tekstit 12 kielellä: "Auki tänä iltana" -työkalu, paikkakortin rivit ja valikon nappi.
 * {a} = aikaväli, {n} = määrä, {d} = päivämäärä. Suomi ja englanti ovat tiedostossa loput.json, käännökset loput-<kieli>.json.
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
  aukiAina: string;
  tavallisesti: string;
  pyha: string;
  tarkista: string;
  lahde: string;
  lahdeArviot: string;
  aukiTanaan: string;
  osoite: string;
  reitti: string;
}

const UUSI: Record<Lang, UudetTekstit> = {
  en: {
    avaaValikko: 'Open menu', suljeValikko: 'Close menu',
    ilta: 'Open tonight', ohje: 'Pick a town and move the clock to see what is open then.', paikkakunta: 'Town', kello: 'Time', nyt: 'Now',
    aukiNyt: 'Open now', auki: 'Open', kiinni: 'Closed', kiinniTanaan: 'Closed today', aukiAina: 'Open 24 hours', tavallisesti: 'Usually {a}',
    pyha: 'Public holiday, check the hours', tarkista: 'Check the hours with the venue',
    lahde: 'Opening hours from Google, updated {d}', lahdeArviot: 'Opening hours and ratings from Google, updated {d}',
    aukiTanaan: 'Open today', osoite: 'Address', reitti: 'Directions',
  },
  fi: {
    avaaValikko: 'Avaa valikko', suljeValikko: 'Sulje valikko',
    ilta: 'Auki tänä iltana', ohje: 'Valitse paikkakunta ja siirrä kelloa. Näet, mitkä paikat ovat silloin auki.', paikkakunta: 'Paikkakunta', kello: 'Kellonaika', nyt: 'Nyt',
    aukiNyt: 'Auki nyt', auki: 'Auki', kiinni: 'Kiinni', kiinniTanaan: 'Kiinni tänään', aukiAina: 'Auki ympäri vuorokauden', tavallisesti: 'Tavallisesti {a}',
    pyha: 'Juhlapyhä, tarkista aukiolo', tarkista: 'Tarkista aukiolo paikasta',
    lahde: 'Aukioloajat Googlesta, päivitetty {d}', lahdeArviot: 'Aukioloajat ja arviot Googlesta, päivitetty {d}',
    aukiTanaan: 'Auki tänään', osoite: 'Osoite', reitti: 'Reittiohjeet',
  },
  de: {
    avaaValikko: 'Menü öffnen', suljeValikko: 'Menü schließen',
    ilta: 'Heute Abend geöffnet', ohje: 'Wählen Sie einen Ort und verschieben Sie die Uhrzeit. So sehen Sie, was dann geöffnet hat.', paikkakunta: 'Ort', kello: 'Uhrzeit', nyt: 'Jetzt',
    aukiNyt: 'Jetzt geöffnet', auki: 'Geöffnet', kiinni: 'Geschlossen', kiinniTanaan: 'Heute geschlossen', aukiAina: 'Rund um die Uhr geöffnet', tavallisesti: 'Normalerweise {a}',
    pyha: 'Feiertag, bitte Öffnungszeiten prüfen', tarkista: 'Öffnungszeiten bitte im Lokal erfragen',
    lahde: 'Öffnungszeiten laut Google, Stand {d}', lahdeArviot: 'Öffnungszeiten und Bewertungen laut Google, Stand {d}',
    aukiTanaan: 'Heute geöffnet', osoite: 'Adresse', reitti: 'Route',
  },
  ja: {
    avaaValikko: 'メニューを開く', suljeValikko: 'メニューを閉じる',
    ilta: '今夜の営業', ohje: '町を選んで時刻を動かすと、その時間に開いている店がわかります。', paikkakunta: '町', kello: '時刻', nyt: 'いま',
    aukiNyt: 'いま営業中', auki: '営業中', kiinni: '閉店', kiinniTanaan: '本日休業', aukiAina: '24時間営業', tavallisesti: '通常{a}',
    pyha: '祝日のため、営業時間をご確認ください', tarkista: '営業時間は店にご確認ください',
    lahde: '営業時間はGoogleの情報、{d}更新', lahdeArviot: '営業時間と評価はGoogleの情報、{d}更新',
    aukiTanaan: '本日の営業', osoite: '住所', reitti: 'ルート',
  },
  es: {
    avaaValikko: 'Abrir menú', suljeValikko: 'Cerrar menú',
    ilta: 'Abierto esta noche', ohje: 'Elija una localidad y mueva la hora para ver qué está abierto en ese momento.', paikkakunta: 'Localidad', kello: 'Hora', nyt: 'Ahora',
    aukiNyt: 'Abierto ahora', auki: 'Abierto', kiinni: 'Cerrado', kiinniTanaan: 'Cerrado hoy', aukiAina: 'Abierto las 24 horas', tavallisesti: 'Normalmente {a}',
    pyha: 'Festivo, consulte el horario', tarkista: 'Consulte el horario en el local',
    lahde: 'Horarios de Google, actualizados el {d}', lahdeArviot: 'Horarios y valoraciones de Google, actualizados el {d}',
    aukiTanaan: 'Abierto hoy', osoite: 'Dirección', reitti: 'Cómo llegar',
  },
  'pt-BR': {
    avaaValikko: 'Abrir menu', suljeValikko: 'Fechar menu',
    ilta: 'Aberto hoje à noite', ohje: 'Escolha uma localidade e mova o horário para ver o que está aberto naquele momento.', paikkakunta: 'Localidade', kello: 'Horário', nyt: 'Agora',
    aukiNyt: 'Aberto agora', auki: 'Aberto', kiinni: 'Fechado', kiinniTanaan: 'Fechado hoje', aukiAina: 'Aberto 24 horas', tavallisesti: 'Normalmente {a}',
    pyha: 'Feriado, confira o horário', tarkista: 'Confirme o horário com o local',
    lahde: 'Horários do Google, atualizados em {d}', lahdeArviot: 'Horários e avaliações do Google, atualizados em {d}',
    aukiTanaan: 'Aberto hoje', osoite: 'Endereço', reitti: 'Como chegar',
  },
  'zh-CN': {
    avaaValikko: '打开菜单', suljeValikko: '关闭菜单',
    ilta: '今晚营业', ohje: '选择城镇并移动时间，即可查看届时营业的店铺。', paikkakunta: '城镇', kello: '时间', nyt: '现在',
    aukiNyt: '正在营业', auki: '营业中', kiinni: '已打烊', kiinniTanaan: '今日休息', aukiAina: '24小时营业', tavallisesti: '通常 {a}',
    pyha: '节假日，请确认营业时间', tarkista: '请向店家确认营业时间',
    lahde: '营业时间来自 Google，{d}更新', lahdeArviot: '营业时间和评分来自 Google，{d}更新',
    aukiTanaan: '今日营业', osoite: '地址', reitti: '路线',
  },
  ko: {
    avaaValikko: '메뉴 열기', suljeValikko: '메뉴 닫기',
    ilta: '오늘 밤 영업', ohje: '지역을 고르고 시간을 옮기면 그때 문을 여는 곳이 보입니다.', paikkakunta: '지역', kello: '시각', nyt: '지금',
    aukiNyt: '지금 영업 중', auki: '영업 중', kiinni: '영업 종료', kiinniTanaan: '오늘 휴무', aukiAina: '24시간 영업', tavallisesti: '평소 {a}',
    pyha: '공휴일, 영업시간을 확인하세요', tarkista: '영업시간은 가게에 확인하세요',
    lahde: '영업시간 출처: Google, {d} 업데이트', lahdeArviot: '영업시간 및 평점 출처: Google, {d} 업데이트',
    aukiTanaan: '오늘 영업', osoite: '주소', reitti: '길찾기',
  },
  fr: {
    avaaValikko: 'Ouvrir le menu', suljeValikko: 'Fermer le menu',
    ilta: 'Ouvert ce soir', ohje: 'Choisissez une localité et déplacez l’heure pour voir ce qui est ouvert à ce moment-là.', paikkakunta: 'Localité', kello: 'Heure', nyt: 'Maintenant',
    aukiNyt: 'Ouvert maintenant', auki: 'Ouvert', kiinni: 'Fermé', kiinniTanaan: 'Fermé aujourd’hui', aukiAina: 'Ouvert jour et nuit', tavallisesti: 'D’habitude {a}',
    pyha: 'Jour férié, vérifiez les horaires', tarkista: 'Vérifiez les horaires auprès de l’établissement',
    lahde: 'Horaires d’après Google, mis à jour le {d}', lahdeArviot: 'Horaires et notes d’après Google, mis à jour le {d}',
    aukiTanaan: 'Ouvert aujourd’hui', osoite: 'Adresse', reitti: 'Itinéraire',
  },
  it: {
    avaaValikko: 'Apri menu', suljeValikko: 'Chiudi menu',
    ilta: 'Aperto stasera', ohje: 'Scelga una località e sposti l’orario per vedere cosa è aperto in quel momento.', paikkakunta: 'Località', kello: 'Orario', nyt: 'Adesso',
    aukiNyt: 'Aperto ora', auki: 'Aperto', kiinni: 'Chiuso', kiinniTanaan: 'Chiuso oggi', aukiAina: 'Aperto 24 ore', tavallisesti: 'Di solito {a}',
    pyha: 'Giorno festivo, verifichi gli orari', tarkista: 'Verifichi gli orari con il locale',
    lahde: 'Orari da Google, ultimo aggiornamento {d}', lahdeArviot: 'Orari e valutazioni da Google, ultimo aggiornamento {d}',
    aukiTanaan: 'Aperto oggi', osoite: 'Indirizzo', reitti: 'Indicazioni',
  },
  nl: {
    avaaValikko: 'Menu openen', suljeValikko: 'Menu sluiten',
    ilta: 'Vanavond open', ohje: 'Kies een plaats en verschuif de tijd om te zien wat er dan open is.', paikkakunta: 'Plaats', kello: 'Tijd', nyt: 'Nu',
    aukiNyt: 'Nu open', auki: 'Open', kiinni: 'Gesloten', kiinniTanaan: 'Vandaag gesloten', aukiAina: '24 uur open', tavallisesti: 'Meestal {a}',
    pyha: 'Feestdag, controleer de openingstijden', tarkista: 'Controleer de openingstijden bij de zaak',
    lahde: 'Openingstijden van Google, bijgewerkt op {d}', lahdeArviot: 'Openingstijden en beoordelingen van Google, bijgewerkt op {d}',
    aukiTanaan: 'Vandaag open', osoite: 'Adres', reitti: 'Route',
  },
  sv: {
    avaaValikko: 'Öppna meny', suljeValikko: 'Stäng meny',
    ilta: 'Öppet i kväll', ohje: 'Välj ort och flytta klockan, så ser du vilka ställen som har öppet då.', paikkakunta: 'Ort', kello: 'Klockslag', nyt: 'Nu',
    aukiNyt: 'Öppet nu', auki: 'Öppet', kiinni: 'Stängt', kiinniTanaan: 'Stängt i dag', aukiAina: 'Öppet dygnet runt', tavallisesti: 'Vanligtvis {a}',
    pyha: 'Helgdag, kontrollera öppettiderna', tarkista: 'Kontrollera öppettiderna med stället',
    lahde: 'Öppettider från Google, uppdaterade {d}', lahdeArviot: 'Öppettider och betyg från Google, uppdaterade {d}',
    aukiTanaan: 'Öppet i dag', osoite: 'Adress', reitti: 'Vägbeskrivning',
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
