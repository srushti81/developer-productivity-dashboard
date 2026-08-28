/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    './index.html',
    './src/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#2563EB',
          50: '#EFF4FE',
          100: '#DBE6FD',
          200: '#BBD0FC',
          300: '#8FB1F9',
          400: '#5F8AF5',
          500: '#2563EB',
          600: '#1D4FD1',
          700: '#1A40A8',
          800: '#193783',
          900: '#193168',
        },
        accent: {
          DEFAULT: '#7C3AED',
          50: '#F5F0FE',
          100: '#EBE0FD',
          200: '#D6C2FB',
          300: '#B896F6',
          400: '#9C6BF0',
          500: '#7C3AED',
          600: '#6829D1',
          700: '#5720A8',
          800: '#471C86',
          900: '#3B1A6C',
        },
        success: {
          DEFAULT: '#10B981',
          50: '#E9FBF4',
          100: '#C8F4E2',
          500: '#10B981',
          600: '#0C9A6A',
        },
        warning: {
          DEFAULT: '#F59E0B',
          50: '#FEF6E7',
          100: '#FDEAC3',
          500: '#F59E0B',
          600: '#D3820A',
        },
        danger: {
          DEFAULT: '#EF4444',
          50: '#FDECEC',
          100: '#FBD0D0',
          500: '#EF4444',
          600: '#D42F2F',
        },
        surface: {
          DEFAULT: '#FFFFFF',
          subtle: '#F8FAFC',
          dark: '#0F172A',
          darkSubtle: '#1E293B',
        },
      },
      fontFamily: {
        display: ['"Lexend"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(15, 23, 42, 0.04), 0 4px 12px rgba(15, 23, 42, 0.06)',
        card: '0 2px 4px rgba(15, 23, 42, 0.04), 0 8px 24px rgba(15, 23, 42, 0.06)',
        glow: '0 0 0 1px rgba(37, 99, 235, 0.08), 0 8px 24px rgba(37, 99, 235, 0.12)',
      },
      backdropBlur: {
        xs: '2px',
      },
      borderRadius: {
        xl: '0.875rem',
        '2xl': '1.25rem',
        '3xl': '1.75rem',
      },
      keyframes: {
        shimmer: {
          '0%': { backgroundPosition: '-1000px 0' },
          '100%': { backgroundPosition: '1000px 0' },
        },
        'fade-in': {
          '0%': { opacity: 0, transform: 'translateY(6px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
      },
      animation: {
        shimmer: 'shimmer 2s infinite linear',
        'fade-in': 'fade-in 0.4s ease-out',
      },
    },
  },
  plugins: [],
}
