import type { APIRoute } from 'astro';
import { getItems, getCategories } from '../lib/catalog';
import { formatPrice, availabilityLine, itemTitle } from '../lib/format';

export const GET: APIRoute = async () => {
  const items = await getItems();
  const cats = getCategories(items);
  const catName = (slug: string) => cats.find((c) => c.slug === slug)?.name ?? slug;
  const brands = [...new Set(items.map((i) => i.brand))].sort((a, b) => a.localeCompare(b));

  const data = {
    categories: cats.map((c) => ({ slug: c.slug, name: c.name })),
    brands,
    items: items.map((item) => {
      const title = itemTitle(item);
      return {
        id: item.id,
        title,
        brand: item.brand,
        category: item.category,
        categoryName: catName(item.category),
        priceText: formatPrice(item.price),
        avail: availabilityLine(item),
        text: [item.id, item.brand, title, item.model, item.variant, item.subcategory, catName(item.category)]
          .join(' ')
          .toLowerCase(),
      };
    }),
  };

  return new Response(JSON.stringify(data), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
};
