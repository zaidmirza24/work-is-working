/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0A0908',
          900: '#121110',
          800: '#1C1A18',
          700: '#2A2724',
          600: '#3D3934',
        },
        sand: {
          50: '#FAF7F2',
          100: '#F3EDE3',
          200: '#E7DCC9',
          300: '#D6C5A5',
          400: '#C2A87A',
        },
        gold: {
          300: '#E3C992',
          400: '#D4AF6A',
          500: '#C9A24B',
          600: '#A98433',
        },
        success: '#4A7C59',
        error: '#B5453C',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Jost"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        widest2: '0.3em',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
