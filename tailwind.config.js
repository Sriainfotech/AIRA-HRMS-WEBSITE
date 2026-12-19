/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          950: '#040d1e',
          900: '#071329',
          800: '#0d1f42',
          700: '#132654',
        },
        brand: {
          blue: '#2454D8',
          cyan: '#28C5F5',
          purple: '#A66BFF',
          'cyan-light': '#5DD8FA',
          'purple-light': '#C49EFF',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
}
