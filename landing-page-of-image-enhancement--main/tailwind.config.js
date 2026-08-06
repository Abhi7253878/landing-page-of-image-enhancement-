/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['DM Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
      colors: {
        bg: '#060b1a',
        bg2: '#0a1228',
        purple: {
          DEFAULT: '#7c5cfc',
          light: '#a78bfa',
        },
        blue: {
          neon: '#3b82f6',
          light: '#60a5fa',
        },
        cyan: '#22d3ee',
      },
      animation: {
        pulse2: 'pulse2 2s ease-in-out infinite',
        spin3: 'spin 3s linear infinite',
      },
      keyframes: {
        pulse2: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
      },
    },
  },
  plugins: [],
}
