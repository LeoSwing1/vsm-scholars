import { defineConfig } from 'astro/config';
import { SITE } from './src/config/site.js';


export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [],
  vite: {
    build: {
      cssMinify: 'lightningcss',
      assetsInlineLimit: 0,
      rollupOptions: { output: { assetFileNames: 'assets/[name].[hash][extname]' } },
    },
  },
});
