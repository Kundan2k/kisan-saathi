// ============================================================
// KisanSaathi — Agriculture Theme System
// Design Tokens & Constants
// ============================================================

export const colors = {
  // ── Forest Green (Primary) ──────────────────────────────
  forest: {
    50:  '#f0faf0',
    100: '#d9f2d9',
    200: '#b0e4b0',
    300: '#7dcf7d',
    400: '#4db54d',
    500: '#2d9b2d',  // brand primary
    600: '#1f7c1f',
    700: '#166016',
    800: '#104810',
    900: '#0a300a',
    950: '#051805',
  },

  // ── Leaf Green (Secondary / Accent) ─────────────────────
  leaf: {
    50:  '#f2fce8',
    100: '#e0f7c8',
    200: '#c3ef96',
    300: '#9de05b',
    400: '#7bcf2a',  // vibrant accent
    500: '#60b01a',
    600: '#498c12',
    700: '#386b0e',
    800: '#2c540c',
    900: '#1e3a08',
    950: '#0f1f04',
  },

  // ── Nature / Sage Green (Soft tones) ────────────────────
  sage: {
    50:  '#f4f9f0',
    100: '#e5f0dc',
    200: '#cce3bc',
    300: '#a8cf90',
    400: '#82b763',
    500: '#639d45',
    600: '#4d7e33',
    700: '#3c6328',
    800: '#2f4e20',
    900: '#26401b',
    950: '#11200c',
  },

  // ── Earth Brown ─────────────────────────────────────────
  earth: {
    50:  '#faf6f1',
    100: '#f2e8d9',
    200: '#e5cfb2',
    300: '#d4b082',
    400: '#c2905a',
    500: '#b07540',  // warm earth
    600: '#8f5d31',
    700: '#704828',
    800: '#573820',
    900: '#452e1c',
    950: '#25160d',
  },

  // ── Beige / Straw ────────────────────────────────────────
  straw: {
    50:  '#fdfcf7',
    100: '#faf5e4',
    200: '#f4eac5',
    300: '#ecdba0',
    400: '#e2c87a',
    500: '#d4ae50',  // golden straw
    600: '#b8922e',
    700: '#8f7020',
    800: '#6b5318',
    900: '#524112',
    950: '#2c2008',
  },

  // ── Sky Blue (Accent) ────────────────────────────────────
  sky: {
    50:  '#f0f9ff',
    100: '#daf0fd',
    200: '#b2e2fb',
    300: '#74ccf8',
    400: '#36b3f2',
    500: '#0e98de',  // clear sky
    600: '#0278b5',
    700: '#045f93',
    800: '#084f7a',
    900: '#0b4265',
    950: '#072a43',
  },

  // ── Neutrals ─────────────────────────────────────────────
  soil: {
    50:  '#f8f7f5',
    100: '#edecea',
    200: '#dbd9d5',
    300: '#c2bfb9',
    400: '#a39e97',
    500: '#88837b',
    600: '#6e6960',
    700: '#5a554d',
    800: '#4a4640',
    900: '#3d3a35',
    950: '#211f1c',
  },

  // ── Semantic ──────────────────────────────────────────────
  success: '#2d9b2d',
  warning: '#d4ae50',
  error:   '#d94f4f',
  info:    '#0e98de',

  white: '#ffffff',
  black: '#0a0a0a',
};

