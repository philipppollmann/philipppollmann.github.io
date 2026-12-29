export default defineNuxtConfig({
  app: {
      baseURL: '/',
      buildAssetsDir: 'assets',
      head: {
          htmlAttrs: { lang: 'en', style: 'background:#0a0908' },
          bodyAttrs: { style: 'background:#0a0908' },
          style: [
              { children: 'html,body{background:#0a0908;color:#ece7dd}' }
          ],
          link: [
              { rel: 'icon', type: 'image/png', href: '/P-Logo.png' }
          ]
      }
  },

  css: ['~/assets/css/site.css'],

  nitro: {
      output: {
          publicDir: '.output/public'
      }
  },

  devtools: { enabled: true },
  components: true,

  modules: [
      '@nuxtjs/tailwindcss',
      '@nuxtjs/color-mode',
      '@invictus.codes/nuxt-vuetify'
  ],

  vite: {
      server: {
          hmr: {
              protocol: 'ws',
              host: 'localhost'
          }
      }
  },

  vuetify: {
      vuetifyOptions: {},
      moduleOptions: {
          treeshaking: false,
          useIconCDN: false,
          styles: true,
          autoImport: true,
          useVuetifyLabs: false,
      }
  },

  compatibilityDate: '2025-04-22'
})
