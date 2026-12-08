// Design tokens for the J&B component library.
// Layout values are measured from the Figma components library (DEPT copy, Oct 2026).
// Colours and type are read from the Figma component frames (Nov 2026); the file has no variables.

export const tokens = {
  width: 640,
  // Figma uses different side padding per component type
  gutter: { desktop: 40, mobile: 28, text: 50, cards: 35, sideBySide: 30 },
  breakpoint: 660,

  color: {
    page: '#FFFFFF',
    text: '#000000',
    muted: '#5C5C5C',
    accent: '#AB5E2D', // quote marks (same in dark mode)
    rule: '#D9D9D9', // 1px divider instead of Figma's 0.25px hairline (approved by J&B 3 Dec 2026)
    footer: '#EAE9E8',
    ink: '#000000', // primary CTA fill, secondary CTA outline
    inkText: '#FFFFFF',
  },

  // Dark mode palette, from the Figma dark frames (pure black, white text). Muted and rule are estimates.
  dark: {
    page: '#000000',
    footer: '#000000',
    text: '#FFFFFF',
    muted: '#B3B3B3',
    rule: '#3A3A3A',
    ink: '#FFFFFF',
    inkText: '#000000',
  },

  // Brand fonts (J&B, 3 Dec 2026): Poppins for titles, buttons and labels; EB Garamond for body text.
  // Both load from Google Fonts where the client supports web fonts (Apple Mail, iOS, Outlook Mac,
  // some Android). Gmail, Outlook.com and classic Outlook show the fallbacks: Arial and Georgia.
  font: {
    serif: "'EB Garamond',Georgia,serif",
    sans: "Poppins,Arial,sans-serif",
    serifMso: 'Georgia,serif',
    sansMso: 'Arial,sans-serif',
  },
  // Google Fonts stylesheet with the weights the components use (sans 400/500/700, serif 400/700 + italics).
  webFontHref: 'https://fonts.googleapis.com/css2?family=EB+Garamond:ital,wght@0,400;0,700;1,400;1,700&family=Poppins:ital,wght@0,400;0,500;0,700;1,400;1,500&display=swap',
  // Self-hosted alternative: { family, weight, style, url } per woff2 file, emitted as @font-face.
  webFonts: /** @type {{ family: string, weight: number, style: string, url: string }[]} */ ([]),

  // Sizes from the approved Figma (1 Dec 2026). Sans titles (Poppins Medium) are uppercase with line-height about 1.2.
  // Headline sizes: L2.1 offers S/M/L; XS (16) and XXS (12, 16 on mobile) are card and tile titles.
  type: {
    headline: {
      XXS: { size: 12, lh: 15, m: { size: 16, lh: 19 } },
      XS: { size: 16, lh: 19, m: { size: 16, lh: 19 } },
      S: { size: 18, lh: 22, m: { size: 18, lh: 22 } },
      M: { size: 20, lh: 24, m: { size: 20, lh: 24 } },
      L: { size: 30, lh: 36, m: { size: 30, lh: 36 } },
    },
    subheading: {
      S: { size: 13, lh: 16, m: { size: 13, lh: 16 } },
      M: { size: 16, lh: 19, m: { size: 16, lh: 19 } },
      L: { size: 20, lh: 24, m: { size: 20, lh: 24 } },
    },
    body: { size: 16, lh: 28, m: { size: 16, lh: 28 } },
    label: { size: 12, lh: 19, tracking: 1.5 }, // product list labels (no Figma frame)
    nav: { size: 10, lh: 14, m: 9 }, // 10px desktop, 9px mobile (confirmed by J&B), no tracking
    cta: { size: 12, lh: 19, tracking: 1.2 }, // Poppins Medium, uppercase; 19 + 2×14 padding = 49px
    arrowCta: { size: 12, lh: 20, tracking: 1.4, weight: 700 },
    small: { size: 13, lh: 19 }, // captions, event details
    legal: { size: 10, lh: 14 }, // footer legal lines
  },
  // Serif body, notes, quotes and serif straplines are set in Title Case, as in Figma (confirmed by J&B).
  // '' switches it off everywhere.
  serifCase: 'text-transform:capitalize;',

  spacerPresets: [16, 24, 32, 48, 64],
  spacerDefault: 48,
  button: { padY: 14, padX: 20, border: 1 }, // 49px tall, as in Figma
  stackGap: 30, // vertical gap between stacked columns on mobile (Figma cards: 30)
};

