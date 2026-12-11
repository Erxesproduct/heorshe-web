export interface DeliveryZone {
  id: string;
  name: { mn: string; en: string };
  districts: { mn: string; en: string };
  eta: { mn: string; en: string };
  feeMnt: number;
  eligibleForFreeThreshold: boolean;
}

/** Free Ulaanbaatar delivery on orders >= 150,000₮ */
export const FREE_DELIVERY_THRESHOLD_MNT = 150000;

export const DELIVERY_ZONES: DeliveryZone[] = [
  {
    id: 'ub-central',
    name: { mn: 'УБ төвийн бүс (А бүс)', en: 'Ulaanbaatar Central (Zone A)' },
    districts: {
      mn: 'СБД, ЧД, БГД, ХУД, БЗД-ийн төвийн хороонууд',
      en: 'Sukhbaatar, Chingeltei, Bayangol, Khan-Uul & central Bayanzurkh',
    },
    eta: {
      mn: '24 цагийн дотор хүргэнэ',
      en: 'Delivered within 24 hours',
    },
    feeMnt: 5000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'ub-outer',
    name: { mn: 'УБ захын бүс (Б бүс)', en: 'Ulaanbaatar Extended (Zone B)' },
    districts: {
      mn: 'Яармаг, Нисэх, Зайсан, СХД болон хотын захын бүс',
      en: 'Yarmag, Nisekh, Zaisan, Songinokhairkhan & outer UB districts',
    },
    eta: {
      mn: '24–48 цагийн дотор хүргэнэ',
      en: 'Delivered within 24–48 hours',
    },
    feeMnt: 8000,
    eligibleForFreeThreshold: true,
  },
  {
    id: 'regional',
    name: { mn: 'Орон нутаг (Эрдэнэт & 21 аймаг)', en: 'Regional (Erdenet & 21 Aimags)' },
    districts: {
      mn: 'Эрдэнэт, Дархан болон бусад аймаг руу унаанд тавьж өгнө',
      en: 'Intercity courier dispatch to Erdenet, Darkhan & all provinces',
    },
    eta: {
      mn: '1–3 ажлын өдөр',
      en: '1–3 business days',
    },
    feeMnt: 10000,
    eligibleForFreeThreshold: false,
  },
  {
    id: 'store-pickup',
    name: { mn: 'Салбараас өөрөө авах (5 салбар)', en: 'In-Store Pickup (5 Branches)' },
    districts: {
      mn: 'УИД 5F · Соёолж молл 7F · Парк-Од молл 5F · Яармаг United Mall 3F · Эрдэнэт Rose Town',
      en: 'State Dept Store 5F · Soyolj Mall 7F · Park-Od Mall 5F · United Mall 3F · Erdenet Rose Town',
    },
    eta: {
      mn: 'Өдөр бүр 10:00 – 20:00 цагийн хооронд бэлэн',
      en: 'Ready daily 10:00 – 20:00',
    },
    feeMnt: 0,
    eligibleForFreeThreshold: true,
  },
];

export function calculateDeliveryFee(zoneId: string, subtotalMnt: number): number {
  const zone = DELIVERY_ZONES.find((item) => item.id === zoneId) ?? DELIVERY_ZONES[0];
  if (zone.feeMnt === 0) return 0;
  if (zone.eligibleForFreeThreshold && subtotalMnt >= FREE_DELIVERY_THRESHOLD_MNT) {
    return 0;
  }
  return zone.feeMnt;
}

export type OrderStatusKey =
  | 'new'
  | 'paid'
  | 'packing'
  | 'out_for_delivery'
  | 'delivered';

export interface OrderStatusDefinition {
  key: OrderStatusKey;
  label: { mn: string; en: string };
  description: { mn: string; en: string };
}

export const ORDER_STATUSES: OrderStatusDefinition[] = [
  {
    key: 'new',
    label: { mn: 'Захиалга үүссэн', en: 'Order Placed' },
    description: {
      mn: 'Таны захиалга erxes 3.0 системд бүртгэгдлээ',
      en: 'Order registered in erxes 3.0',
    },
  },
  {
    key: 'paid',
    label: { mn: 'QPay баталгаажсан', en: 'QPay Confirmed' },
    description: {
      mn: 'Төлбөр амжилттай баталгаажиж eBarimt баримт үүслээ',
      en: 'Payment confirmed & eBarimt receipt issued',
    },
  },
  {
    key: 'packing',
    label: { mn: 'Бэлтгэж савлаж байна', en: 'Packing Order' },
    description: {
      mn: 'HEORSHE агуулахаас барааг шалгаж ариутгасан савлагаанд бэлтгэж байна',
      en: 'Inspecting and hygienically packing your HEORSHE items',
    },
  },
  {
    key: 'out_for_delivery',
    label: { mn: 'Хүргэлтэд гарсан', en: 'Out for Delivery' },
    description: {
      mn: 'Хүргэлтийн ажилтан замдаа гарлаа (утас нээлттэй байлгана уу)',
      en: 'Courier is en route to your address',
    },
  },
  {
    key: 'delivered',
    label: { mn: 'Хүргэгдсэн', en: 'Delivered' },
    description: {
      mn: 'Захиалагчид амжилттай хүлээлгэн өглөө',
      en: 'Successfully delivered to customer',
    },
  },
];
