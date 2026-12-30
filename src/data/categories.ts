export interface Category {
  slug: string;
  name: string;
  blurb: string;
  subcategories: string[];
  brands: string[];
}

/** Categories from the website plan. Adjust once the full item list is in. */
export const categories: Category[] = [
  {
    slug: 'mobiles',
    name: 'Mobiles',
    blurb: 'Smartphones and keypad phones',
    subcategories: ['Smartphones', 'Keypad phones'],
    brands: ['Apple', 'Samsung', 'OnePlus', 'Redmi', 'Vivo', 'Oppo'],
  },
  {
    slug: 'audio',
    name: 'Audio',
    blurb: 'Earbuds, neckbands, headphones and speakers',
    subcategories: ['Earbuds', 'Neckbands', 'Headphones', 'Speakers'],
    brands: ['boAt', 'JBL', 'OnePlus'],
  },
  {
    slug: 'power',
    name: 'Power and cables',
    blurb: 'Chargers, cables and power banks',
    subcategories: ['Chargers', 'Cables', 'Power banks'],
    brands: [],
  },
  {
    slug: 'accessories',
    name: 'Mobile accessories',
    blurb: 'Covers, screen guards, holders and memory cards',
    subcategories: ['Covers', 'Screen guards', 'Holders', 'Memory cards'],
    brands: [],
  },
  {
    slug: 'appliances',
    name: 'Home appliances',
    blurb: 'Washing machines, refrigerators and water purifiers',
    subcategories: ['Washing machines', 'Refrigerators', 'Water purifiers'],
    brands: ['LG', 'Samsung'],
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
