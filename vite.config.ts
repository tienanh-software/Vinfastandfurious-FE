import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite' // 1. Import plugin Tailwind v4

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(), // 2. Thêm plugin vào đây
  ],
  server: {
    port: 3000,
  }
})