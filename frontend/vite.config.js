import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/signup': 'http://localhost:5000', // backend for signup route
      '/login': 'http://localhost:5000',  // backend for login route (if needed)
    },
  },
})
