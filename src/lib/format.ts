import type { Item, ShopId, Stock } from '../data/items';

export function formatPrice(value: number | null): string {
  if (value == null) return 'Ask for price';
  return '₹' + value.toLocaleString('en-IN');
}

export function itemTitle(item: Item): string {
  return item.variant ? `${item.model}, ${item.variant}` : item.model;
}

export const stockText: Record<Stock, string> = {
  in: 'In stock',
  order: 'On order',
  confirm: 'Stock to confirm',
  no: 'Not available',
};

export const stockClass: Record<Stock, string> = {
  in: 'status-in',
  order: 'status-order',
  confirm: 'status-confirm',
  no: 'status-no',
};

const SHOP_ORDER: ShopId[] = ['tapri', 'spillow', 'kaza'];

function shopName(id: ShopId): string {
  return id.charAt(0).toUpperCase() + id.slice(1);
}

/** Shops where the item can be asked for (in stock or stock to confirm). */
export function availableShops(item: Item): ShopId[] {
  return SHOP_ORDER.filter((id) => item.stock[id] === 'in' || item.stock[id] === 'confirm');
}

/** Shops where the item is in stock. */
export function inStockShops(item: Item): ShopId[] {
  return SHOP_ORDER.filter((id) => item.stock[id] === 'in');
}

/** Short line for item cards, e.g. "In stock at Tapri, Spillow, Kaza". */
export function availabilityLine(item: Item): string {
  const inStock = inStockShops(item);
  if (inStock.length > 0) {
    return `In stock at ${inStock.map(shopName).join(', ')}`;
  }
  const ask = availableShops(item);
  if (ask.length > 0) {
    return `Stock: confirm with shop (${ask.map(shopName).join(', ')})`;
  }
  return 'Not in stock — ask the shop';
}

/** Booking message as in the plan: "I want to book [item, colour] at your Spillow shop." */
export function bookingMessage(item: Item, shopName: string): string {
  const what = itemTitle(item);
  return `I want to book ${what} at your ${shopName} shop.`;
}
