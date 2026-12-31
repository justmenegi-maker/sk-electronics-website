import type { ShopId } from './items';

export interface Shop {
  id: ShopId;
  name: string;
  label: string;
  address: string;
  /** Map pin shown under the address, e.g. "31.517538, 78.096829". */
  pin: string;
  timings: string;
  /** Phone / WhatsApp number in international format, digits only, e.g. "919459928289". */
  phone: string;
  whatsapp: string;
  email: string;
  lat: number;
  lng: number;
  /** Query for Google Maps links and the map embed. */
  mapQuery: string;
}

export interface RepairCentre {
  name: string;
  address: string;
  pin: string;
  timings: string;
  /** Phone / WhatsApp number in international format, digits only. */
  phone: string;
  whatsapp: string;
  email: string;
  lat: number;
  lng: number;
  mapQuery: string;
}

export interface Offer {
  title: string;
  text: string;
  /** Item ID to link to, e.g. "IP-11". Leave empty for a text-only offer. */
  itemId?: string;
  /** ISO date string, e.g. "2027-01-31". */
  ends: string;
}

export interface RepairService {
  title: string;
  text: string;
}

const TIMINGS = '9:00 AM – 7:00 PM, Mon – Sun';

/**
 * Shop details, given by the shop.
 * Numbers are stored in international format, digits only (91 + the number).
 */
export const site = {
  name: 'SK Electronics',
  tagline: 'Mobiles, audio, chargers and home appliances in Tapri, Spillow and Kaza.',
  repairNote:
    'Repair work is handled from our repair centre in Tapri. Call or message the repair centre to check the cost and the time needed.',
  shops: [
    {
      id: 'tapri',
      name: 'Tapri',
      label: 'Tapri shop',
      address: 'Tapri, Kinnaur, Himachal Pradesh',
      pin: '31.517538, 78.096829',
      timings: TIMINGS,
      phone: '919459928289',
      whatsapp: '919459928289',
      email: 'Dailyskmobile@email.com',
      lat: 31.517538,
      lng: 78.096829,
      mapQuery: '31.517538,78.096829',
    },
    {
      id: 'spillow',
      name: 'Spillow',
      label: 'Spillow shop',
      address: 'Spillow, Kinnaur, Himachal Pradesh',
      pin: '31.658204, 78.443010',
      timings: TIMINGS,
      phone: '918544715080',
      whatsapp: '918544715080',
      email: 'dailyskspillow@gmail.com',
      lat: 31.658204,
      lng: 78.443010,
      mapQuery: '31.658204,78.443010',
    },
    {
      id: 'kaza',
      name: 'Kaza',
      label: 'Kaza shop',
      address: 'Kaza, Lahaul and Spiti, Himachal Pradesh',
      pin: '32.223657, 78.073289',
      timings: TIMINGS,
      phone: '918894661587',
      whatsapp: '918894661587',
      email: 'Dailyskkaza@gmail.com',
      lat: 32.223657,
      lng: 78.073289,
      mapQuery: '32.223657,78.073289',
    },
  ] as Shop[],
  /** Tapri repair centre. */
  repair: {
    name: 'SK Electronics Repair, Tapri',
    address: 'Tapri, Kinnaur, Himachal Pradesh',
    pin: '31.516706, 78.097000',
    timings: TIMINGS,
    phone: '917807797879',
    whatsapp: '917807797879',
    email: 'Dailyskmobile@gmail.com',
    lat: 31.516706,
    lng: 78.097000,
    mapQuery: '31.516706,78.097000',
  } as RepairCentre,
  /**
   * Current offers. Example to add later:
   * { title: 'Festive offer', text: '...', itemId: 'IP-11', ends: '2027-01-31' }
   */
  offers: [] as Offer[],
  repairServices: [
    {
      title: 'Screen repair',
      text: 'Cracked or blank display. We check the model and fit a new display.',
    },
    {
      title: 'Battery replacement',
      text: 'Phone runs out of power fast? We test the battery and replace it.',
    },
    {
      title: 'Charging port',
      text: 'Phone will not charge or the cable is loose. We check the port and the cable.',
    },
    {
      title: 'Software help',
      text: 'Update, reset or setup help. Keep a backup of your data first.',
    },
  ] as RepairService[],
};

export function getShop(id: ShopId): Shop {
  const shop = site.shops.find((s) => s.id === id);
  if (!shop) throw new Error(`Unknown shop: ${id}`);
  return shop;
}

/** Build a wa.me link. Returns null when no number is set. */
export function whatsappLink(number: string, text: string): string | null {
  const digits = number.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(text)}`;
}

export function telLink(number: string): string | null {
  const digits = number.replace(/[^\d+]/g, '');
  if (!digits) return null;
  return `tel:${digits}`;
}

/** "+91 94599 28289" from "919459928289". */
export function prettyPhone(number: string): string {
  const digits = number.replace(/\D/g, '');
  if (digits.length === 12 && digits.startsWith('91')) {
    const rest = digits.slice(2);
    return `+91 ${rest.slice(0, 5)} ${rest.slice(5)}`;
  }
  if (digits.length === 10) return `${digits.slice(0, 5)} ${digits.slice(5)}`;
  return number;
}
