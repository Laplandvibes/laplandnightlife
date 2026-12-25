import type { Lang } from '../i18n/useLang';
import { COPY } from '../locales/copy';
import { formatDays, labelSep } from './eventDates';

/* Tapahtumakalenterin data + apurit. Irrotettu `pages/Events.tsx`:sta 2026-09-09; sama lähde ajaa
 * etusivun nostot (`upcomingEvents`), joten menneet putoavat pois ilman että kukaan muistaa poistaa niitä.
 *
 * 16.10.2026: kalenteri uudelleen vuosille 2026–2027.
 * - Yksi tapahtuma = yksi rivi, jolla on ISO-päivät ja tekstit kaikilla 12 kielellä (`Record<Lang, Text>`
 *   kaataa buildin, jos kieli puuttuu). Ennen jokainen kieli oli oma rinnakkainen listansa, joka luettiin
 *   indeksillä EN-listaa vasten; nyt kuukausilohkot johdetaan samasta rivistä kaikille kielille.
 * - Päivämäärä muotoillaan kielelle `formatDays`illa, ei kirjoiteta käsin 12 kertaa.
 * - Päivä vain järjestäjän omalta sivulta (lähde ja lukupäivä rivin kommentissa). Tapahtuma, jonka seuraavaa
 *   päivää järjestäjä ei ole julkaissut, on `PENDING`-listassa edellisen kerran päivällä, ei arvattuna
 *   kuukautena.
 * - Pois: "Sami Week / Sámi Soveeknaki" (tapahtumaa ei ole), "Peak Levi Concert Weeks" (ei lähdettä),
 *   SnowCastle (lumilinnaa ei rakenneta; Winter Park ei ole tapahtuma), "Christmas in Rovaniemi" (ei
 *   järjestäjää eikä päivää), Air Guitarin kesäkuun Oulun karsinta (ei ole olemassa).
 * Lähdemuistiinpanot: side-session-notes/…/nightlife-tapahtumat-2027-{kevat,syksy}.md. */

type Text = { name: string; city: string; body: string };
type MonthKey = keyof typeof COPY.en.events.months;
const MONTH_KEYS: MonthKey[] = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const LANGS: Lang[] = ['en', 'fi', 'de', 'ja', 'es', 'pt-BR', 'zh-CN', 'ko', 'fr', 'it', 'nl', 'sv'];

type CalendarEvent = {
  /** Pysyvä tunniste (kuvakartta, kesäsivu). Ei käänny. */
  id: string;
  /** Ensimmäinen ja viimeinen päivä, ISO. `end` puuttuu = yksipäiväinen. */
  start: string;
  end?: string;
  t: Record<Lang, Text>;
};

/** Palaava tapahtuma, jonka seuraavaa päivää järjestäjä ei ole vielä julkaissut. */
type PendingEvent = { id: string; lastStart: string; lastEnd?: string; t: Record<Lang, Omit<Text, 'body'>> };

