// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

const site = process.env.SITE_URL || 'https://peno.app';

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'zh', 'ja'],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: {
          en: 'en',
          zh: 'zh-CN',
          ja: 'ja',
        },
      },
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
  devToolbar: {
    enabled: false,
  },
});
