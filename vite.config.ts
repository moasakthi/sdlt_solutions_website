import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Custom domain is served from the site root on GitHub Pages.
export default defineConfig({
  base: '/',
  plugins: [react()],
})
