/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#945634',
          foreground: '#fff',
        },
      },
      aspectRatio: {
        'square': '1 / 1',
      },
    },
  },
  plugins: [],
}

