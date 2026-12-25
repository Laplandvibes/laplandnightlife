export type CityTag =
  | 'Real scene'
  | 'Ski resort'
  | 'Wilderness premium'
  | 'Cultural anchor'
  | 'Small town';

export interface City {
  slug: string;
  name: string;
  tag: CityTag;
  region: string;
  /** Short blurb for cards + city-list teasers. */
  blurb: string;
  /** Card image path (relative to /images/card/). */
  img: string;
  /** object-position kuvalle, kun keskirajaus leikkaisi aiheen. */
  kohta?: string;
  /** Page tagline shown under h1 on the city page. */
  pageTagline: string;
  /** Body intro: one paragraph describing the scene honestly. */
  intro: string;
  /** Meta description of the city page, read by the page (cityMeta in cityI18n.ts) AND by
   *  scripts/generate-prerender-meta.mjs for the prerendered HTML. 70-160 characters (CJK: 100-200 width
   *  units), whole sentences: outside that window the prerenderer would rewrite it and the browser would not.
   *  The build stops if any language is missing or out of the window. */
  metaDescription: string;
  /** Verified venues at this city (the spine of each city page). */
  venues: { name: string; type: string; note: string }[];
  /** What to know — practical local rules / tips specific to this town. */
  knowList: string[];
  /** Priority in sitemap (1.0 = home, 0.6 = quietest town). */
  priority: number;
}

/** Quick facts shown at the top of each city page (4 short stats). */
export const CITY_QUICK_FACTS: Record<string, { label: string; value: string }[]> = {
  oulu: [
    { label: 'Population', value: '217,469' },
    { label: 'Closest airport', value: 'OUL · 15 min' },
    { label: 'Last call', value: '01:30 · max 04:00' },
    { label: 'Best season', value: 'All year' },
  ],
  rovaniemi: [
    { label: 'Population', value: '66,191' },
    { label: 'Closest airport', value: 'RVN · 10 min' },
    { label: 'Last call', value: '04:00 (Roy Club)' },
    { label: 'Best season', value: 'September to March, and Christmas' },
  ],
  levi: [
    { label: 'Beds in resort', value: '24 000' },
    { label: 'Closest airport', value: 'KTT · 18 km' },
    { label: 'Last call', value: '03:30' },
    { label: 'Best season', value: 'November to April' },
  ],
  saariselka: [
    { label: 'Beds in village', value: '7 500' },
    { label: 'Closest airport', value: 'IVL, 25 km' },
    { label: 'Last call', value: '03:00 Fri and Sat (Panimo, winter)' },
    { label: 'Best season', value: 'September to April' },
  ],
  inari: [
    { label: 'Population', value: '7,244' },
    { label: 'Closest airport', value: 'IVL, about 45 min' },
    { label: 'Last call', value: '23:00 (Aanaar)' },
    { label: 'Best season', value: 'January and August, when there are festivals' },
  ],
  kemi: [
    { label: 'Population', value: '19,339' },
    { label: 'Closest airport', value: 'KEM, 5 min' },
    { label: 'Last call', value: '02:00' },
    { label: 'Best season', value: 'January to April' },
  ],
  yllas: [
    { label: 'Beds in resort', value: '23 000' },
    { label: 'Closest airport', value: 'KTT · 50 min' },
    { label: 'Last call', value: '02:00' },
    { label: 'Best season', value: 'November to April' },
  ],
  ruka: [
    { label: 'Beds in resort', value: '15 000' },
    { label: 'Closest airport', value: 'KAO · 30 min' },
    { label: 'Last call', value: '03:00 (in season)' },
    { label: 'Best season', value: 'November to April' },
  ],
  'pyha-luosto': [
    { label: 'Beds in two villages', value: '5 000' },
    { label: 'Closest airport', value: 'RVN · 1h30 · or KTT · 2h30' },
    { label: 'Last call', value: '04:00 (Karhu, spring)' },
    { label: 'Best season', value: 'December to April' },
  ],
  sodankyla: [
    { label: 'Population', value: '8,095' },
    { label: 'Closest airport', value: 'RVN · 1h45' },
    { label: 'Last call', value: '01:00 / 04:00 in festival' },
    { label: 'Best season', value: 'June, when the film festival is on' },
  ],
  kittila: [
    { label: 'Population', value: '6,973' },
    { label: 'Closest airport', value: 'KTT · 5 min' },
    { label: 'Last call', value: '02:00' },
    { label: 'Best season', value: 'All year' },
  ],
  ivalo: [
    { label: 'Population', value: '4 000' },
    { label: 'Closest airport', value: 'IVL · 5 min' },
    { label: 'Last call', value: '02:00 / 03:00 weekends' },
    { label: 'Best season', value: 'September to March' },
  ],
  muonio: [
    { label: 'Population', value: '2,323' },
    { label: 'Closest airport', value: 'KTT · 1h15' },
    { label: 'Last call', value: '23:00 / 01:00 weekends' },
    { label: 'Best season', value: 'September to March' },
  ],
  salla: [
    { label: 'Population', value: 'about 3,200' },
    { label: 'Closest airport', value: 'KAO · 1h30' },
    { label: 'Last call', value: '04:00 Fri (Majan Pubi)' },
    { label: 'Best season', value: 'Dec–Apr (skiing)' },
  ],
};

