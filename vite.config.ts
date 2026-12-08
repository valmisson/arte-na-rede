import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// BASE_PATH: subpasta onde o site é publicado.
// Netlify: não precisa definir (fica "/").
// Subpasta (ex.: GitHub Pages): defina BASE_PATH="/nome-do-repositorio/" no build.
export default defineConfig({
  base: process.env.BASE_PATH ?? '/',
  plugins: [react(), tailwindcss()],
})
