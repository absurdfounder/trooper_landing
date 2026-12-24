/**
 * Light and dark values for every colour ramp the site uses.
 *
 * Tailwind classes such as `bg-white`, `text-slate-600` or `border-neutral-200`
 * compile to CSS variables. <html data-theme="light|dark"> picks the values, so
 * a component written once works in both modes without `dark:` variants.
 *
 * "Islands" keep their light values in both modes: anything with a hardcoded hex
 * background, a solid near-black panel, or the `keep-light` class. Product
 * mockups and terminals are drawn with fixed colours, so their text must not flip.
 */
const stock = require('tailwindcss/colors');

const hexToRgb = (hex) => {
  const h = hex.replace('#', '');
  const full = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  return [0, 2, 4].map((i) => parseInt(full.slice(i, i + 2), 16));
};
const triplet = (hex) => hexToRgb(hex).join(' ');
const mix = (hex, base, amount) => {
  const a = hexToRgb(hex);
  const b = hexToRgb(base);
  return a.map((v, i) => Math.round(v * amount + b[i] * (1 - amount))).join(' ');
};

const SURFACE_DARK = '#15171c';

const neutral = {
  light: { 50: '#fafafa', 100: '#ebebeb', 200: '#e0e0e0', 300: '#cfcfcf', 400: '#9a9aa4', 500: '#7d7d87', 600: '#5f5f68', 700: '#404046', 800: '#262626', 900: '#171717', 950: '#0f0f0e' },
  dark: { 50: '#1c1f25', 100: '#262a32', 200: '#2f343d', 300: '#434955', 400: '#838a98', 500: '#959ca9', 600: '#a9b0bc', 700: '#c6cbd4', 800: '#dde0e6', 900: '#eef0f4', 950: '#f8f9fb' },
};
const brand = {
  light: { 50: '#f0f5e6', 100: '#ddebc8', 200: '#c4d9a0', 300: '#9db866', 400: '#7aa824', 500: '#3f6b00', 600: '#385f00', 700: '#2a8f60', 800: '#284800', 900: '#1f3800', 950: '#152600' },
  dark: { 50: '#1a2316', 100: '#222f1b', 200: '#314522', 300: '#4c6b2d', 400: '#8fbd42', 500: '#a5d05c', 600: '#b0d86c', 700: '#6fd3a4', 800: '#c5e58f', 900: '#d9f0b3', 950: '#ebf8d5' },
};
const ok = {
  light: { 50: '#f0fdf4', 100: '#dcfce7', 200: '#bbf7d0', 300: '#86efac', 400: '#4ade80', 500: '#16a34a', 600: '#16a34a', 700: '#15803d', 800: '#166534' },
  dark: { 50: '#14231c', 100: '#183023', 200: '#1f4430', 300: '#2f6b48', 400: '#4ade80', 500: '#4ade80', 600: '#5be08b', 700: '#86efac', 800: '#bbf7d0' },
};
const blue = { 50: '#f2f8fe', 100: '#E6F0FD', 200: '#CCE2FC', 300: '#99C5FA', 400: '#66A9F7', 500: '#338CF5', 600: '#0070F4', 700: '#0064DA', 800: '#0059C2', 900: '#004391', 950: '#002a5c' };
const HUES = ['red', 'orange', 'amber', 'yellow', 'green', 'cyan', 'sky', 'indigo', 'violet', 'purple', 'fuchsia', 'pink', 'rose'];

/** Dark twin of a stock hue: tints become a wash over the card, text steps lighten. */
const darkHue = (ramp) => ({
  50: mix(ramp[500], SURFACE_DARK, 0.1),
  100: mix(ramp[500], SURFACE_DARK, 0.17),
  200: mix(ramp[500], SURFACE_DARK, 0.28),
  300: mix(ramp[500], SURFACE_DARK, 0.45),
  400: triplet(ramp[400]),
  500: triplet(ramp[400]),
  600: triplet(ramp[400]),
  700: triplet(ramp[300]),
  800: triplet(ramp[200]),
  900: triplet(ramp[100]),
  950: triplet(ramp[50]),
});

