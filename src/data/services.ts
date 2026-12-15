import type { Locale } from '../config/site';

/**
 * แหล่งข้อมูลบริการเดียว — แก้ข้อความ / ราคา / ความจุที่นี่
 * ฟิลด์ที่ยังต้องยืนยันจากหน้าเว็บเดิม: ดูคอมเมนต์ `TODO: confirm`
 */
export type ServiceSlug = 'van-rental' | 'taxi-rental' | 'private-car-rental';

export type ServiceCopy = {
  title: string;
  shortTitle: string;
  audience: string;
  capacity: string;
  highlight: string;
  /** TODO: confirm pricing from legacy product pages */
  price: string;
  summary: string;
  body: string[];
  seoTitle: string;
  seoDescription: string;
};

export type ServiceItem = {
  slug: ServiceSlug;
  image: string;
  order: number;
  th: ServiceCopy;
  en: ServiceCopy;
};

export const services: ServiceItem[] = [
  {
    slug: 'van-rental',
    order: 1,
    image: '/images/service-van-rental.webp',
    th: {
      shortTitle: 'เช่ารถตู้',
      title: 'เช่ารถตู้ VIP พร้อมคนขับ',
      audience: 'กลุ่มเพื่อน ครอบครัว คณะทัวร์ขนาดเล็ก หรือนักท่องเที่ยวที่ต้องการความสะดวกและความบันเทิงระหว่างเดินทาง',
      capacity: 'รถตู้ VIP 14 ที่นั่ง',
      highlight: 'คาราโอเกะในรถ พื้นที่กว้าง แอร์เย็นฉ่ำ',
      // TODO: confirm daily / charter rates from legacy page
      price: 'สอบถามราคาตามเส้นทาง',
      summary:
        'เหมาะกับทริปกลุ่มที่อยากเดินทางสบาย พร้อมระบบคาราโอเกะและความบันเทิงตลอดทาง',
      body: [
        'บริการเช่ารถตู้ VIP พร้อมคนขับสำหรับกลุ่มเพื่อน ครอบครัว คณะทัวร์ขนาดเล็ก และนักท่องเที่ยวที่ต้องการความสะดวกสบายระหว่างเดินทาง',
        'จุดเด่นของแบรนด์คือระบบคาราโอเกะในรถ ห้องโดยสารกว้าง และพื้นที่วางสัมภาระครบ เหมาะทั้งทริปวันเดียวและค้างคืนทั่วไทย',
        'สามารถออกแบบเส้นทางเอง หรือเลือกแพ็กเกจยอดนิยม เช่น เขาใหญ่ พัทยา และตลาดน้ำดำเนินสะดวก–ตลาดร่มหุบ',
      ],
      seoTitle: 'เช่ารถตู้ VIP พร้อมคนขับ มีคาราโอเกะ | Van Thai Karaoke Tour',
      seoDescription:
        'เช่ารถตู้ VIP 14 ที่นั่งพร้อมคนขับและคาราโอเกะ เที่ยวทั่วไทย จองง่าย โทร 083-776-3995',
    },
    en: {
      shortTitle: 'Van Rental',
      title: 'VIP Van Rental with Driver',
      audience:
        'Friend groups, families, small tour parties, and travelers who want comfort plus entertainment on the road',
      capacity: 'VIP 14-seater van',
      highlight: 'Onboard karaoke, spacious cabin, strong A/C',
      price: 'Quote by route',
      summary:
        'Ideal for group trips that need comfort, luggage space, and karaoke entertainment throughout the journey.',
      body: [
        'Private VIP van rental with a professional driver for families, friends, small tour groups, and international travelers.',
        'Our signature feature is the onboard karaoke system, paired with a roomy cabin and generous luggage space for day trips or multi-day tours across Thailand.',
        'Customize your itinerary or choose popular packages such as Khao Yai, Pattaya, and Damnoen Saduak–Maeklong.',
      ],
      seoTitle: 'VIP Van Rental with Driver & Karaoke | Van Thai Karaoke Tour',
      seoDescription:
        'Book a private VIP 14-seater van with driver and karaoke in Thailand. Easy booking via WhatsApp, Line, and phone.',
    },
  },
  {
    slug: 'taxi-rental',
    order: 2,
    image: '/images/service-taxi.webp',
    th: {
      shortTitle: 'เช่ารถแท็กซี่',
      title: 'เช่ารถแท็กซี่พร้อมคนขับ',
      audience: 'ผู้เดินทางคนเดียว คู่รัก หรือกลุ่มขนาดเล็กที่ต้องการความคล่องตัว รับ-ส่ง หรือเที่ยวเฉพาะจุด',
      // TODO: confirm passenger/luggage capacity from legacy page
      capacity: 'เหมาะกับผู้โดยสารกลุ่มเล็ก',
      highlight: 'คล่องตัว รับ-ส่งไว ประหยัดกว่าเหมารถตู้ทั้งคัน',
      // TODO: confirm per-km / hourly / daily rates
      price: 'สอบถามราคาตามระยะทางหรือเหมาชั่วโมง',
      summary:
        'ทางเลือกคล่องตัวสำหรับรับ-ส่งสนามบิน ท่องเที่ยวจุดเดียว หรือเดินทางในเมืองในงบที่คุ้มกว่า',
      body: [
        'บริการเช่ารถแท็กซี่พร้อมคนขับสำหรับผู้เดินทางคนเดียว คู่รัก และกลุ่มขนาดเล็กที่ต้องการความคล่องตัว',
        'เหมาะกับงานรับ-ส่งสนามบิน เดินทางในเมือง หรือเที่ยวเฉพาะจุด โดยไม่ต้องเหมารถตู้ทั้งคัน',
        'ติดต่อทีมงานเพื่อแจ้งจุดรับ-ส่งและเวลาเดินทาง จะช่วยเสนอรูปแบบการคิดราคาที่เหมาะสม',
      ],
      seoTitle: 'เช่ารถแท็กซี่พร้อมคนขับ | Van Thai Karaoke Tour',
      seoDescription:
        'เช่ารถแท็กซี่พร้อมคนขับ รับ-ส่งคล่องตัว จองง่าย โทร 083-776-3995',
    },
    en: {
      shortTitle: 'Taxi Rental',
      title: 'Taxi Rental with Driver',
      audience:
        'Solo travelers, couples, or small groups who want flexible point-to-point transfers',
      capacity: 'Best for small passenger groups',
      highlight: 'Agile transfers, faster point-to-point, better value than a full van charter',
      price: 'Quote by distance or hourly charter',
      summary:
        'A flexible option for airport transfers, single-stop sightseeing, or in-city travel on a lighter budget.',
      body: [
        'Taxi rental with driver for solo travelers, couples, and small groups who need mobility without chartering a full van.',
        'Ideal for airport transfers, city travel, or short destination hops.',
        'Share your pickup point and schedule with us for a clear quote.',
      ],
      seoTitle: 'Taxi Rental with Driver in Thailand | Van Thai Karaoke Tour',
      seoDescription:
        'Book a taxi with driver for flexible transfers in Thailand. Contact via WhatsApp, Line, or phone.',
    },
  },
  {
    slug: 'private-car-rental',
    order: 3,
    image: '/images/service-private-car.webp',
    th: {
      shortTitle: 'เช่ารถยนต์นั่งส่วนบุคคล',
      title: 'เช่ารถยนต์นั่งส่วนบุคคลพร้อมคนขับ',
      audience: 'ครอบครัวขนาดเล็ก นักธุรกิจ หรือนักท่องเที่ยวที่ต้องการความเป็นส่วนตัวและความคล่องตัว',
      // TODO: confirm model / seat / luggage details from legacy page
      capacity: 'รถยนต์นั่งส่วนบุคคลสำหรับกลุ่มเล็ก',
      highlight: 'เป็นส่วนตัว นั่งสบาย เหมาะกับทริปธุรกิจและครอบครัวเล็ก',
      // TODO: confirm rental rates / chauffeur terms
      price: 'สอบถามราคาตามแพ็กเกจ',
      summary:
        'ทางเลือกส่วนตัวสำหรับครอบครัวเล็กและนักธุรกิจที่ต้องการความนุ่มนวลและความคล่องตัวในการเดินทาง',
      body: [
        'บริการเช่ารถยนต์นั่งส่วนบุคคลพร้อมคนขับ สำหรับครอบครัวขนาดเล็ก นักธุรกิจ และนักท่องเที่ยวที่ต้องการความเป็นส่วนตัว',
        'เหมาะกับทริปที่เน้นความสะดวก ความเงียบสงบ และการเดินทางที่ยืดหยุ่นตามตารางของคุณ',
        'แจ้งแผนการเดินทางมาได้เลย ทีมงานจะช่วยจัดรถและใบเสนอราคาให้เหมาะสม',
      ],
      seoTitle: 'เช่ารถยนต์นั่งส่วนบุคคลพร้อมคนขับ | Van Thai Karaoke Tour',
      seoDescription:
        'เช่ารถยนต์นั่งส่วนบุคคลพร้อมคนขับ สำหรับครอบครัวเล็กและนักธุรกิจ โทร 083-776-3995',
    },
    en: {
      shortTitle: 'Private Car Rental',
      title: 'Private Car Rental with Driver',
      audience:
        'Small families, business travelers, or visitors who want privacy and flexible movement',
      capacity: 'Private passenger car for small groups',
      highlight: 'Private, comfortable, ideal for business and small-family trips',
      price: 'Quote by package',
      summary:
        'A private option for small families and business travelers who prefer a quieter, more flexible ride.',
      body: [
        'Private car rental with driver for small families, business travelers, and guests who value privacy.',
        'Best for comfortable point-to-point travel with a schedule tailored to you.',
        'Tell us your itinerary and we will arrange the right vehicle with a clear quote.',
      ],
      seoTitle: 'Private Car Rental with Driver | Van Thai Karaoke Tour',
      seoDescription:
        'Book a private car with driver in Thailand for small families and business travel.',
    },
  },
];

export const comparisonRows = {
  th: [
    { key: 'audience', label: 'เหมาะกับใคร' },
    { key: 'capacity', label: 'จำนวนผู้โดยสาร / รถ' },
    { key: 'highlight', label: 'จุดเด่นบริการ' },
    { key: 'price', label: 'เรทราคาเริ่มต้น' },
  ],
  en: [
    { key: 'audience', label: 'Best for' },
    { key: 'capacity', label: 'Capacity / vehicle' },
    { key: 'highlight', label: 'Key benefits' },
    { key: 'price', label: 'Starting rate' },
  ],
} as const;

export function getServices() {
  return [...services].sort((a, b) => a.order - b.order);
}

export function getService(slug: string) {
  return services.find((item) => item.slug === slug);
}

export function getServiceCopy(item: ServiceItem, locale: Locale): ServiceCopy {
  return item[locale];
}
