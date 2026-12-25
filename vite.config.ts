import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  // GitHub Pages serves the site from /skinet/
  base: '/skinet/',
  plugins: [react()],
})
