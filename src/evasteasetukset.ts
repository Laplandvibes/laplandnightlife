import type { Evasteasetukset } from './shared/evasteet/asetukset';

/** Sivuston laplandnightlife.com evästeasetukset. Kaikki muu evästelipusta on verkoston yhteistä (src/shared/evasteet). */
export const EVASTEET: Evasteasetukset = {
  avain: 'laplandnightlife_cookie_consent',
  ryhmat: [{ tunnus: 'analytics' }, { tunnus: 'marketing' }],
  kaytanto: '/cookie-policy',
  domain: 'laplandnightlife.com',
  palvelut: {
    googleAnalytics: 'G-R1MNNKEY0X',
    getYourGuide: 'VRMKD7N',
  },
};