// ── Typography ───────────────────────────────────────────────
export const typography = {
  fonts: {
    display: '"Playfair Display", Georgia, serif',      // headings — organic, rooted
    body:    '"DM Sans", "Segoe UI", sans-serif',        // body — modern, clean
    mono:    '"JetBrains Mono", "Fira Code", monospace', // data / code
    accent:  '"Lato", sans-serif',                       // labels, badges
  },
  sizes: {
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
  weights: {
    light:    300,
    regular:  400,
    medium:   500,
    semibold: 600,
    bold:     700,
    extrabold:800,
  },
  lineHeights: {
    tight:   1.2,
    snug:    1.35,
    normal:  1.5,
    relaxed: 1.65,
    loose:   1.8,
  },
  letterSpacing: {
    tight:  '-0.025em',
    normal: '0em',
    wide:   '0.05em',
    wider:  '0.1em',
    widest: '0.2em',
  },
};

// ── Spacing (4px base grid) ──────────────────────────────────
export const spacing = {
  0:    '0',
  px:   '1px',
  0.5:  '0.125rem',   // 2px
  1:    '0.25rem',    // 4px
  1.5:  '0.375rem',   // 6px
  2:    '0.5rem',     // 8px
  2.5:  '0.625rem',   // 10px
  3:    '0.75rem',    // 12px
  4:    '1rem',       // 16px
  5:    '1.25rem',    // 20px
  6:    '1.5rem',     // 24px
  8:    '2rem',       // 32px
  10:   '2.5rem',     // 40px
  12:   '3rem',       // 48px
  16:   '4rem',       // 64px
  20:   '5rem',       // 80px
  24:   '6rem',       // 96px
  32:   '8rem',       // 128px
  40:   '10rem',      // 160px
  48:   '12rem',      // 192px
  64:   '16rem',      // 256px
};

// ── Shadows ──────────────────────────────────────────────────
export const shadows = {
  xs:     '0 1px 2px 0 rgba(10, 48, 10, 0.06)',
  sm:     '0 2px 4px 0 rgba(10, 48, 10, 0.08)',
  md:     '0 4px 12px 0 rgba(10, 48, 10, 0.10)',
  lg:     '0 8px 24px 0 rgba(10, 48, 10, 0.12)',
  xl:     '0 16px 40px 0 rgba(10, 48, 10, 0.14)',
  '2xl':  '0 24px 64px 0 rgba(10, 48, 10, 0.18)',
  inner:  'inset 0 2px 6px 0 rgba(10, 48, 10, 0.08)',
  glow:   '0 0 20px rgba(45, 155, 45, 0.35)',       // green glow
  earth:  '0 4px 16px 0 rgba(112, 72, 40, 0.15)',   // warm earth shadow
  sky:    '0 4px 16px 0 rgba(14, 152, 222, 0.20)',  // sky accent shadow
  none:   'none',
};

// ── Border Radius ─────────────────────────────────────────────
export const radii = {
  none:  '0',
  xs:    '0.125rem',   // 2px — sharp
  sm:    '0.25rem',    // 4px
  md:    '0.5rem',     // 8px — default
  lg:    '0.75rem',    // 12px
  xl:    '1rem',       // 16px
  '2xl': '1.25rem',    // 20px
  '3xl': '1.5rem',     // 24px — cards
  pill:  '9999px',     // fully rounded — badges, buttons
  leaf:  '0 1.5rem 0 1.5rem',  // organic leaf-cut shape
};

// ── Breakpoints ───────────────────────────────────────────────
export const breakpoints = {
  xs:  '360px',
  sm:  '480px',
  md:  '768px',
  lg:  '1024px',
  xl:  '1280px',
  '2xl':'1536px',
};

// ── Z-Index ───────────────────────────────────────────────────
export const zIndex = {
  behind:  -1,
  base:     0,
  raised:  10,
  dropdown:20,
  sticky:  30,
  overlay: 40,
  modal:   50,
  toast:   60,
  tooltip: 70,
};

// ── Transitions ───────────────────────────────────────────────
export const transitions = {
  fast:    'all 0.15s ease',
  base:    'all 0.25s ease',
  slow:    'all 0.4s ease',
  spring:  'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
  smooth:  'all 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
};

// ── Component Tokens (semantic mapping) ──────────────────────
export const tokens = {
  brand: {
    primary:    colors.forest[500],
    primaryHover: colors.forest[600],
    primaryLight: colors.forest[100],
    accent:     colors.leaf[400],
    accentHover: colors.leaf[500],
    muted:      colors.sage[400],
  },
  bg: {
    base:       colors.straw[50],
    surface:    colors.white,
    elevated:   colors.white,
    muted:      colors.soil[50],
    overlay:    'rgba(10, 48, 10, 0.5)',
    dark:       colors.forest[900],
  },
  text: {
    primary:    colors.soil[900],
    secondary:  colors.soil[600],
    muted:      colors.soil[400],
    inverse:    colors.white,
    brand:      colors.forest[600],
    accent:     colors.leaf[600],
  },
  border: {
    light:      colors.soil[200],
    base:       colors.soil[300],
    strong:     colors.soil[400],
    brand:      colors.forest[400],
    accent:     colors.leaf[400],
  },
};

// ── Default export (full theme object) ───────────────────────
const theme = {
  colors,
  typography,
  spacing,
  shadows,
  radii,
  breakpoints,
  zIndex,
  transitions,
  tokens,
};

export default theme;