const CALENDAR: CalendarEvent[] = [
  // jutajaiset.nuorisoseurat.fi: "Jutajaiset järjestetään 53:n kerran 22.-25.10.2026"; ohjelma: pe 23.10.
  // "Konsertti Pakkasfolk klo 18.00-21.00 … pelimannitanssit" (luettu 16.10.2026).
  { id: 'jutajaiset', start: '2026-10-22', end: '2026-10-25', t: {
    en: { name: 'Jutajaiset Folk Festival', city: 'Rovaniemi', body: "A folk music festival. There are workshops by day, and on Friday evening people dance to fiddlers." },
    fi: { name: 'Jutajaiset-folkfestivaali', city: 'Rovaniemi', body: 'Kansanmusiikin festivaali. Päivällä on kursseja, ja perjantai-iltana tanssitaan pelimannien tahdissa.' },
    de: { name: 'Jutajaiset Folkfestival', city: 'Rovaniemi', body: 'Ein Festival für Volksmusik. Tagsüber gibt es Kurse, und am Freitagabend spielen Volksmusiker zum Tanz auf.' },
    ja: { name: 'Jutajaisetフォーク・フェスティバル', city: 'ロヴァニエミ', body: 'フォークミュージックのフェスティバルです。昼はワークショップがあり、金曜の夜はフィドル奏者の演奏に合わせて踊ります。' },
    es: { name: 'Festival de folk Jutajaiset', city: 'Rovaniemi', body: 'Festival de música folk. De día hay talleres, y el viernes por la noche se baila al son de los músicos tradicionales.' },
    'pt-BR': { name: 'Festival de folk Jutajaiset', city: 'Rovaniemi', body: 'Festival de música folk. De dia há oficinas, e na sexta-feira à noite se dança ao som de músicos tradicionais.' },
    'zh-CN': { name: 'Jutajaiset 民谣节', city: '罗瓦涅米', body: '民间音乐节。白天有工作坊，周五晚上大家随着民间提琴手的演奏跳舞。' },
    ko: { name: 'Jutajaiset 포크 페스티벌', city: '로바니에미', body: '민속 음악 페스티벌입니다. 낮에는 강좌가 열리고, 금요일 저녁에는 민속 악사들의 연주에 맞춰 춤을 춥니다.' },
    fr: { name: 'Festival folk Jutajaiset', city: 'Rovaniemi', body: "Un festival de musique traditionnelle. Il y a des ateliers en journée, et le vendredi soir on danse au son des violoneux." },
    it: { name: 'Festival folk Jutajaiset', city: 'Rovaniemi', body: 'Festival di musica folk. Di giorno ci sono corsi, e il venerdì sera si balla al ritmo dei musicisti tradizionali.' },
    nl: { name: 'Folkfestival Jutajaiset', city: 'Rovaniemi', body: 'Een festival voor volksmuziek. Overdag zijn er workshops en op vrijdagavond wordt er gedanst op de muziek van volksmuzikanten.' },
    sv: { name: 'Folkfestivalen Jutajaiset', city: 'Rovaniemi', body: 'En folkmusikfestival. På dagen hålls kurser, och på fredagskvällen dansar man till spelmansmusik.' },
  } },
  // levi.fi + FIS: "14–15 November 2026", 2xSL. hulluporo.fi: "Apulanta 13.11.2026", "Steve 'n' Seagulls 14.11.2026" (16.10.2026).
  { id: 'levi-fis', start: '2026-11-14', end: '2026-11-15', t: {
    en: { name: 'Levi FIS Alpine Ski World Cup', city: 'Levi', body: "The Alpine slalom World Cup in November. Hullu Poro Areena has gigs the same weekend." },
    fi: { name: 'Levin FIS-alppihiihdon maailmancup', city: 'Levi', body: "Alppihiihdon pujottelun maailmancup marraskuussa. Samana viikonloppuna Hullu Poro Areenalla on keikkoja." },
    de: { name: 'FIS Ski-Weltcup alpin in Levi', city: 'Levi', body: "Weltcup im alpinen Slalom im November. Am selben Wochenende gibt es Konzerte in der Hullu Poro Areena." },
    ja: { name: 'FISアルペンスキー・ワールドカップ（レヴィ）', city: 'レヴィ', body: "アルペンスキー回転のワールドカップが11月に開かれます。同じ週末、Hullu Poro Areenaではライブがあります。" },
    es: { name: 'Copa del Mundo FIS de esquí alpino en Levi', city: 'Levi', body: "Eslalon de la Copa del Mundo de esquí alpino, en noviembre. Ese mismo fin de semana hay conciertos en Hullu Poro Areena." },
    'pt-BR': { name: 'Copa do Mundo FIS de esqui alpino em Levi', city: 'Levi', body: "Etapa de slalom da Copa do Mundo de esqui alpino, em novembro. No mesmo fim de semana há shows na Hullu Poro Areena." },
    'zh-CN': { name: '莱维 FIS 高山滑雪世界杯', city: '莱维', body: "高山滑雪回转世界杯在 11 月举行。同一个周末，Hullu Poro Areena 有演出。" },
    ko: { name: '레비 FIS 알파인 스키 월드컵', city: '레비', body: "알파인 스키 회전 종목 월드컵이 11월에 열립니다. 같은 주말에 Hullu Poro Areena에서 공연이 있습니다." },
    fr: { name: 'Coupe du monde FIS de ski alpin à Levi', city: 'Levi', body: "Coupe du monde de slalom en ski alpin, en novembre. Le même week-end, il y a des concerts au Hullu Poro Areena." },
    it: { name: 'Coppa del Mondo FIS di sci alpino a Levi', city: 'Levi', body: "Lo slalom della Coppa del Mondo di sci alpino, a novembre. Lo stesso fine settimana ci sono concerti alla Hullu Poro Areena." },
    nl: { name: 'FIS-wereldbeker alpineskiën in Levi', city: 'Levi', body: "De wereldbeker slalom bij het alpineskiën, in november. In hetzelfde weekend zijn er concerten in Hullu Poro Areena." },
    sv: { name: 'FIS-världscupen i alpint i Levi', city: 'Levi', body: "Alpina världscupen i slalom i november. Samma helg är det spelningar på Hullu Poro Areena." },
  } },
  // laplandnorth.fi (alueen matkailusivu): "Saariselkä Christmas Festival", "21.11.2026", "10:00 - 23:00",
  // "Saariselän tori", järjestäjä "Inarin kunta", "Ailu Valle will perform at the anniversary year's closing event" (16.10.2026).
  { id: 'saariselka-christmas', start: '2026-11-21', t: {
    en: { name: 'Saariselkä Christmas Festival', city: 'Saariselkä', body: "Inari municipality closes its 150th anniversary year on the Saariselkä square, from 10:00 to 23:00, with Ailu Valle performing." },
    fi: { name: 'Saariselän joulufestivaali', city: 'Saariselkä', body: 'Inarin kunta päättää 150-vuotisjuhlavuotensa Saariselän torilla klo 10⁠–⁠23, ja esiintymässä on Ailu Valle.' },
    de: { name: 'Weihnachtsfestival Saariselkä', city: 'Saariselkä', body: 'Die Gemeinde Inari beschließt ihr 150-jähriges Jubiläumsjahr auf dem Marktplatz von Saariselkä, von 10:00 bis 23:00 Uhr, mit einem Auftritt von Ailu Valle.' },
    ja: { name: 'サーリセルカ・クリスマスフェスティバル', city: 'サーリセルカ', body: 'イナリ自治体の150周年の締めくくりとして、サーリセルカの広場で10:00〜23:00に開催。Ailu Valleが出演します。' },
    es: { name: 'Festival de Navidad de Saariselkä', city: 'Saariselkä', body: 'El municipio de Inari cierra su año del 150.º aniversario en la plaza de Saariselkä, de 10:00 a 23:00, con actuación de Ailu Valle.' },
    'pt-BR': { name: 'Festival de Natal de Saariselkä', city: 'Saariselkä', body: 'O município de Inari encerra o ano do seu 150º aniversário na praça de Saariselkä, das 10:00 às 23:00, com show de Ailu Valle.' },
    'zh-CN': { name: 'Saariselkä 圣诞庆典', city: 'Saariselkä', body: '伊纳里市在 Saariselkä 广场为建市 150 周年画上句号，10:00 至 23:00，Ailu Valle 登台演出。' },
    ko: { name: '사리셀카 크리스마스 페스티벌', city: '사리셀카', body: '이나리 지자체가 150주년 기념의 해를 사리셀카 광장에서 마무리합니다. 10:00⁠–⁠23:00, Ailu Valle가 공연합니다.' },
    fr: { name: 'Festival de Noël de Saariselkä', city: 'Saariselkä', body: "La commune d'Inari clôt l'année de ses 150 ans sur la place de Saariselkä, de 10 h à 23 h, avec un concert d'Ailu Valle." },
    it: { name: 'Festival di Natale di Saariselkä', city: 'Saariselkä', body: 'Il comune di Inari chiude il suo anno del 150º anniversario sulla piazza di Saariselkä, dalle 10:00 alle 23:00, con Ailu Valle sul palco.' },
    nl: { name: 'Kerstfestival Saariselkä', city: 'Saariselkä', body: 'De gemeente Inari sluit haar 150-jarige jubileumjaar af op het plein van Saariselkä, van 10:00 tot 23:00, met een optreden van Ailu Valle.' },
    sv: { name: 'Julfestivalen i Saariselkä', city: 'Saariselkä', body: 'Inari kommun avslutar sitt 150-årsjubileum på torget i Saariselkä, 10:00⁠–⁠23:00, och Ailu Valle uppträder.' },
  } },
  // rukanordic.com: "Ruka Nordic - 27.-29.11.2026", "juhlii 25-vuotista taivaltaan"; aikataulu pe 18:15, la 17:30;
  // "Alueella on useita anniskelupisteitä" (16.10.2026).
  { id: 'ruka-nordic', start: '2026-11-27', end: '2026-11-29', t: {
    en: { name: 'Ruka Nordic World Cup opening', city: 'Ruka', body: 'The World Cup in cross-country, Nordic combined and ski jumping starts in Ruka. Ski jumping goes on into the evening, and alcohol is served at the stadium.' },
    fi: { name: 'Ruka Nordic, maailmancupin avaus', city: 'Ruka', body: 'Maastohiihdon, yhdistetyn ja mäkihypyn maailmancup alkaa Rukalta. Mäkihyppy jatkuu iltaan, ja stadionilla on anniskelua.' },
    de: { name: 'Ruka Nordic, Weltcup-Auftakt', city: 'Ruka', body: 'Der Weltcup im Skilanglauf, in der Nordischen Kombination und im Skispringen beginnt in Ruka. Das Skispringen dauert bis in den Abend, und im Stadion wird Alkohol ausgeschenkt.' },
    ja: { name: 'ルカ・ノルディック（ワールドカップ開幕戦）', city: 'ルカ', body: 'クロスカントリー、ノルディック複合、スキージャンプのワールドカップがルカで開幕します。ジャンプは夜まで続き、スタジアムではお酒も販売されます。' },
    es: { name: 'Ruka Nordic, apertura de la Copa del Mundo', city: 'Ruka', body: 'La Copa del Mundo de esquí de fondo, combinada nórdica y saltos de esquí empieza en Ruka. Los saltos siguen hasta la noche, y en el estadio se vende alcohol.' },
    'pt-BR': { name: 'Ruka Nordic, abertura da Copa do Mundo', city: 'Ruka', body: 'A Copa do Mundo de esqui cross-country, combinado nórdico e salto de esqui começa em Ruka. Os saltos seguem até a noite, e há venda de bebidas alcoólicas no estádio.' },
    'zh-CN': { name: '鲁卡北欧滑雪世界杯揭幕战', city: '鲁卡', body: '越野滑雪、北欧两项和跳台滑雪世界杯在鲁卡揭幕。跳台滑雪一直比到晚上，体育场内售酒。' },
    ko: { name: '루카 노르딕 월드컵 개막전', city: '루카', body: '크로스컨트리 스키, 노르딕 복합, 스키 점프 월드컵이 루카에서 시작됩니다. 스키 점프는 저녁까지 이어지고, 경기장에서 술을 판매합니다.' },
    fr: { name: "Ruka Nordic, ouverture de la Coupe du monde", city: 'Ruka', body: "La Coupe du monde de ski de fond, de combiné nordique et de saut à ski commence à Ruka. Le saut à ski se poursuit en soirée, et de l’alcool est servi au stade." },
    it: { name: 'Ruka Nordic, apertura della Coppa del Mondo', city: 'Ruka', body: "La Coppa del Mondo di sci di fondo, combinata nordica e salto con gli sci inizia a Ruka. Le gare di salto continuano fino a sera, e nello stadio si vendono alcolici." },
    nl: { name: 'Ruka Nordic, opening van de wereldbeker', city: 'Ruka', body: 'De wereldbeker langlaufen, noordse combinatie en schansspringen begint in Ruka. Het schansspringen gaat door tot in de avond en in het stadion wordt alcohol geschonken.' },
    sv: { name: 'Ruka Nordic, världscuppremiär', city: 'Ruka', body: 'Världscupen i längdskidor, nordisk kombination och backhoppning börjar i Ruka. Backhoppningen håller på in på kvällen, och på stadion serveras alkohol.' },
  } },
  // Luettu 23.12.2026: levi.fi/tapahtumat/uusi-vuosi-2026 (ilotulitus klo 24 eturinteillä), rovaniemi.fi 17.12.2026
  // (ilotulitus klo 24, katselu Pohjanhovin rannassa), kemi.fi/tapahtumat/uusivuosi2026 (klo 21 Sisäsatama),
  // laplandnorth.fi (Saariselkä klo 20). Vuosittain uusi tarkistus 17.–23.12.
  { id: 'new-year', start: '2026-12-31', t: {
    en: { name: "New Year's Eve fireworks", city: 'Levi and Rovaniemi', body: 'Levi\'s fireworks go up at midnight on the Front Slopes, and the City of Rovaniemi fires its display at midnight by the Kemijoki river. Saariselkä has its fireworks at 20:00 and Kemi at 21:00.' },
    fi: { name: 'Uudenvuoden ilotulitukset', city: 'Levi ja Rovaniemi', body: 'Levin ilotulitus ammutaan keskiyöllä eturinteillä ja Rovaniemen kaupungin ilotulitus keskiyöllä Kemijoen rannassa. Saariselällä raketit nähdään jo klo 20.00 ja Kemissä klo 21.00.' },
    de: { name: 'Silvester-Feuerwerk', city: 'Levi und Rovaniemi', body: 'In Levi steigt das Feuerwerk um Mitternacht an den Front Slopes, in Rovaniemi um Mitternacht am Fluss Kemijoki. In Saariselkä beginnt es schon um 20:00 Uhr, in Kemi um 21:00 Uhr.' },
    ja: { name: '大晦日の花火', city: 'レヴィ、ロヴァニエミ', body: 'レヴィの花火は深夜0時にFront Slopes（正面ゲレンデ）で、ロヴァニエミ市の花火も深夜0時にケミ川の岸辺で上がります。サーリセルカは20:00、ケミは21:00と早めです。' },
    es: { name: 'Fuegos artificiales de Año Nuevo', city: 'Levi y Rovaniemi', body: 'En Levi los fuegos se lanzan a medianoche en las Front Slopes, y en Rovaniemi a medianoche junto al río Kemijoki. En Saariselkä son ya a las 20:00 y en Kemi a las 21:00.' },
    'pt-BR': { name: 'Fogos de Ano-Novo', city: 'Levi e Rovaniemi', body: 'Em Levi a queima de fogos é à meia-noite nas Front Slopes, e em Rovaniemi, à meia-noite na beira do rio Kemijoki. Em Saariselkä é já às 20:00 e em Kemi às 21:00.' },
    'zh-CN': { name: '跨年烟花', city: '莱维、罗瓦涅米', body: '莱维的烟花午夜在 Front Slopes（正面雪坡）燃放，罗瓦涅米市的烟花午夜在凯米河畔燃放。萨利色尔卡 20:00 就有烟花，凯米是 21:00。' },
    ko: { name: '새해 전야 불꽃놀이', city: '레비, 로바니에미', body: '레비의 불꽃놀이는 자정에 Front Slopes(정면 슬로프)에서, 로바니에미시의 불꽃놀이는 자정에 케미강 강변에서 열립니다. 사리셀카는 20:00, 케미는 21:00로 더 이릅니다.' },
    fr: { name: "Feux d'artifice du Nouvel An", city: 'Levi et Rovaniemi', body: 'À Levi, le feu d\'artifice est tiré à minuit sur les Front Slopes, et à Rovaniemi à minuit au bord du Kemijoki. À Saariselkä, il commence dès 20 h et à Kemi à 21 h.' },
    it: { name: "Fuochi d'artificio di Capodanno", city: 'Levi e Rovaniemi', body: 'A Levi i fuochi partono a mezzanotte sulle Front Slopes, a Rovaniemi a mezzanotte sulla riva del fiume Kemijoki. A Saariselkä sono già alle 20:00 e a Kemi alle 21:00.' },
    nl: { name: 'Oudejaarsvuurwerk', city: 'Levi en Rovaniemi', body: 'Het vuurwerk van Levi gaat om middernacht af op de Front Slopes, dat van de stad Rovaniemi om middernacht aan de rivier de Kemijoki. In Saariselkä begint het al om 20:00 en in Kemi om 21:00.' },
    sv: { name: 'Nyårsfyrverkerier', city: 'Levi och Rovaniemi', body: 'Levis fyrverkeri skjuts upp vid midnatt på Front Slopes, och Rovaniemi stads fyrverkeri vid midnatt vid älven Kemijoki. I Saariselkä är det redan 20:00 och i Kemi 21:00.' },
  } },
  // skabmagovat.fi: "Inari, Aanaar, Finland 28.1.-31.1.2027"; paikat Siida, Sajos, Lumiteatteri; 2026 Skábmaklubba
  // K-18 pe ja la Sajoksessa (16.10.2026).
  { id: 'skabmagovat', start: '2027-01-28', end: '2027-01-31', t: {
    en: { name: 'Skábmagovat Indigenous Film Festival', city: 'Inari', body: 'Films by indigenous peoples at Siida, Sajos and an outdoor snow theatre.' },
    fi: { name: 'Alkuperäiskansojen elokuvafestivaali Skábmagovat', city: 'Inari', body: 'Alkuperäiskansojen elokuvia Siidassa, Sajoksessa ja ulkona lumiteatterissa.' },
    de: { name: 'Skábmagovat: Indigenes Filmfestival', city: 'Inari', body: 'Filme indigener Völker im Siida, im Sajos und draußen in einem Theater aus Schnee.' },
    ja: { name: 'Skábmagovat先住民映画祭', city: 'イナリ', body: '先住民の映画を、Siida、Sajos、屋外の雪の劇場で上映します。' },
    es: { name: 'Festival de cine indígena Skábmagovat', city: 'Inari', body: 'Películas de pueblos indígenas en Siida, en Sajos y al aire libre en un teatro de nieve.' },
    'pt-BR': { name: 'Festival de cinema indígena Skábmagovat', city: 'Inari', body: 'Filmes de povos indígenas no Siida, no Sajos e em um teatro de neve ao ar livre.' },
    'zh-CN': { name: 'Skábmagovat 原住民电影节', city: '伊纳里', body: '在 Siida、Sajos 和户外雪剧场放映原住民电影。' },
    ko: { name: 'Skábmagovat 원주민 영화제', city: '이나리', body: 'Siida와 Sajos, 야외 눈 극장에서 원주민 영화를 상영합니다.' },
    fr: { name: 'Festival du film autochtone Skábmagovat', city: 'Inari', body: "Des films de peuples autochtones au Siida, au Sajos et dehors, dans un théâtre de neige." },
    it: { name: 'Skábmagovat, festival del cinema indigeno', city: 'Inari', body: "Film di popoli indigeni al Siida, al Sajos e all'aperto in un teatro di neve." },
    nl: { name: 'Skábmagovat, festival voor inheemse film', city: 'Inari', body: 'Films van inheemse volken in Siida, in Sajos en buiten in een sneeuwtheater.' },
    sv: { name: 'Skábmagovat, urfolksfilmfestival', city: 'Inari', body: 'Urfolksfilmer på Siida, i Sajos och utomhus på en snöteater.' },
  } },
  // arcticrally.fi: "62. Arctic Lapland Rally 28.-30.1.2027"; reittisivun luonnosaikataulu: to 28.1. klo 19 seremoniallinen
  // lähtö ja la 30.1. podium Lordin aukiolla (16.10.2026).
  { id: 'arctic-rally', start: '2027-01-28', end: '2027-01-30', t: {
    en: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "A round of the Finnish Rally Championship. The start is on Thursday evening and the prizes on Saturday evening, both on Lordi's Square in Rovaniemi." },
    fi: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: 'Rallin SM-osakilpailu. Lähtö on torstai-iltana ja palkintojenjako lauantai-iltana Lordin aukiolla Rovaniemellä.' },
    de: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: 'Ein Lauf der finnischen Rallye-Meisterschaft. Der Start am Donnerstagabend und die Siegerehrung am Samstagabend sind beide auf dem Lordi-Platz in Rovaniemi.' },
    ja: { name: 'Arctic Lapland Rally', city: 'ロヴァニエミ', body: "フィンランド・ラリー選手権の一戦です。木曜の夜のスタートも、土曜の夜の表彰式も、ロヴァニエミのLordi's Squareで行われます。" },
    es: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "Una prueba del Campeonato de Finlandia de rally. La salida es el jueves por la tarde y la entrega de premios, el sábado por la tarde, ambas en la plaza Lordi's Square de Rovaniemi." },
    'pt-BR': { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "Etapa do Campeonato Finlandês de Rali. A largada é na quinta-feira à noite e a premiação, no sábado à noite, as duas na Lordi's Square, em Rovaniemi." },
    'zh-CN': { name: 'Arctic Lapland Rally', city: '罗瓦涅米', body: "芬兰拉力锦标赛的一站。周四晚上的发车和周六晚上的颁奖都在罗瓦涅米的 Lordi's Square 举行。" },
    ko: { name: 'Arctic Lapland Rally', city: '로바니에미', body: "핀란드 랠리 선수권의 한 라운드입니다. 출발은 목요일 저녁, 시상식은 토요일 저녁이며 둘 다 로바니에미의 Lordi's Square에서 열립니다." },
    fr: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: 'Une manche du championnat de Finlande des rallyes. Le départ du jeudi soir et la remise des prix du samedi soir ont lieu sur la place Lordi, à Rovaniemi.' },
    it: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "Una prova del campionato finlandese di rally. La partenza è giovedì sera e la premiazione sabato sera, entrambe nella piazza Lordi's Square di Rovaniemi." },
    nl: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "Een ronde van het Finse rallykampioenschap. De start is op donderdagavond en de prijsuitreiking op zaterdagavond, allebei op Lordi's Square in Rovaniemi." },
    sv: { name: 'Arctic Lapland Rally', city: 'Rovaniemi', body: "En deltävling i finska mästerskapet i rally. Starten går på torsdagskvällen och prisutdelningen hålls på lördagskvällen, båda på Lordi's Square i Rovaniemi." },
  } },
  // almanakka.helsinki.fi liputuspäivät 2027: "6.2. Saamelaisten kansallispäivä"; sajos.fi: "Saamelaisten kansallispäivä
  // Sajoksessa 6.2.2026" + koko perheen konsertti 7.2.2026. Vuoden 2027 ohjelmaa ei vielä julkaistu (16.10.2026).
  { id: 'sami-day', start: '2027-02-06', t: {
    en: { name: 'Sámi National Day', city: 'Inari', body: 'The Sámi flag is raised across Finland. In Inari people celebrate at Sajos, the Sámi cultural centre.' },
    fi: { name: 'Saamelaisten kansallispäivä', city: 'Inari', body: 'Saamelaisten lippu nostetaan salkoihin eri puolilla Suomea. Inarissa juhlitaan saamelaiskulttuurikeskus Sajoksessa.' },
    de: { name: 'Nationalfeiertag der Samen', city: 'Inari', body: 'In ganz Finnland wird die Flagge der Samen gehisst. In Inari wird im samischen Kulturzentrum Sajos gefeiert.' },
    ja: { name: 'サーミ・ナショナルデー', city: 'イナリ', body: 'フィンランド各地でサーミの旗が掲げられます。イナリでは、サーミ文化センターSajosでお祝いします。' },
    es: { name: 'Día Nacional Sami', city: 'Inari', body: 'La bandera sami se iza en distintos lugares de Finlandia. En Inari se celebra en Sajos, el centro cultural sami.' },
    'pt-BR': { name: 'Dia Nacional Sámi', city: 'Inari', body: 'A bandeira sámi é hasteada em toda a Finlândia. Em Inari, a festa é no Sajos, o centro cultural sámi.' },
    'zh-CN': { name: '萨米民族日', city: '伊纳里', body: '芬兰各地升起萨米旗。在伊纳里，人们在萨米文化中心 Sajos 庆祝。' },
    ko: { name: '사미 민족의 날', city: '이나리', body: '핀란드 곳곳에서 사미 깃발을 올립니다. 이나리에서는 사미 문화 센터 Sajos에서 기념행사가 열립니다.' },
    fr: { name: 'Fête nationale sámi', city: 'Inari', body: 'Le drapeau sámi est hissé un peu partout en Finlande. À Inari, la fête a lieu au Sajos, le centre culturel sámi.' },
    it: { name: 'Giornata nazionale sámi', city: 'Inari', body: 'La bandiera sámi viene issata in diverse parti della Finlandia. A Inari si festeggia al Sajos, il centro culturale sámi.' },
    nl: { name: 'Samische nationale feestdag', city: 'Inari', body: 'In heel Finland wordt de Samische vlag gehesen. In Inari is het feest in het Samische cultuurcentrum Sajos.' },
    sv: { name: 'Samernas nationaldag', city: 'Inari', body: 'Samernas flagga hissas på olika håll i Finland. I Inari firar man i det samiska kulturcentret Sajos.' },
  } },
  // porokilpailijat.fi: "ROVANIEMI 27.2.-28.2.2027 Järjestäjä: Lions Club Rovaniemi / Ounasvaara ry" (16.10.2026).
  { id: 'porocup-rovaniemi', start: '2027-02-27', end: '2027-02-28', t: {
    en: { name: 'Reindeer racing in Rovaniemi', city: 'Rovaniemi', body: 'A round of the reindeer racing series in Rovaniemi. The races are held during the day.' },
    fi: { name: 'Rovaniemen porokilpailut', city: 'Rovaniemi', body: 'Porokilpailujen osakilpailu Rovaniemellä. Kisat ajetaan päivällä.' },
    de: { name: 'Rentierrennen in Rovaniemi', city: 'Rovaniemi', body: 'Ein Lauf der Rentierrennen-Serie in Rovaniemi. Die Rennen finden tagsüber statt.' },
    ja: { name: 'ロヴァニエミのトナカイレース', city: 'ロヴァニエミ', body: 'トナカイレースのシリーズ戦がロヴァニエミで開かれます。レースは昼間に行われます。' },
    es: { name: 'Carreras de renos en Rovaniemi', city: 'Rovaniemi', body: 'Una prueba de la copa de carreras de renos, en Rovaniemi. Las carreras son de día.' },
    'pt-BR': { name: 'Corridas de renas em Rovaniemi', city: 'Rovaniemi', body: 'Etapa do circuito de corridas de renas em Rovaniemi. As corridas são durante o dia.' },
    'zh-CN': { name: '罗瓦涅米驯鹿赛', city: '罗瓦涅米', body: '驯鹿赛系列赛的罗瓦涅米站。比赛在白天进行。' },
    ko: { name: '로바니에미 순록 경주', city: '로바니에미', body: '로바니에미에서 열리는 순록 경주 시리즈의 한 대회입니다. 경주는 낮에 열립니다.' },
    fr: { name: 'Courses de rennes à Rovaniemi', city: 'Rovaniemi', body: 'Une manche de la série de courses de rennes, à Rovaniemi. Les courses ont lieu en journée.' },
    it: { name: 'Corse di renne a Rovaniemi', city: 'Rovaniemi', body: 'Una tappa della coppa di corse di renne, a Rovaniemi. Le corse si tengono di giorno.' },
    nl: { name: 'Rendierraces in Rovaniemi', city: 'Rovaniemi', body: 'Een ronde van de rendierraces, in Rovaniemi. Er wordt overdag geracet.' },
    sv: { name: 'Renkapplöpning i Rovaniemi', city: 'Rovaniemi', body: 'En deltävling i renkapplöpning i Rovaniemi. Loppen körs på dagen.' },
  } },
  // omj.fi: "Festivaali järjestetään uudelleen 15.–25.3.2027"; avajaiskonsertti Madetojan salissa (16.10.2026).
  { id: 'oulu-music-festival', start: '2027-03-15', end: '2027-03-25', t: {
    en: { name: 'Oulu Music Festival', city: 'Oulu', body: 'Eleven days of concerts in Oulu. In 2027 the opening concert is at Madetoja Hall.' },
    fi: { name: 'Oulun Musiikkijuhlat', city: 'Oulu', body: 'Yksitoista päivää konsertteja Oulussa. Vuonna 2027 avajaiskonsertti on Madetojan salissa.' },
    de: { name: 'Musikfestspiele Oulu', city: 'Oulu', body: 'Elf Tage Konzerte in Oulu. Das Eröffnungskonzert 2027 ist im Madetoja-Saal.' },
    ja: { name: 'オウル音楽祭', city: 'オウル', body: 'オウルで11日間、コンサートが続きます。2027年のオープニングコンサートはMadetojaホールで開かれます。' },
    es: { name: 'Festival de Música de Oulu', city: 'Oulu', body: 'Once días de conciertos en Oulu. En 2027 el concierto inaugural es en la sala Madetoja.' },
    'pt-BR': { name: 'Festival de Música de Oulu', city: 'Oulu', body: 'Onze dias de concertos em Oulu. Em 2027, o concerto de abertura é na sala Madetoja.' },
    'zh-CN': { name: '奥卢音乐节', city: '奥卢', body: '奥卢连续 11 天举办音乐会。2027 年的开幕音乐会在 Madetoja 音乐厅举行。' },
    ko: { name: '오울루 음악 축제', city: '오울루', body: '오울루에서 11일 동안 콘서트가 열립니다. 2027년 개막 콘서트는 Madetoja 홀에서 열립니다.' },
    fr: { name: "Festival de musique d'Oulu", city: 'Oulu', body: "Onze jours de concerts à Oulu. En 2027, le concert d’ouverture a lieu à la salle Madetoja." },
    it: { name: 'Festival musicale di Oulu', city: 'Oulu', body: "Undici giorni di concerti a Oulu. Nel 2027 il concerto di apertura è nella sala Madetoja." },
    nl: { name: 'Muziekfestival Oulu', city: 'Oulu', body: 'Elf dagen concerten in Oulu. In 2027 is het openingsconcert in de Madetojazaal.' },
    sv: { name: 'Musikfestspelen i Uleåborg', city: 'Uleåborg', body: 'Elva dagar med konserter i Uleåborg. År 2027 hålls invigningskonserten i Madetojasalen.' },
  } },
  // porokilpailijat.fi: "porokuninkuusajot inari 20.-21.3.2027 Järjestäjä: Suomen Porokilpailijat ry"; visitinari.fi: "ajetaan
  // joka kevättalvi Inarijärven jäällä Lomakylä Inarin rannassa" (16.10.2026).
  { id: 'kuninkuusajot', start: '2027-03-20', end: '2027-03-21', t: {
    en: { name: "Reindeer Racing King's Cup (Porokuninkuusajot)", city: 'Inari', body: "Reindeer races on the ice of Lake Inari in spring. Spectators watch from the shore at Lomakylä Inari." },
    fi: { name: 'Porokuninkuusajot', city: 'Inari', body: 'Porokilpailut Inarijärven jäällä keväällä. Katsojat ovat Lomakylä Inarin rannassa.' },
    de: { name: 'Rentier-Königsrennen (Porokuninkuusajot)', city: 'Inari', body: 'Rentierrennen im Frühjahr auf dem Eis des Inarisees. Das Publikum steht am Ufer bei Lomakylä Inari.' },
    ja: { name: 'トナカイレース王座決定戦（Porokuninkuusajot）', city: 'イナリ', body: '春にイナリ湖の氷の上で行われるトナカイレースです。観客はLomakylä Inariの岸辺から観戦します。' },
    es: { name: 'Carrera real de renos (Porokuninkuusajot)', city: 'Inari', body: 'Carreras de renos sobre el hielo del lago Inari, en primavera. El público las sigue desde la orilla, en Lomakylä Inari.' },
    'pt-BR': { name: 'Corrida real de renas (Porokuninkuusajot)', city: 'Inari', body: 'Corridas de renas no gelo do lago Inari, na primavera. O público assiste da margem, no Lomakylä Inari.' },
    'zh-CN': { name: '驯鹿赛王者赛（Porokuninkuusajot）', city: '伊纳里', body: '春天在伊纳里湖冰面上举行的驯鹿赛。观众在 Lomakylä Inari 的岸边观看。' },
    ko: { name: '순록 경주 왕좌전(Porokuninkuusajot)', city: '이나리', body: '봄에 이나리호 얼음 위에서 열리는 순록 경주입니다. 관중은 Lomakylä Inari 호숫가에서 경기를 봅니다.' },
    fr: { name: 'Courses royales de rennes (Porokuninkuusajot)', city: 'Inari', body: "Courses de rennes au printemps sur la glace du lac Inari. Le public est sur la rive, à Lomakylä Inari." },
    it: { name: 'Corse reali delle renne (Porokuninkuusajot)', city: 'Inari', body: 'Corse di renne sul ghiaccio del lago Inari, in primavera. Il pubblico le segue dalla riva, al Lomakylä Inari.' },
    nl: { name: 'Koningsrace voor rendieren (Porokuninkuusajot)', city: 'Inari', body: 'Rendierraces op het ijs van het Inarimeer, in het voorjaar. De toeschouwers staan op de oever bij Lomakylä Inari.' },
    sv: { name: 'Kungsloppet i renkapplöpning (Porokuninkuusajot)', city: 'Inari', body: 'Renkapplöpning på Inarisjöns is på våren. Publiken står på stranden vid Lomakylä Inari.' },
  } },
  // Visit Rovaniemi: "the Midnight Sun period in Rovaniemi lasts for a month, from 6th June to 7th July". Sama joka vuosi.
  { id: 'midnight-sun', start: '2027-06-06', end: '2027-07-07', t: {
    en: { name: 'Midnight sun in Rovaniemi', city: 'Rovaniemi', body: 'The sun does not set in Rovaniemi. Further north it lasts longer.' },
    fi: { name: 'Yötön yö Rovaniemellä', city: 'Rovaniemi', body: 'Aurinko ei laske Rovaniemellä. Pohjoisempana aika on pidempi.' },
    de: { name: 'Mitternachtssonne in Rovaniemi', city: 'Rovaniemi', body: 'In Rovaniemi geht die Sonne nicht unter. Weiter nördlich dauert diese Zeit länger.' },
    ja: { name: 'ロヴァニエミの白夜', city: 'ロヴァニエミ', body: 'ロヴァニエミでは太陽が沈みません。さらに北では、この期間がもっと長くなります。' },
    es: { name: 'Sol de medianoche en Rovaniemi', city: 'Rovaniemi', body: 'En Rovaniemi el sol no se pone. Más al norte el periodo es más largo.' },
    'pt-BR': { name: 'Sol da meia-noite em Rovaniemi', city: 'Rovaniemi', body: 'O sol não se põe em Rovaniemi. Mais ao norte, o período é mais longo.' },
    'zh-CN': { name: '罗瓦涅米的午夜阳光', city: '罗瓦涅米', body: '罗瓦涅米的太阳不落山。再往北，这段时间更长。' },
    ko: { name: '로바니에미의 백야', city: '로바니에미', body: '로바니에미에서는 해가 지지 않습니다. 더 북쪽은 기간이 더 깁니다.' },
    fr: { name: 'Soleil de minuit à Rovaniemi', city: 'Rovaniemi', body: "Le soleil ne se couche pas à Rovaniemi. Plus au nord, la période est plus longue." },
    it: { name: 'Sole di mezzanotte a Rovaniemi', city: 'Rovaniemi', body: "A Rovaniemi il sole non tramonta. Più a nord il periodo è più lungo." },
    nl: { name: 'Middernachtszon in Rovaniemi', city: 'Rovaniemi', body: 'De zon gaat in Rovaniemi niet onder. Noordelijker duurt die periode langer.' },
    sv: { name: 'Midnattssol i Rovaniemi', city: 'Rovaniemi', body: 'Solen går inte ner i Rovaniemi. Längre norrut är perioden längre.' },
  } },
  // msfilmfestival.fi: "16. - 20. Kesäkuuta 2027"; esityspaikat Lapinsuu, iso teltta, punainen teltta, koulu, Kitisen
  // keidas, pubiteltta; 2026: "32000 kävijää"; ohjelmakartassa näytöksiä klo 03:00 (16.10.2026). Ei kirkkoa.
  { id: 'msff', start: '2027-06-16', end: '2027-06-20', t: {
    en: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Five days of films day and night, even at 03:00. You watch them in a cinema, a tent and a school.' },
    fi: { name: 'Sodankylän elokuvajuhlat', city: 'Sodankylä', body: 'Viisi päivää elokuvia yötä päivää, myös kello kolme yöllä. Elokuvia katsotaan elokuvateatterissa, teltassa ja koululla.' },
    de: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Fünf Tage lang laufen Filme Tag und Nacht, auch um 03:00 Uhr. Gezeigt werden sie im Kino, im Zelt und in der Schule.' },
    ja: { name: 'ミッドナイトサン映画祭', city: 'ソダンキュラ', body: '5日間、昼も夜も映画を上映し、午前3時の回もあります。会場は映画館、テント、学校です。' },
    es: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Cinco días de cine, de día y de noche, también a las 3 de la madrugada. Las películas se ven en un cine, en una carpa y en una escuela.' },
    'pt-BR': { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Cinco dias de filmes, dia e noite, inclusive às 3 da manhã. As sessões são em um cinema, em uma tenda e em uma escola.' },
    'zh-CN': { name: '午夜阳光电影节', city: '索丹屈莱', body: '五天里昼夜放映电影，凌晨 3 点也有场次。放映地点是电影院、帐篷和学校。' },
    ko: { name: '백야 영화제', city: '소단퀼래', body: '5일 동안 밤낮없이 영화를 상영하며, 새벽 3시 회차도 있습니다. 영화관과 텐트, 학교에서 볼 수 있습니다.' },
    fr: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: "Cinq jours de films, jour et nuit, même à 3 h du matin. Les projections ont lieu au cinéma, sous une tente et à l’école." },
    it: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: "Cinque giorni di film, di giorno e di notte, anche alle 3 di notte. I film si vedono in un cinema, in un tendone e in una scuola." },
    nl: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Vijf dagen films, dag en nacht, ook om drie uur ’s nachts. De films draaien in een bioscoop, een tent en een school.' },
    sv: { name: 'Midnight Sun Film Festival', city: 'Sodankylä', body: 'Fem dagar med film dygnet runt, även klockan tre på natten. Filmerna visas på en biograf, i ett tält och i en skola.' },
  } },
  // almanakka.helsinki.fi: juhannuspäivä la 26.6.2027; aatto = sitä edeltävä perjantai 25.6.2027.
  { id: 'juhannus', start: '2027-06-25', end: '2027-06-26', t: {
    en: { name: 'Juhannus / Midsummer', city: 'Everywhere', body: 'At Midsummer Finns go to their cabins. There are bonfires on the shores and people go to the sauna. Many places in town are closed.' },
    fi: { name: 'Juhannus', city: 'Kaikkialla', body: 'Juhannuksena suomalaiset lähtevät mökille. Kokkoja poltetaan rannoilla ja saunotaan. Kaupungeissa moni paikka on kiinni.' },
    de: { name: 'Juhannus / Mittsommer', city: 'Überall', body: 'Zu Mittsommer fahren die Finnen in ihre Sommerhäuser. An den Ufern brennen Feuer, und man geht in die Sauna. In den Städten hat vieles geschlossen.' },
    ja: { name: 'ユハンヌス（夏至祭）', city: '各地', body: 'ユハンヌス（夏至祭）には、フィンランドの人々はキャビンへ出かけます。岸辺で大きな焚き火をし、サウナに入ります。街では多くの店が閉まります。' },
    es: { name: 'Juhannus / San Juan', city: 'En todas partes', body: 'En San Juan los finlandeses se van a su cabaña. Se encienden hogueras en las orillas y se va a la sauna. En las ciudades muchos locales están cerrados.' },
    'pt-BR': { name: 'Juhannus / Solstício de verão', city: 'Em toda parte', body: 'No solstício de verão, os finlandeses vão para a casa de campo. Há fogueiras à beira da água e muita gente faz sauna. Nas cidades, muitos lugares ficam fechados.' },
    'zh-CN': { name: 'Juhannus / 仲夏节', city: '各地', body: '仲夏节时，芬兰人会去木屋度假。人们在岸边点起篝火，蒸桑拿。城里很多地方都关门。' },
    ko: { name: 'Juhannus / 하지절', city: '전국 각지', body: '하지(유한누스)가 되면 핀란드 사람들은 별장으로 떠납니다. 물가에서 모닥불을 피우고 사우나를 합니다. 도시에서는 문을 닫는 곳이 많습니다.' },
    fr: { name: 'Juhannus / Saint-Jean', city: 'Partout', body: 'À la Saint-Jean, les Finlandais partent dans leur chalet. On allume des feux sur les rives et on va au sauna. En ville, beaucoup d’adresses sont fermées.' },
    it: { name: 'Juhannus / Mezza estate', city: 'Ovunque', body: 'Per Juhannus i finlandesi vanno nella loro baita. Sulle rive si accendono i falò e si fa la sauna. In città molti locali sono chiusi.' },
    nl: { name: 'Juhannus / Midzomer', city: 'Overal', body: 'Met midzomer gaan de Finnen naar hun zomerhuisje. Op de oevers branden vreugdevuren en men gaat naar de sauna. In de steden is veel gesloten.' },
    sv: { name: 'Juhannus / midsommar', city: 'Överallt', body: 'Vid midsommar åker finländarna till sina stugor. Man tänder brasor på stränderna och badar bastu. I städerna är många ställen stängda.' },
  } },
  // inariviikot.fi: "kesätapahtumat järjestetään jälleen 23.7.–1.8.2027"; ohjelma perinteisesti "kyläjuhlia, kultakisoja,
  // lastentapahtumia, markkinatunnelmaa, konsertteja"; järjestäjä Inarin kunnan kulttuuritoimi (16.10.2026).
  { id: 'inariviikot', start: '2027-07-23', end: '2027-08-01', t: {
    en: { name: 'Inari Weeks (Inariviikot)', city: 'Inari', body: "Ten days of summer events in the villages of Inari, with markets, concerts and gold panning." },
    fi: { name: 'Inariviikot', city: 'Inari', body: 'Kymmenen päivää kesätapahtumia Inarin kylissä. On markkinoita, konsertteja ja kullanhuuhdontaa.' },
    de: { name: 'Inari-Wochen (Inariviikot)', city: 'Inari', body: 'Zehn Tage Sommerveranstaltungen in den Dörfern von Inari. Es gibt Märkte, Konzerte und Goldwaschen.' },
    ja: { name: 'イナリ・ウィークス（Inariviikot）', city: 'イナリ', body: 'イナリの村々で10日間続く夏のイベントです。市場やコンサート、砂金採りがあります。' },
    es: { name: 'Semanas de Inari (Inariviikot)', city: 'Inari', body: 'Diez días de eventos de verano en los pueblos de Inari, con mercados, conciertos y búsqueda de oro con batea.' },
    'pt-BR': { name: 'Semanas de Inari (Inariviikot)', city: 'Inari', body: 'Dez dias de eventos de verão nos vilarejos de Inari. Há feiras, concertos e garimpo de ouro com bateia.' },
    'zh-CN': { name: '伊纳里周（Inariviikot）', city: '伊纳里', body: '伊纳里各村为期 10 天的夏季活动，有集市、音乐会和淘金。' },
    ko: { name: '이나리 위크(Inariviikot)', city: '이나리', body: '이나리의 여러 마을에서 10일 동안 여름 행사가 열립니다. 장터와 콘서트, 사금 채취가 있습니다.' },
    fr: { name: "Semaines d'Inari (Inariviikot)", city: 'Inari', body: "Dix jours d’événements d’été dans les villages d’Inari. Il y a des marchés, des concerts et de l’orpaillage." },
    it: { name: 'Settimane di Inari (Inariviikot)', city: 'Inari', body: "Dieci giorni di eventi estivi nei villaggi di Inari, con mercati, concerti e ricerca dell'oro con la batea." },
    nl: { name: 'Inari-weken (Inariviikot)', city: 'Inari', body: 'Tien dagen zomerevenementen in de dorpen van Inari, met markten, concerten en goudwassen.' },
    sv: { name: 'Inariveckorna (Inariviikot)', city: 'Inari', body: 'Tio dagar med sommarevenemang i byarna i Inari. Det är marknader, konserter och guldvaskning.' },
  } },
  // qstock.fi: "Nähdään jälleen Qstockissa 30.–31.7.2027"; 2026: "40 000 kävijää", "loppuunmyyty jo kolmattatoista kertaa
  // peräkkäin"; alueet "Kuusisaari, Raatti and Linnansaari" (16.10.2026).
  { id: 'qstock', start: '2027-07-30', end: '2027-07-31', t: {
    en: { name: 'Qstock Festival', city: 'Oulu', body: 'A two-day rock festival on the islands of Oulu in late July. It sold out in 2026, so buy your ticket early.' },
    fi: { name: 'Qstock-festivaali', city: 'Oulu', body: 'Kaksipäiväinen rockfestivaali Oulun saarilla heinäkuun lopussa. Vuonna 2026 se myytiin loppuun, joten osta lippu ajoissa.' },
    de: { name: 'Qstock Festival', city: 'Oulu', body: 'Zweitägiges Rockfestival Ende Juli auf den Inseln von Oulu. 2026 war es ausverkauft, kaufen Sie Ihr Ticket also rechtzeitig.' },
    ja: { name: 'Qstockフェスティバル', city: 'オウル', body: '7月末にオウルの島々で開かれる、2日間のロックフェスティバルです。2026年は完売したので、チケットは早めに買ってください。' },
    es: { name: 'Festival Qstock', city: 'Oulu', body: 'Festival de rock de dos días en las islas de Oulu, a finales de julio. En 2026 se agotaron las entradas, así que compre la suya con tiempo.' },
    'pt-BR': { name: 'Festival Qstock', city: 'Oulu', body: 'Festival de rock de dois dias nas ilhas de Oulu, no fim de julho. Em 2026 os ingressos se esgotaram, então compre o seu com antecedência.' },
    'zh-CN': { name: 'Qstock 音乐节', city: '奥卢', body: '7 月底在奥卢的岛上举行的两天摇滚音乐节。2026 年门票售罄，请尽早买票。' },
    ko: { name: 'Qstock 페스티벌', city: '오울루', body: '7월 말 오울루의 섬들에서 이틀 동안 열리는 록 페스티벌입니다. 2026년에는 매진되었으니 티켓을 일찍 구매하세요.' },
    fr: { name: 'Festival Qstock', city: 'Oulu', body: 'Un festival de rock de deux jours sur les îles d’Oulu, fin juillet. Il était complet en 2026, achetez donc votre billet à temps.' },
    it: { name: 'Festival Qstock', city: 'Oulu', body: 'Festival rock di due giorni sulle isole di Oulu, a fine luglio. Nel 2026 i biglietti sono andati esauriti, quindi compri il suo per tempo.' },
    nl: { name: 'Qstock Festival', city: 'Oulu', body: 'Een tweedaags rockfestival op de eilanden van Oulu, eind juli. In 2026 was het uitverkocht, dus koop op tijd een kaartje.' },
    sv: { name: 'Qstock Festival', city: 'Uleåborg', body: 'En tvådagars rockfestival på öarna i Uleåborg i slutet av juli. År 2026 blev den utsåld, så köp biljett i god tid.' },
  } },
  // simerock.com: "Simerock 25V. ROVANIEMELLÄ 13.-14.8.2027"; Tiketti: "Ounaspaviljonki, Rovaniemi"; uutinen 4.2.2026:
  // "Lapin suurin tapahtuma, Simerock" (16.10.2026).
  { id: 'simerock', start: '2027-08-13', end: '2027-08-14', t: {
    en: { name: 'Simerock', city: 'Rovaniemi', body: "Rovaniemi's rock festival at Ounaspaviljonki in August. It turns 25 in 2027." },
    fi: { name: 'Simerock', city: 'Rovaniemi', body: 'Rovaniemen rockfestivaali Ounaspaviljongilla elokuussa. Vuonna 2027 se täyttää 25 vuotta.' },
    de: { name: 'Simerock', city: 'Rovaniemi', body: 'Rovaniemis Rockfestival im August am Ounaspaviljonki. 2027 wird es 25 Jahre alt.' },
    ja: { name: 'Simerock', city: 'ロヴァニエミ', body: '8月にOunaspaviljonkiで開かれる、ロヴァニエミのロックフェスティバルです。2027年に25周年を迎えます。' },
    es: { name: 'Simerock', city: 'Rovaniemi', body: 'El festival de rock de Rovaniemi, en agosto en Ounaspaviljonki. En 2027 cumple 25 años.' },
    'pt-BR': { name: 'Simerock', city: 'Rovaniemi', body: 'O festival de rock de Rovaniemi, no Ounaspaviljonki, em agosto. Em 2027 ele faz 25 anos.' },
    'zh-CN': { name: 'Simerock', city: '罗瓦涅米', body: '8 月在 Ounaspaviljonki 举行的罗瓦涅米摇滚音乐节。2027 年迎来 25 周年。' },
    ko: { name: 'Simerock', city: '로바니에미', body: '8월에 Ounaspaviljonki에서 열리는 로바니에미의 록 페스티벌입니다. 2027년에 25주년을 맞습니다.' },
    fr: { name: 'Simerock', city: 'Rovaniemi', body: "Le festival de rock de Rovaniemi, à l’Ounaspaviljonki, en août. Il fête ses 25 ans en 2027." },
    it: { name: 'Simerock', city: 'Rovaniemi', body: "Il festival rock di Rovaniemi, ad agosto all'Ounaspaviljonki. Nel 2027 compie 25 anni." },
    nl: { name: 'Simerock', city: 'Rovaniemi', body: 'Het rockfestival van Rovaniemi bij Ounaspaviljonki, in augustus. In 2027 bestaat het 25 jaar.' },
    sv: { name: 'Simerock', city: 'Rovaniemi', body: 'Rovaniemis rockfestival på Ounaspaviljonki i augusti. År 2027 fyller den 25 år.' },
  } },
  // ijahisidja.fi: "Ijahis idja 20.-21.8.2027"; 2026: "Ijahis idjassa 2800 kävijää", etkot to 13.8. Wilderness Hotel
  // Juutua klo 22, ohjelma Sajoksessa (16.10.2026).
  { id: 'ijahis-idja', start: '2027-08-20', end: '2027-08-21', t: {
    en: { name: 'Ijahis Idja Sámi Music Festival', city: 'Inari', body: 'Music by indigenous peoples at Sajos, the Sámi cultural centre, in August.' },
    fi: { name: 'Ijahis Idja -saamelais\u00ADmusiikki\u00ADfestivaali', city: 'Inari', body: 'Alkuperäiskansojen musiikkia saamelaiskulttuurikeskus Sajoksessa elokuussa.' },
    de: { name: 'Ijahis Idja: Samisches Musikfestival', city: 'Inari', body: 'Musik indigener Völker im August im samischen Kulturzentrum Sajos.' },
    ja: { name: 'Ijahis Idjaサーミ音楽フェスティバル', city: 'イナリ', body: '8月に、サーミ文化センターSajosで先住民の音楽が演奏されます。' },
    es: { name: 'Festival de música sami Ijahis Idja', city: 'Inari', body: 'Música de pueblos indígenas en Sajos, el centro cultural sami, en agosto.' },
    'pt-BR': { name: 'Festival de música sámi Ijahis Idja', city: 'Inari', body: 'Música de povos indígenas no Sajos, o centro cultural sámi, em agosto.' },
    'zh-CN': { name: 'Ijahis Idja 萨米音乐节', city: '伊纳里', body: '8 月在萨米文化中心 Sajos 演出原住民音乐。' },
    ko: { name: 'Ijahis Idja 사미 음악 페스티벌', city: '이나리', body: '8월에 사미 문화 센터 Sajos에서 원주민 음악 공연이 열립니다.' },
    fr: { name: 'Festival de musique sámi Ijahis Idja', city: 'Inari', body: "Musique de peuples autochtones au Sajos, le centre culturel sámi, en août." },
    it: { name: 'Ijahis Idja, festival di musica sámi', city: 'Inari', body: "Musica di popoli indigeni al Sajos, il centro culturale sámi, ad agosto." },
    nl: { name: 'Ijahis Idja, Samisch muziekfestival', city: 'Inari', body: 'Muziek van inheemse volken in het Samische cultuurcentrum Sajos, in augustus.' },
    sv: { name: 'Ijahis Idja, samisk musikfestival', city: 'Inari', body: 'Urfolksmusik i det samiska kulturcentret Sajos i augusti.' },
  } },
  // airguitarworldchampionships.com: "Ilmakitaransoiton MM-kisat 2027 järjestetään 25. – 27. elokuuta"; 2026: finaali Delta
  // Life -lavalla suistossa, "ikärajaton ja pääsymaksuton"; kansallisia osakilpailuja "yli kymmenessä maassa" (16.10.2026).
  { id: 'air-guitar', start: '2027-08-25', end: '2027-08-27', t: {
    en: { name: 'Air Guitar World Championships', city: 'Oulu', body: "The air guitar world champion is decided in Oulu in August. In 2026 the final was free and open to all ages." },
    fi: { name: 'Ilmakitaransoiton MM-kisat', city: 'Oulu', body: 'Ilmakitaransoiton maailmanmestaruus ratkaistaan Oulussa elokuussa. Vuonna 2026 finaaliin pääsi ilmaiseksi, eikä ikärajaa ollut.' },
    de: { name: 'Luftgitarren-WM', city: 'Oulu', body: 'Im August wird in Oulu die Luftgitarren-WM entschieden. 2026 war der Eintritt zum Finale frei, und es gab keine Altersgrenze.' },
    ja: { name: 'エアギター世界選手権', city: 'オウル', body: 'エアギターの世界チャンピオンが8月にオウルで決まります。2026年の決勝は無料で、年齢制限もありませんでした。' },
    es: { name: 'Mundiales de Air Guitar', city: 'Oulu', body: 'El título mundial de air guitar se decide en Oulu en agosto. En 2026 la entrada a la final fue gratuita y no había edad mínima.' },
    'pt-BR': { name: 'Mundial de Air Guitar', city: 'Oulu', body: 'O título mundial de air guitar é decidido em Oulu, em agosto. Em 2026 a entrada para a final era gratuita e não havia idade mínima.' },
    'zh-CN': { name: '空气吉他世锦赛', city: '奥卢', body: '空气吉他世界冠军 8 月在奥卢决出。2026 年的决赛免费入场，没有年龄限制。' },
    ko: { name: '에어 기타 세계 선수권', city: '오울루', body: '에어 기타 세계 챔피언이 8월 오울루에서 가려집니다. 2026년 결승은 무료였고 나이 제한도 없었습니다.' },
    fr: { name: 'Air Guitar World Championships', city: 'Oulu', body: "Le titre de champion du monde d’air guitar se joue à Oulu en août. En 2026, la finale était gratuite et sans limite d’âge." },
    it: { name: 'Campionati mondiali di air guitar', city: 'Oulu', body: "Il titolo mondiale di air guitar si decide a Oulu ad agosto. Nel 2026 la finale era gratuita e senza limiti di età." },
    nl: { name: 'Air Guitar World Championships', city: 'Oulu', body: 'In augustus wordt in Oulu het wereldkampioenschap luchtgitaar beslist. In 2026 was de finale gratis en was er geen leeftijdsgrens.' },
    sv: { name: 'Air Guitar World Championships', city: 'Uleåborg', body: 'Världsmästerskapet i luftgitarr avgörs i Uleåborg i augusti. År 2026 var det fri entré till finalen och ingen åldersgräns.' },
  } },
];

