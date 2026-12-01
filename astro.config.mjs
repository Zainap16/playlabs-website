import { defineConfig } from 'astro/config';

// The GitHub Action fills these in. Locally they fall back to the defaults.
export default defineConfig({
  site: process.env.SITE_URL ?? 'http://localhost:4321',
  base: process.env.BASE_PATH ?? '/',
});