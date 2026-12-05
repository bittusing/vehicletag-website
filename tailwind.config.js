/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2fb',
          100: '#d9e2f5',
          200: '#b3c4ea',
          300: '#85a0d9',
          400: '#4f73c0',
          500: '#2c4a96',
          600: '#1b2f6b',
          700: '#162658',
          800: '#101c43',
          900: '#0a1230',
        },
        accent: {
          50: '#fff7ea',
          100: '#ffecc9',
          300: '#fdc76b',
          400: '#fbb347',
          500: '#f9a12b',
          600: '#e08a14',
        },
      },
    },
  },
  plugins: [],
}

