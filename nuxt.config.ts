// nuxt.config.ts

export default defineNuxtConfig({
  modules: ['@nuxtjs/i18n'],

  css: ['~/assets/css/tailwind.css'],

  app: {
    head: {
      title: 'Bank Portal',
      htmlAttrs: {
        lang: 'ar',
        dir: 'rtl',
      },
    },
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  compatibilityDate: '2025-08-11',

  i18n: {
    locales: [
      { code: 'en', name: 'English', file: 'en.json' },
      { code: 'ar', name: 'العربية', file: 'ar.json' },
    ],
    lazy: true,
    langDir: 'locales',
    defaultLocale: 'ar',
    strategy: 'prefix_except_default',
    detectBrowserLanguage: {
      useCookie: true,
      cookieKey: 'i18n_redirected',
      redirectOn: 'root',
    },
  },
});
