/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
      colors: {
        bg: 'hsl(0, 0%, 98%)',
        accent: 'hsl(200, 80%, 45%)',
        primary: 'hsl(160, 50%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        'primary-dark': 'hsl(160, 50%, 40%)',
        'accent-light': 'hsl(200, 80%, 85%)',
        'gray-50': 'hsl(0, 0%, 98%)',
        'gray-100': 'hsl(0, 0%, 95%)',
        'gray-200': 'hsl(0, 0%, 90%)',
        'gray-300': 'hsl(0, 0%, 82%)',
        'gray-400': 'hsl(0, 0%, 65%)',
        'gray-500': 'hsl(0, 0%, 45%)',
        'gray-600': 'hsl(0, 0%, 35%)',
        'gray-700': 'hsl(0, 0%, 25%)',
        'gray-800': 'hsl(0, 0%, 15%)',
        'gray-900': 'hsl(0, 0%, 8%)',
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
      },
      boxShadow: {
        'card': '0 8px 24px hsla(0, 0%, 0%, 0.12)',
        'hover': '0 12px 32px hsla(0, 0%, 0%, 0.16)',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
      },
      animation: {
        'fade-in': 'fadeIn 0.25s cubic-bezier(0.22,1,0.36,1)',
        'slide-up': 'slideUp 0.25s cubic-bezier(0.22,1,0.36,1)',
        'scale-in': 'scaleIn 0.15s cubic-bezier(0.22,1,0.36,1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.95)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
}