/* Palaavat tapahtumat ilman julkaistua seuraavaa päivää (tarkistettu 16.10.2026):
 *   Frozen People: frozenpeople.fi yhä "Feb 28, 2026 · Oulu".
 *   Elojazz: elojazz.com "Nähdään jälleen Elojazzeilla 2027!" ilman päivää; 2026 "30.7.–2.8.2026".
 *   Ylläs Soikoon: yllassoikoon.fi "Ylläs Soikoon 2026 järjestetään 8.-11.7.2026", 2027 ei julkaistu.
 * Tapahtuma siirtyy CALENDARiin heti kun järjestäjä julkaisee päivän. */
const PENDING: PendingEvent[] = [
  { id: 'frozen-people', lastStart: '2026-02-28', t: {
    en: { name: 'Frozen People Festival', city: 'Oulu' }, fi: { name: 'Frozen People Festival', city: 'Oulu' },
    de: { name: 'Frozen People Festival', city: 'Oulu' }, ja: { name: 'Frozen People Festival', city: 'オウル' },
    es: { name: 'Frozen People Festival', city: 'Oulu' }, 'pt-BR': { name: 'Frozen People Festival', city: 'Oulu' },
    'zh-CN': { name: 'Frozen People Festival', city: '奥卢' }, ko: { name: 'Frozen People Festival', city: '오울루' },
    fr: { name: 'Frozen People Festival', city: 'Oulu' }, it: { name: 'Frozen People Festival', city: 'Oulu' },
    nl: { name: 'Frozen People Festival', city: 'Oulu' }, sv: { name: 'Frozen People Festival', city: 'Oulu' },
  } },
  { id: 'yllas-soikoon', lastStart: '2026-07-08', lastEnd: '2026-07-11', t: {
    en: { name: 'Ylläs Soikoon dance festival', city: 'Ylläs' }, fi: { name: 'Ylläs Soikoon -tanssitapahtuma', city: 'Ylläs' },
    de: { name: 'Ylläs Soikoon, Tanzfestival', city: 'Ylläs' }, ja: { name: 'Ylläs Soikoonダンスフェスティバル', city: 'ユッラス' },
    es: { name: 'Festival de baile Ylläs Soikoon', city: 'Ylläs' }, 'pt-BR': { name: 'Festival de dança Ylläs Soikoon', city: 'Ylläs' },
    'zh-CN': { name: 'Ylläs Soikoon 舞蹈节', city: '于拉斯' }, ko: { name: 'Ylläs Soikoon 댄스 페스티벌', city: '윌래스' },
    fr: { name: 'Festival de danse Ylläs Soikoon', city: 'Ylläs' }, it: { name: 'Ylläs Soikoon, festival di ballo', city: 'Ylläs' },
    nl: { name: 'Dansfestival Ylläs Soikoon', city: 'Ylläs' }, sv: { name: 'Dansfestivalen Ylläs Soikoon', city: 'Ylläs' },
  } },
  { id: 'elojazz', lastStart: '2026-07-30', lastEnd: '2026-08-02', t: {
    en: { name: 'Elojazz Festival', city: 'Oulu' }, fi: { name: 'Elojazz-festivaali', city: 'Oulu' },
    de: { name: 'Elojazz-Festival', city: 'Oulu' }, ja: { name: 'Elojazzフェスティバル', city: 'オウル' },
    es: { name: 'Festival Elojazz', city: 'Oulu' }, 'pt-BR': { name: 'Festival Elojazz', city: 'Oulu' },
    'zh-CN': { name: 'Elojazz 音乐节', city: '奥卢' }, ko: { name: 'Elojazz 페스티벌', city: '오울루' },
    fr: { name: 'Festival Elojazz', city: 'Oulu' }, it: { name: 'Festival Elojazz', city: 'Oulu' },
    nl: { name: 'Elojazz Festival', city: 'Oulu' }, sv: { name: 'Elojazz Festival', city: 'Oulu' },
  } },
];

