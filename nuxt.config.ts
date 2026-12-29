export default defineNuxtConfig({
  app: {
      baseURL: '/',
      buildAssetsDir: 'assets',
      head: {
          htmlAttrs: { lang: 'en', style: 'background:#fafafa' },
          bodyAttrs: { style: 'background:#fafafa' },
          style: [
              { children: 'html,body{background:#fafafa;color:#0b0b0c}' }
          ],
          link: [
              { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
              { rel: 'alternate icon', href: '/favicon.ico' }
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