export const CITIES: City[] = [
  {
    slug: 'oulu',
    name: 'Oulu',
    tag: 'Real scene',
    region: 'North Ostrobothnia',
    blurb: 'The most bars and nightclubs, open all year.',
    img: '/images/card/city-oulu.webp', kohta: '50% 60%',
    pageTagline: 'Bars around Rotuaari.',
    intro: "Oulu's bars are in the centre around the Rotuaari pedestrian street. You can walk from one to the next. The city has many students, so weekdays are lively too. 45 Special and Kaarlenholvi stay open late, and St Michael has live music. In summer the city has Qstock, Elojazz and the Air Guitar World Championships.",
    metaDescription: '218 000 people, a student-driven club scene, and the Rotuaari pedestrian strip with most of the city\'s venues inside a short walk.',
    venues: [
      { name: '45 Special', type: 'Nightclub', note: 'A rock club popular with students. Open Wednesday to Saturday.' },
      { name: 'St Michael', type: 'Irish pub', note: 'Live music and cover bands near Rotuaari.' },
      { name: 'Hemingway\'s', type: 'Bar', note: 'Craft beer on Kirkkokatu.' },
      { name: 'Kaarlenholvi', type: 'Night bar', note: 'A night bar in an old stone building. There is a disco at weekends, and Jumpru Pub is downstairs.' },
    ],
    knowList: [
      'There are no cars on Rotuaari, and the bars are within walking distance.',
      'Rooms sell out during summer festivals, so book early.',
      'Bars stop serving at 01:30 unless they have an extension. The latest time is 04:00.',
      'On Sundays you can sit in the cafés around Rotuaari.',
    ],
    priority: 0.9,
  },
  {
    slug: 'rovaniemi',
    name: 'Rovaniemi',
    tag: 'Real scene',
    region: 'Lapland',
    blurb: 'Bars in the centre and a nightclub open every night.',
    img: '/images/hero/koskikatu-night.webp', kohta: '50% 62%',
    pageTagline: 'Everything is within walking distance.',
    intro: "Rovaniemi's bars are in the centre along Koskikatu and the pedestrian street. Go to Cafe & Bar 21 for cocktails and Oluthuone for beer. Bull Bar shows sport. Roy Club is open every night until 04:30. You may have to queue at weekends, but weekdays are quiet.",
    metaDescription: 'Two speeds inside one city. The Arctic capital, split between tourist weekends and locals-only weekdays.',
    venues: [
      { name: 'Roy Club', type: 'Nightclub', note: 'A nightclub and karaoke bar. Open every night 22:00–04:30.' },
      { name: 'Bull Bar', type: 'Sports bar', note: 'Football and other sport on screen, a terrace and food.' },
      { name: 'Cafe & Bar 21', type: 'Cocktail bar', note: 'Cocktails and food in the centre.' },
      { name: 'Rovaniemen Oluthuone', type: 'Beer pub', note: 'Many beers on tap and a big terrace on the pedestrian street.' },
      { name: 'Oliver\'s Corner', type: 'Pub', note: 'A pub on the pedestrian street.' },
      { name: 'Kansan Pubi', type: 'Karaoke pub', note: 'Pool, games and karaoke.' },
      { name: 'Kauppayhtiö', type: 'Café and bar', note: 'Old furniture, burgers and cocktails.' },
    ],
    knowList: [
      'Koskikatu and the pedestrian street are next to each other. You do not need a taxi between bars.',
      'Roy Club is open every night 22:00–04:30 and stops serving at 04:00.',
      'The number for Taxi Rovaniemi is 0600 14000. Uber works in the city too.',
      'If you want to see the northern lights, check the forecast before you go to a club.',
    ],
    priority: 0.9,
  },
  {
    slug: 'levi',
    name: 'Levi',
    tag: 'Ski resort',
    region: 'Kittilä municipality',
    blurb: 'Hullu Poro Areena holds 1,700 people.',
    img: '/images/ilta/levi-keskusta.webp',
    pageTagline: 'Dancing next to the slopes.',
    intro: 'Hullu Poro Areena holds 1,700 people and has ten bars. It opens on gig nights. At the foot of the slope is Ihku, where you can dance in ski boots. Panorama Sky Bar has a view of the fell. It is busiest from February to April. In summer and autumn many places close early in the week.',
    metaDescription: 'Hullu Poro Areena is the centrepiece: room for 1 700 across two floors, ten bars and a large dance floor.',
    venues: [
      { name: 'Hullu Poro Areena', type: 'Nightclub', note: 'Room for 1,700 people and ten bars. Open on gig nights. The age limit is 18.' },
      { name: 'Ihku', type: 'Après-ski', note: 'A log cabin at the foot of the slope. You can dance in ski boots.' },
      { name: 'Panorama Sky Bar', type: 'View bar', note: 'A bar in the hotel at the top of the gondola lift, with a view of the fell.' },
    ],
    knowList: [
      'Many bars close outside the ski season. Check the hours before you go.',
      'The Alpine World Cup is in November. Book a room early then.',
      'Check the gigs at Hullu Poro Areena first, because it is not open every night.',
      'You can wear ski boots in Ihku. Ask first elsewhere.',
    ],
    priority: 0.9,
  },
  {
    slug: 'saariselka',
    name: 'Saariselkä',
    tag: 'Wilderness premium',
    region: 'Inari municipality',
    blurb: 'Igloo Bar, Local Pub Panimo and the Teerenpesä nightclub.',
    img: '/images/ilta/saariselka-panimo.webp', kohta: '50% 40%',
    pageTagline: 'A small village with a pub and a nightclub.',
    intro: "Two places in the village stay open late. In winter Local Pub Panimo is open until 02:00, and until 03:00 at weekends. Teerenpesä has a restaurant, a pub and a nightclub in one building. Kakslauttanen's glass-roofed Igloo Bar is outside the village, so book a ride.",
    metaDescription: 'Kakslauttanen\'s Igloo Bar, Local Pub Panimo and the Teerenpesä nightclub.',
    venues: [
      { name: 'Igloo Bar', type: 'Glass-roof bar', note: "A glass-roofed bar in Kakslauttanen's West Village." },
      { name: 'Local Pub Panimo', type: 'Pub', note: 'In winter open Sunday to Thursday 12:00–02:00, Friday and Saturday until 03:00. Karaoke, bingo and live music.' },
      { name: 'Hotel Riekonlinna Bar', type: 'Hotel bar', note: 'A hotel lobby bar with a big fireplace.' },
      { name: 'Teerenpesä', type: 'Pub and nightclub', note: 'A disco every night 21:00–01:30 in winter. The pub has pool, darts and burgers.' },
    ],
    knowList: [
      'Teerenpesä has a disco every night until 01:30 in winter.',
      'Call Kakslauttanen before you go and ask if you can visit the Igloo Bar.',
      'It is 25 km from Ivalo airport to Saariselkä.',
      'Ask your hotel if it wakes guests when the northern lights appear.',
    ],
    priority: 0.8,
  },
  {
    slug: 'inari',
    name: 'Inari',
    tag: 'Cultural anchor',
    region: 'Inari municipality',
    blurb: 'Sámi culture, festivals and hotel bars.',
    img: '/images/card/city-inari.webp', kohta: '60% 60%',
    pageTagline: 'Festivals and quiet evenings.',
    intro: 'Inari has no nightclub. You can spend the evening in hotel bars, which close by 23:00. By day you can visit the Siida museum and Sajos, the Sámi cultural centre. The Skábmagovat film festival is in January and the Ijahis Idja music festival in August. In December the sun does not rise, so you may see the northern lights in the afternoon.',
    metaDescription: 'Inari is the cultural seat of the Sámi parliament (Sajos) and home to Siida, the museum that explains everything you didn\'t know about Sápmi.',
    venues: [
      { name: 'Hotel Inari Bar', type: 'Hotel bar', note: 'A hotel lobby bar. Ask reception about evening hours.' },
      { name: 'Wilderness Hotel Inari', type: 'Hotel bar', note: 'A bar next to Restaurant Ukko.' },
      { name: 'Aanaar', type: 'Restaurant and bar', note: 'A restaurant and bar at Wilderness Hotel Juutua. Book a table in advance.' },
      { name: 'Café Čaiju', type: 'Café', note: 'A café at Sajos, open in the daytime.' },
    ],
    knowList: [
      'There is no nightclub. The hotel bars close by 23:00.',
      'Skábmagovat is in late January. Book a room early.',
      'Ijahis Idja is at Sajos in August.',
      'Visit Siida and Sajos by day to learn about Sámi life.',
    ],
    priority: 0.8,
  },
  {
    slug: 'kemi',
    name: 'Kemi',
    tag: 'Cultural anchor',
    region: 'Sea Lapland',
    blurb: 'An ice bar, Icebreaker Sampo and the bars at Hotel Merihovi.',
    img: '/images/ilta/kemi-yokatu.webp', kohta: '50% 62%',
    pageTagline: 'An ice bar by the sea.',
    intro: 'In Kemi you can visit an ice bar and take an icebreaker cruise. The ice bar is inside a snow world that is open all year, but it closes before the evening. Icebreaker Sampo sails in winter and has a bar on board. In the evening Hotel Merihovi is open in the centre.',
    metaDescription: 'Kemi is the gateway between Helsinki rail and Lapland, and a town with one trick: the SnowCastle Area, building something from snow every winter since 1996.',
    venues: [
      { name: 'SnowCastle Ice Bar', type: 'Ice bar', note: 'An ice bar in the snow world. It is about −5 °C. Open in the daytime.' },
      { name: 'Hotel Merihovi', type: 'Hotel bar', note: 'A lobby bar, a terrace and a restaurant in one building.' },
      { name: 'Sampo Icebreaker', type: 'Bar on a ship', note: 'The bar is open for the whole cruise. The ship sails in winter.' },
    ],
    knowList: [
      'The big snow castle is no longer built. In winter there is a snow park.',
      'Book the icebreaker cruise well in advance.',
      'Visit the ice bar by day, because it closes before the evening.',
      'You can take a direct train from Helsinki to Kemi, also at night.',
    ],
    priority: 0.8,
  },
  {
    slug: 'yllas',
    name: 'Ylläs',
    tag: 'Ski resort',
    region: 'Kolari / Muonio',
    blurb: 'Two villages on either side of the fell and a nightclub in Äkäslompolo.',
    img: '/images/card/city-yllas.webp', kohta: '50% 70%',
    pageTagline: 'Quieter than Levi.',
    intro: 'Ylläs has two villages, Äkäslompolo and Ylläsjärvi. The drive between them takes about 20 minutes. Äkäslompolo has the Pirtukellari nightclub in Äkäshotelli. In Ylläsjärvi you can spend the evening at Taiga. There is less going on than in Levi, so Ylläs suits you if you also want to sleep.',
    metaDescription: 'Ylläs has 63 slopes split between two villages, Äkäslompolo (north) and Ylläsjärvi (south), connected by ski runs but separated by a 20-minute drive.',
    venues: [
      { name: 'Pirtukellari Night Club', type: 'Nightclub', note: 'A nightclub in Äkäshotelli in Äkäslompolo. Ask the hotel about opening hours.' },
      { name: 'Taiga Pub', type: 'Pub', note: 'Beer and live music on some nights in Ylläsjärvi.' },
      { name: 'Ravintola Otso', type: 'Restaurant and bar', note: 'There is one in both villages.' },
    ],
    knowList: [
      'The drive between the villages takes about 20 minutes. Book a taxi in advance.',
      'Bars close earlier than in Levi. Check the hours the same day.',
      'The nightclub is in Äkäslompolo, in Äkäshotelli.',
      'The national park starts at the edge of the village, and it is dark enough for the northern lights.',
    ],
    priority: 0.8,
  },
  {
    slug: 'ruka',
    name: 'Ruka',
    tag: 'Ski resort',
    region: 'Northeast Finland',
    blurb: 'A ski resort in Kuusamo, near the Lapland border.',
    img: '/images/card/city-ruka.webp', kohta: '50% 60%',
    pageTagline: 'Bars next to the slopes.',
    intro: 'In Ruka evenings start next to the slopes. Zone is at the foot of the slope and has gigs. Piste and Colorado Bar stay open later. It is busiest in late November, when the World Cup starts, and in the winter holidays. In summer and autumn the village is quiet. Ruka is in Kuusamo, just south of Lapland.',
    metaDescription: 'Ruka is technically Kuusamo, technically not in Lapland, but skiers don\'t care; it\'s one of the busiest resorts in Finland.',
    venues: [
      { name: 'Restaurant Zone', type: 'Après-ski', note: 'At the foot of the slope. Gigs and dancing after skiing.' },
      { name: 'Piste', type: 'Après-ski and bar', note: 'A bar next to the slope, open into the evening.' },
      { name: 'Colorado Bar', type: 'Bar', note: 'An American-style bar where you can watch sport and play pool.' },
      { name: 'Hanki Baari', type: 'Bar', note: 'Coffee, beer and food.' },
      { name: 'Scandic Rukahovi', type: 'Hotel bar', note: 'A hotel bar in the middle of the village. Live music at weekends in the season.' },
    ],
    knowList: [
      'The World Cup is in late November. Book a room early then.',
      'Bars stay open longest in the ski season. Check the hours at other times.',
      'It is 27 km from Kuusamo airport to Ruka, about 30 minutes.',
      'Ruka is in Kuusamo and is not part of the region of Lapland.',
    ],
    priority: 0.8,
  },
  {
    slug: 'pyha-luosto',
    name: 'Pyhä & Luosto',
    tag: 'Wilderness premium',
    region: 'Pelkosenniemi / Sodankylä',
    blurb: 'Two small fells and one nightclub.',
    img: '/images/ilta/pyha-rinne.webp', kohta: '50% 46%',
    pageTagline: 'Quiet evenings and dancing at Karhu.',
    intro: 'Pyhä and Luosto are on different sides of the same national park. The Karhu nightclub is in a hotel in Luosto. It has karaoke, bands and dances in spring. In Pyhä you can go to SportBar Pyhä, which closes at midnight. Otherwise the villages are quiet.',
    metaDescription: 'The amethyst fells. Two small fells, 35 km apart, sharing a national park.',
    venues: [
      { name: 'Nightclub Karhu', type: 'Nightclub', note: 'A nightclub in Lapland Hotels Luostotunturi. Karaoke, bands and dances in spring.' },
      { name: 'Santa\'s Hotel Aurora', type: 'Hotel bar', note: 'A hotel bar and restaurant by the forest in Luosto.' },
      { name: 'SportBar Pyhä', type: 'Sports bar', note: 'A bar in Pyhä village. It closes at midnight.' },
    ],
    knowList: [
      'The Karhu nightclub is in Luosto. You need a ride from Pyhä.',
      'At the amethyst mine you can dig for your own stone. Book in advance.',
      'National park trails start from both villages.',
      'Karhu stays open latest on spring dance nights. Ask the hotel about the hours.',
    ],
    priority: 0.7,
  },
  {
    slug: 'sodankyla',
    name: 'Sodankylä',
    tag: 'Cultural anchor',
    region: 'Central Lapland',
    blurb: 'A film festival in June, a couple of pubs at other times.',
    img: '/images/ilta/lappi-mannyt.webp', kohta: '50% 60%',
    pageTagline: 'Midnight Sun Film Festival.',
    intro: 'In June Sodankylä has the Midnight Sun Film Festival. Films are shown for five days, at night too, and it is light outside the whole time. At other times you can spend the evening in the hotel bar, at Piitsi Pub by the river or at Olohuone Tähti.',
    metaDescription: 'Sodankylä is a village on the Kitinen river, and once a year, in mid-June, it becomes the most surreal cinema festival in the world.',
    venues: [
      { name: 'Hotel Sodankylä Bar', type: 'Hotel bar', note: 'A hotel bar in the centre.' },
      { name: 'Piitsi Pub', type: 'Pub', note: 'A terrace by the Kitinen river. There are performers in summer.' },
      { name: 'Olohuone Tähti', type: 'Café and pub', note: 'A café and bar on Jäämerentie.' },
    ],
    knowList: [
      'The film festival is in mid-June. Book a room months ahead.',
      'At other times evenings are quiet.',
      'The old wooden church in the village is from the 17th century.',
      'Bars usually close early. They stay open later during the festival.',
    ],
    priority: 0.7,
  },
  {
    slug: 'kittila',
    name: 'Kittilä town',
    tag: 'Small town',
    region: 'Kittilä municipality',
    blurb: 'A quiet village near Levi.',
    img: '/images/card/venue-street-bar.webp', kohta: '60% 70%',
    pageTagline: 'A quiet evening near Levi.',
    intro: 'Kittilä village has a hotel bar and small pubs. There is no nightclub. The airport is close, so it is an easy place to stay before a morning flight. The drive to Levi takes about 20 minutes.',
    metaDescription: 'Kittilä is the municipal seat: 6 500 residents, the airport, and the people who staff Levi 18 km away.',
    venues: [
      { name: 'Hotel Kittilä Bar', type: 'Hotel bar', note: 'A hotel bar in the village.' },
    ],
    knowList: [
      'Many people who work in Levi live here.',
      'Ask the hotel when the bar is open.',
      'The airport is close to the village.',
      'If you want to dance, go to Levi. Book your ride back in advance.',
    ],
    priority: 0.7,
  },
  {
    slug: 'ivalo',
    name: 'Ivalo',
    tag: 'Small town',
    region: 'Inari municipality',
    blurb: 'The pub at Kultahippu and the lobby bar at Hotel Ivalo.',
    img: '/images/ilta/ivalo-kultahippu.webp', kohta: '50% 60%',
    pageTagline: 'A pub and hotel bars.',
    intro: 'Ivalo has the airport for Saariselkä and Inari. There is no nightclub in the village. Hotel Kultahippu has a pub, and Hotel Ivalo has a lobby bar and a restaurant.',
    metaDescription: 'Ivalo is the northernmost airport in Finland and the gateway to Inari, Saariselkä and the Sámi Homeland.',
    venues: [
      { name: 'Hotel Kultahippu Pub', type: 'Pub', note: 'The village pub by the Ivalojoki river.' },
      { name: 'Hotel Ivalo Lobby Bar', type: 'Hotel bar', note: 'A quiet bar next to the restaurant.' },
    ],
    knowList: [
      "Ivalo is Finland's northernmost airport.",
      'The drive to Saariselkä takes about half an hour. It has a nightclub.',
      'Ask the hotel about opening hours, because they change with the season.',
      'Book a taxi at the hotel reception.',
    ],
    priority: 0.7,
  },
  {
    slug: 'muonio',
    name: 'Muonio',
    tag: 'Small town',
    region: 'Western Lapland',
    blurb: 'Hotel bars near the national park.',
    img: '/images/card/city-muonio.webp', kohta: '30% 50%',
    pageTagline: 'A quiet evening near the fells.',
    intro: 'Just over 2,300 people live in Muonio. There is no nightclub. You can spend the evening at Harriniva or Jeris Lakeside Resort, which have a sauna and a bar. It is dark outside the village, so the northern lights show well on a clear night.',
    metaDescription: 'Muonio is 2 300 people and one of the gateways to Pallas-Yllästunturi National Park (1 020 km², third-biggest in Finland).',
    venues: [
      { name: 'Harriniva Wilderness Hotel', type: 'Hotel bar', note: 'A sauna, a restaurant and a bar by the river.' },
      { name: 'Jeris Lakeside Resort', type: 'Hotel bar', note: 'A restaurant and bar by Lake Jerisjärvi.' },
    ],
    knowList: [
      'There is no nightclub. People come here for nature.',
      'Bars close early. Ask the hotel about the hours.',
      'The nearest airport is in Kittilä.',
      'Turn off your head torch when you watch the northern lights. Your eyes soon get used to the dark.',
    ],
    priority: 0.6,
  },
  {
    slug: 'salla',
    name: 'Salla',
    tag: 'Small town',
    region: 'Eastern Lapland',
    blurb: 'A small ski resort and a pub with karaoke.',
    img: '/images/ilta/salla-keselmajarvi.webp', kohta: '50% 60%',
    pageTagline: 'Karaoke in the middle of nowhere.',
    intro: 'About 3,200 people live in Salla. The town advertises itself as being in the middle of nowhere. At weekends people go to the pub at Sallan Maja to sing karaoke and play board games. Other evenings are quiet. There is no nightclub.',
    metaDescription: 'In Salla the place for the evening is the restaurant Sallan Maja. Its pub, Majan Pubi, has karaoke and board games into the small hours.',
    venues: [
      { name: 'Ravintola Sallan Maja', type: 'Restaurant and pub', note: 'Karaoke and board games on Friday and Saturday. The age limit in the evening is 18.' },
      { name: 'Salla Wilderness Park', type: 'Café', note: 'Lunch and coffee in the daytime.' },
    ],
    knowList: [
      'The nearest airport is in Kuusamo.',
      'The Russian border is closed. You may not enter the border zone without a permit. The zone is marked with yellow signs.',
      'Majan Pubi stays open latest on Fridays. Check the hours before you go.',
      'As a joke, Salla bid for the 2032 Summer Games. The aim was to talk about global warming.',
    ],
    priority: 0.6,
  },
];

export const CITY_BY_SLUG = Object.fromEntries(CITIES.map((c) => [c.slug, c]));

/** Venues listed across all 14 city pages — computed from the data so no
 *  surface (home hero meta, nightclubs stat tile, booking stat card) can
 *  ever drift from what the site actually lists. */
export const VENUE_COUNT = CITIES.reduce((n, c) => n + c.venues.length, 0);