// Brand assets. Production URLs must be absolute https (Content Builder image URLs), with a light
// and a dark-mode file each, exported at 2x. Real assets come from the Figma components library
// (exported at 2x, backgrounds keyed to transparent; sources in jb-email/assets/) and are hosted in
// Content Builder (DEPT sandbox, J&B Component Library folder).
const cb = (/** @type {string} */ id) => `https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/${id}.png`;
const pair = (/** @type {string} */ light, /** @type {string} */ dark) => ({ src: cb(light), srcDark: cb(dark) });

export const assets = {
  logo: { ...pair('865b49ba-5882-44d0-a4ea-5b2de6a958ba', '0efbb65f-6186-4ee7-9655-2594520d31bd'), width: 172, height: 39 },
  // N°61 roundel from Figma (14:458 light / 50:559 dark)
  monogram: { ...pair('e1527e92-574d-4cc7-bb7a-869066159842', '5efb73b6-9830-4aaf-a0fe-8de0757d6a70'), width: 39, height: 39 },
  // L8.3 quote marks (Figma 159:3065), bronze on both backgrounds (sources in assets/quote/)
  quoteOpen: { src: cb('26c978ed-a315-4f74-be55-f14dc0490a75'), width: 40, height: 26 },
  quoteClose: { src: cb('d2030c00-cab7-4c85-b483-4f7e095ec557'), width: 40, height: 26 },
  arrow: { ...pair('a114296d-a17b-4a02-93c4-a6974797d4b3', 'b24ff34d-6c64-4c50-b084-3509a8e125f9'), width: 16, height: 16 },
  social: {
    instagram: { ...pair('a1985272-d3fc-4278-83c3-224911dd8a81', '6760b5b5-39fe-488f-a1c6-451d493a8a4c'), href: 'https://www.instagram.com/justerinis/', alt: 'Instagram' },
    facebook: { ...pair('e29c28d6-9cb9-4d23-8147-34a91831db9f', 'b67c9c5a-2684-4948-b8c5-2796bd7bb943'), href: 'https://www.facebook.com/justerinis/', alt: 'Facebook' },
    youtube: { ...pair('09ac00ba-5954-482c-92e5-3477f9fe9263', '0fa86928-f6e9-4b75-91a5-ddf6e19d35e2'), href: 'https://www.youtube.com/', alt: 'YouTube' },
    web: { ...pair('d704efae-4a17-4790-94ba-3bb62dd4dc82', 'd62fdf54-1673-484d-9bc3-70975ca65cf6'), href: 'https://www.justerinis.com/', alt: 'justerinis.com' },
  },
  // L9.2 service icons (labels from Figma, which differ from the PDF list).
  // Figma frames 321:42 (light) / 325:234 (dark); 38px boxes, each icon centred
  service: {
    store: { ...pair('e86693f6-7bd8-4064-b070-f50c9b004e79', '752052c0-ade7-4afa-ab73-2b05b38a373c'), label: 'Store with us' },
    sell: { ...pair('18e90fbb-188c-41e9-b3dd-9f58b736a0fe', 'b7181ca3-4259-460f-a003-7a50f188d3a9'), label: 'Sell with us' },
    collect: { ...pair('72351e58-d8dc-4d47-83f3-ca55644ac095', '3426d9d8-a90d-43cd-b4ec-4eed4b9f3bbf'), label: 'Collecting with us' },
    buy: { ...pair('45250312-ef33-4f24-8766-6ffa6d2023e3', '9cbde3a0-b672-48cc-94f6-87b2b0c30ca9'), label: 'Buying with us' },
    events: { ...pair('ee0017a9-c2c0-405b-94cc-f324f078fa6d', '6a7c774d-3ccc-4b28-8152-a38ffe45a2b7'), label: 'Our events' },
    service: { ...pair('7c1146a4-1b69-4d47-859c-e62affbde82e', '7eba98ac-cb86-4097-9206-109b01a21f58'), label: 'Customer service' },
  },
  // L9.1 event detail icons (dark versions recoloured from the light export)
  event: {
    date: pair('ad862810-7e16-4d7e-b097-9407638bc114', 'd54d8d4b-1aa0-4d73-9571-f97d5d4e41ad'),
    time: pair('378a2fb9-8169-46b0-9643-cc7fed1d0eed', 'ca93ff07-0b20-4b68-84a1-17bdc13772f5'),
    location: pair('43e3aeee-fea7-4bf3-9e08-1a01735f14be', '52bcbddf-59e3-4e4d-ae90-a708bd3ffd8c'),
    availability: pair('b0959a3f-4d80-4447-bdaa-d598c741eb62', '0ed59948-178a-4651-b2a8-673838042c00'),
    format: pair('b7009b5a-86ce-426b-8853-90e6fea9baa3', '496e5764-2af9-488f-b3a8-92254253d377'),
    price: pair('36680137-2ae2-4ee4-b475-d5a19a1786f2', '0860eba7-1a74-4169-a6e8-559ebf46ff59'),
  },
};

