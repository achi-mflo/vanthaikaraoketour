export const siteConfig = {
  name: 'Van Thai Karaoke Tour',
  shortName: 'VANTHAI',
  ownerName: 'Mr. Sophon Tanpoo',
  domain: 'vanthaikaraoketour.com',
  url: 'https://vanthaikaraoketour.com',
  logo: '/logo.png',
  phoneDisplay: '083-776-3995',
  phoneIntl: '+66 83-776-3995',
  phoneTel: 'tel:+66837763995',
  email: 'sophon752@gmail.com',
  emailMailto: 'mailto:sophon752@gmail.com',
  whatsapp: 'https://wa.me/66837763995',
  lineUrl: 'https://lin.ee/HqSC9pU',
  paymentAccepted: ['Cash', 'Bank Transfer', 'PayPal'] as const,
  areaServed: 'Thailand',
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=100057191780387',
  },
  credit: {
    label: 'D&M by NORTH BYTE',
    url: 'https://www.facebook.com/NORTHBYTE.fb',
  },
  icons: {
    line: '/icons/line-app.png',
    whatsapp: '/icons/whatsapp.png',
    facebook: '/icons/facebook.png',
  },
} as const;

export type Locale = 'th' | 'en';

export const defaultLocale: Locale = 'th';
export const locales: Locale[] = ['th', 'en'];
