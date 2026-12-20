/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        saffron: {
          50: '#FFF4EC',
          500: '#FF6B00',
          600: '#E55A00',
          700: '#CC5000'
        },
        indiaGreen: {
          50: '#EEF8EE',
          600: '#138808',
          700: '#0F6B06',
          800: '#0B4F04'
        }
      }
    }
  },
  plugins: []
};
