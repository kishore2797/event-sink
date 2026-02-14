import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 4014,
    proxy: { '/api': { target: 'http://localhost:4013', changeOrigin: true } },
  },
});
