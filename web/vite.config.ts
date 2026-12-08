import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// GitHub Pages project site: https://ngotaiduy.github.io/toeic-0-350/
export default defineConfig({
  plugins: [react()],
  base: '/toeic-0-350/',
})
