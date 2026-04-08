import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/autodb': {
        target: 'https://autodb.insurancedekho.com',
        changeOrigin: true,
        secure: false,
        rewrite: (path) => path.replace(/^\/autodb/, '')
      }
    }
  }
})