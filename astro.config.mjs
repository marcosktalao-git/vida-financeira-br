// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  site: 'https://www.vidafinanceirabr.com.br',
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('/obrigado/') && !page.endsWith('/ebook-inss/'),
    }),
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});