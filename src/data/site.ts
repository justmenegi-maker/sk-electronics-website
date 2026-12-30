import type { ShopId } from './items';

export interface Shop {
  id: ShopId;
  name: string;
  label: string;
  address: string;
  timings: string;
  /** Sales / WhatsApp number in international format, digits only, e.g. "919876543210". */
  phone: string;
  whatsapp: string;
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

/**
 * Shop details. Addresses, timings, phone numbers, the WhatsApp numbers and
 * the Tapri repair number were NOT in the plan. Fill them in below before
 * publishing. Leave a field as "" and the site shows "coming soon" for it.
 */
export const site = {
  name: 'SK Electronics',
  tagline: 'Mobiles, audio, chargers and home appliances in Tapri, Spillow and Kaza.',
  repairNote:
    'Repair work is handled from our Tapri shop. Call the repair number to check the cost and the time needed.',
  shops: [
    {
      id: 'tapri',
      name: 'Tapri',
      label: 'Tapri shop',
      address: 'Tapri, Kinnaur, Himachal Pradesh',
      timings: '',
      phone: '',
      whatsapp: '',
      lat: 31.53,
      lng: 78.55,
      mapQuery: 'SK Electronics Tapri Kinnaur Himachal Pradesh',
    },
    {
      id: 'spillow',
      name: 'Spillow',
      label: 'Spillow shop',
      address: 'Spillow, Kinnaur, Himachal Pradesh',
      timings: '',
      phone: '',
      whatsapp: '',
      lat: 31.48,
      lng: 78.38,
      mapQuery: 'SK Electronics Spillow Kinnaur Himachal Pradesh',
    },
    {
      id: 'kaza',
      name: 'Kaza',
      label: 'Kaza shop',
      address: 'Kaza, Kinnaur, Himachal Pradesh',
      timings: '',
      phone: '',
      whatsapp: '',
      lat: 32.226,
      lng: 78.071,
      mapQuery: 'SK Electronics Kaza Kinnaur Himachal Pradesh',
    },
  ] as Shop[],
  /**
   * Tapri repair number. Digits only, international format, e.g. "919876543210".
   * Empty = shown as "coming soon".
   */
  repairPhone: '',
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
