import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // React + React Router + Motion form a ~145 kB (gzip) baseline; secondary pages are lazy-loaded.
    chunkSizeWarningLimit: 600,
  },
})
