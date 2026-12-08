// Layer 8: editorial / producer authority, and Layer 9: action & service

import { tokens, assets } from '../tokens.js';
import { section, columns, spacer, rule, ruleWithImage, themedImage, headline, bodyText, button, image, escapeAttr, safeUrl, table, td } from '../primitives.js';
import { on, text, sansLabel, serifText, join, def, ph, sampleUrl as url } from './util.js';

const { gutter, color, font } = tokens;

const bigNumber = (/** @type {string} */ html) => `<p class="jb-sans jb-text jb-score" style="margin:0;font-family:${font.sans};font-size:26px;line-height:31px;font-weight:500;color:${color.text};">${html}</p>`;
const note1422 = (/** @type {string | undefined} */ html) => serifText(html, 14, 22);

// L8.1 Critic score + tasting note: score, critic, publication | wine name, note.
// Figma: 26px score (20 on mobile), serif 12px critic lines, 14px wine name, note 14/22.
// Vertical rule between the halves on desktop; no rule when stacked on mobile.
/** @param {import('../types').CriticScoreData} d */
export function criticScore(d) {
  const left = table([td(
    join(bigNumber(d.score), spacer(15), serifText(d.critic, 12, 20), on(d, 'publication') && serifText(d.publication, 12, 20)),
    { class: 'jb-stack-rule jb-rule', style: `border-right:1px solid ${color.rule};padding-right:20px;` },
  )]);
  const right = join(sansLabel(d.wine, 14, 25), spacer(10), note1422(d.note));
  return columns({ gutter: gutter.desktop, gap: 20, ratios: [174, 366], padTop: 35, padBottom: 35, cols: [left, right] });
}

// L8.2 Whisky tasting note: Nose / Body / Palate / Finish rows (each switchable via d.show), with an
// optional intro (image + headline + copy) that is not in the approved Figma and only shows when filled.
/** @param {import('../types').WhiskyNoteData} d */
export function whiskyNote(d) {
  const intro = (on(d, 'image', d.image) || on(d, 'title')) && columns({
    gutter: gutter.text,
    gap: 26,
    ratios: [206, 360],
    padTop: 40,
    valign: 'middle',
    cols: [
      on(d, 'image', d.image) ? image({ src: d.image, alt: d.alt ?? d.title ?? '', width: 180, href: d.href, align: 'center', fluid: false }) : '',
      join(on(d, 'title') && headline({ text: d.title, size: 'M', level: 2 }), on(d, 'intro') && spacer(16) + bodyText({ html: d.intro })),
    ],
  });
  const notes = /** @type {import('../types').NoteKey[]} */ (['nose', 'body', 'palate', 'finish'])
    .filter((k) => d.show?.[k] !== false && d.notes?.[k])
    .map((k) => join(rule(), spacer(10), sansLabel(k, 16, 30), spacer(5), bodyText({ html: d.notes?.[k] })))
    .join(spacer(25));
  return join(intro, section({ gutter: gutter.text, padTop: 40, padBottom: 40, content: notes }));
}

// L8.3 Quote: bronze quotation marks (open top-left, close bottom-right), serif 14/22 centred quote,
// right-aligned name and sub-title.
/** @param {import('../types').QuoteData} d */
export function quote(d) {
  /** @param {{ src: string, width: number }} m @param {string} align */
  const mark = (m, align) => table([td(
    `<img src="${m.src}" width="${m.width}" alt="" class="jb-quote-mark" style="display:block;width:100%;max-width:${m.width}px;height:auto;border:0;${align === 'right' ? 'margin-left:auto;' : ''}">`,
    { align, style: align === 'right' ? 'padding-right:20px;' : '' },
  )]);
  const attribution = on(d, 'name') || on(d, 'subtitle');
  return section({
    padTop: 25,
    padBottom: 25,
    content: join(
      mark(assets.quoteOpen, 'left'),
      spacer(10),
      table([td(serifText(d.quote, 14, 22, { align: 'center' }), { class: 'jb-quote-text', style: 'padding:0 40px;' })]),
      spacer(10),
      mark(assets.quoteClose, 'right'),
      attribution && spacer(50),
      on(d, 'name') && sansLabel(d.name, 12, 20, { align: 'right' }),
      on(d, 'subtitle') && serifText(d.subtitle, 12, 20, { align: 'right' }),
    ),
  });
}

// L8.4 Article author sign-off: circular photo on a rule, name and title below.
// Supply the photo pre-cropped to a circle (PNG); border-radius covers the rest.
/** @param {import('../types').AuthorData} d */
export function authorSignOff(d) {
  const photo = on(d, 'photo', d.photo)
    ? ruleWithImage({ imageHtml: image({ src: d.photo, alt: d.name ?? '', width: 70, round: true, align: 'center' }), imageWidth: 70, imageHeight: 70, gap: 0 })
    : rule();
  return section({
    gutter: gutter.text,
    padTop: 20,
    padBottom: 20,
    content: join(
      photo,
      on(d, 'name') && spacer(15) + sansLabel(d.name, 12, 25, { align: 'center' }),
      on(d, 'title') && serifText(d.title, 12, 25, { align: 'center' }),
    ),
  });
}

