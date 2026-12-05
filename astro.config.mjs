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
  // build.inlineStylesheets stays at its default ('auto' → external): the one shared stylesheet is
  // ~52KB (~10KB gzipped). Inlining it would double every page's HTML and push the home page past
  // the first TCP round trip anyway, while an external file is cached across all five pages.
  integrations: [
    sitemap({
      filter: (page) => !/\/404\/?$/.test(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
