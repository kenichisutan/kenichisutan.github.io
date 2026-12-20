import { readingMinutes } from './shared/reading-time';
import { hiddenSectionPaths } from './shared/sections';
import { THEME_BOOT_SCRIPT } from './shared/theme';

export default defineNuxtConfig({
  compatibilityDate: '2026-12-16',
  modules: ['@nuxt/content', '@nuxt/eslint', '@vueuse/nuxt'],
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'referrer', content: 'strict-origin-when-cross-origin' },
        { name: 'robots', content: 'noai, noimageai' },
        { name: 'color-scheme', content: 'dark light' },
      ],
      link: [
        { rel: 'icon', href: '/favicon.ico', sizes: '48x48' },
        { rel: 'apple-touch-icon', href: '/apple-touch-icon.png' },
      ],
      // Runs before first paint so a saved theme never flashes the wrong colours.
      script: [{ innerHTML: THEME_BOOT_SCRIPT, tagPosition: 'head' }],
    },
  },

  content: {
    // Node 26 ships a stable built-in SQLite, so no native addon is needed.
    experimental: { sqliteConnector: 'native' },
  },

  hooks: {
    'content:file:afterParse'({ file, content, collection }) {
      if (collection.name !== 'blog' || typeof file.body !== 'string') return;
      content.readingTime = readingMinutes(file.body);
    },
  },

  nitro: {
    preset: 'github_pages',
    prerender: { crawlLinks: true, routes: ['/'], ignore: hiddenSectionPaths() },
  },

  typescript: {
    strict: true,
  },

  eslint: {
    config: { stylistic: false },
  },
});
