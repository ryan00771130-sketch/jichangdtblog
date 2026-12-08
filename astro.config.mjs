import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://2027jichangdt.blog',
  output: 'static',
  integrations: [
    tailwind({ applyBaseStyles: false }),
    mdx(),
    sitemap({
      serialize(item) {
        item.lastmod = '2026-12-08T00:00:00+08:00';
        return item;
      },
    }),
  ],
});
