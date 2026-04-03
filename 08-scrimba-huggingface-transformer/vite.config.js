import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    proxy: {
      '/models': {
        target: 'https://cdn.jsdelivr.net',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  optimizeDeps: {
    exclude: ['@xenova/transformers'],
  },
});
