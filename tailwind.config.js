/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        netflix: {
          black: '#141414',
          dark: '#181818',
          red: '#E50914',
          'red-hover': '#f40612',
          gray: '#808080',
          white: '#ffffff',
        },
      },
      fontFamily: {
        netflix: ['Netflix Sans', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        bebas: ['Bebas Neue', 'sans-serif'],
      },
      backgroundImage: {
        'netflix-gradient': 'linear-gradient(to top, #141414 0%, transparent 50%, rgba(0,0,0,0.6) 100%)',
        'netflix-hero': 'linear-gradient(to top, #141414 0%, transparent 50%, rgba(0,0,0,0.4) 100%)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
};
