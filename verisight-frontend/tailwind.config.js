/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        dark: {
          900: '#0a0a0f',
          800: '#13131a',
          700: '#1c1c24'
        },
        brand: {
          500: '#00f0ff',
          600: '#00c3ff'
        },
        accent: {
          red: '#ff2a2a',
          green: '#00ff66',
          warning: '#ffcc00'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