const lightVars = {};
const darkVars = {};
const addRamp = (name, light, dark) => {
  for (const shade of Object.keys(light)) {
    lightVars[`--c-${name}-${shade}`] = triplet(light[shade]);
    darkVars[`--c-${name}-${shade}`] = dark[shade].startsWith('#') ? triplet(dark[shade]) : dark[shade];
  }
};
addRamp('neutral', neutral.light, neutral.dark);
addRamp('brand', brand.light, brand.dark);
addRamp('ok', ok.light, ok.dark);
addRamp('blue', blue, darkHue(blue));
for (const hue of HUES) addRamp(hue, stock[hue], darkHue(stock[hue]));

const single = {
  // name: [light, dark]
  surface: ['#ffffff', SURFACE_DARK],
  canvas: ['#ffffff', '#0b0c10'],
  'canvas-warm': ['#f6f6f7', '#1a1d23'],
  'canvas-section': ['#fbfbfc', '#0f1115'],
  ink: ['#191b1d', '#eceef2'],
  'ink-muted': ['#65676c', '#a3a9b5'],
  'ink-faint': ['#83838d', '#7f8694'],
  // Hairlines and faint fills written as black/5, black/10 … flip to white.
  shade: ['#000000', '#ffffff'],
};
for (const [name, [light, dark]] of Object.entries(single)) {
  lightVars[`--c-${name}`] = triplet(light);
  darkVars[`--c-${name}`] = triplet(dark);
}

const cssVar = (name) => `rgb(var(--c-${name}) / <alpha-value>)`;
const literal = (hex) => `rgb(${triplet(hex)} / <alpha-value>)`;

/** Text, borders, rings: every step follows the theme. */
const ramp = (name, light) => Object.fromEntries(Object.keys(light).map((s) => [s, cssVar(`${name}-${s}`)]));
/** Fills: tints follow the theme; solid steps stay put, so white labels on them stay readable. */
const fillRamp = (name, light, solidFrom = 400) =>
  Object.fromEntries(Object.keys(light).map((s) => [s, Number(s) >= solidFrom ? literal(light[s]) : cssVar(`${name}-${s}`)]));

const byOpacity = (test, low, high) => ({ opacityValue }) => {
  if (opacityValue === undefined) return `rgb(${high})`;
  const n = Number(opacityValue);
  return `rgb(${Number.isFinite(n) && test(n) ? low : high} / ${opacityValue})`;
};
// bg-white/10 is a glass wash on a dark panel and stays white. bg-white/90 is a card.
const fillWhite = byOpacity((n) => n < 0.6, '255 255 255', 'var(--c-surface)');
// black/5 is a hairline or faint fill and flips. black/60 is a scrim and stays black.
const softBlack = byOpacity((n) => n < 0.3, 'var(--c-shade)', '0 0 0');

const text = {
  neutral: ramp('neutral', neutral.light),
  brand: { DEFAULT: cssVar('brand-500'), ...ramp('brand', brand.light) },
  ok: { DEFAULT: cssVar('ok-500'), ...ramp('ok', ok.light) },
  blue: ramp('blue', blue),
  hues: Object.fromEntries(HUES.map((h) => [h, ramp(h, stock[h])])),
};
const fill = {
  neutral: fillRamp('neutral', neutral.light, 600),
  brand: { DEFAULT: literal(brand.light[500]), ...fillRamp('brand', brand.light) },
  ok: { DEFAULT: literal(ok.light[500]), ...fillRamp('ok', ok.light) },
  blue: fillRamp('blue', blue),
  hues: Object.fromEntries(HUES.map((h) => [h, fillRamp(h, stock[h])])),
};

module.exports = { lightVars, darkVars, cssVar, literal, fillWhite, softBlack, text, fill };
