import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Base path uses relative './' so it deploys cleanly to GitHub Pages
// under any repository name without manual editing.
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
