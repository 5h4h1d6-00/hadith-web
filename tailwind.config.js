/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        arabic: ['Traditional Arabic', 'Amiri', 'serif'],
        urdu: ['Noto Nastaliq Urdu', 'serif'],
      },
      colors: {
        islamic: {
          green: '#0F766E',
          gold: '#D4AF37',
          dark: '#0A0A0A',
        }
      }
    },
  },
  plugins: [],
}