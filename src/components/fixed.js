// Layer 1: fixed components (header and footer)

import { tokens, assets } from '../tokens.js';
import { section, spacer, rule, themedImage, table, td } from '../primitives.js';
import { text, link, join, def } from './util.js';

const { color, type } = tokens;

// L1.1 Brand header: logo, optional row of 3–4 navigation links between two rules.
// Figma: links sit in a centred 540px group (120px cells, 60px apart); 10px labels (8px mobile).
/** @param {import('../types').BrandHeaderData} [d] */
export function brandHeader(d = {}) {
  const logo = themedImage({ ...assets.logo, alt: 'Justerini & Brooks', href: d.logoHref ?? 'https://www.justerinis.com/', alias: 'header-logo' });
  const nav = (d.nav ?? []).slice(0, 4);

  if (!d.showNav || nav.length < 3) {
    return section({ padTop: 29, padBottom: 29, className: 'jb-hdr', content: logo });
  }

  const cells = nav.map((n, i) => td(
    text({ kind: 'label', align: 'center', tag: 'div', className: 'jb-nav-link', raw: true, size: type.nav.size, lh: type.nav.lh, weight: 500, tracking: 0,
      html: link({ label: n.label, href: n.href, alias: `nav-${i + 1}` }) }),
    { align: 'center', valign: 'middle', width: `${Math.floor(100 / nav.length)}%`, style: 'padding:13px 0;' },
  ));

  return section({
    gutter: 28,
    padTop: 29,
    padBottom: 29,
    className: 'jb-hdr-nav',
    content: join(
      logo,
      spacer(7),
      rule(),
      table([cells], { width: '100%', class: 'jb-nav', align: 'center', style: 'width:100%;max-width:540px;margin:0 auto;' }),
      rule(),
    ),
  });
}

// L1.2 Footer: logo (wordmark or monogram), service links, social icons, legal text, unsubscribe.
// Phone links (tel:) are underlined, as in Figma.
/** @param {import('../types').FooterData} [d] */
export function footer(d = {}) {
  const mark = d.variant === 'monogram' ? { ...assets.monogram, width: 67, height: 67 } : assets.logo;
  const socials = (d.social ?? ['instagram', 'facebook', 'youtube', 'web'])
    .map((k) => assets.social[k])
    .filter(Boolean)
    .map((s, i) => td(themedImage({ ...s, width: 16, href: s.href, alias: `social-${i + 1}` }), { width: 16, style: `padding:0 0 0 ${i ? 32 : 0}px;` }));

  const links = (d.links ?? []).map((l, i) => text({ kind: 'small', align: 'center', raw: true, size: 14, lh: 18, weight: 500,
    html: link({ label: l.label, href: l.href, alias: `footer-${i + 1}`, underline: l.href?.startsWith('tel:') }) }));

  return section({
    bg: color.footer,
    className: 'jb-bg-footer jb-ftr',
    gutter: 80,
    padTop: 30,
    padBottom: 30,
    content: join(
      themedImage({ ...mark, alt: 'Justerini & Brooks', href: 'https://www.justerinis.com/', alias: 'footer-logo' }),
      spacer(29),
      links.join(spacer(18)),
      spacer(29),
      table([socials], { align: 'center' }),
      spacer(30),
      rule(),
      spacer(25),
      text({ kind: 'small', align: 'center', size: type.legal.size, lh: type.legal.lh, html: d.legal }),
      spacer(16),
      text({ kind: 'small', align: 'center', raw: true, size: type.legal.size, lh: 16, weight: 600, html: link({ label: 'Unsubscribe', href: '%%unsub_center_url%%', alias: 'unsubscribe', underline: true }) }),
    ),
  });
}

export const fixedSamples = {
  'L1.1': def('Brand header', brandHeader, [
    { label: 'Logo only', data: { showNav: false } },
    { label: 'With 3-link navigation', data: { showNav: true, nav: [{ label: 'Bordeaux 2025', href: 'https://www.justerinis.com/' }, { label: 'What’s New', href: 'https://www.justerinis.com/' }, { label: 'Events', href: 'https://www.justerinis.com/' }] } },
  ]),
  'L1.2': def('Footer', footer, /** @type {const} */ (['wordmark', 'monogram']).map((variant) => ({
    label: variant === 'wordmark' ? 'V1 · wordmark' : 'V2 · monogram',
    data: {
      variant,
      links: [
        { label: '+44 (0)20 7484 6430', href: 'tel:+442074846430' },
        { label: 'Contact Us', href: 'https://www.justerinis.com/' },
        { label: 'Privacy Policy', href: 'https://www.justerinis.com/' },
      ],
      legal: 'Justerini &amp; Brooks 2026. All Rights Reserved.<br>You must be 18 or over to order.<br><br>Reg. Company No. 68576<br>61 St. James Street, London, SW1A 1LZ',
    },
  }))),
};

