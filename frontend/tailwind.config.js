/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#0ea5e9',
        secondary: '#8b5cf6',
        accent: '#f59e0b',
        dark: '#0f172a',
        'dark-light': '#1e293b'
      }
    },
  },
  plugins: [],
}
