import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In development, every request that starts with /api is forwarded to the
// Spring Boot backend. The browser only talks to the Vite server, so no CORS
// changes are needed on the backend.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
