import { seedItems, type Item, type ShopId, type Stock } from '../data/items';
import { categories, type Category } from '../data/categories';

/**
 * Item source.
 *
 * If ITEMS_SHEET_CSV_URL is set, items are read from that Google Sheet CSV at
 * build time (per the plan: the site reads the sheet on each rebuild).
 * If it is not set, the seed list in src/data/items.ts is used.
 *
 * Sheet columns (row 1 = headers):
 * Item ID | Category | Sub-category | Brand | Model | Variant | MRP | Shop price |
 * Tapri | Spillow | Kaza | Key features | Warranty | Photo file | Featured
 */

const CATEGORY_ALIASES: Record<string, string> = {
  mobile: 'mobiles',
  mobiles: 'mobiles',
  smartphone: 'mobiles',
  smartphones: 'mobiles',
  audio: 'audio',
  power: 'power',
  'power and cables': 'power',
  'power & cables': 'power',
  cables: 'power',
  chargers: 'power',
  accessories: 'accessories',
  'mobile accessories': 'accessories',
  appliances: 'appliances',
  'home appliances': 'appliances',
};

function parseCSV(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let cell = '';
  let inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"') {
        if (text[i + 1] === '"') {
          cell += '"';
          i++;
        } else {
          inQuotes = false;
        }
      } else {
        cell += ch;
      }
    } else if (ch === '"') {
      inQuotes = true;
    } else if (ch === ',') {
      row.push(cell);
      cell = '';
    } else if (ch === '\n' || ch === '\r') {
      if (ch === '\r' && text[i + 1] === '\n') i++;
      row.push(cell);
      rows.push(row);
      row = [];
      cell = '';
    } else {
      cell += ch;
    }
  }
  if (cell.length > 0 || row.length > 0) {
    row.push(cell);
    rows.push(row);
  }
  return rows.filter((r) => r.some((c) => c.trim() !== ''));
}

function parseStock(value: string): Stock {
  const v = value.trim().toLowerCase();
  if (['in', 'in stock', 'yes', 'available'].includes(v)) return 'in';
  if (['on order', 'order', 'ordered'].includes(v)) return 'order';
  if (['no', 'out', 'out of stock', 'not available'].includes(v)) return 'no';
  return 'confirm';
}

function slugify(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function parsePrice(value: string): number | null {
  const digits = value.replace(/[^\d]/g, '');
  return digits ? Number(digits) : null;
}

function rowToItem(headers: string[], cells: string[]): Item | null {
  const get = (...names: string[]): string => {
    for (const name of names) {
      const idx = headers.indexOf(name);
      if (idx >= 0) return (cells[idx] ?? '').trim();
    }
    return '';
  };

  const id = get('item id', 'id', 'sku');
  const model = get('model', 'brand and model', 'item', 'name');
  if (!id || !model) return null;

  const rawCategory = get('category');
  const category = CATEGORY_ALIASES[rawCategory.toLowerCase()] ?? slugify(rawCategory) ?? 'other';

  const features = get('key features', 'features')
    .split(/\r?\n|;|•/)
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 3);

  const photo = get('photo file', 'photo', 'image');

  return {
    id,
    category,
    subcategory: get('sub-category', 'subcategory', 'sub category') || 'Other',
    brand: get('brand') || model.split(' ')[0],
    model,
    variant: get('variant'),
    mrp: parsePrice(get('mrp')),
    price: parsePrice(get('shop price', 'price')),
    stock: {
      tapri: parseStock(get('tapri')),
      spillow: parseStock(get('spillow', 'spillo')),
      kaza: parseStock(get('kaza')),
    },
    features,
    warranty: get('warranty'),
    photo: photo || undefined,
    featured: ['yes', 'y', 'true', '1'].includes(get('featured').toLowerCase()),
  };
}

async function loadFromSheet(url: string): Promise<Item[]> {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`Could not load the items sheet (${res.status} ${res.statusText}): ${url}`);
  }
  const rows = parseCSV(await res.text());
  if (rows.length < 2) return [];
  const headers = rows[0].map((h) => h.trim().toLowerCase());
  return rows
    .slice(1)
    .map((cells) => rowToItem(headers, cells))
    .filter((item): item is Item => item !== null);
}

export async function getItems(): Promise<Item[]> {
  const env = import.meta.env as Record<string, string | undefined>;
  const sheetUrl = env.ITEMS_SHEET_CSV_URL;
  if (sheetUrl) {
    return loadFromSheet(sheetUrl);
  }
  return seedItems;
}

export function getCategories(items: Item[]): Category[] {
  // Always show the planned categories, even when they have no items yet.
  const known = new Set(categories.map((c) => c.slug));
  const extra = [...new Set(items.map((i) => i.category))]
    .filter((slug) => slug && !known.has(slug))
    .map((slug) => ({
      slug,
      name: slug.charAt(0).toUpperCase() + slug.slice(1),
      blurb: '',
      subcategories: [],
      brands: [],
    }));
  return [...categories, ...extra];
}

export type { ShopId };
