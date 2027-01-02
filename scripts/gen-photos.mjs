// Generates original product illustrations as base64 data URIs.
// Run: node scripts/gen-photos.mjs
import fs from 'node:fs';

const P = {
  p1: ['#7DD3FC', '#0369A1'],
  p2: ['#FDBA74', '#BE123C'],
  p3: ['#86EFAC', '#1D4ED8'],
  p4: ['#D8B4FE', '#4338CA'],
  p5: ['#A5F3FC', '#4338CA'],
  p6: ['#FDE68A', '#EA580C'],
  p7: ['#FDA4AF', '#7E22CE'],
  p8: ['#5EEAD4', '#0369A1'],
};

function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f >= 0) { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  else { r *= 1 + f; g *= 1 + f; b *= 1 + f; }
  return '#' + [r, g, b].map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
}

// Glass lens drawn at r=17; scale for other sizes.
const L = (x, y, r = 17) =>
  r === 17
    ? `<use href="#k" x="${x}" y="${y}"/>`
    : `<use href="#k" transform="translate(${x} ${y}) scale(${(r / 17).toFixed(2)})"/>`;
const F = (x, y, r = 6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity=".92"/>`;

const cams = {
  'apple-pro': (m) =>
    `<rect x="212" y="97" width="110" height="110" rx="30" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(245, 130) + L(245, 176) + L(291, 153) +
    `<circle cx="291" cy="120" r="5.5" fill="#FFF7D6"/><circle cx="291" cy="185" r="5.5" fill="#26262A"/>`,
  'apple-dual': (m) =>
    `<rect x="212" y="97" width="102" height="102" rx="28" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(287, 130) + L(243, 168) + F(243, 128, 5.5),
  'apple-single': (m) =>
    `<rect x="212" y="97" width="94" height="94" rx="26" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(260, 145, 22) + F(285, 120, 5.5),
  'apple-wide': (m) =>
    `<rect x="210" y="97" width="180" height="50" rx="25" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(241, 122, 18) + F(361, 122, 5.5),
  vivo: (m) =>
    `<circle cx="300" cy="180" r="62" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    `<circle cx="300" cy="180" r="47" fill="#141418"/>` +
    L(283, 165, 14) + L(317, 165, 14) + L(300, 196, 14) + F(332, 198, 4.5),
  oppo: (m) =>
    `<rect x="212" y="97" width="108" height="108" rx="34" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(247, 132, 19) + L(247, 172, 19) + L(289, 152, 10) + F(289, 120, 5.5),
  redmi: (m) =>
    `<rect x="210" y="95" width="122" height="122" rx="32" fill="${m}" stroke="#ffffff" stroke-opacity=".45" stroke-width="1.5"/>` +
    L(243, 128, 16) + L(243, 186, 16) + L(301, 128, 16) + F(301, 186, 7.5),
};

function draw(color, cam, screen) {
  const lt = shade(color, 0.5);
  const mod = shade(color, 0.2);
  const edge = shade(color, -0.4);
  const btn = shade(color, -0.15);
  const [s1, s2] = screen;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">` +
    `<defs>` +
    `<radialGradient id="b" cx=".5" cy=".26" r=".85"><stop offset="0" stop-color="#FCFCFD"/><stop offset="1" stop-color="#E4E4EA"/></radialGradient>` +
    `<radialGradient id="w"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset="1" stop-color="#000" stop-opacity="0"/></radialGradient>` +
    `<linearGradient id="m" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${lt}"/><stop offset=".42" stop-color="${color}"/><stop offset="1" stop-color="${edge}"/></linearGradient>` +
    `<linearGradient id="s" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${s1}"/><stop offset="1" stop-color="${s2}"/></linearGradient>` +
    `<linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".55"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity=".2"/></linearGradient>` +
    `<radialGradient id="l" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#6B7484"/><stop offset=".4" stop-color="#262A33"/><stop offset="1" stop-color="#0A0B0E"/></radialGradient>` +
    `<g id="k"><circle r="17" fill="#101114"/><circle r="15.5" fill="url(#l)"/><circle r="6.2" fill="#0B0C0F"/><circle cx="-5.5" cy="-5.5" r="2.4" fill="#fff" fill-opacity=".8"/></g>` +
    `</defs>` +
    `<rect width="800" height="600" fill="url(#b)"/>` +
    `<ellipse cx="400" cy="528" rx="238" ry="36" fill="url(#w)"/>` +
    `<g transform="rotate(-7 300 300)">` +
    `<rect x="190" y="176" width="7" height="30" rx="3.5" fill="${btn}"/><rect x="190" y="220" width="7" height="52" rx="3.5" fill="${btn}"/>` +
    `<rect x="403" y="196" width="7" height="66" rx="3.5" fill="${btn}"/>` +
    `<rect x="195" y="80" width="210" height="440" rx="46" fill="url(#m)" stroke="${edge}" stroke-opacity=".45" stroke-width="1.5"/>` +
    `<rect x="197" y="82" width="206" height="436" rx="44" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.5"/>` +
    cams[cam](mod) +
    `</g>` +
    `<g transform="rotate(6 500 300)">` +
    `<rect x="395" y="80" width="210" height="440" rx="46" fill="#17181C"/>` +
    `<rect x="399" y="84" width="202" height="432" rx="42" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="1.5"/>` +
    `<rect x="403" y="88" width="194" height="424" rx="37" fill="url(#s)"/>` +
    `<circle cx="462" cy="220" r="82" fill="#fff" fill-opacity=".12"/><circle cx="566" cy="378" r="66" fill="#fff" fill-opacity=".1"/>` +
    `<rect x="403" y="88" width="194" height="424" rx="37" fill="url(#g)"/>` +
    `<rect x="470" y="104" width="60" height="19" rx="9.5" fill="#07080A"/>` +
    `<rect x="470" y="488" width="60" height="5" rx="2.5" fill="#fff" fill-opacity=".75"/>` +
    `</g>` +
    `</svg>`
  );
}

