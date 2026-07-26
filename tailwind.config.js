/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#fffbe6',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#fbbf24',
          500: '#f59e0b',  // Warm Amber Gold Primary
          600: '#d97706',  // Deep Gold
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03',
        },
        neon: {
          emerald: '#10b981',  // Soroban Emerald
          gold: '#f59e0b',     // Amber Gold
          copper: '#f97316',   // Warm Copper
          amber: '#eab308',    // Bright Amber
          rose: '#f43f5e',     // Warm Crimson
        },
        surface: {
          950: '#0c0d0e',  // Dark Obsidian Void
          900: '#121417',  // Deep Charcoal Surface
          800: '#1a1d24',  // Card Charcoal
          700: '#2a2e39',  // Borders
          600: '#3f4555',  // Active Elements
          500: '#656d80',  // Subtle Labels
          400: '#9a9ea8',  // Secondary Text
          300: '#c5c8d0',  // Muted White
          200: '#e5e7eb',  // Bright Text
          100: '#f3f4f6',  // Pure Highlight
          50:  '#f9fafb',
        },
      },
      boxShadow: {
        'neon-gold': '0 0 25px -5px rgba(245, 158, 11, 0.35)',
        'neon-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.35)',
        'glass-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 3.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(16px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(245, 158, 11, 0.15)' },
          '50%': { boxShadow: '0 0 30px 8px rgba(245, 158, 11, 0.35)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
};
