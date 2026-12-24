/*
 * Colours live in lib/themeTokens.js, as one light and one dark value each.
 *
 * The site runs on few families on purpose. `slate`, `stone`, `neutral` and `gray`
 * are one warm grey ramp, and `fern`, `emerald`, `lime` and `teal` are aliases of
 * the brand green, so older call sites cannot bring back a second grey or green.
 */
const plugin = require('tailwindcss/plugin');
const { lightVars, darkVars, cssVar, literal, fillWhite, softBlack, text, fill } = require('./lib/themeTokens');

const families = (set) => {
  const green = set.brand;
  const fern = { ...green, light: green[400], bright: green[400], check: green.DEFAULT, dark: green[700], muted: green[300] };
  return {
    ...set.hues,
    blue: set.blue,
    ok: set.ok,
    slate: set.neutral,
    stone: set.neutral,
    neutral: set.neutral,
    gray: set.neutral,
    fern,
    emerald: green,
    lime: green,
    teal: green,
    trooper: { ...green, olive: '#6d9220', 'olive-light': green[100], 'olive-mid': green[200], 'olive-strong': green[300] },
  };
};
const fills = { ...families(fill), white: fillWhite, black: softBlack, ink: { DEFAULT: literal('#191b1d'), muted: cssVar('ink-muted'), faint: cssVar('ink-faint') } };

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    // Demo package hosts the shared browser claim panes (Gmail/Stripe/QBO/Notion).
    './packages/demo/src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ...families(text),
        canvas: { DEFAULT: cssVar('canvas'), warm: cssVar('canvas-warm'), section: cssVar('canvas-section') },
        ink: { DEFAULT: cssVar('ink'), muted: cssVar('ink-muted'), faint: cssVar('ink-faint') },
        surface: cssVar('surface'),
        split: '#14170f',
      },
      backgroundColor: fills,
      gradientColorStops: fills,
      borderColor: { black: softBlack },
      divideColor: { black: softBlack },
      ringColor: { black: softBlack },
      textColor: { black: cssVar('ink') },
      boxShadow: {
        // The card elevation. Pairs with `ring-1 ring-black/5` — the ring draws
        // the edge, this lifts it off the page. It used to be
        // `0 0 0 1px rgba(0,0,0,0.16)`, i.e. a hard border wearing a shadow's
        // name, which double-drew against the ring. No call sites relied on it.
        xs: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.16)',
        default: '0 1px 3px 0 rgba(0, 0, 0, 0.12), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.04), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.04), 0 4px 6px -2px rgba(0, 0, 0, 0.02)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.12), 0 10px 10px -5px rgba(0, 0, 0, 0.02)',
        '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.15)',
        inner: 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.04)',
        outline: '0 0 0 3px rgba(66, 153, 225, 0.5)',
        none: 'none',
      },
      spacing: {
        '9/16': '56.25%',
        '3/4': '75%',
        '1/1': '100%',
      },
      /*
       * Trooper typography (Ferndesk-aligned)
       * — font-sans / font-inter        → body, UI (Inter)
       * — font-display / font-erode     → headlines (Inter)
       * — font-mono                     → code, terminal, agent UI (system stack)
       * — font-brand / font-silkscreen  → section kickers (Inter)
       * Utilities: type-h1, type-h2, type-body, type-caption, type-label, type-code, kicker
       */
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Monaco', 'Consolas', 'Liberation Mono', 'Courier New', 'monospace'],
        brand: ['var(--font-silkscreen)', 'monospace'],
        inter: ['var(--font-inter)', 'sans-serif'],
        erode: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        funneldisplay: ['var(--font-display)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        silkscreen: ['var(--font-silkscreen)', 'monospace'],
      },
      /*
       * The type ramp is stock Tailwind, and the pairs are the point.
       *
       * This block used to be ten bare strings. Two things followed from that.
       * First, the sizes drifted off the reference design's scale — `3xl` was
       * 2rem against 1.875, `4xl` 2.625 against 2.25, `5xl` 3.25 against 3, and
       * `6xl` 5.5rem against 3.75, so the hero headline rendered at 88px where
       * the reference sets 48. Second, and worse: a bare string emits
       * `font-size` with **no** `line-height`, so every `text-sm`/`text-base`
       * on the site inherited leading from whatever ancestor last set it. A
       * census of the home page found 14px running at 21px, 19.25px and 19.2px
       * in three different places, and 12px at 19.5px, 19.2px and 18px. That is
       * the mechanism behind "the text size" reading as wrong: not one bad
       * value, but the same value set six ways.
       *
       * Restoring the stock pairs fixes both at once and costs no call sites —
       * `text-4xl` still means "the fourth step up", it just lands where the
       * reference puts it.
       */
      fontSize: {
        xs: ['0.75rem', { lineHeight: '1rem' }],
        sm: ['0.875rem', { lineHeight: '1.25rem' }],
        base: ['1rem', { lineHeight: '1.5rem' }],
        lg: ['1.125rem', { lineHeight: '1.75rem' }],
        xl: ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
      },
      inset: {
        '1/2': '50%',
        'full': '100%',
      },
      letterSpacing: {
        tighter: '-0.02em',
        tight: '-0.01em',
        normal: '0',
        wide: '0.01em',
        wider: '0.02em',
        widest: '0.4em',
      },
      lineHeight: {
        none: '1',
        tighter: '1.125',
        tight: '1.25',
        snug: '1.375',
        normal: '1.5',
        relaxed: '1.625',
        loose: '2',
        '3': '.75rem',
        '4': '1rem',
        '5': '1.2rem',
        '6': '1.5rem',
        '7': '1.75rem',
        '8': '2rem',
        '9': '2.25rem',
        '10': '2.5rem',
      },
      /*
       * Page measure.
       *
       * `max-w-7xl` is the shared rail used by SectionShell, the hero,
       * DarkSplitSection, the header and the footer — ~100 call sites.
       * Overriding the token rather than editing those keeps every rail aligned
       * (a narrowed section next to a full-width dark band would visibly step in
       * and out) and keeps the change to one line.
       *
       * This was 72rem, on the claim that it tightened the measure "without
       * squeezing the 4-column board in the hero demo". It squeezed it. The demo
       * is a fixed 1600px canvas scaled by min(1, width/1600); at 72rem it had
       * 1022px to work with and rendered at 0.64x, so 14px card titles came out
       * around 9px. 80rem gives it 1278px once the band bleeds to the hairlines
       * — 0.80x. It also gives the header enough room to stop overflowing.
       *
       * 80rem is Tailwind's stock value, so this key now only documents intent.
       */
      maxWidth: {
        '7xl': '80rem',
      },
      minWidth: {
        '10': '2.5rem',
        '48': '12rem',
      },
      opacity: {
        '90': '0.9',
      },
      scale: {
        '98': '.98'
      },
      transitionTimingFunction: {
        /* Gumloop agent-mark carousel — snappy settle without bounce. */
        mark: 'cubic-bezier(0.77, 0, 0.175, 1)',
      },
      animation: {
        float: 'float 3s ease-in-out infinite',
        'mark-float': 'mark-float 3.2s ease-in-out infinite',
        'mark-drift': 'mark-drift 7s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-5%)' },
        },
        /* Subtle idle bob — ±3px, matches Gumloop agent decoration float. */
        'mark-float': {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-3px)' },
        },
        /* Slow organic drift for hero/cast mark rows. */
        'mark-drift': {
          '0%, 100%': { transform: 'translate(0, 0) rotate(0deg)' },
          '25%': { transform: 'translate(4px, -3px) rotate(-1.2deg)' },
          '50%': { transform: 'translate(10px, 8px) rotate(3deg)' },
          '75%': { transform: 'translate(-3px, 5px) rotate(0.8deg)' },
        },
      },
      zIndex: {
        '-1': '-1',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    plugin(({ addBase }) => {
      addBase({
        ':root': lightVars,
        "html[data-theme='dark']": darkVars,
        // Islands: fixed-colour surfaces keep the light values their text was written for.
        // See lib/themeTokens.js. :where() keeps the rule weaker than any utility class.
        [`:where(html[data-theme='dark']) :where(
          .keep-light, .bg-ink, .bg-split,
          [class^='bg-[#'], [class*=' bg-[#'], [class^='from-[#'], [class*=' from-[#'],
          .bg-slate-700, .bg-slate-800, .bg-slate-900, .bg-slate-950,
          .bg-neutral-700, .bg-neutral-800, .bg-neutral-900, .bg-neutral-950,
          .bg-stone-700, .bg-stone-800, .bg-stone-900, .bg-stone-950,
          .bg-gray-700, .bg-gray-800, .bg-gray-900, .bg-gray-950
        )`.replace(/\s+/g, ' ')]: lightVars,
      });
    }),
  ],
};
