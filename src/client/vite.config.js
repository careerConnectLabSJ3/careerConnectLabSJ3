import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  optimizeDeps: { include: ['pdf-lib'] },
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:3000'
    }
  },
  test: {
    include: ['tests/**/*.acceptance.test.{js,jsx}'],
    globals: true,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'lcov'],
      include: ['components/**/*.{js,jsx}', 'utils/**/*.js', 'App.jsx', 'main.jsx'],
    },
    environment: 'jsdom',
    setupFiles: './tests/setupTests.js',
  },
});
