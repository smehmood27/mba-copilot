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
          300: 'rgb(var(--columbia-300) / <alpha-value>)',
          400: 'rgb(var(--columbia-400) / <alpha-value>)',
          500: 'rgb(var(--columbia-500) / <alpha-value>)',
          600: 'rgb(var(--columbia-600) / <alpha-value>)',
          700: 'rgb(var(--columbia-700) / <alpha-value>)',
          800: 'rgb(var(--columbia-800) / <alpha-value>)',
          900: 'rgb(var(--columbia-900) / <alpha-value>)',
        },
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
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
