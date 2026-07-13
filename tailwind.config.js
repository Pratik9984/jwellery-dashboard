/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Outfit', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        ink: {
          DEFAULT: '#121212',
          light: '#1e1e1e',
          lighter: '#2a2a2a',
        },
        bone: {
          DEFAULT: '#f9f6f0',
          dark: '#e8e5df',
        },
        steel: '#7a828a',
        sage: '#4e6b5a',
        rust: '#8c4830',
      }
    },
  },
  plugins: [],
}
