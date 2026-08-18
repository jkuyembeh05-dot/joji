import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Proxy keeps the browser on one origin so video range requests behave like same-origin.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: process.env.STREAMFLIX_API_URL ?? 'http://localhost:5010',
        changeOrigin: true,
      },
    },
  },
})
