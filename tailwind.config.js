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
          50: '#f6eadb',
          100: '#f0e0c7',
          200: '#e8d1a8',
          300: '#dfc185',
          400: '#d6b062',
          500: '#cd9f3f',
          600: '#b88a36',
          700: '#a3752d',
          800: '#8e6024',
          900: '#2b183a',
        },
        accent: {
          50: '#fdf6e3',
          100: '#fbecc7',
          200: '#f7dda0',
          300: '#f3ce79',
          400: '#efbf52',
          500: '#e7a44d',
          600: '#d18a3a',
          700: '#bb7027',
          800: '#a55614',
          900: '#8f3c01',
        },
        secondary: {
          50: '#f6eadb',
          100: '#f0e0c7',
          200: '#e8d1a8',
          300: '#dfc185',
          400: '#d6b062',
          500: '#cd9f3f',
          600: '#b88a36',
          700: '#a3752d',
          800: '#8e6024',
          900: '#2b183a',
        },
        'dark-plum': '#2B183A',
        'dark-cream': '#F6EADB',
        'dark-gold': '#E7A44D',
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'serif': ['Playfair Display', 'Georgia', 'serif'],
        'display': ['Inter', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'slide-down': 'slideDown 0.6s ease-out',
        'float': 'float 6s ease-in-out infinite',
        'gradient': 'gradient 15s ease infinite',
        'chess-move': 'chessMove 2s ease-in-out infinite',
        'chess-rotate': 'chessRotate 4s linear infinite',
        'chess-bounce': 'chessBounce 1s ease-in-out infinite',
        'chess-glow': 'chessGlow 2s ease-in-out infinite alternate',
        'elegant-fade': 'elegantFade 0.8s ease-out',
        'elegant-slide': 'elegantSlide 0.8s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideDown: {
          '0%': { transform: 'translateY(-30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-20px) rotate(2deg)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        chessMove: {
          '0%, 100%': { transform: 'translateX(0) translateY(0)' },
          '25%': { transform: 'translateX(10px) translateY(-5px)' },
          '50%': { transform: 'translateX(0) translateY(-10px)' },
          '75%': { transform: 'translateX(-10px) translateY(-5px)' },
        },
        chessRotate: {
          '0%': { transform: 'rotate(0deg)' },
          '100%': { transform: 'rotate(360deg)' },
        },
        chessBounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        chessGlow: {
          '0%': { boxShadow: '0 0 5px rgba(231, 164, 77, 0.5)' },
          '100%': { boxShadow: '0 0 20px rgba(231, 164, 77, 0.8)' },
        },
        elegantFade: {
          '0%': { opacity: '0', transform: 'translateY(40px) scale(0.95)' },
          '100%': { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        elegantSlide: {
          '0%': { opacity: '0', transform: 'translateX(-40px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'chessboard': 'repeating-conic-gradient(#F6EADB 0deg 90deg, #2B183A 90deg 180deg)',
        'chessboard-small': 'repeating-conic-gradient(#F6EADB 0deg 45deg, #2B183A 45deg 90deg)',
        'elegant-gradient': 'linear-gradient(135deg, #2B183A 0%, #3D2A4A 50%, #2B183A 100%)',
      },
    },
  },
  plugins: [],
}