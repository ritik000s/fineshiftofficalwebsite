import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fineshift.com',
  trailingSlash: 'always',
  // Keep scripts in files, so a strict Content Security Policy stays possible.
  vite: { build: { assetsInlineLimit: 0 } },
});
