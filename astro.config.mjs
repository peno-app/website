// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { locales, localeInfo } from './src/i18n/index.ts';

const site = process.env.SITE_URL || 'https://peno.app';

const sitemapLocales = Object.fromEntries(
  locales.map((locale) => [locale, localeInfo[locale].htmlLang]),
);

// https://astro.build/config
export default defineConfig({
  site,
  i18n: {
    defaultLocale: 'en',
    locales: [...locales],
    routing: {
      prefixDefaultLocale: false,
    },
  },
  integrations: [
    sitemap({
      i18n: {
        defaultLocale: 'en',
        locales: sitemapLocales,
      },
      filter: (page) => !/\/404\/?$/.test(page),
    }),
  ],
  devToolbar: {
    enabled: false,
  },
});
