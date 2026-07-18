/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // Thêm dòng này để Tailwind quét toàn bộ file React của Châu
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}