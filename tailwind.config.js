/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#eef6f6',
          100: '#d7eaea',
          200: '#b3d6d6',
          400: '#5fa8a8',
          500: '#3d8a8a',
          600: '#2f6e6e',
          700: '#275a5a',
          900: '#163838',
        },
      },
    },
  },
  plugins: [],
};
