/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        zugara: {
          green: '#0B3E1B',
          cream: '#FAF8F5',
          orange: '#EA7200',
          brown: '#64541D',
          dark: '#07171A',
        },
      },
    },
  },
  plugins: [],
};
