import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  base: "/", // Ubah bagian ini menjadi slash saja
  plugins: [react(), tailwindcss()],
})