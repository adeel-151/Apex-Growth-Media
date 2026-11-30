import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // Relative base ensures assets load cleanly on Vercel, Netlify, and GitHub Pages subpaths
  base: './',
  devtools: {
    // Enable Vite devtools only during local development
    apply: 'serve',
  },
  plugins: [react(), tailwindcss()],
})
