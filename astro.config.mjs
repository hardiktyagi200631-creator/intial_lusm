import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://letussimulation.com',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/404/') && !page.endsWith('/500/'),
    }),
  ],
  output: 'static',
  trailingSlash: 'always',
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
});
