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
          50:  '#f5f3ff',
          100: '#ede9fe',
          200: '#ddd6fe',
          300: '#c4b5fd',
          400: '#a78bfa',
          500: '#8b5cf6',  // Neon Electric Violet
          600: '#7c3aed',  // Vivid Deep Purple
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#4c1d95',
          950: '#2e1065',
        },
        neon: {
          cyan: '#06b6d4',
          emerald: '#10b981',
          fuchsia: '#d946ef',
          amber: '#f59e0b',
          rose: '#f43f5e',
        },
        surface: {
          950: '#070510',  // Deep Violet Void Background
          900: '#0f0a1c',  // Deep Elevated Slate
          800: '#18112b',  // Card Background
          700: '#291d45',  // Border Highlights
          600: '#3d2b63',  // Active Elements
          500: '#64538a',  // Subtle Labels
          400: '#9b8db8',  // Secondary Text
          300: '#c4b8dc',  // Muted White
          200: '#e5deee',  // Bright Accent
          100: '#f5f0fb',  // Pure Highlight
          50:  '#faf7fd',
        },
      },
      boxShadow: {
        'neon-violet': '0 0 25px -5px rgba(139, 92, 246, 0.35)',
        'neon-cyan': '0 0 25px -5px rgba(6, 182, 212, 0.35)',
        'neon-emerald': '0 0 25px -5px rgba(16, 185, 129, 0.35)',
        'glass-glow': '0 8px 32px 0 rgba(0, 0, 0, 0.37), inset 0 0 0 1px rgba(255, 255, 255, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'slide-up': 'slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'shimmer': 'shimmer 2.5s linear infinite',
        'float': 'float 3.5s ease-in-out infinite',
        'gradient-x': 'gradientX 6s ease infinite',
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
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(139, 92, 246, 0.15)' },
          '50%': { boxShadow: '0 0 30px 8px rgba(139, 92, 246, 0.35)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        gradientX: {
          '0%, 100%': { 'background-size': '200% 200%', 'background-position': 'left center' },
          '50%': { 'background-size': '200% 200%', 'background-position': 'right center' },
        },
      },
    },
  },
  plugins: [],
};
