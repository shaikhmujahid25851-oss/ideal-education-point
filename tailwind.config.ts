/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#002060', // Navy Blue
          light: '#003399',
          dark: '#001030',
        },
        gold: {
          DEFAULT: '#D4AF37',
        }
      },
    },
  },
  plugins: [],
}
