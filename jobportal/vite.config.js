import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,        // Vite dev server port
    open: false,       // Don't automatically open the browser
  },
  define: {
    'process.env': process.env, // Ensure env variables are accessible
  }
});
