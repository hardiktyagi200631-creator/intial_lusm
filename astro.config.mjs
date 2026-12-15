import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://letussimulation.com',
  output: 'static',
  trailingSlash: 'always',
  vite: {
    server: {
      allowedHosts: ['.trycloudflare.com'],
    },
  },
});
