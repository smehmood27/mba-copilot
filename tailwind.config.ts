import type { Config } from 'tailwindcss';

// Slate and the lightest Columbia blues read their values from CSS variables
// (see app/globals.css), so one `.dark` class flips every screen to dark mode.
const slateScale = Object.fromEntries(
  [50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => [
    n,
    `rgb(var(--slate-${n}) / <alpha-value>)`,
  ]),
);

const config: Config = {
  darkMode: 'class',
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        slate: slateScale,
        columbia: {
          50: 'rgb(var(--columbia-50) / <alpha-value>)',
          100: 'rgb(var(--columbia-100) / <alpha-value>)',
          200: 'rgb(var(--columbia-200) / <alpha-value>)',
          300: '#7cc4ff',
          400: '#36a5ff',
          500: '#0c87f2',
          600: '#006fcf',
          700: '#0058a7',
          800: '#004a8a',
          900: '#003d72',
        },
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(8px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};

export default config;
