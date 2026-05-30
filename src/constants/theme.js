/**
 * KisanSaathi Design System — Theme Constants
 * Single source of truth for all design tokens.
 * Use these in JS/JSX. Tailwind config mirrors these values.
 */

// ─────────────────────────────────────────────
// COLOR PALETTE
// ─────────────────────────────────────────────

export const colors = {
  // Primary — Greens (life, growth, crops)
  primary: {
    50:  '#f0faf0',   // whisper green — page backgrounds
    100: '#d6f5d6',   // frost green — hover states, tints
    200: '#aeeaae',   // mist green — disabled states
    300: '#78d878',   // leaf light — icons, accents
    400: '#4cc44c',   // leaf green — secondary CTAs
    500: '#2da832',   // core green — PRIMARY brand color
    600: '#1f8a25',   // forest green — hover on primary
    700: '#166b1b',   // deep forest — dark text on light bg
    800: '#0e4d12',   // canopy — dark mode surface
    900: '#072a09',   // earth shadow — darkest tone
  },

  // Secondary — Earth Browns (soil, roots, tradition)
  earth: {
    50:  '#faf6f0',
    100: '#f2e8d8',
    200: '#e3ccb0',
    300: '#ceaa82',
    400: '#b8885a',
    500: '#9e6b3a',   // core earth brown
    600: '#7d5229',
    700: '#5e3c1c',
    800: '#3d2710',
    900: '#1f1307',
  },

  // Accent — Sky Blue (water, irrigation, weather)
  sky: {
    50:  '#f0f8ff',
    100: '#dceefb',
    200: '#b3d9f7',
    300: '#7dbff0',
    400: '#4aa3e8',
    500: '#2185d4',   // core sky blue
    600: '#1669aa',
    700: '#0f4e82',
    800: '#09335a',
    900: '#041a30',
  },

  // Neutral — Beige / Warm Grays (paper, grain, natural)
  neutral: {
    50:  '#fdfcf8',   // warm white — primary bg
    100: '#f5f2ea',   // parchment — card bg
    200: '#e8e2d4',   // grain beige — borders
    300: '#d4ccb8',   // warm sand
    400: '#b8ae98',   // dried grass
    500: '#8c836e',   // warm gray — secondary text
    600: '#6b6356',   // muted text
    700: '#4a4438',   // body text
    800: '#2e2a22',   // heading text
    900: '#1a1710',   // near black
  },

  // Semantic
  success: '#2da832',
  warning: '#d4821a',
  error:   '#c0392b',
  info:    '#2185d4',

  // Base
  white: '#ffffff',
  black: '#0a0a0a',
};


// ─────────────────────────────────────────────
// TYPOGRAPHY
// ─────────────────────────────────────────────

export const typography = {
  // Fonts (loaded via Google Fonts in index.html)
  fontFamily: {
    display: '"Playfair Display", Georgia, serif',   // Hero headings — elegant, editorial
    heading: '"DM Sans", sans-serif',                 // Section headings — clean, modern
    body:    '"Nunito", sans-serif',                  // Body copy — friendly, readable
    mono:    '"JetBrains Mono", monospace',           // Code, data, stats
  },

  // Scale (rem)
  size: {
    xs:   '0.75rem',    // 12px
    sm:   '0.875rem',   // 14px
    base: '1rem',       // 16px
    md:   '1.125rem',   // 18px
    lg:   '1.25rem',    // 20px
    xl:   '1.5rem',     // 24px
    '2xl':'1.875rem',   // 30px
    '3xl':'2.25rem',    // 36px
    '4xl':'3rem',       // 48px
    '5xl':'3.75rem',    // 60px
    '6xl':'4.5rem',     // 72px
  },

  // Weight
  weight: {
    light:    300,
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
    extrabold:800,
  },

  // Line height
  leading: {
    tight:  1.2,
    snug:   1.375,
    normal: 1.5,
    relaxed:1.625,
    loose:  2,
  },

  // Letter spacing
  tracking: {
    tighter: '-0.04em',
    tight:   '-0.02em',
    normal:  '0em',
    wide:    '0.04em',
    wider:   '0.08em',
    widest:  '0.16em',
  },
};


// ─────────────────────────────────────────────
// SPACING SYSTEM (4px base grid)
// ─────────────────────────────────────────────