// Usable content width inside a gutter (default 40 → 560)
export const contentWidth = (gutter = tokens.gutter.desktop) => tokens.width - 2 * gutter;

// Added by package-block.mjs from asset-map.prod.json: client image URLs
const SWAP = {
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/865b49ba-5882-44d0-a4ea-5b2de6a958ba.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/60bf0a2d-1691-47c8-b982-670fb40b189b.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/0efbb65f-6186-4ee7-9655-2594520d31bd.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/85cd2d18-acfa-4f01-acbc-60ac00747bd7.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/e1527e92-574d-4cc7-bb7a-869066159842.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/3497bb04-2aec-4121-be6c-1b4e23d677d7.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/5efb73b6-9830-4aaf-a0fe-8de0757d6a70.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/efa4a200-f0c5-43b8-a45d-bae60ec71b0f.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/a114296d-a17b-4a02-93c4-a6974797d4b3.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/af687fdf-2ad7-44b9-8c93-7f80091105ad.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/b24ff34d-6c64-4c50-b084-3509a8e125f9.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/e62e4a9b-87ec-40c4-ac30-beca24fc77af.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/26c978ed-a315-4f74-be55-f14dc0490a75.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/8af92446-b730-4b38-86d7-a132890cace3.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/d2030c00-cab7-4c85-b483-4f7e095ec557.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/13587f7f-3db7-4101-8f8f-e57205ef16af.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/a1985272-d3fc-4278-83c3-224911dd8a81.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/9bdcce56-cb5f-445a-841b-f5b439ff3d08.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/6760b5b5-39fe-488f-a1c6-451d493a8a4c.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/0203e703-3b74-445d-a355-7c795498b4ac.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/e29c28d6-9cb9-4d23-8147-34a91831db9f.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/22015f22-19b4-40f9-8237-5753afc2b374.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/b67c9c5a-2684-4948-b8c5-2796bd7bb943.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/6d45ef31-bf15-4522-8397-15c027ed081a.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/09ac00ba-5954-482c-92e5-3477f9fe9263.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/581bacdd-cbc0-4631-b466-1ce8992936a6.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/0fa86928-f6e9-4b75-91a5-ddf6e19d35e2.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/4c46a4c1-8c5d-4490-8750-7f9080d7de5d.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/d704efae-4a17-4790-94ba-3bb62dd4dc82.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/13d8fa77-d538-47e2-b15f-9235b088892e.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/d62fdf54-1673-484d-9bc3-70975ca65cf6.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/b17350e3-4d87-4264-be35-d8310cb08875.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/e86693f6-7bd8-4064-b070-f50c9b004e79.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/35015d87-08f6-44e8-8ad6-c65cca73b9f7.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/752052c0-ade7-4afa-ab73-2b05b38a373c.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/055d01f5-a62b-4877-be01-fec04f50d040.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/18e90fbb-188c-41e9-b3dd-9f58b736a0fe.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/156f5222-eee8-46a4-9c4d-688bb8c9424f.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/b7181ca3-4259-460f-a003-7a50f188d3a9.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/34c67c42-96c4-454a-a3f0-13a5faac164c.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/72351e58-d8dc-4d47-83f3-ca55644ac095.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/b339fb38-9b8c-4e71-9f0f-0829e79dec39.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/3426d9d8-a90d-43cd-b4ec-4eed4b9f3bbf.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/6f042dae-de1e-45ab-aeb6-43ecd8946bc0.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/45250312-ef33-4f24-8766-6ffa6d2023e3.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/32049090-6235-4343-b54d-43743764b92c.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/9cbde3a0-b672-48cc-94f6-87b2b0c30ca9.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/9d344a49-bd0f-4514-a85d-585947d86276.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/ee0017a9-c2c0-405b-94cc-f324f078fa6d.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/ea15d5c0-a36c-41b8-845d-d08d23010009.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/6a7c774d-3ccc-4b28-8152-a38ffe45a2b7.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/1b8110b9-05db-48f9-b893-61eb685277da.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/7c1146a4-1b69-4d47-859c-e62affbde82e.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/36d61b8b-33cb-4f7a-9b81-0586cc0e0058.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/7eba98ac-cb86-4097-9206-109b01a21f58.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/c9710b1f-266e-4426-81d3-36dc99c7a10c.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/ad862810-7e16-4d7e-b097-9407638bc114.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/fc6e5657-59f9-4377-aefa-9727b422d0c2.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/d54d8d4b-1aa0-4d73-9571-f97d5d4e41ad.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/ab930715-f052-4047-aade-37b05775ff32.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/378a2fb9-8169-46b0-9643-cc7fed1d0eed.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/b2a7e62b-18b1-48e3-9852-d9eb7adb1b91.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/ca93ff07-0b20-4b68-84a1-17bdc13772f5.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/40e1cc42-10d7-4dcb-b2ae-7ec7488f66be.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/43e3aeee-fea7-4bf3-9e08-1a01735f14be.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/a63f29dc-6f9e-45f6-ab58-f9023225a137.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/52bcbddf-59e3-4e4d-ae90-a708bd3ffd8c.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/b11f994a-179e-40fc-a4bd-480b0b7b8670.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/b0959a3f-4d80-4447-bdaa-d598c741eb62.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/2da47e68-a0db-4815-95c0-5192e3e78e96.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/0ed59948-178a-4651-b2a8-673838042c00.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/bb066c85-a567-4735-8dfa-c8451aa320a8.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/b7009b5a-86ce-426b-8853-90e6fea9baa3.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/2d124f11-92f4-4086-b687-b252a97853db.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/496e5764-2af9-488f-b3a8-92254253d377.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/ca91e6ce-1b23-4533-b16a-3bf3154e672f.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/36680137-2ae2-4ee4-b475-d5a19a1786f2.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/f82d1531-ff3d-4378-b737-a6d46365632e.png",
  "https://image.s10.sfmc-content.com/lib/fe4a15707564047f771470/m/1/0860eba7-1a74-4169-a6e8-559ebf46ff59.png": "https://image.comms.diageo.com/lib/fe36117175640474701574/m/1/cf7f1589-2fc8-4e98-8c34-a1a5a53999c8.png"
};
(function swapUrls(/** @type {any} */ o) {
  for (const k of Object.keys(o)) {
    if (typeof o[k] === 'string' && SWAP[o[k]]) o[k] = SWAP[o[k]];
    else if (o[k] && typeof o[k] === 'object') swapUrls(o[k]);
  }
})(assets);
