// Downloads generated product photos and writes them as base64 data URIs
// to src/data/photos/*.ts. Run by .github/workflows/product-photos.yml.
// Run locally: node scripts/fetch-photos.mjs
import fs from 'node:fs';
import sharp from 'sharp';

const URLS_FILE = 'scripts/photo-urls.json';
const MAX_BYTES = 30000;

const groups = {
  'apple-a': { varName: 'applePhotosA', label: 'Apple' },
  'apple-b': { varName: 'applePhotosB', label: 'Apple' },
  'apple-c': { varName: 'applePhotosC', label: 'Apple' },
  'apple-d': { varName: 'applePhotosD', label: 'Apple' },
  'vivo-a': { varName: 'vivoPhotosA', label: 'Vivo' },
  'vivo-b': { varName: 'vivoPhotosB', label: 'Vivo' },
  'oppo-a': { varName: 'oppoPhotosA', label: 'Oppo' },
  'oppo-b': { varName: 'oppoPhotosB', label: 'Oppo' },
  'redmi-a': { varName: 'redmiPhotosA', label: 'Redmi' },
  'redmi-b': { varName: 'redmiPhotosB', label: 'Redmi' },
};

const photos = JSON.parse(fs.readFileSync(URLS_FILE, 'utf8')); // { "IP-01": "https://..." }

async function toJpeg(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} -> ${res.status}`);
  const input = Buffer.from(await res.arrayBuffer());
  for (const quality of [74, 68, 62, 56, 50, 44, 38]) {
    const out = await sharp(input)
      .resize(800, 600, { fit: 'cover' })
      .flatten({ background: '#ffffff' })
      .jpeg({ quality, mozjpeg: true })
      .toBuffer();
    if (out.length <= MAX_BYTES) return out;
  }
  throw new Error(`Cannot compress ${url} under ${MAX_BYTES} bytes`);
}

/** Turn "ID" entries of the map into chunked TS lines, keeping the map order. */
function tsMap(varName, label, entries) {
  let out =
    `/** Base64 product photos for ${label} items. */\n` +
    `export const ${varName}: Record<string, string> = {\n`;
  for (const [id, uri] of entries) {
    const chunks = uri.match(/.{1,120}/g) ?? [];
    out += `  '${id}': [\n` + chunks.map((c) => `    '${c}',\n`).join('') + `  ].join(''),\n`;
  }
  return out + '};\n';
}

/** Read the current ID -> data URI entries back from a chunked TS map file. */
function readTsMap(src) {
  const entries = [];
  const re = /^  '([A-Z]{2}-\d{2})': \[\n([\s\S]*?)\n  \]\.join\(''\),/gm;
  for (const m of src.matchAll(re)) {
    const uri = [...m[2].matchAll(/^    '(.*)',$/gm)].map((x) => x[1]).join('');
    entries.push([m[1], uri]);
  }
  return entries;
}

fs.mkdirSync('src/data/photos', { recursive: true });
let total = 0;
for (const [file, g] of Object.entries(groups)) {
  const filePath = `src/data/photos/${file}.ts`;
  const order = readTsMap(fs.readFileSync(filePath, 'utf8'));
  const entries = [];
  for (const [id, oldUri] of order) {
    const url = photos[id];
    if (!url) {
      entries.push([id, oldUri]);
      continue;
    }
    const jpg = await toJpeg(url);
    const uri = 'data:image/jpeg;base64,' + jpg.toString('base64');
    total += uri.length;
    entries.push([id, uri]);
    console.log(id, jpg.length, 'bytes jpg');
  }
  const next = tsMap(g.varName, g.label, entries);
  const cur = fs.readFileSync(filePath, 'utf8');
  if (next !== cur) {
    fs.writeFileSync(filePath, next);
    console.log('updated', filePath);
  }
}
console.log('ids with urls', Object.keys(photos).length, 'total photo data chars', total);
