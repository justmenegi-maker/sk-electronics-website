import fs from 'node:fs';
import path from 'node:path';
import type { Item } from '../data/items';
import { itemPhotos, itemThumbs } from '../data/photos';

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

export function itemPhotoThumbUrl(item: Item): string {
  const inline = itemThumbs[item.id] || itemPhotos[item.id];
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
