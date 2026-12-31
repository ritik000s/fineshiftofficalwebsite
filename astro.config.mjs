import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://fineshift.com',
  trailingSlash: 'always',
  // Old pages from the previous site. The blueprint (section 3) sends them to Home.
  // /contact/ goes to the feasibility-check form, which is where enquiries now arrive.
  redirects: {
    '/plant-vision-ai/': '/',
    '/use-cases/': '/',
    '/how-it-runs/': '/',
    '/how-we-work/': '/',
    '/software-devsecops/': '/',
    '/contact/': '/feasibility-check/',
  },
  // Keep scripts in files, so a strict Content Security Policy stays possible.
  vite: { build: { assetsInlineLimit: 0 } },
});