/* `endsBy` = viimeinen päivä, jonka jälkeen tapahtuma on varmasti ohi (ISO). */
type Item = { id: string; name: string; date: string; city: string; body: string; endsBy: string };
type MonthBlock = { year: number; monthKey: MonthKey; items: Item[] };

const SORTED = [...CALENDAR].sort((a, b) =>
  a.start.localeCompare(b.start) || (a.end ?? a.start).localeCompare(b.end ?? b.start));

/* Kuukausilohkot johdetaan samasta järjestetystä listasta jokaiselle kielelle, joten lohkot ja niiden
   rivit ovat kaikilla kielillä samassa järjestyksessä rakenteen vuoksi, ei sopimuksen. */
function blocksFor(lang: Lang): MonthBlock[] {
  const out: MonthBlock[] = [];
  for (const e of SORTED) {
    const [y, m] = e.start.split('-').map(Number);
    const monthKey = MONTH_KEYS[m - 1];
    let blk = out[out.length - 1];
    if (!blk || blk.year !== y || blk.monthKey !== monthKey) {
      blk = { year: y, monthKey, items: [] };
      out.push(blk);
    }
    const tx = e.t[lang];
    blk.items.push({ id: e.id, name: tx.name, city: tx.city, body: tx.body, date: formatDays(lang, e.start, e.end), endsBy: e.end ?? e.start });
  }
  return out;
}

