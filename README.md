# SK Electronics website

Catalogue and booking site for SK Electronics, Tapri, Spillow and Kaza.
Built with [Astro](https://astro.build) as a static site.

Customers browse items, pick a shop, and book on WhatsApp or by phone. They collect from the shop.
There is no online payment and no home delivery.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # static site in dist/
npm run preview  # preview the built site
```

## Pages

| Page | Path |
| --- | --- |
| Home (search, featured item, categories, new arrivals, shops) | `/` |
| Category (item grid with brand, price and shop filters) | `/category/<slug>/` |
| Item (photos, price, features, warranty, stock by shop, Book) | `/item/<ID>/` |
| Offers | `/offers/` |
| Repair | `/repair/` |
| Shops | `/shops/` |
| About and how booking works | `/about/` |

Search runs in the browser from `/search-index.json`. It suggests items as you type and filters by
category and brand. The search bar, header and cards use a glass blur. On browsers without blur
they fall back to a solid bar. Animations turn off for people who prefer less motion. A dark mode
follows the device setting.

## What you must fill in

The plan lists these as "needed from the client". They are empty in this build.

1. **Shop details** — `src/data/site.ts`
   - `shops[].address`: full address for Tapri, Spillow and Kaza.
   - `shops[].timings`: opening hours.
   - `shops[].phone`: sales number (digits only, with country code, e.g. `919876543210`).
   - `shops[].whatsapp`: WhatsApp number (digits only, with country code).
   - `repairPhone`: Tapri repair number.
   - Until a number is filled in, the site says "coming soon" for it and the Book buttons are
     disabled for it.
2. **Item photos** — put files in `public/images/items/`, named after the item ID
   (`IP-16.jpg`) or by the `Photo file` column. Use your own photos, brand press-kit images or
   images the distributor allows. Items without a photo show a placeholder.
3. **Logo** — `public/images/logo.svg` is a simple text mark. Replace it with the shop logo.
4. **Item details** — prices, stock, feature points and warranty in `src/data/items.ts` are
   drafts from the plan. The plan says the phone prices came from search copies of Flipkart
   listings and are not the shop's selling prices. Check every price before publishing.

## Update items from a Google Sheet

The plan says the site reads items from a Google Sheet on each rebuild.

1. Make a sheet with these columns in row 1 (order does not matter, case does not matter):

   `Item ID` | `Category` | `Sub-category` | `Brand` | `Model` | `Variant` | `MRP` | `Shop price` | `Tapri` | `Spillow` | `Kaza` | `Key features` | `Warranty` | `Photo file` | `Featured`

2. Stock columns take `In stock`, `On order`, `No`, or anything else for "Stock to confirm".
3. Price cells: numbers only. Leave blank for "Ask for price".
4. `Key features`: up to three points, one per line or separated by `;`.
5. Share the sheet as "Anyone with the link can view" and use the CSV export URL:

   `https://docs.google.com/spreadsheets/d/<SHEET_ID>/export?format=csv&gid=<TAB_ID>`

6. Set the environment variable `ITEMS_SHEET_CSV_URL` to that URL (for example in Cloudflare
   Pages → Settings → Environment variables). Rebuild to publish changes (a daily build, or a
   Deploy hook from the "Publish" step).

If `ITEMS_SHEET_CSV_URL` is not set, the seed list in `src/data/items.ts` is used.

## Hosting (per plan)

Cloudflare Pages, free plan:

- Build command: `npm run build`
- Output directory: `dist`
- Optional: add `ITEMS_SHEET_CSV_URL` to read items from the Google Sheet.

Before launch, do the plan's grow-local steps: Google Business Profile for each shop, submit the
site to Google Search Console, and add new items and offers each week.
