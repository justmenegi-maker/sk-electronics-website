import fs from 'node:fs';
import path from 'node:path';
import type { Item } from '../data/items';
import { itemPhotos } from '../data/photos';

/**
 * Product images.
 *
 * First the base64 image in src/data/photos/ for the item ID (if one exists).
 * Then a photo file in public/images/items/, named after the item ID
 * (for example IP-16.jpg) or the "Photo file" column in the sheet.
 * If both are missing, a clean placeholder is shown instead.
 */
export function itemPhotoUrl(item: Item): string {
  const inline = itemPhotos[item.id];
  if (inline) return inline;
  const file = item.photo || `${item.id}.jpg`;
  const full = path.join(process.cwd(), 'public', 'images', 'items', file);
  if (fs.existsSync(full)) {
    return `/images/items/${encodeURIComponent(file)}`;
  }
  return '/images/placeholder-phone.svg';
}

export function hasRealPhoto(item: Item): boolean {
  if (itemPhotos[item.id]) return true;
  const file = item.photo || `${item.id}.jpg`;
  const full = path.join(process.cwd(), 'public', 'images', 'items', file);
  return fs.existsSync(full);
}
