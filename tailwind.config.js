/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Classic Barbershop Theme
        barber: {
          black: '#0A0A0A',
          gold: '#D4AF37',
          silver: '#C0C0C0',
          chrome: '#E8E8E8',
          darkgold: '#B8941E',
          lightgold: '#F4E4B7',
          red: '#DC2626',
          white: '#FAFAFA',
        },
        // Forest Theme
        forest: {
          dark: '#1A2F1A',
          pine: '#2D5016',
          moss: '#4A7C3B',
          sage: '#6B8E65',
          mint: '#8FBC8F',
          cream: '#F5F5DC',
          earth: '#8B7355',
          copper: '#B87333',
        },
        primary: {
          50: '#FFF9E6',
          100: '#FFF3CC',
          200: '#FFE799',
          300: '#FFDB66',
          400: '#FFD033',
          500: '#D4AF37',
          600: '#B8941E',
          700: '#8A6F17',
          800: '#5C4A0F',
          900: '#2E2508',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gold-shine': 'linear-gradient(135deg, #D4AF37 0%, #F4E4B7 50%, #D4AF37 100%)',
      },
      boxShadow: {
        'gold': '0 4px 14px 0 rgba(212, 175, 55, 0.39)',
        'gold-lg': '0 10px 40px 0 rgba(212, 175, 55, 0.25)',
        'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-in-out',
        'slide-up': 'slideUp 0.6s ease-out',
        'shine': 'shine 2s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shine: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        }
      }
    },
  },
  plugins: [],
}