// L9.1 Event invitation: pre-title, headline, icon detail rows, description, CTA, optional add-to-calendar.
// d.details: [{ icon: 'date'|'time'|'location'|'availability'|'format'|'price', label, value }]
/** @param {import('../types').EventData} d */
export function eventInvite(d) {
  const rows = (d.details ?? []).filter((r) => r.value).map((r) => {
    const ic = assets.event[r.icon];
    return [
      td(ic ? themedImage({ ...ic, width: 20, alt: '' }) : '', { width: 20, valign: 'top', style: 'width:20px;padding:0 10px 20px 0;' }),
      td(sansLabel(r.label, 13, 20) + spacer(5) + serifText(r.value, 13, 20), { valign: 'top', style: 'padding:0 0 20px 0;' }),
    ];
  });
  return section({
    padTop: 40,
    padBottom: 40,
    content: join(
      on(d, 'pretitle') && sansLabel(d.pretitle, 13, 20) + spacer(10),
      on(d, 'title') && headline({ text: d.title, size: 'L', level: 2 }) + spacer(30),
      rows.length > 0 && table(rows) + spacer(10),
      on(d, 'description') && serifText(d.description, 16, 28, { italic: true }) + spacer(30),
      on(d, 'cta', d.cta?.label) && button({ label: d.cta?.label, href: d.cta?.href, alias: 'event-cta' }),
      on(d, 'calendar', d.calendar?.href) && spacer(10) + button({ label: d.calendar?.label ?? 'Add to calendar', href: d.calendar?.href, variant: 'secondary', alias: 'event-calendar' }),
    ),
  });
}

// L9.2 Service quick links: 3, 4 or 6 linked icons (Figma shows 6). 36px icons in 87px cells.
// Labels 7px with 0.7px tracking, as in Figma (confirmed by J&B).
// Desktop: 3 per row (4 → one row of 4). Mobile: 3 → one row, 4 → 2×2, 6 → 2×3.
/** @param {import('../types').ServiceLinksData} d */
export function serviceLinks(d) {
  const items = (d.items ?? []).map((i) => ({ ...assets.service[i.key], ...i })).filter((i) => i.src);
  const n = items.length;
  const cols = items.map((it, i) => {
    const url = safeUrl(it.href) ? it.href : '#';
    return `<a href="${escapeAttr(url)}" alias="service-${it.key}" style="display:block;text-decoration:none;">`
      + table([td(themedImage({ src: it.src, srcDark: it.srcDark, alt: '', width: 36 })
        + spacer(10)
        + text({ kind: 'label', align: 'center', tag: 'div', size: 7, lh: 20, weight: 500, tracking: 0.7, html: it.label }), { align: 'center', style: 'padding:14px 17px 11px;' })])
      + '</a>';
  });
  return columns({ gutter: gutter.desktop, gap: 20, perRow: n === 4 ? 4 : 3, rowGap: 20, mobile: n === 3 ? 3 : 2, padTop: 20, padBottom: 20, cols });
}

const lorem = 'Lorem ipsum dolor sit amet consectetur adipiscing elit. Quisque faucibus ex sapien vitae pellentesque sem placerat.';

export const editorialSamples = {
  'L8.1': def('Critic score + tasting note', criticScore, [{ label: 'Score left, note right', data: { score: '98/100', critic: 'Antonio Galloni', publication: 'Vinous', wine: 'Château Meyney 2017', note: `<a href="${url}">The 2017 Meyney</a> ${lorem}` } }]),
  'L8.2': def('Whisky tasting note', whiskyNote, [{ label: 'Four notes', data: { notes: { nose: lorem, body: lorem, palate: lorem, finish: lorem } } }]),
  'L8.3': def('Quote', quote, [{ label: 'With name and title', data: { quote: `${lorem}<br><br><a href="${url}">The 2017 Meyney</a> has turned out beautifully, with a vintage of extraordinary balance.`, name: 'Antonio Galloni', subtitle: 'Wine Critic' } }]),
  'L8.4': def('Author sign-off', authorSignOff, [{ label: 'Photo, name, title', data: { photo: 'https://placehold.co/140x140/D9D9D9/5C5C5C/png?text=Photo', name: 'Author name', title: 'Fine Wine Buyer' } }]),
  'L9.1': def('Event invitation', eventInvite, [{
    label: 'All fields',
    data: {
      pretitle: 'Private client invitation',
      title: 'An evening of Burgundy',
      details: [
        { icon: 'date', label: 'Date', value: 'Thursday 4 December 2026' },
        { icon: 'time', label: 'Time', value: '18:30 – 21:00' },
        { icon: 'location', label: 'Location', value: 'Justerini &amp; Brooks<br>61 St. James Street<br>London SW1A 1LZ' },
        { icon: 'availability', label: 'Availability', value: 'Limited to 30 guests' },
        { icon: 'format', label: 'Format', value: 'Seated tasting' },
        { icon: 'price', label: 'Price', value: '£150 per person' },
      ],
      description: lorem,
      cta: { label: 'Reserve your place', href: url },
      calendar: { label: 'Add to calendar', href: url },
    },
    }]),
  'L9.2': def('Service quick links', serviceLinks, [
    { label: '6 icons (mobile 2×3)', data: { items: /** @type {import('../types').ServiceKey[]} */ (['store', 'sell', 'collect', 'buy', 'events', 'service']).map((key) => ({ key, href: url })) } },
    { label: '4 icons (mobile 2×2)', data: { items: /** @type {import('../types').ServiceKey[]} */ (['store', 'sell', 'events', 'service']).map((key) => ({ key, href: url })) } },
    { label: '3 icons (one row)', data: { items: /** @type {import('../types').ServiceKey[]} */ (['buy', 'events', 'service']).map((key) => ({ key, href: url })) } },
  ]),
};