export const spacing = {
  0:    '0px',
  px:   '1px',
  0.5:  '2px',
  1:    '4px',
  1.5:  '6px',
  2:    '8px',
  2.5:  '10px',
  3:    '12px',
  3.5:  '14px',
  4:    '16px',
  5:    '20px',
  6:    '24px',
  7:    '28px',
  8:    '32px',
  10:   '40px',
  12:   '48px',
  14:   '56px',
  16:   '64px',
  20:   '80px',
  24:   '96px',
  28:   '112px',
  32:   '128px',
  36:   '144px',
  40:   '160px',
  48:   '192px',
  56:   '224px',
  64:   '256px',
};


// ─────────────────────────────────────────────
// BORDER RADIUS
// ─────────────────────────────────────────────

export const radius = {
  none:  '0px',
  xs:    '2px',
  sm:    '4px',
  md:    '8px',
  lg:    '12px',
  xl:    '16px',
  '2xl': '20px',
  '3xl': '28px',
  full:  '9999px',   // pill shape
  leaf:  '60% 40% 40% 60% / 60% 60% 40% 40%',  // organic leaf shape (use in CSS)
};


// ─────────────────────────────────────────────
// SHADOWS
// ─────────────────────────────────────────────

export const shadows = {
  none:  'none',
  xs:    '0 1px 2px 0 rgba(22, 107, 27, 0.06)',
  sm:    '0 2px 4px 0 rgba(22, 107, 27, 0.08)',
  md:    '0 4px 12px 0 rgba(22, 107, 27, 0.10)',
  lg:    '0 8px 24px 0 rgba(22, 107, 27, 0.12)',
  xl:    '0 16px 40px 0 rgba(22, 107, 27, 0.14)',
  '2xl': '0 24px 64px 0 rgba(22, 107, 27, 0.18)',
  inner: 'inset 0 2px 6px 0 rgba(22, 107, 27, 0.08)',
  glow:  '0 0 20px 4px rgba(45, 168, 50, 0.25)',   // green glow — CTAs
  earth: '0 4px 16px 0 rgba(94, 60, 28, 0.12)',    // warm earth shadow
  card:  '0 2px 8px 0 rgba(46, 42, 34, 0.08), 0 0 0 1px rgba(46, 42, 34, 0.04)',
};


// ─────────────────────────────────────────────
// BREAKPOINTS
// ─────────────────────────────────────────────

export const breakpoints = {
  xs:  '360px',
  sm:  '640px',
  md:  '768px',
  lg:  '1024px',
  xl:  '1280px',
  '2xl':'1536px',
};


// ─────────────────────────────────────────────
// TRANSITIONS & ANIMATION
// ─────────────────────────────────────────────

export const transitions = {
  fast:   '120ms ease',
  normal: '220ms ease',
  slow:   '360ms ease',
  spring: '400ms cubic-bezier(0.34, 1.56, 0.64, 1)',
};


// ─────────────────────────────────────────────
// Z-INDEX STACK
// ─────────────────────────────────────────────

export const zIndex = {
  base:    0,
  raised:  10,
  dropdown:100,
  sticky:  200,
  overlay: 300,
  modal:   400,
  toast:   500,
  tooltip: 600,
};


// ─────────────────────────────────────────────
// COMPONENT TOKENS (semantic aliases)
// ─────────────────────────────────────────────

export const tokens = {
  // Backgrounds
  bgPage:       colors.neutral[50],
  bgCard:       colors.neutral[100],
  bgCardHover:  colors.primary[50],
  bgOverlay:    'rgba(10, 10, 10, 0.5)',

  // Text
  textHeading:  colors.neutral[800],
  textBody:     colors.neutral[700],
  textMuted:    colors.neutral[500],
  textDisabled: colors.neutral[400],
  textInverse:  colors.white,
  textPrimary:  colors.primary[600],

  // Border
  borderDefault: colors.neutral[200],
  borderFocus:   colors.primary[400],
  borderStrong:  colors.neutral[300],

  // Brand
  brandPrimary:  colors.primary[500],
  brandHover:    colors.primary[600],
  brandLight:    colors.primary[100],
};

export default {
  colors,
  typography,
  spacing,
  radius,
  shadows,
  breakpoints,
  transitions,
  zIndex,
  tokens,
};