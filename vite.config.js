import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' keeps the build portable (opens from any folder or sub-path host).
export default defineConfig({
  base: './',
  plugins: [react()],
});
