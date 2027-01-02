// Downloads generated product photos and writes them as base64 data URIs
// to src/data/photos/*.ts. Writes a full image and a small thumbnail per item.
// Run by .github/workflows/product-photos.yml.
// Run locally: node scripts/fetch-photos.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const URLS_FILE = 'scripts/photo-urls.json';

const groups = {
  'apple-a': { varName: 'applePhotosA', thumbVar: 'appleThumbsA', label: 'Apple' },
  'apple-b': { varName: 'applePhotosB', thumbVar: 'appleThumbsB', label: 'Apple' },
  'apple-c': { varName: 'applePhotosC', thumbVar: 'appleThumbsC', label: 'Apple' },
  'apple-d': { varName: 'applePhotosD', thumbVar: 'appleThumbsD', label: 'Apple' },
  'vivo-a': { varName: 'vivoPhotosA', thumbVar: 'vivoThumbsA', label: 'Vivo' },
  'vivo-b': { varName: 'vivoPhotosB', thumbVar: 'vivoThumbsB', label: 'Vivo' },
  'oppo-a': { varName: 'oppoPhotosA', thumbVar: 'oppoThumbsA', label: 'Oppo' },
  'oppo-b': { varName: 'oppoPhotosB', thumbVar: 'oppoThumbsB', label: 'Oppo' },
  'redmi-a': { varName: 'redmiPhotosA', thumbVar: 'redmiThumbsA', label: 'Redmi' },
  'redmi-b': { varName: 'redmiPhotosB', thumbVar: 'redmiThumbsB', label: 'Redmi' },
};

const photos = JSON.parse(fs.readFileSync(URLS_FILE, 'utf8'));

async function toJpeg(url, width, height, maxBytes, qualities) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());
  for (const quality of qualities) {
    const out = await sharp(input)
      .resize(width, height, { fit: 'cover' })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
    if (out.length <= maxBytes) return out;
  }
  throw new Error(`Cannot compress ${url} under ${maxBytes} bytes`);
}

function tsMap(varName, label, entries, kind) {
  let out =
    `/** Base64 ${kind} for ${label} items. */\n` +
    `export const ${varName}: Record<string, string> = {\n`;
  for (const [id, uri] of entries) {
    const chunks = uri.match(/.{1,120}/g) ?? [];
    out += `  '${id}': [\n` + chunks.map((c) => `    '${c}',\n`).join('') + `  ].join(''),\n`;
  }
  return out + '};\n';
}

function readTsMap(src, varName) {
  const entries = [];
  const re = new RegExp("^  '([A-Z]{2}-\\\\d{2})': \\[[\\s\\S]*?\\n  \\]\\.join\\(''\\),", 'gm');
  const marker = `export const ${varName}`;
  const start = src.indexOf(marker);
  if (start === -1) return entries;
  const rest = src.slice(start);
  const end = rest.indexOf('\n};', rest.indexOf('{'));
  const block = end === -1 ? rest : rest.slice(0, end + 3);
  const re2 = /^  '([A-Z]{2}-\d{2})': \[\n([\s\S]*?)\n  \]\.join\(''\),/gm;
  for (const m of block.matchAll(re2)) {
    const uri = [...m[2].matchAll(/^    '(.*)',$/gm)].map((x) => x[1]).join('');
    entries.push([m[1], uri]);
  }
  return entries;
}

fs.mkdirSync('src/data/photos', { recursive: true });
let totalFull = 0;
let totalThumb = 0;
for (const [file, g] of Object.entries(groups)) {
  const filePath = `src/data/photos/${file}.ts`;
  const src = fs.readFileSync(filePath, 'utf8');
  const fullOrder = readTsMap(src, g.varName);
  const thumbOrder = readTsMap(src, g.thumbVar);
  const thumbById = new Map(thumbOrder);

  const fullEntries = [];
  const thumbEntries = [];
  for (const [id, oldFull] of fullOrder) {
    const url = photos[id];
    if (!url) {
      fullEntries.push([id, oldFull]);
      thumbEntries.push([id, thumbById.get(id) || oldFull]);
      continue;
    }
    const fullJpg = await toJpeg(url, 800, 600, 30000, [70, 64, 58, 52, 46, 40]);
    const thumbJpg = await toJpeg(url, 320, 240, 6000, [62, 56, 50, 44, 38]);
    const fullUri = 'data:image/jpeg;base64,' + fullJpg.toString('base64');
    const thumbUri = 'data:image/jpeg;base64,' + thumbJpg.toString('base64');
    totalFull += fullUri.length;
    totalThumb += thumbUri.length;
    fullEntries.push([id, fullUri]);
    thumbEntries.push([id, thumbUri]);
    console.log(id, fullJpg.length, 'bytes full,', thumbJpg.length, 'bytes thumb');
  }

  const next =
    tsMap(g.varName, g.label, fullEntries, 'product photos') +
    '\n' +
    tsMap(g.thumbVar, g.label, thumbEntries, 'product thumbnails');
  if (next !== src) {
    fs.writeFileSync(filePath, next);
    console.log('updated', filePath);
  }
}
console.log('ids with urls', Object.keys(photos).length);
console.log('total full data chars', totalFull, 'total thumb data chars', totalThumb);
