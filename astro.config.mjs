import { defineConfig } from 'astro/config';

export default defineConfig({
  base: process.env.BASE ?? '/blog',
  trailingSlash: 'always',
});
