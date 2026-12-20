// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2026-12-19',
  devtools: { enabled: true },
  modules: ['@nuxt/eslint', '@nuxt/icon', '@nuxtjs/i18n', 'nuxt-swiper'],
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    public: {
      // Where "Sign up" and "Try it free" go. NUXT_PUBLIC_ADMIN_URL in production.
      adminUrl: 'http://localhost:3001',
      // Shown in the privacy policy and terms. NUXT_PUBLIC_CONTACT_EMAIL.
      contactEmail: 'hello@bookeyapp.com',
    },
  },
  vite: {
    plugins: [tailwindcss()],
  },
  icon: {
    // Keep icon CSS in Tailwind v4's base layer so utilities (text-*, size) win
    cssLayer: 'base',
    serverBundle: {
      collections: ['material-symbols', 'uil', 'ic', 'tabler'],
    },
  },
  i18n: {
    // Fully-qualified URLs for hreflang/canonical tags. Set the production
    // domain here, or at runtime with NUXT_PUBLIC_I18N_BASE_URL.
    baseUrl: '',
    defaultLocale: 'en',
    locales: [
      { code: 'en', language: 'en-US', name: 'English' },
      { code: 'vi', language: 'vi-VN', name: 'Tiếng Việt' },
    ],
  },
})
