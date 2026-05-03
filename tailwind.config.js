/** @type {import('tailwindcss').Config} */
export default {
  content: ["./src/**/*.{html,js}"], // Files to scan for classes
  theme: {
    extend: {
      colors: {
        'brand-blue': '#1da1f2', // Custom color
      },
       fontFamily: {
        'kanit': ['Kanit', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
