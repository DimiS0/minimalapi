import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/projects': { target: 'http://localhost:5041' },
      '/Blogs':    { target: 'http://localhost:5041' },
      '/auth': { target: 'http://localhost:5041' },
    },
  },
})