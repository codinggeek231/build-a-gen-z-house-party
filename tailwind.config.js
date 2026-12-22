/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'sans-serif'],
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        plum: {
          950: '#120D1E',
          900: '#171124',
          800: '#211936',
          700: '#2E234A',
        },
        grape: {
          800: '#2C1B66',
          700: '#372378',
          600: '#493199',
        },
        cobalt: {
          500: '#4958F2',
          400: '#6472FF',
        },
        lilac: {
          200: '#DDD1FA',
          300: '#C4B0F2',
          400: '#AD92EC',
          500: '#9272E2',
        },
        lime: {
          acid: '#D9FF66',
          vivid: '#C4F542',
          pop: '#8CE61A',
        },
        coral: {
          hot: '#FF4D73',
          pink: '#FF638A',
          glow: '#FF7847',
        },
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        soft: '0 20px 50px -15px rgba(18, 13, 30, 0.45)',
        glow: '0 0 40px -8px rgba(255, 108, 180, 0.55)',
        lime: '0 10px 28px -8px rgba(217, 255, 102, 0.55)',
        card: '0 18px 40px -12px rgba(23, 17, 36, 0.35)',
      },
    },
  },
  plugins: [],
};
