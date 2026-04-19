import { defineConfig } from 'vite';

export default defineConfig({
  resolve: {
    alias: [
      { find: 'three/addons/', replacement: '/jsm/' },
      { find: 'three', replacement: '/build/three.module.js' },
    ],
  },
});
