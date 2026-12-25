import type { Lang } from '../i18n/useLang';

/** Yökerholuettelon aukiolot sanoina kaikilla 12 kielellä (pages/Nightclubs.tsx). */

export type OpenKey =
  | 'gigNights'
  | 'dailyLate'
  | 'weekends'
  | 'wedSat'
  | 'friSatDisco'
  | 'dailySeason'
  | 'seasonal';

export interface UpliftDict {
  open: Record<OpenKey, string>;
}

export const UPLIFT: Record<Lang, UpliftDict> = {
  en: {
    open: {
      gigNights: 'Gig nights, until 03:30',
      dailyLate: 'Daily 22–04:30',
      weekends: 'Weekends',
      wedSat: 'Wed–Sat',
      friSatDisco: 'Fri–Sat disco',
      dailySeason: 'Daily in season',
      seasonal: 'Seasonal',
    },
  },
  fi: {
    open: {
      gigNights: 'Keikkailtoina, 03:30 asti',
      dailyLate: 'Joka päivä 22–04:30',
      weekends: 'Viikonloppuisin',
      wedSat: 'Ke–la',
      friSatDisco: 'Pe–la disko',
      dailySeason: 'Päivittäin sesongissa',
      seasonal: 'Sesonkiaikaan',
    },
  },
  de: {
    open: {
      gigNights: 'An Konzertabenden, bis 03:30',
      dailyLate: 'Täglich 22–04:30',
      weekends: 'Wochenenden',
      wedSat: 'Mi–Sa',
      friSatDisco: 'Fr–Sa Disco',
      dailySeason: 'Täglich in der Saison',
      seasonal: 'Saisonal',
    },
  },
  ja: {
    open: {
      gigNights: 'ライブのある夜、03:30まで',
      dailyLate: '毎日22時〜04:30',
      weekends: '週末',
      wedSat: '水〜土',
      friSatDisco: '金・土はディスコ',
      dailySeason: 'シーズン中は毎日',
      seasonal: '季節営業',
    },
  },
  es: {
    open: {
      gigNights: 'Noches de concierto, hasta las 03:30',
      dailyLate: 'Todos los días 22–04:30',
      weekends: 'Fines de semana',
      wedSat: 'Mié–sáb',
      friSatDisco: 'Vie–sáb disco',
      dailySeason: 'A diario en temporada',
      seasonal: 'Estacional',
    },
  },
  'pt-BR': {
    open: {
      gigNights: 'Noites de show, até as 03:30',
      dailyLate: 'Todos os dias 22–04:30',
      weekends: 'Fins de semana',
      wedSat: 'Qua–sáb',
      friSatDisco: 'Sex–sáb discoteca',
      dailySeason: 'Diariamente na temporada',
      seasonal: 'Sazonal',
    },
  },
  'zh-CN': {
    open: {
      gigNights: '演出之夜，至 03:30',
      dailyLate: '每天 22:00–04:30',
      weekends: '周末',
      wedSat: '周三至周六',
      friSatDisco: '周五、周六迪斯科',
      dailySeason: '雪季每天营业',
      seasonal: '季节性营业',
    },
  },
  ko: {
    open: {
      gigNights: '공연이 있는 밤, 03:30까지',
      dailyLate: '매일 22시–04:30',
      weekends: '주말',
      wedSat: '수–토',
      friSatDisco: '금–토 디스코',
      dailySeason: '시즌 중 매일',
      seasonal: '시즌 한정',
    },
  },
  fr: {
    open: {
      gigNights: "Soirs de concert, jusqu'à 3 h 30",
      dailyLate: 'Tous les jours 22 h – 4 h 30',
      weekends: 'Week-ends',
      wedSat: 'Mer–sam',
      friSatDisco: 'Ven–sam disco',
      dailySeason: 'Tous les jours en saison',
      seasonal: 'Saisonnier',
    },
  },
  it: {
    open: {
      gigNights: 'Sere di concerto, fino alle 03:30',
      dailyLate: 'Tutti i giorni 22–04:30',
      weekends: 'Weekend',
      wedSat: 'Mer–sab',
      friSatDisco: 'Ven–sab disco',
      dailySeason: 'Tutti i giorni in stagione',
      seasonal: 'Stagionale',
    },
  },
  nl: {
    open: {
      gigNights: 'Concertavonden, tot 03:30',
      dailyLate: 'Dagelijks 22–04:30',
      weekends: 'Weekenden',
      wedSat: 'Wo–za',
      friSatDisco: 'Vr–za disco',
      dailySeason: 'Dagelijks in het seizoen',
      seasonal: 'Seizoensgebonden',
    },
  },
  sv: {
    open: {
      gigNights: 'Spelningskvällar, till 03:30',
      dailyLate: 'Varje dag 22–04:30',
      weekends: 'Helger',
      wedSat: 'Ons–lör',
      friSatDisco: 'Fre–lör disco',
      dailySeason: 'Dagligen under säsongen',
      seasonal: 'Säsongsöppet',
    },
  },
};
