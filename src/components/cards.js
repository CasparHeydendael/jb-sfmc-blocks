// Layer 6: card system. Every card element (image, title, body, CTA) can be toggled off
// via d.show.{image,title,body,cta} or by leaving the field empty.

import { tokens } from '../tokens.js';
import { section, columns, columnWidth, spacer, headline, subheading, bodyText, button, image } from '../primitives.js';
import { on, join, def, ph, sampleUrl as url } from './util.js';

const { gutter } = tokens;
const grid2 = { gutter: gutter.cards, gap: 30 }; // Figma 2-card / 4-card: 270px columns
const grid3 = { gutter: gutter.cards, gap: 15 }; // Figma 3-card: 180px columns

// One card's content stack. Gaps (after each element) differ per card type in Figma, so callers pass them.
/** @typedef {{ image?: number, eyebrow?: number, title?: number, body?: number }} Gaps */
/**
 * @param {import('../types').Card} c
 * @param {{ width: number, titleSize?: import('../types').HeadSize, ctaVariant?: 'primary' | 'secondary' | 'arrow', align?: string, gaps?: Gaps, alias?: string }} o
 */
function cardStack(c, { width, titleSize = 'M', ctaVariant = 'primary', align = 'left', gaps: g = {}, alias }) {
  const parts = [];
  if (on(c, 'image', c.image)) parts.push(image({ src: c.image, mobileSrc: c.mobileImage, alt: c.alt ?? '', width, href: c.href, alias: alias && `${alias}-image` }));
  if (on(c, 'eyebrow')) parts.push(subheading({ text: c.eyebrow, size: 'S', variant: 'eyebrow', align, level: 3 }));
  if (on(c, 'title')) parts.push(headline({ text: c.title, size: titleSize, align, level: 3 }));
  if (on(c, 'body')) parts.push(bodyText({ html: c.body, align }));
  if (on(c, 'cta', c.cta?.label)) {
    const variant = c.cta?.variant ?? ctaVariant;
    parts.push(button({ label: c.cta?.label, href: c.cta?.href, variant, align: variant === 'arrow' ? (align === 'center' ? 'center' : 'left') : 'center', alias: alias && `${alias}-cta` }));
  }

  /** @type {Record<string, number>} */
  const gaps = { image: 28, eyebrow: 12, title: 20, body: 24, ...g };
  const kinds = /** @type {const} */ (['image', 'eyebrow', 'title', 'body', 'cta']).filter((k) => on(c, k, k === 'image' ? c.image : k === 'cta' ? c.cta?.label : c[k]));
  return parts.map((p, i) => (i < parts.length - 1 ? p + spacer(gaps[kinds[i]]) : p)).join('');
}

// L6.1 1-card
//   layout 'stacked' (full-bleed 640 image, content below; also the image-less "text card")
//          or 'side' (270 image beside copy, arrow CTA)
//   align / titleSize: Figma library frame is left + 20px; the example email uses centred + 30px
//   imageSide 'left' | 'right' for side-by-side (Figma only shows left); mobile always shows the image first
/** @param {import('../types').OneCardData} d */
export function oneCard(d) {
  if (d.layout === 'side') {
    const g = { gutter: gutter.sideBySide, gap: 27, ratios: [297, 310] };
    const img = on(d, 'image', d.image) ? image({ src: d.image, alt: d.alt ?? '', width: columnWidth(2, { ...g, index: 0 }), href: d.href, alias: 'card-image' }) : '';
    const copy = cardStack({ ...d, show: { ...d.show, image: false } }, { width: 283, titleSize: 'M', ctaVariant: 'arrow', gaps: { title: 20, body: 20 }, alias: 'card' });
    if (!img) return section({ gutter: gutter.desktop, padTop: 30, padBottom: 30, content: copy });
    return columns({ ...g, padTop: 30, padBottom: 30, valign: 'middle', reverse: d.imageSide === 'right', cols: [img, copy] });
  }

  const hasImage = on(d, 'image', d.image);
  const img = hasImage ? section({ gutter: 0, content: image({ src: d.image, mobileSrc: d.mobileImage, alt: d.alt ?? '', width: tokens.width, href: d.href, alias: 'card-image' }) }) : '';
  const align = d.align ?? 'left';
  const copy = cardStack({ ...d, show: { ...d.show, image: false } }, { width: 560, titleSize: d.titleSize ?? 'M', align, gaps: { title: 30, body: 30 }, alias: 'card' });
  return join(img, copy && section({ padTop: 30, padBottom: 35, content: copy }));
}

