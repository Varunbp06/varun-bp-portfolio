/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: {
          DEFAULT: '#F4F1E8',
          raised: '#FBF9F3',
          deep: '#E9E4D7',
        },
        ink: {
          DEFAULT: '#17211D',
          soft: '#3B4741',
          muted: '#6E766F',
        },
        brand: {
          DEFAULT: '#0E5A4A',
          dark: '#0A4035',
          bright: '#16735F',
        },
        accent: '#D98A2B',
        night: {
          DEFAULT: '#101A17',
          soft: '#15221E',
        },
      },
      fontFamily: {
        sans: ['IBM Plex Sans', 'system-ui', 'sans-serif'],
        display: ['Bricolage Grotesque', 'IBM Plex Sans', 'system-ui', 'sans-serif'],
        mono: ['IBM Plex Mono', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      screens: {
        '3xl': '1920px',
      },
      transitionTimingFunction: {
        editorial: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
