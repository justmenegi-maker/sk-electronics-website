import fs from 'node:fs';
import path from 'node:path';
import type { Item } from '../data/items';

/**
 * Product photos live in public/images/items/. Name each file after the item
 * ID (for example IP-16.jpg) or use the "Photo file" column in the sheet.
 * If the file is missing, a clean placeholder is shown instead.
 */
export function itemPhotoUrl(item: Item): string {
  const file = item.photo || `${item.id}.jpg`;
  const full = path.join(process.cwd(), 'public', 'images', 'items', file);
  if (fs.existsSync(full)) {
    return `/images/items/${encodeURIComponent(file)}`;
  }
  return '/images/placeholder-phone.svg';
}

export function hasRealPhoto(item: Item): boolean {
  const file = item.photo || `${item.id}.jpg`;
  const full = path.join(process.cwd(), 'public', 'images', 'items', file);
  return fs.existsSync(full);
}
