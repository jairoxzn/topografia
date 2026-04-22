/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0A192F',
        'brand-dark': '#040B14',
        'brand-card': '#112240',
        'brand-card-hover': '#233554',
        'brand-gold': '#D4AF37',
        'brand-green': '#2E8B57',
        'brand-text': '#CCD6F6',
        'brand-muted': '#8892B0',
      }
    },
  },
  plugins: [],
}
