/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FFFFF0',
        gold: '#D4AF37',
      },
      fontFamily: {
        cinzel: ['Cinzel', 'serif'],
        serif: ['Cormorant', 'serif'],
      },
    },
  },
  plugins: [],
};
