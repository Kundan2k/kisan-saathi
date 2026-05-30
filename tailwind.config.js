// tailwind.config.js
// KisanSaathi — Tailwind CSS Theme Extension

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
    './index.html',
  ],
  theme: {
    extend: {

      // ── Colors ──────────────────────────────────────────
      colors: {
        forest: {
          50:  '#f0faf0',
          100: '#d9f2d9',
          200: '#b0e4b0',
          300: '#7dcf7d',
          400: '#4db54d',
          500: '#2d9b2d',
          600: '#1f7c1f',
          700: '#166016',
          800: '#104810',
          900: '#0a300a',
          950: '#051805',
        },
        leaf: {
          50:  '#f2fce8',
          100: '#e0f7c8',
          200: '#c3ef96',
          300: '#9de05b',
          400: '#7bcf2a',
          500: '#60b01a',
          600: '#498c12',
          700: '#386b0e',
          800: '#2c540c',
          900: '#1e3a08',
          950: '#0f1f04',
        },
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
        earth: {
          50:  '#faf6f1',
          100: '#f2e8d9',
          200: '#e5cfb2',
          300: '#d4b082',
          400: '#c2905a',
          500: '#b07540',
          600: '#8f5d31',
          700: '#704828',
          800: '#573820',
          900: '#452e1c',
          950: '#25160d',
        },
        straw: {
          50:  '#fdfcf7',
          100: '#faf5e4',
          200: '#f4eac5',
          300: '#ecdba0',
          400: '#e2c87a',
          500: '#d4ae50',
          600: '#b8922e',
          700: '#8f7020',
          800: '#6b5318',
          900: '#524112',
          950: '#2c2008',
        },
        sky: {
          50:  '#f0f9ff',
          100: '#daf0fd',
          200: '#b2e2fb',
          300: '#74ccf8',
          400: '#36b3f2',
          500: '#0e98de',
          600: '#0278b5',
          700: '#045f93',
          800: '#084f7a',
          900: '#0b4265',
          950: '#072a43',
        },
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
      },

      // ── Typography ───────────────────────────────────────
      fontFamily: {
        display: ['"Playfair Display"', 'Georgia', 'serif'],
        body:    ['"DM Sans"', '"Segoe UI"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', '"Fira Code"', 'monospace'],
        accent:  ['"Lato"', 'sans-serif'],
      },
      fontSize: {
        '2xs': ['0.625rem',  { lineHeight: '1rem' }],
        xs:    ['0.75rem',   { lineHeight: '1.125rem' }],
        sm:    ['0.875rem',  { lineHeight: '1.375rem' }],
        base:  ['1rem',      { lineHeight: '1.5rem' }],
        md:    ['1.125rem',  { lineHeight: '1.625rem' }],
        lg:    ['1.25rem',   { lineHeight: '1.75rem' }],
        xl:    ['1.5rem',    { lineHeight: '2rem' }],
        '2xl': ['1.875rem',  { lineHeight: '2.25rem' }],
        '3xl': ['2.25rem',   { lineHeight: '2.625rem' }],
        '4xl': ['3rem',      { lineHeight: '3.25rem' }],
        '5xl': ['3.75rem',   { lineHeight: '4rem' }],
        '6xl': ['4.5rem',    { lineHeight: '4.75rem' }],
      },

      // ── Shadows ──────────────────────────────────────────
      boxShadow: {
        xs:    '0 1px 2px 0 rgba(10, 48, 10, 0.06)',
        sm:    '0 2px 4px 0 rgba(10, 48, 10, 0.08)',
        md:    '0 4px 12px 0 rgba(10, 48, 10, 0.10)',
        lg:    '0 8px 24px 0 rgba(10, 48, 10, 0.12)',
        xl:    '0 16px 40px 0 rgba(10, 48, 10, 0.14)',
        '2xl': '0 24px 64px 0 rgba(10, 48, 10, 0.18)',
        inner: 'inset 0 2px 6px 0 rgba(10, 48, 10, 0.08)',
        glow:  '0 0 20px rgba(45, 155, 45, 0.35)',
        earth: '0 4px 16px 0 rgba(112, 72, 40, 0.15)',
        sky:   '0 4px 16px 0 rgba(14, 152, 222, 0.20)',
      },

      // ── Border Radius ─────────────────────────────────────
      borderRadius: {
        none:  '0',
        xs:    '0.125rem',
        sm:    '0.25rem',
        md:    '0.5rem',
        lg:    '0.75rem',
        xl:    '1rem',
        '2xl': '1.25rem',
        '3xl': '1.5rem',
        pill:  '9999px',
      },

      // ── Spacing extras ────────────────────────────────────
      spacing: {
        18:  '4.5rem',
        22:  '5.5rem',
        26:  '6.5rem',
        30:  '7.5rem',
        34:  '8.5rem',
        38:  '9.5rem',
        42:  '10.5rem',
        50:  '12.5rem',
        54:  '13.5rem',
        58:  '14.5rem',
        62:  '15.5rem',
      },

      // ── Transitions ───────────────────────────────────────
      transitionTimingFunction: {
        spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        smooth: 'cubic-bezier(0.4, 0, 0.2, 1)',
      },

      // ── Background gradients ──────────────────────────────
      backgroundImage: {
        'field-gradient':   'linear-gradient(135deg, #f0faf0 0%, #faf5e4 50%, #daf0fd 100%)',
        'forest-gradient':  'linear-gradient(135deg, #0a300a 0%, #166016 50%, #2d9b2d 100%)',
        'leaf-gradient':    'linear-gradient(135deg, #2d9b2d 0%, #7bcf2a 100%)',
        'earth-gradient':   'linear-gradient(135deg, #704828 0%, #b07540 100%)',
        'harvest-gradient': 'linear-gradient(135deg, #2d9b2d 0%, #d4ae50 100%)',
        'dew-gradient':     'linear-gradient(180deg, #f0faf0 0%, #ffffff 100%)',
        'soil-texture':     'repeating-linear-gradient(45deg, transparent, transparent 2px, rgba(112,72,40,0.03) 2px, rgba(112,72,40,0.03) 4px)',
      },

      // ── Animation ─────────────────────────────────────────
      animation: {
        'grow-in':   'growIn 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
        'fade-up':   'fadeUp 0.35s ease forwards',
        'leaf-sway': 'leafSway 3s ease-in-out infinite',
        'pulse-green': 'pulseGreen 2s ease-in-out infinite',
      },
      keyframes: {
        growIn: {
          '0%':   { transform: 'scale(0.92)', opacity: '0' },
          '100%': { transform: 'scale(1)',    opacity: '1' },
        },
        fadeUp: {
          '0%':   { transform: 'translateY(12px)', opacity: '0' },
          '100%': { transform: 'translateY(0)',     opacity: '1' },
        },
        leafSway: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%':      { transform: 'rotate(2deg)'  },
        },
        pulseGreen: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(45, 155, 45, 0)' },
          '50%':      { boxShadow: '0 0 0 6px rgba(45, 155, 45, 0.2)' },
        },
      },
    },
  },
  plugins: [],
};
