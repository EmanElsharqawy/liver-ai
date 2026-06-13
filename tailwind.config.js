/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#0A192F',
        'accent-teal': '#14B8A6',
        'accent-blue': '#3B82F6',
        'deep-navy': '#020617',
        'neon-glow': 'rgba(20, 184, 166, 0.4)'
      },
      fontFamily: {
        sans: ['Plus Jakarta Sans', 'sans-serif'],
        display: ['Space Grotesk', 'sans-serif']
      },
      backgroundImage: {
        'grid-pattern':
          "url('data:image/svg+xml,%3Csvg width=\"60\" height=\"60\" viewBox=\"0 0 60 60\" xmlns=\"http://www.w3.org/2000/svg\"%3E%3Cpath d=\"M60 0H0V60H60V0ZM1 1H59V59H1V1Z\" fill=\"%2314B8A6\" fill-opacity=\"0.05\"/%3E%3C/svg%3E')"
      }
    }
  },
  plugins: []
}