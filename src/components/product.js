// Layer 7: product components

import { tokens } from '../tokens.js';
import { section, columns, columnWidth, spacer, rule, headline, subheading, bodyText, button, image, table, td, richText } from '../primitives.js';
import { on, text, join, def, ph, sampleUrl as url } from './util.js';

const { gutter } = tokens;
const grid2 = { gutter: gutter.cards, gap: 30 };

// Subtitle (category / region / producer, off by default in Figma) → name → description → CTA.
// Figma: 16px name, 20px gaps; body 12/18 (14/26 on mobile) in L7.1, 16/28 in L7.2.
/** @param {import('../types').Product} p @param {{ alias?: string, compact?: boolean, bodyGap?: number }} o */
function productCopy(p, { alias, compact = false, bodyGap = 20 }) {
  const body = compact
    ? `<p class="jb-serif jb-text jb-pbody" style="margin:0;font-family:${tokens.font.serif};font-size:12px;line-height:18px;color:${tokens.color.text};${tokens.serifCase}">${richText(p.body)}</p>`
    : bodyText({ html: p.body });
  const parts = [
    on(p, 'subtitle') && subheading({ text: p.subtitle, size: 'S', variant: 'eyebrow', level: 3 }) + spacer(12),
    on(p, 'title') && headline({ text: p.title, size: 'XS', level: 3 }),
    on(p, 'body') && spacer(20) + body,
    on(p, 'cta', p.cta?.label) && spacer(bodyGap) + button({ label: p.cta?.label, href: p.cta?.href, alias: alias && `${alias}-cta` }),
  ];
  return join(...parts);
}

// L7.1 Single product: 180px bottle image left, 350px copy column right; stacks on mobile
/** @param {import('../types').Product} d */
export function singleProduct(d) {
  const g = { gutter: gutter.desktop, gap: 30, ratios: [180, 350] };
  const img = on(d, 'image', d.image) && image({ src: d.image, alt: d.alt ?? d.title ?? '', width: 180, href: d.href, alias: 'product-image', align: 'center', fluid: false });
  const copy = productCopy(d, { alias: 'product', compact: true });
  if (!img) return section({ padTop: 27, padBottom: 27, content: copy });
  return columns({ ...g, valign: 'middle', padTop: 27, padBottom: 27, cols: [img, copy] });
}

// L7.2 Double product: two 270px cards (bottle image, name, body, CTA); stack on mobile.
// Repeat the component for more rows.
/** @param {import('../types').DoubleProductData} d */
export function doubleProduct(d) {
  const w = columnWidth(2, grid2);
  const cols = d.products.slice(0, 2).map((p, i) => {
    const item = { ...p, show: { ...d.show, ...p.show } };
    return join(
      on(item, 'image', p.image) && image({ src: p.image, alt: p.alt ?? p.title ?? '', width: w, href: p.href, alias: `product-${i + 1}-image` }) + spacer(28),
      productCopy(item, { alias: `product-${i + 1}`, bodyGap: 28 }),
    );
  });
  return columns({ ...grid2, padTop: 35, padBottom: 49, cols });
}

// L7.3 List / collector view: one row per product. Image (optional) | name, details | price + CTA.
// The row stays horizontal on mobile; price and CTA drop below the details.
/** @param {import('../types').ProductListData} d */
export function productList(d) {
  const showImage = d.show?.image !== false;
  const rows = d.products.map((p, i) => {
    const details = join(
      text({ kind: 'label', bold: true, html: p.title }),
      spacer(6),
      p.details && text({ kind: 'small', className: 'jb-muted', html: p.details }),
    );
    const priceCta = join(
      text({ kind: 'small', bold: true, html: p.price, className: 'jb-price' }),
      spacer(8),
      button({ label: p.cta?.label ?? 'Buy', href: p.cta?.href ?? p.href, size: 'small', width: 'full', align: 'center', alias: `list-${i + 1}-cta` }),
    );
    const hasImage = showImage && p.image;
    const info = columns({ width: hasImage ? 470 : 560, gap: 10, ratios: [350, 110], valign: 'middle', cols: [details, priceCta] });
    const img = hasImage
      ? td(image({ src: p.image, alt: p.alt ?? p.title, width: 80, href: p.href, alias: `list-${i + 1}-image`, fluid: false }), { width: 80, valign: 'top', style: 'width:80px;padding-right:10px;' })
      : '';
    return rule() + table([[img, td(info, { valign: 'middle', style: 'padding:15px 0;' })]]);
  });
  return section({ padTop: 30, padBottom: 30, content: rows.join('') + rule() });
}

/** @param {number} n @param {number} w @param {number} h @returns {import('../types').Product} */
const product = (n, w, h) => ({ image: ph(w, h, `${w}x${h}`), alt: `Product ${n}`, href: url, title: `Product name ${n}`, body: 'Short product description with tasting cues and provenance.', cta: { label: 'Purchase', href: url } });
/** @param {number} n @returns {import('../types').ListItem} */
const listItem = (n) => ({ image: ph(80, 140, 'Bottle'), title: `Château Example ${2018 + n}`, details: '6 × 75cl · In bond<br>Pauillac, Bordeaux', price: `£${(420 + n * 35).toFixed(2)}`, href: url, cta: { label: 'Buy', href: url } });

export const productSamples = {
  'L7.1': def('Single product', singleProduct, [
    { label: 'Bottle left', data: { ...product(1, 180, 365), title: 'Barolo Riserva 2016', body: 'An icon wine warranting full editorial prominence: limited release, single vineyard.' } },
    { label: 'Price lines instead of description', data: { ...product(2, 180, 365), title: 'Château Meyney 2017', body: '2025 ⋅ 6x75cl<br>£350.00 Exc Duty &amp; VAT' } },
  ]),
  'L7.2': def('Double product', doubleProduct, [{ label: 'Two products', data: { products: [product(1, 270, 270), product(2, 270, 270)] } }]),
  'L7.3': def('List / collector view', productList, [
    { label: 'With bottle images', data: { products: [1, 2, 3].map(listItem) } },
    { label: 'Without images', data: { show: { image: false }, products: [4, 5, 6].map(listItem) } },
  ]),
};
