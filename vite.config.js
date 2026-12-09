import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// If the repository is later renamed to <username>.github.io (the user site), change base to '/'.
export default defineConfig({
  plugins: [react()],
  base: '/thoufic-portfolio/',
  build: {
    outDir: 'dist',
  },
});