// L6.2 2-cards, L6.4 4-cards (2×2): 270px columns with arrow CTAs, stack on mobile
/** @param {import('../types').CardsData} d */
export function twoCards(d) {
  const w = columnWidth(2, grid2);
  return columns({ ...grid2, padTop: 35, padBottom: 35, cols: d.cards.slice(0, 2).map((c, i) => cardStack({ ...c, show: { ...d.show, ...c.show } }, { width: w, titleSize: 'XS', ctaVariant: 'arrow', gaps: { body: 28 }, alias: `card-${i + 1}` })) });
}

/** @param {import('../types').CardsData} d */
export function fourCards(d) {
  const w = columnWidth(2, grid2);
  return columns({ ...grid2, perRow: 2, rowGap: 38, padTop: 35, padBottom: 35, cols: d.cards.slice(0, 4).map((c, i) => cardStack({ ...c, show: { ...d.show, ...c.show } }, { width: w, titleSize: 'M', ctaVariant: 'arrow', gaps: { body: 20 }, alias: `card-${i + 1}` })) });
}

// L6.3 3-cards
//   variant 'image' (Figma, default): linked 180×165 image + 12px title (16px on mobile); 3 or 6 cards
//           (two rows); stacks on mobile
//   variant 'copy': title, body, CTA (not in the approved Figma, kept as an option)
/** @param {import('../types').CardsData} d */
export function threeCards(d) {
  const w = columnWidth(3, grid3);
  if (d.variant !== 'copy') {
    const n = d.cards.length >= 6 ? 6 : 3;
    const cols = d.cards.slice(0, n).map((c, i) => join(
      image({ src: c.image, mobileSrc: c.mobileImage, alt: c.alt ?? c.title ?? '', width: w, href: c.href, alias: `tile-${i + 1}` }),
      on({ ...c, show: { ...d.show, ...c.show } }, 'title') && spacer(10) + headline({ text: c.title, size: 'XXS', level: 3 }),
    ));
    return columns({ ...grid3, perRow: 3, rowGap: 30, padTop: 30, padBottom: 30, cols });
  }
  return columns({ ...grid3, padTop: 30, padBottom: 30, cols: d.cards.slice(0, 3).map((c, i) => cardStack({ ...c, show: { ...d.show, ...c.show } }, { width: w, titleSize: 'XS', alias: `card-${i + 1}` })) });
}

/** @param {number} n @param {number} w @param {number} h @returns {import('../types').Card} */
const card = (n, w, h) => ({ image: ph(w, h, `${w}x${h}`), alt: `Card ${n}`, href: url, title: `Heading ${n}`, body: 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien.', cta: { label: 'CTA button text', href: url } });

export const cardSamples = {
  'L6.1': def('1-card', oneCard, [
    { label: 'Stacked · left, 20px title', data: { layout: 'stacked', ...card(1, 640, 400), title: 'Producer profile', body: 'Copy-heavy section, new product announcement or featured article.' } },
    { label: 'Stacked · centred, 30px title (example email)', data: { layout: 'stacked', align: 'center', titleSize: 'L', ...card(2, 640, 400), title: 'Bordeaux 2025 en primeur', body: 'Copy-heavy section, new product announcement or featured article.' } },
    { label: 'Text card · no image, centred', data: { layout: 'stacked', align: 'center', ...card(3, 640, 400), show: { image: false }, title: 'A note from our buyer', body: 'Lorem ipsum dolor sit amet, <a href="https://www.justerinis.com/">consectetur adipiscing</a> elit.<br><br><b>Mark Dearing</b><br><i>South Africa Buyer, Justerini &amp; Brooks</i>', cta: { label: 'Add to cellar', href: url } } },
    { label: 'Side by side · arrow CTA', data: { layout: 'side', ...card(4, 270, 270) } },
  ]),
  'L6.2': def('2-cards', twoCards, [{ label: 'All elements', data: { cards: [card(1, 270, 270), card(2, 270, 270)] } }]),
  'L6.3': def('3-cards', threeCards, [
    { label: 'Image + title (stacks on mobile)', data: { variant: 'image', cards: [1, 2, 3].map((n) => card(n, 180, 165)) } },
    { label: 'Six tiles (two rows)', data: { variant: 'image', cards: [1, 2, 3, 4, 5, 6].map((n) => card(n, 180, 165)) } },
    { label: 'Copy + CTA (option, not in Figma)', data: { variant: 'copy', cards: [1, 2, 3].map((n) => card(n, 180, 165)) } },
  ]),
  'L6.4': def('4-cards (2×2)', fourCards, [{ label: 'All elements', data: { cards: [1, 2, 3, 4].map((n) => card(n, 270, 270)) } }]),
};
