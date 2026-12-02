/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'win95-teal': '#008080',
        'win95-gray': '#c0c0c0',
        'win95-dark-gray': '#808080',
        'win95-title': '#000080',
        'win95-title-text': '#ffffff',
      },
      fontFamily: {
        'win95': ['"MS Sans Serif"', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
