/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        obsidian: '#0B0F19',
        surface: {
          DEFAULT: '#111827',
          elevated: '#172033',
        },
        brand: {
          blue: '#2563EB',
          cyan: '#06B6D4',
          emerald: '#10B981',
        },
      },
      boxShadow: {
        soft: '0 8px 30px rgba(0, 0, 0, 0.22)',
        glow: '0 0 0 1px rgba(37, 99, 235, 0.35), 0 12px 32px -12px rgba(6, 182, 212, 0.25)',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 1.8s linear infinite',
        'fade-in-up': 'fadeInUp 0.35s ease-out both',
      },
    },
  },
  plugins: [],
};