const data = (id, color, cam, scr) =>
  'data:image/svg+xml;base64,' + Buffer.from(draw(color, cam, P[scr])).toString('base64');

const brands = {
  'apple-a': { varName: 'applePhotosA', label: 'Apple', items: [
    ['IP-01', '#A9C4D9', 'apple-dual', 'p1'],
    ['IP-02', '#A9C9AD', 'apple-dual', 'p3'],
    ['IP-03', '#C4BEB2', 'apple-pro', 'p5'],
    ['IP-04', '#46586B', 'apple-pro', 'p1'],
  ] },
  'apple-b': { varName: 'applePhotosB', label: 'Apple', items: [
    ['IP-05', '#E8E8EC', 'apple-single', 'p5'],
    ['IP-06', '#74BFB8', 'apple-dual', 'p8'],
    ['IP-07', '#F0BCCB', 'apple-dual', 'p7'],
    ['IP-08', '#C9B196', 'apple-pro', 'p2'],
  ] },
  'apple-c': { varName: 'applePhotosC', label: 'Apple', items: [
    ['IP-09', '#3B3B3E', 'apple-pro', 'p3'],
    ['IP-10', '#F0C6D5', 'apple-single', 'p7'],
    ['IP-11', '#C2BCEB', 'apple-wide', 'p4'],
    ['IP-12', '#B5D3EC', 'apple-wide', 'p1'],
  ] },
  'apple-d': { varName: 'applePhotosD', label: 'Apple', items: [
    ['IP-13', '#E3813A', 'apple-pro', 'p2'],
    ['IP-14', '#D7D8DC', 'apple-pro', 'p5'],
    ['IP-15', '#273A55', 'apple-pro', 'p1'],
    ['IP-16', '#5B6470', 'apple-pro', 'p8'],
  ] },
  'vivo-a': { varName: 'vivoPhotosA', label: 'Vivo', items: [
    ['VV-01', '#5A7FD6', 'vivo', 'p1'],
    ['VV-02', '#B08ED8', 'vivo', 'p4'],
    ['VV-03', '#D5B187', 'vivo', 'p6'],
  ] },
  'vivo-b': { varName: 'vivoPhotosB', label: 'Vivo', items: [
    ['VV-04', '#6E937F', 'vivo', 'p3'],
    ['VV-05', '#2C2C30', 'vivo', 'p5'],
  ] },
  'oppo-a': { varName: 'oppoPhotosA', label: 'Oppo', items: [
    ['OP-01', '#4F8F6B', 'oppo', 'p3'],
    ['OP-02', '#4A7BB5', 'oppo', 'p1'],
    ['OP-03', '#C9A26B', 'oppo', 'p6'],
  ] },
  'oppo-b': { varName: 'oppoPhotosB', label: 'Oppo', items: [
    ['OP-04', '#9C8FD2', 'oppo', 'p7'],
    ['OP-05', '#2F5D62', 'oppo', 'p8'],
  ] },
  'redmi-a': { varName: 'redmiPhotosA', label: 'Redmi', items: [
    ['RM-01', '#2F2F33', 'redmi', 'p5'],
    ['RM-02', '#5B7AB8', 'redmi', 'p1'],
    ['RM-03', '#7B63B8', 'redmi', 'p4'],
  ] },
  'redmi-b': { varName: 'redmiPhotosB', label: 'Redmi', items: [
    ['RM-04', '#46464C', 'redmi', 'p8'],
    ['RM-05', '#D5C3A1', 'redmi', 'p6'],
  ] },
};

fs.mkdirSync('src/data/photos', { recursive: true });
let total = 0;
for (const [file, b] of Object.entries(brands)) {
  let out =
    `/** Base64 product images for ${b.label} items. Drawn for this site; no brand photos are used. */\n` +
    `export const ${b.varName}: Record<string, string> = {\n`;
  for (const [id, color, cam, scr] of b.items) {
    const uri = data(id, color, cam, scr);
    total += uri.length;
    // Short chunks keep each line easy to read and copy.
    const chunks = uri.match(/.{1,120}/g) ?? [];
    out += `  '${id}': [\n` + chunks.map((c) => `    '${c}',\n`).join('') + `  ].join(''),\n`;
  }
  out += '};\n';
  fs.writeFileSync(`src/data/photos/${file}.ts`, out);
  console.log(file, out.length);
}
console.log('total data chars', total);
