/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#FF0000',   // Merah untuk tema "merah putih"
        secondary: '#FFFFFF', // Putih untuk tema "merah putih"
        accent: '#FFD700',    // Aksen gold untuk elemen penting
      },
    },
  },
  plugins: [],
}