const EVENTS = Object.fromEntries(LANGS.map((l) => [l, blocksFor(l)])) as Record<Lang, MonthBlock[]>;

const EVENT_COUNT = CALENDAR.length;

/* Local calendar day as YYYY-MM-DD. Deliberately the READER's clock, not build time:
   a static page stamped at deploy would call events "past" too early or too late and go stale the
   moment it shipped. toISOString() is wrong here — it converts to UTC, so before 02:00 Finnish time
   it reports yesterday. */
function todayLocalIso(d: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`;
}

/* Which entries are over, keyed by [month block][item]. The blocks are the same for every language. */
function pastFlags(today: string): boolean[][] {
  return EVENTS.en.map((m) => m.items.map((e) => e.endsBy < today));
}

/* Litteä lista tulevista tapahtumista aikajärjestyksessä (etusivu, PrimeTime). Lukijan kello, ei build-aika. */
export function upcomingEvents(lang: Lang, count: number, skip = 0) {
  const today = todayLocalIso(new Date());
  const out: (Item & { monthKey: MonthKey })[] = [];
  for (const m of EVENTS[lang] ?? EVENTS.en) {
    for (const e of m.items) if (e.endsBy >= today) out.push({ ...e, monthKey: m.monthKey });
  }
  out.sort((a, b) => a.endsBy.localeCompare(b.endsBy));
  return out.slice(skip, skip + count);
}

/* Kesäsivun tapahtumakortin aika: seuraava kalenterissa oleva kerta, tai jos järjestäjä ei ole julkaissut
   päivää, merkintä "päivä ei vielä julkinen" ja edellisen kerran päivä. */
export function eventWhen(lang: Lang, id: string): string {
  const today = todayLocalIso(new Date());
  const runs = SORTED.filter((e) => e.id === id);
  const next = runs.find((e) => (e.end ?? e.start) >= today) ?? runs[runs.length - 1];
  if (next) return formatDays(lang, next.start, next.end);
  const p = PENDING.find((e) => e.id === id);
  const c = COPY[lang]?.events ?? COPY.en.events;
  return p ? `${c.lastEdition}${labelSep(lang)}${formatDays(lang, p.lastStart, p.lastEnd)}` : '';
}

export { EVENTS, EVENT_COUNT, PENDING, todayLocalIso, pastFlags };
export type { Item, MonthBlock, PendingEvent };
