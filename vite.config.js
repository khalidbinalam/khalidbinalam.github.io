import { defineConfig } from 'vite';
import { resolve } from 'path';

export default defineConfig({
  base: './',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        apurba: resolve(__dirname, 'apurba/index.html'),
        zalvix: resolve(__dirname, 'zalvix/index.html'),
        'luminous-lullabies': resolve(__dirname, 'luminous-lullabies/index.html'),
        'mixing-mastering': resolve(__dirname, 'mixing-mastering/index.html'),
        playlsd: resolve(__dirname, 'playlsd/index.html'),
        'press-kit': resolve(__dirname, 'press-kit/index.html'),
        bn: resolve(__dirname, 'bn/index.html')
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
});
