import glsl from 'vite-plugin-glsl'
import {defineConfig} from 'vite'

export default defineConfig({
  root: 'src',
  plugins: [glsl()],
  build: {
    outDir: '../dist',
    assetsInlineLimit: 0,
    minify: true
  },
});
