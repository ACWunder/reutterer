import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Geigenholz, Schellack, Werkstattbohlen.
        ink:        '#14110d',
        ebony:      '#1c1814',
        canvas:     '#f4ede0',
        canvasSoft: '#fbf6ec',
        shellac:    '#a86a2f',
        ember:      '#c8852f',
        ash:        '#7a6e5c',
        ashLight:   '#a39885',
        hairline:   'rgba(20, 17, 13, 0.10)',
      },
      fontFamily: {
        serif: ['var(--font-fraunces)', 'Fraunces', 'Georgia', 'serif'],
        sans:  ['var(--font-inter)', 'Inter', 'system-ui', 'sans-serif'],
        mono:  ['var(--font-mono)', 'JetBrains Mono', 'ui-monospace', 'monospace'],
      },
      letterSpacing: {
        wider2: '0.18em',
        widest2: '0.24em',
      },
      transitionTimingFunction: {
        soft: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        emberPulse: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%':      { opacity: '1',    transform: 'scale(1.02)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        slowDrop: {
          '0%, 100%': { opacity: '0.55', transform: 'translateY(0)' },
          '50%':      { opacity: '1',    transform: 'translateY(4px)' },
        },
      },
      animation: {
        emberPulse: 'emberPulse 2.6s ease-in-out infinite',
        marquee:    'marquee 60s linear infinite',
        slowDrop:   'slowDrop 2.4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
export default config;
