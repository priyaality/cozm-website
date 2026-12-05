// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

// Production is https://cozm.in at the root. Staging/sub-path previews can override
// SITE_URL and BASE_PATH; internal links go through withBase() in src/lib/paths.ts.
const site = process.env.SITE_URL || 'https://cozm.in';
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site,
  base,
  // Inline the ~10KB gzipped CSS directly into each HTML page to eliminate the
  // render-blocking stylesheet round trip on first paint (FCP/LCP).
  build: {
    inlineStylesheets: 'always',
  },
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
