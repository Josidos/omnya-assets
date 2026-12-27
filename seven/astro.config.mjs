import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://www.omnyalab.com',
  outDir: './.pages',
  devToolbar: { enabled: false },
  vite: { build: { chunkSizeWarningLimit: 600 } }
});
