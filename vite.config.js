import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // Evita CORS en desarrollo: el navegador llama a este mismo origen
      // (Vite) y Vite reenvia la peticion al microservicio real por detras.
      '/api/catalog': {
        target: 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/catalog/, '/products'),
      },
      '/api/basket': {
        target: 'http://localhost:8081',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/basket/, '/basket'),
      },
    },
  },
})
