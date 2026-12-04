import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { SITE, PAGES } from './src/config/site.js';

const priority = (url) => {
  const path = new URL(url).pathname;
  return PAGES[path]?.priority ?? 0.7;
};
const changefreq = (url) => {
  const path = new URL(url).pathname;
  return PAGES[path]?.changefreq ?? 'monthly';
};

export default defineConfig({
  site: SITE.url,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      changefreq: 'monthly',
      lastmod: new Date(),
      serialize: (item) => ({
        ...item,
        priority: priority(item.url),
        changefreq: changefreq(item.url),
      }),
    }),
  ],
  vite: {
    build: {
      cssMinify: 'lightningcss',
      assetsInlineLimit: 0,
      rollupOptions: { output: { assetFileNames: 'assets/[name].[hash][extname]' } },
    },
  },
});
