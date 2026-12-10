import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://letussimulation.com',
  integrations: [sitemap()],
  output: 'static',
  trailingSlash: 'always',
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
});
