/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0A0A0A', // Deep dark background
        surface: '#111111', // Dark surface
        surfaceDark: '#1A1A1A', // Lighter dark surface
        primary: '#F24139', // The requested Red touch
        secondary: '#FFFFFF', // White
        accent: '#F24139', // Red
        text: '#FFFFFF', // Pure white text
        textMuted: '#A1A1AA', // Zinc 400
      },
      boxShadow: {
        'brutal': 'none',
        'brutal-primary': 'none',
        'brutal-secondary': 'none',
        'brutal-accent': 'none',
        'brutal-hover': 'none',
      },
      fontFamily: {
        sans: ['Space Grotesk', 'Inter', 'sans-serif'],
        mono: ['Space Mono', 'monospace'],
      },
      animation: {
        'spin-slow': 'spin 8s linear infinite',
        'scroll': 'scroll 40s linear infinite',
      },
      keyframes: {
        scroll: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(calc(-50% - 12px))' },
        }
      }
    },
  },
  plugins: [],
}
