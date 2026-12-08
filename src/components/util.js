// Helpers shared by components.

import { tokens } from '../tokens.js';
import { richText, escapeAttr, safeUrl } from '../primitives.js';

const { font, type, color } = tokens;

/**
 * Is an optional element switched on? Toggles default to on; empty content counts as off.
 * @param {{ show?: Partial<Record<string, boolean>> }} d
 * @param {string} key
 * @param {unknown} [value] defaults to d[key]
 */
export const on = (d, key, value = /** @type {Record<string, unknown>} */ (d)[key]) => d.show?.[key] !== false && value != null && value !== '';

// Free-form text with a preset style.
//   kind: 'label' (uppercase sans), 'small' (serif 13), 'meta' (serif muted)
//   size/lh/weight/tracking/italic override the preset (Figma uses many one-off label sizes)
//   raw:  html is trusted component markup (e.g. from link()) and skips the rich-text cleaner
/**
 * @param {{ html: string | undefined, kind?: 'label' | 'small' | 'meta', align?: string, tag?: string, className?: string, bold?: boolean, raw?: boolean,
 *   size?: number, lh?: number, weight?: number, tracking?: number, italic?: boolean, titleCase?: boolean }} o
 */
export function text({ html, kind = 'small', align = 'left', tag = 'p', className = '', bold = false, raw = false, size, lh, weight, tracking, italic = false, titleCase = false }) {
  const s = {
    label: { family: font.sans, size: type.label.size, lh: type.label.lh, tracking: type.label.tracking, upper: true, fam: 'jb-sans', col: color.text, cls: 'jb-text' },
    small: { family: font.serif, size: type.small.size, lh: type.small.lh, tracking: 0, upper: false, fam: 'jb-serif', col: color.text, cls: 'jb-text' },
    meta: { family: font.serif, size: 16, lh: 22, tracking: 0, upper: false, fam: 'jb-serif', col: color.muted, cls: 'jb-muted' },
  }[kind];
  const w = weight ?? (bold ? 700 : undefined);
  const t = tracking ?? s.tracking;
  const style = `margin:0;font-family:${s.family};font-size:${size ?? s.size}px;line-height:${lh ?? s.lh}px;${w != null ? `font-weight:${w};` : ''}${italic ? 'font-style:italic;' : ''}`
    + `color:${s.col};${align !== 'left' ? `text-align:${align};` : ''}${s.upper ? 'text-transform:uppercase;' : ''}${t ? `letter-spacing:${t}px;` : ''}${titleCase ? tokens.serifCase : ''}`;
  return `<${tag} class="${s.fam} ${s.cls} ${className}" style="${style}">${raw ? html : richText(html)}</${tag}>`;
}

/** Poppins Medium uppercase label at a Figma size, no tracking (names, wine names, detail labels) */
export const sansLabel = (/** @type {string | undefined} */ html, /** @type {number} */ size, /** @type {number} */ lh, /** @type {{ align?: string, className?: string }} */ o = {}) =>
  text({ html, kind: 'label', size, lh, weight: 500, tracking: 0, ...o });

/** EB Garamond at a Figma size, in the text colour (critic, sub-titles) */
export const serifText = (/** @type {string | undefined} */ html, /** @type {number} */ size, /** @type {number} */ lh, /** @type {{ align?: string, className?: string, italic?: boolean }} */ o = {}) =>
  text({ html, kind: 'small', size, lh, titleCase: true, ...o });

/**
 * Plain text link in a given text kind (nav, footer links)
 * @param {{ label: string, href: string, alias?: string, className?: string, underline?: boolean }} o
 */
export function link({ label, href, alias, className = '', underline = false }) {
  const url = safeUrl(href) ? href : '#';
  return `<a href="${escapeAttr(url)}"${alias ? ` alias="${escapeAttr(alias)}"` : ''} class="jb-link ${className}" style="color:${color.text};text-decoration:${underline ? 'underline' : 'none'};">${richText(label)}</a>`;
}

/** Joins markup, skipping empty parts (false, '', null, undefined) */
export const join = (/** @type {(string | false | null | undefined | (string | false | null | undefined)[])[]} */ ...parts) => parts.flat().filter(Boolean).join('');

/**
 * Registry entry for a component. Ties the samples to the render function's data type, so
 * `npm run check` flags sample data the component can't render.
 * @template D
 * @param {string} name
 * @param {(data: D) => string} render
 * @param {import('../types').Sample<D>[]} samples
 * @returns {import('../types').ComponentDef<D>}
 */
export const def = (name, render, samples) => ({ name, render, samples });

// Sample content for galleries and editor defaults (never used by the components themselves)
export const sampleUrl = 'https://www.justerinis.com/';

/**
 * Grey placeholder image at 2× the slot size
 * @param {number} w slot width
 * @param {number} h slot height
 * @param {string} label
 */
export const ph = (w, h, label) => `https://placehold.co/${w * 2}x${h * 2}/C4C4C4/5C5C5C/png?text=${encodeURIComponent(label)}`;
