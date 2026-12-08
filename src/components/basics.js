// Layers 2–5: typography, media, CTA, divider & spacer

import { tokens, assets } from '../tokens.js';
import { section, spacer, rule, ruleWithImage, themedImage, headline as h, subheading as sub, bodyText, button, image } from '../primitives.js';
import { join, def, ph, sampleUrl as url } from './util.js';

const { gutter } = tokens;
const pad = { padTop: 20, padBottom: 20 };

// L2.1 Headline: size S/M/L, left/centre, bold/italic
/** @param {import('../types').HeadlineData} d */
export const headline = (d) => section({ gutter: gutter.text, ...pad, content: h({ text: d.text, size: d.size ?? 'M', align: d.align, bold: d.bold, italic: d.italic, level: d.level ?? 1 }) });

// L2.2 Sub-heading / campaign strapline: uppercase Poppins (Figma v1, default) or EB Garamond serif (v2)
/** @param {import('../types').SubheadingData} d */
export const subheading = (d) => section({ gutter: gutter.text, ...pad, content: sub({ text: d.text, size: d.size ?? 'M', align: d.align, bold: d.bold, italic: d.italic, variant: d.style ?? 'eyebrow' }) });

// L2.3 Rich text body
/** @param {import('../types').BodyData} d */
export const body = (d) => section({ gutter: gutter.text, ...pad, content: bodyText({ html: d.html, align: d.align }) });

// L3.1 Hero image / L3.2 full-width image break. Full bleed; GIFs work as-is (first frame must
// carry the message). Video: the thumbnail must have the play button baked in, and links to the video.
/** @param {import('../types').MediaData} d @param {string} alias */
function mediaImage(d, alias) {
  const alt = d.kind === 'video' && d.alt ? `Play video: ${d.alt}` : d.alt;
  const framed = d.border && d.borderWidth;
  return section({
    gutter: framed ? gutter.desktop : 0,
    content: image({
      src: d.src,
      mobileSrc: d.mobileSrc,
      alt,
      width: framed ? tokens.width - 2 * gutter.desktop : tokens.width,
      href: d.href,
      alias,
      frame: framed ? { width: d.borderWidth ?? 0, color: d.borderColor } : undefined,
    }),
  });
}
/** @param {import('../types').MediaData} d */
export const hero = (d) => mediaImage(d, 'hero');
/** @param {import('../types').MediaData} d */
export const imageBreak = (d) => mediaImage(d, 'image-break');

// L4.1 Single CTA: primary / secondary / arrow. Button labels are centred by default; the arrow link sits left.
// Figma section padding: 25 for buttons, 22 for the arrow link.
/** @param {import('../types').CtaData} d */
export const cta = (d) => section({ padTop: d.variant === 'arrow' ? 22 : 25, padBottom: d.variant === 'arrow' ? 22 : 25, content: button({ label: d.label, href: d.href, variant: d.variant ?? 'primary', align: d.align, alias: d.alias ?? 'cta' }) });

// L4.2 Double CTA: primary above secondary, 20px apart
/** @param {import('../types').DoubleCtaData} d */
export const doubleCta = (d) => section({
  padTop: 25,
  padBottom: 25,
  content: join(
    button({ label: d.primary.label, href: d.primary.href, variant: 'primary', align: d.align, alias: 'cta-primary' }),
    spacer(20),
    button({ label: d.secondary.label, href: d.secondary.href, variant: 'secondary', align: d.align, alias: 'cta-secondary' }),
  ),
});

// L5.1 Divider & spacer
//   variant 'monogram' (line + N°61 mark), 'line', 'spacer' (height from tokens.spacerPresets)
// Figma: line 520px (60 inset), 24 above and below; monogram row 514px with 20px either side of the mark.
// Mobile: line 330px (22 inset), monogram 32px (classes jb-div-line / jb-div-mono).
/** @param {import('../types').DividerData} d */
export function divider(d) {
  if (d.variant === 'spacer') {
    const height = d.height && tokens.spacerPresets.includes(d.height) ? d.height : tokens.spacerDefault;
    return spacer(height);
  }
  if (d.variant === 'line') return section({ gutter: 60, padTop: 24, padBottom: 24, className: 'jb-div-line', content: rule() });
  const m = assets.monogram;
  return section({
    gutter: 63,
    padTop: 13,
    padBottom: 13,
    className: 'jb-div-mono',
    content: ruleWithImage({ imageHtml: themedImage({ ...m, alt: '' }), imageWidth: m.width, imageHeight: m.height, gap: 20 }),
  });
}

const lorem = 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat.';

export const basicsSamples = {
  'L2.1': def('Headline', headline, [
    { label: 'L (30) · left', data: { text: 'Headline L', size: 'L' } },
    { label: 'M (20) · centred', data: { text: 'Headline M', size: 'M', align: 'center' } },
    { label: 'S (18) · bold italic', data: { text: 'Headline S', size: 'S', bold: true, italic: true } },
  ]),
  'L2.2': def('Sub-heading / strapline', subheading, [
    { label: 'L (20) · uppercase', data: { text: 'Campaign strapline', size: 'L' } },
    { label: 'M (16) · serif', data: { text: 'Campaign strapline in serif', size: 'M', style: 'serif' } },
    { label: 'S (13) · uppercase centred', data: { text: 'Section eyebrow label', size: 'S', align: 'center' } },
  ]),
  'L2.3': def('Rich text body', body, [{ label: 'Left', data: { html: `<p>${lorem} <b>Bold</b>, <i>italic</i>, <u>underline</u> and a <a href="${url}">link</a>.</p><p>${lorem}</p>` } }]),
  'L3.1': def('Hero image', hero, [
    { label: 'Image, separate mobile crop', data: { src: ph(640, 400, 'Hero 640x400'), mobileSrc: ph(375, 280, 'Mobile 375x280'), alt: 'Hero placeholder', href: url } },
    { label: 'With 6px border', data: { src: ph(560, 320, 'Bordered hero'), alt: 'Hero placeholder', border: true, borderWidth: 6, href: url } },
    { label: 'Video thumbnail', data: { kind: 'video', src: ph(640, 360, '▶ Video thumbnail'), alt: 'Meet the winemaker', href: 'https://www.youtube.com/' } },
  ]),
  'L3.2': def('Full-width image break', imageBreak, [{ label: '640x300, mobile 375x160', data: { src: ph(640, 300, 'Image break 640x300'), mobileSrc: ph(375, 160, 'Mobile 375x160'), alt: '' } }]),
  'L4.1': def('Single CTA', cta, [
    { label: 'Primary', data: { label: 'CTA button text goes here', href: url } },
    { label: 'Secondary', data: { label: 'CTA button text goes here', href: url, variant: 'secondary' } },
    { label: 'Arrow + text', data: { label: 'CTA button text goes here', href: url, variant: 'arrow' } },
  ]),
  'L4.2': def('Double CTA', doubleCta, [{ label: 'Primary + secondary', data: { primary: { label: 'Primary action', href: url }, secondary: { label: 'Secondary action', href: url } } }]),
  'L5.1': def('Divider & spacer', divider, [
    { label: 'Line + monogram', data: { variant: 'monogram' } },
    { label: 'Line only', data: { variant: 'line' } },
    { label: 'Spacer 48', data: { variant: 'spacer', height: 48 } },
  ]),
};
