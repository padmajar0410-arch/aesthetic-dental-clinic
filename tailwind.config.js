/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        pure: '#FFFFFF',
        ivory: '#FAF7F2',
        'ivory-warm': '#F5EFE6',
        chocolate: '#4A3428',
        'chocolate-dark': '#38261C',
        coffee: '#6B4F3A',
        gold: '#C9A227',
        'gold-light': '#E8D7A5',
        'gold-rich': '#D8B138',
        'dark-text': '#2D221B',
        'dark-muted': '#5C4A3E',
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        cormorant: ['"Cormorant Garamond"', 'serif'],
        poppins: ['"Poppins"', 'sans-serif'],
        inter: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        'luxury': '0 20px 40px -15px rgba(74, 52, 40, 0.08), 0 0 1px 1px rgba(201, 162, 39, 0.15)',
        'luxury-hover': '0 30px 60px -12px rgba(74, 52, 40, 0.16), 0 0 2px 2px rgba(201, 162, 39, 0.35)',
        'card': '0 10px 30px -5px rgba(45, 34, 27, 0.06)',
      }
    },
  },
  plugins: [],
}
