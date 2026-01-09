import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://sodadigital.devforhire.pro',
  base: '/',
  output: 'static',
  build: {
    assets: '_astro'
  }
});
