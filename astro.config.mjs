// @ts-check
import { defineConfig } from 'astro/config';

// If your repo is named "melomilk.github.io", keep base as '/'.
// If it's named anything else (e.g. "notes"), set base: '/notes'.
export default defineConfig({
  site: 'https://melomilk.github.io',
  base: '/',
});
