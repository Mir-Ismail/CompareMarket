/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eef2ff',
          100: '#e0e7ff',
          200: '#c7d2fe',
          300: '#a5b4fc',
          400: '#818cf8',
          500: '#6366f1', // fallback primary
          600: '#4f46e5',
          700: '#4338ca',
          800: '#3730a3',
          900: '#312e81',
          DEFAULT: '#4f46e5',
        },
        brand: {
          navy: '#124170',
          purple: '#3B38A0',
          teal: '#48B3AF',
          gold: '#FCC61D',
          green: '#67C090',
        },
      },
      boxShadow: {
        'brand': '0 8px 24px rgba(18, 65, 112, 0.15)',
      }
    },
  },
  plugins: [],
}