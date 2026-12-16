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
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },

  content: {
    // Node 26 ships a stable built-in SQLite, so no native addon is needed.
    experimental: { sqliteConnector: 'native' },
  },

  nitro: {
    preset: 'github_pages',
    prerender: { crawlLinks: true, routes: ['/'] },
  },

  typescript: {
    strict: true,
  },

  eslint: {
    config: { stylistic: false },
  },
});
